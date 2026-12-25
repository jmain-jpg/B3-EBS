import { createHash } from "node:crypto";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const output = new URL("../public/", import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

let html = await readFile(new URL("../index.html", import.meta.url), "utf8");
for (const [file, attribute] of [["styles.css", "href"], ["app.js", "src"]]) {
  const content = await readFile(new URL(`../${file}`, import.meta.url));
  const version = createHash("sha256").update(content).digest("hex").slice(0, 16);
  const reference = new RegExp(`${attribute}="${file.replace(".", "\\.")}(?:\\?[^"]*)?"`);
  if (!reference.test(html)) throw new Error(`Missing ${file} reference in index.html`);
  html = html.replace(reference, `${attribute}="${file}?v=${version}"`);
  await writeFile(new URL(file, output), content);
}
await writeFile(new URL("index.html", output), html);
await cp(new URL("../assets/", import.meta.url), new URL("assets/", output), { recursive: true });
console.log("Cloud package built in public/ (business data and recovery snapshots excluded).");
