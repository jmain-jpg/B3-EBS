const STORE = "vouchers";

async function accessQueue(mode, operation, legacy = false, expense = false) {
  const storeName = legacy ? (expense ? "expenseQueue" : "voucherQueue") : STORE;
  const database = await new Promise((resolve, reject) => {
    const request = indexedDB.open(legacy ? "b3-floral-startup-sync" : "b3-durable-voucher-sync", legacy ? 3 : 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (legacy && !db.objectStoreNames.contains("snapshots")) db.createObjectStore("snapshots");
      for (const name of legacy ? ["voucherQueue", "expenseQueue"] : [STORE]) {
        if (!db.objectStoreNames.contains(name)) db.createObjectStore(name, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, mode, { durability: "strict" });
      const store = transaction.objectStore(storeName);
      let result;
      transaction.oncomplete = () => resolve(result);
      transaction.onabort = () => reject(transaction.error || new Error("Voucher storage transaction aborted"));
      operation(store, (value) => { result = value; });
    });
  } finally {
    database.close();
  }
}

export function enqueueVoucher(entry, legacy = false) {
  return accessQueue("readwrite", (store, finish) => {
    const previous = store.getAll();
    previous.onsuccess = () => {
      const duplicate = previous.result.some((queued) =>
        queued.voucherNumber.toLowerCase() === entry.voucherNumber.toLowerCase() ||
        (queued.stockIds || queued.patch?.arrays?.stock?.upserts?.map((item) => item.id) || [])
          .some((id) => entry.stockIds.includes(id)));
      if (duplicate) {
        finish(false);
        return;
      }
      store.add(entry);
      finish(true);
    };
  }, legacy);
}

export function readPendingVouchers(staffId, legacy = false) {
  return accessQueue("readonly", (store, finish) => {
    const request = store.getAll();
    request.onsuccess = () => finish(request.result
      .filter((entry) => entry.staffId === staffId)
      .sort((left, right) => left.queuedAt - right.queuedAt));
  }, legacy);
}

export function removePendingVoucher(id, legacy = false) {
  return accessQueue("readwrite", (store) => store.delete(id), legacy);
}

export function enqueueLegacyExpense(entry) {
  return accessQueue("readwrite", (store) => store.add(entry), true, true);
}

export function readLegacyExpenses(staffId) {
  return accessQueue("readonly", (store, finish) => {
    const request = store.getAll();
    request.onsuccess = () => finish(request.result.filter((entry) => entry.staffId === staffId));
  }, true, true);
}

export function removeLegacyExpense(id) {
  return accessQueue("readwrite", (store) => store.delete(id), true, true);
}
