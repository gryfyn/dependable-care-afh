// Rasterizes public/assets/logo-mark.svg to transparent PNGs for the web and favicons.
const path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const svg = "file://" + path.resolve(__dirname, "../public/assets/logo-mark.svg");
const targets = process.argv.slice(2).length ? process.argv.slice(2) : ["public/assets/logo-mark.png:1024"];
(async () => {
  const b = await chromium.launch();
  for (const t of targets) {
    const [file, size] = t.split(":"); const n = Number(size);
    const p = await b.newPage({ viewport: { width: n, height: n } });
    await p.goto(svg); // an SVG without width/height fills the viewport
    await p.waitForTimeout(200);
    await p.screenshot({ path: path.resolve(__dirname, "..", file), omitBackground: true });
    console.log("wrote", file);
  }
  await b.close();
})();
