const STORE = "vouchers";

async function accessQueue(mode, operation) {
  const database = await new Promise((resolve, reject) => {
    const request = indexedDB.open("b3-durable-voucher-sync", 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE, mode, { durability: "strict" });
      const store = transaction.objectStore(STORE);
      let result;
      transaction.oncomplete = () => resolve(result);
      transaction.onabort = () => reject(transaction.error || new Error("Voucher storage transaction aborted"));
      operation(store, (value) => { result = value; });
    });
  } finally {
    database.close();
  }
}

export function enqueueVoucher(entry) {
  return accessQueue("readwrite", (store, finish) => {
    const previous = store.getAll();
    previous.onsuccess = () => {
      const duplicate = previous.result.some((queued) =>
        queued.voucherNumber.toLowerCase() === entry.voucherNumber.toLowerCase() ||
        queued.stockIds.some((id) => entry.stockIds.includes(id)));
      if (duplicate) {
        finish(false);
        return;
      }
      store.add(entry);
      finish(true);
    };
  });
}

export function readPendingVouchers(staffId) {
  return accessQueue("readonly", (store, finish) => {
    const request = store.getAll();
    request.onsuccess = () => finish(request.result
      .filter((entry) => entry.staffId === staffId)
      .sort((left, right) => left.queuedAt - right.queuedAt));
  });
}

export function removePendingVoucher(id) {
  return accessQueue("readwrite", (store) => store.delete(id));
}
