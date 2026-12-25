// Next.js on Windows writes prefetch data as folders (__next.about-us/__PAGE__.txt) while the browser asks for
// dotted names (__next.about-us.__PAGE__.txt). Rename them so links are really prefetched. On Linux and macOS
// the names are already right and this does nothing.
import { readdir, rename, rm } from "node:fs/promises";
import { join } from "node:path";

const OUT = new URL("../out/", import.meta.url);
let moved = 0;

async function flatten(root, dir, name) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) await flatten(root, join(dir, e.name), `${name}.${e.name}`);
    else {
      await rename(join(dir, e.name), join(root, `${name}.${e.name}`));
      moved++;
    }
  }
}

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next") continue;
    const path = join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      await flatten(dir, path, e.name);
      await rm(path, { recursive: true });
    } else await walk(path);
  }
}

await walk(decodeURIComponent(OUT.pathname).replace(/^\/([A-Za-z]:)/, "$1"));
if (moved) console.log(`Renamed ${moved} prefetch files`);
