// Renders print/out/*.html to print-ready PDFs plus PNG previews.
// Uses Playwright's Chromium: set PLAYWRIGHT_PATH if it isn't resolvable here.
const path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");

const out = path.join(__dirname, "out");
const jobs = [
  { name: "business-card", width: "3.5in", height: "2in", vw: 336, vh: 192, pages: 1 },
  { name: "brochure", width: "11.69in", height: "8.27in", vw: 1123, vh: 794, pages: 2 },
];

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
