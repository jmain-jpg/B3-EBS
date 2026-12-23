# B3 Floral EBS Cloud Deployment

The cloud build uses Cloudflare Workers static assets and a D1 database. The local Python server remains available as a fallback.

## Safety model

- `data/`, logs, and generated seed files are excluded from Git and static deployment.
- Every page and API request requires HTTP Basic authentication.
- Set the Worker secret `APP_PASSWORD` before sharing the deployment URL.
- Staff roles inside the app continue to control feature visibility after the cloud password gate.
- Production builds do not publish `cloudflare/recovery-state.json`. Keep recovery snapshots private; a new browser falls back to a full D1 bootstrap when no private recovery endpoint is available.

## First deployment

1. Install dependencies: `pnpm install`
2. Sign in: `pnpm wrangler login`
3. Create the database: `pnpm wrangler d1 create b3-floral-ebs`
4. Enable R2 in the Cloudflare Dashboard, then create the private photo bucket: `pnpm wrangler r2 bucket create b3-floral-stock-photos`.
5. Copy the D1 database ID into `wrangler.jsonc`. The `STOCK_PHOTOS` R2 binding is already configured there.
6. Apply schema: `pnpm wrangler d1 migrations apply b3-floral-ebs --remote`
7. Prepare the current private data: `pnpm run cloud:seed`
8. Import it: `pnpm run cloud:seed:upload`
9. Set the shared cloud password: `pnpm wrangler secret put APP_PASSWORD`
10. Deploy: `pnpm run cloud:deploy`

The browser username is `b3`; the password is the value stored in `APP_PASSWORD`.

## Later updates

1. Set `B3_APP_PASSWORD` in the terminal running maintenance commands.
2. Run `pnpm run cloud:backup`.
3. Run `pnpm run cloud:deploy`.
4. Run `pnpm run cloud:smoke`.

Static code changes do not overwrite D1 business data. Cloud observability retains sampled invocation logs, and sync writes emit structured audit entries with the staff ID/name supplied by the app. Keep `cloudflare/recovery-state.json` and generated `backups/cloud/` files private and test a restore before applying future database migrations.

Stock bouquet photos are compressed in the browser and stored separately in the private `b3-floral-stock-photos` R2 bucket. D1 stores only each photo's object key and metadata. D1 backups therefore do not include the image bytes: include the R2 bucket in the business backup/retention process, and restore D1 plus R2 together. The local fallback server stores the same photo keys under `data/stock-photos/`, which is intentionally excluded from Git and must be included in local machine backups.

## Inventory data maintenance

Use the version-checked CSV workflow in `CLOUD_INVENTORY_EDITOR.md` when separating existing cloud records into Stock Inventory and Shop Inventory. Do not use `cloud:seed:upload` for routine inventory corrections after the entity-sync migration.

## Separate Cloud deployment for Local records

The [Local Data Cloud](https://b3-floral-ebs-local.laomainelove.workers.dev/index.html) uses `wrangler.local-cloud.jsonc`, D1 database `b3-floral-ebs-local`, and R2 bucket `b3-floral-local-stock-photos`. Its initial data came from the Local Windows server. After that import, the Local Data Cloud, the Windows server, and the original Cloud site each have independent records.

Use `pnpm run cloud:build` and then `pnpm exec wrangler deploy --config wrangler.local-cloud.jsonc` to update this deployment. For a backup or smoke test, set `B3_CLOUD_URL` to `https://b3-floral-ebs-local.laomainelove.workers.dev` and use this deployment's `APP_PASSWORD` for `B3_APP_PASSWORD`. Keep the corresponding D1 and R2 backups together.

## Staging from GitHub

Use the [staging site](https://b3-floral-ebs-staging.laomainelove.workers.dev/index.html)
to test changes on the `codex/local-cloud` branch. Use sample records for test
vouchers and stock. The staging Worker uses its own password, D1 database, and
R2 bucket through `wrangler.staging.jsonc`.

Staging opens the in-app staff sign-in screen directly. Staff accounts with a
password can sign in and their browser session lasts seven days. Apply the D1
migrations to the Staging database before deploying the staff sign-in change.
Maintenance clients can continue to use HTTP Basic authentication.

Staging enables `PAGE_DATA_LOADING` for Home and Voucher History. Home reads
daily totals and Voucher History reads 30 records at a time. The first
transaction or other view requiring the full workspace still uses the normal
sync flow. Apply the sales-date index migration before rolling this out. The
page-data queries are independent of the voucher and stock write paths.
Voucher History opens on the current Yangon date and lists vouchers issued on
the selected date. Later payments stay visible on the original voucher.

Use GitHub's `codex/local-cloud` branch as the shared source for the PC and
Codex Cloud. Before editing on the PC, run `git pull --ff-only` on that branch.
Publish Cloud changes through a commit or PR to the same branch and check that
Workers Builds deployed that commit. If a push is blocked, upload a patch for
review and merge before updating staging. Keep business records in the
appropriate database and stock photos in its matching bucket.

Staging also enables `DURABLE_VOUCHER_QUEUE` for Cashier saves. The browser
stores the voucher before attempting upload and resumes queued work on sign-in
or reconnect. Apply the voucher receipt migration before deployment. A receipt
is committed together with stock, payment, and linked order changes so a retry
can confirm the same save.

Connect Workers Builds on `b3-floral-ebs-staging` to `jmain-jpg/B3-EBS`. Set
the branch to `codex/local-cloud`, keep the repository root as the build root,
and disable builds for other branches. Use these commands:

```text
Build: pnpm test && pnpm run cloud:build
Deploy: pnpm exec wrangler deploy --config wrangler.staging.jsonc
```

After the owner approves a tested revision, deploy that revision separately
with the config for the intended live Worker. Apply schema migrations separately
to the intended environment when a release requires them.
