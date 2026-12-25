const STORE = "staff";

async function accessPendingSync(mode, operation) {
  const database = await new Promise((resolve, reject) => {
    const request = indexedDB.open("b3-staff-pending-sync", 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE, mode, { durability: "strict" });
      const store = transaction.objectStore(STORE);
      let result;
      transaction.oncomplete = () => resolve(result);
      transaction.onabort = () => reject(transaction.error || new Error("Staff sync storage aborted"));
      operation(store, (value) => { result = value; });
    });
  } finally {
    database.close();
  }
}

export function savePendingStaffSync(staffId, snapshot) {
  return accessPendingSync("readwrite", (store) => store.put(snapshot, staffId));
}

export function readPendingStaffSync(staffId) {
  return accessPendingSync("readonly", (store, finish) => {
    const request = store.get(staffId);
    request.onsuccess = () => finish(request.result);
  });
}

export function clearPendingStaffSync(staffId, revision) {
  return accessPendingSync("readwrite", (store) => {
    const request = store.get(staffId);
    request.onsuccess = () => {
      if (request.result?.revision === revision) store.delete(staffId);
    };
  });
}
