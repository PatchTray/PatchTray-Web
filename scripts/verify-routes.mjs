import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const projectRoot = resolve(import.meta.dirname, "..");
const serverEntry = resolve(projectRoot, "dist-ssr", "entry-server.js");
const { getStaticPages, render } = await import(
  `${pathToFileURL(serverEntry).href}?t=${Date.now()}`
);

function assert(condition, message) {
  if (!condition) throw new Error(`[verify:routes] ${message}`);
}

const pages = getStaticPages();
const paths = pages.map((page) => page.path);
assert(new Set(paths).size === paths.length, "static page paths are not unique");

for (const path of paths) {
  const html = render(path);
  assert(
    !html.includes('class="not-found content-width"'),
    `canonical route ${path} resolved to the not-found page`,
  );
}

const blogPaths = paths.filter((path) => path === "/blog" || path.startsWith("/blog/"));
const strictNotFoundPaths = [
  "/Download",
  "/download/",
  "/guide",
  "/guides/run-vst3-without-daw/nested",
  "/pricing",
  "/checkout/success",
  "/Blog",
  "/blog/",
  "/blog/unknown-article",
  "/blog/unknown-article/nested",
];
if (blogPaths.length === 0) strictNotFoundPaths.push("/blog");

for (const path of strictNotFoundPaths) {
  const html = render(path);
  assert(
    html.includes('class="not-found content-width"'),
    `unknown or non-canonical path ${path} did not resolve to not found`,
  );
}

// Vercel applies redirects before it looks for a file, so a redirect from a page
// that is still built would hide it, and one that ends anywhere but on a page
// would send the visitor through a second redirect or to a 404.
const { redirects } = JSON.parse(await readFile(resolve(projectRoot, "vercel.json"), "utf8"));
for (const { source, destination } of redirects) {
  assert(!paths.includes(source), `redirect from ${source} hides a page that is still built`);
  assert(paths.includes(destination), `redirect from ${source} ends on ${destination}, which is not a page`);
}

console.log(
  `[verify:routes] ${paths.length} canonical routes (${blogPaths.length} blog), ${strictNotFoundPaths.length} strict not-found variants, and ${redirects.length} redirects verified`,
);
