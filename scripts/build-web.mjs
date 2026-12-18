import { build } from "esbuild";
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const outdir = "dist/web-assets/ui";
await rm(outdir, { recursive: true, force: true });
await mkdir(outdir, { recursive: true });
await build({
  entryPoints: { home: "web/home.jsx", auth: "web/auth.jsx" },
  bundle: true, splitting: true, format: "esm", minify: true,
  define: { "process.env.NODE_ENV": '"production"' }, outdir,
  legalComments: "inline", target: ["es2022"],
});
// Serve the unmodified library styles with embedded fonts extracted into
// same-origin assets so the OAuth screen retains its restrictive font CSP.
let css = await readFile(require.resolve("bubblgum/css"), "utf8");
const fonts = [...new Set(css.match(/data:font\/(?:woff2?|ttf);base64,[A-Za-z0-9+/=]+/g))];
for (const [i, data] of fonts.entries()) {
  const [, ext, value] = /^data:font\/(woff2?|ttf);base64,(.+)$/.exec(data);
  const filename = `font-${i}.${ext}`;
  await writeFile(`${outdir}/${filename}`, Buffer.from(value, "base64"));
  css = css.replaceAll(data, "./" + filename);
}
await writeFile(outdir + "/bubblgum.css", css);
