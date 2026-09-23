// Renders print/out/*.html to print-ready PDFs plus PNG previews.
// Uses Playwright's Chromium: set PLAYWRIGHT_PATH if it isn't resolvable here.
const path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");

const out = path.join(__dirname, "out");
// Bleed (default) renders 1/8in larger on every side; BLEED=0 renders trim size.
const bleed = process.env.BLEED === undefined ? 0.125 : Number(process.env.BLEED);
const suf = bleed ? "-bleed" : "";
const jobs = [
  { name: `business-card${suf}`, w: 3.5, h: 2, pages: 1 },
  { name: `brochure${suf}`, w: 11.69, h: 8.27, pages: 2 },
].map((j) => ({ ...j, width: `${j.w + 2 * bleed}in`, height: `${j.h + 2 * bleed}in`, vw: Math.round((j.w + 2 * bleed) * 96), vh: Math.round((j.h + 2 * bleed) * 96) }));

(async () => {
  const browser = await chromium.launch();
  for (const j of jobs) {
    const page = await browser.newPage({ viewport: { width: j.vw, height: j.vh * j.pages }, deviceScaleFactor: 3 });
    await page.goto("file://" + path.join(out, `${j.name}.html`), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(out, `${j.name}.pdf`), width: j.width, height: j.height, printBackground: true });
    await page.screenshot({ path: path.join(out, `${j.name}.png`), fullPage: true });
    console.log("rendered", j.name);
  }
  await browser.close();
})();
