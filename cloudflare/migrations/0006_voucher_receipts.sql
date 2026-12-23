CREATE TABLE IF NOT EXISTS voucher_save_receipts (
  revision TEXT PRIMARY KEY,
  staff_id TEXT NOT NULL,
  sale_id TEXT NOT NULL,
  payment_count INTEGER NOT NULL,
  payload_hash TEXT NOT NULL
);
