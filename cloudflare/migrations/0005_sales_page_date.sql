CREATE INDEX IF NOT EXISTS idx_sales_page_date
  ON app_entities (COALESCE(json_extract(data, '$.saleDate'), '') DESC, entity_key)
  WHERE section = 'sales' AND deleted = 0;
