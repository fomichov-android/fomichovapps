// Checks for the static site and the game. No dependencies except playwright-core for the game run.
import { readFileSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { dirname, join, normalize, extname } from "node:path";
import vm from "node:vm";

const HOST = "https://fomichovapps.com";
const errors = [];
const fail = (file, what) => errors.push(`${file}: ${what}`);
const files = execFileSync("git", ["ls-files", "-co", "--exclude-standard"], { encoding: "utf8" }).split("\n").filter(f => f && existsSync(f));
const pages = files.filter(f => f.endsWith(".html"));

const resolves = p => {
  p = normalize(decodeURIComponent(p)).replace(/^\/+/, "");
  if (p === "" || p === ".") return existsSync("index.html");
  if (!existsSync(p)) return existsSync(p + ".html"); // GitHub Pages serves /page for page.html
  return !statSync(p).isDirectory() || existsSync(join(p, "index.html"));
};
const parses = (file, code) => { try { new vm.Script(code, { filename: file }); } catch (e) { fail(file, `script does not parse: ${e.message}`); } };

for (const f of pages) {
  const html = readFileSync(f, "utf8");
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc=/.test(attrs) || !code.trim()) continue;
    if (/application\/ld\+json/.test(attrs)) { try { JSON.parse(code); } catch (e) { fail(f, `JSON-LD: ${e.message}`); } }
    else if (!/type=/.test(attrs)) parses(f, code);
  }
  const markup = html.replace(/<script\b[\s\S]*?<\/script>|<!--[\s\S]*?-->/gi, "");
  const links = new Set([...markup.matchAll(/\s(?:href|src)="([^"]+)"/g)].map(m => m[1].replaceAll("&amp;", "&")));
  for (let l of links) {
    if (l.startsWith(HOST)) l = l.slice(HOST.length) || "/";
    if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(l)) continue;
    const path = l.split(/[?#]/)[0];
    if (path && !resolves(path.startsWith("/") ? path : join("/", dirname(f), path))) fail(f, `broken link ${l}`);
  }
}
for (const [, u] of readFileSync("sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g))
  if (!resolves(u.replace(HOST, ""))) fail("sitemap.xml", `missing page ${u}`);
for (const f of files.filter(f => f.endsWith(".js") && !f.includes("vendor/") && !f.includes("chat-worker/"))) parses(f, readFileSync(f, "utf8"));

// Every Ukrainian string on a T("…") call or a data-t attribute needs an English one in EN.
const game = readFileSync("keruy/index.html", "utf8");
const at = game.indexOf("const EN = {");
const EN = vm.runInNewContext("(" + game.slice(at + 11, game.indexOf("\n", at)).replace(/;\s*$/, "") + ")");
const code = game.replace(/\/\*[\s\S]*?\*\//g, "");
const used = [...code.matchAll(/\bT\(("(?:[^"\\]|\\.)*")/g)].map(m => vm.runInNewContext(m[1]))
  .concat([...code.matchAll(/\sdata-t[hp]?="([^"]+)"/g)].map(m => m[1]));
for (const s of new Set(used)) if (/[а-яіїєґ]/i.test(s) && !(s in EN)) fail("keruy/index.html", `no English text for «${s}»`);

await playGame();
await playCity();
if (errors.length) { console.error(errors.join("\n") + `\n${errors.length} problem(s)`); process.exit(1); }
console.log(`OK: ${pages.length} pages, both games start and resume`);

async function withPage(file, viewport, run) {
  const { chromium } = createRequire(import.meta.url)("playwright-core");
  const types = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png", ".webmanifest": "application/manifest+json" };
  const server = createServer((q, r) => {
    const p = join(".", normalize(new URL(q.url, "http://x").pathname).replace(/\/$/, "/index.html"));
    if (!existsSync(p)) return r.writeHead(404).end();
    r.writeHead(200, { "Content-Type": types[extname(p)] || "text/plain" }).end(readFileSync(p));
  });
  await new Promise(ok => server.listen(0, "127.0.0.1", ok));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ channel: "chrome", args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  try {
    const page = await browser.newPage({ viewport });
    page.setDefaultTimeout(20000);
    page.on("pageerror", e => fail(file, `error in the browser: ${e.message}`));
    // The live chat stays out of tests: a message sent there is stored and answered as if a child wrote it.
    await page.route(u => u.origin !== origin, r => r.abort());
    await run(page, origin);
  } catch (e) { fail(file, e.message.split("\n")[0]); }
  finally { await browser.close(); server.close(); }
}

function playGame() {
  return withPage("keruy/index.html", { width: 390, height: 844 }, async (page, origin) => {
    const open = async () => { await page.goto(origin + "/keruy/"); await page.click("#b-skip"); await page.click("#b-start"); };
    await open();
    await page.click('.card[data-c="DE"]');
    await page.click("#b-go");
    await page.waitForSelector("#s-game.on");
    // Once something is built, СТАРТ must resume the saved game instead of offering a new one.
    await page.locator("#map .st").first().dispatchEvent("click");
    await page.click('[data-a="build"][data-k="quarry"]');
    await page.waitForFunction(() => Object.keys(JSON.parse(localStorage.getItem("kd_save1") || "{}").b || {}).length === 1);
    await open();
    await page.waitForSelector("#s-game.on");
  });
}

// UA mobile: rent the scooter, ride it, and find it still rented after a reload.
function playCity() {
  return withPage("uamobile/index.html", { width: 844, height: 390 }, async (page, origin) => {
    const open = async () => { await page.goto(origin + "/uamobile/"); await page.click("#go"); };
    await open();
    await page.evaluate(() => Object.assign(uam.P, { x: uam.poi.rent.x, z: uam.poi.rent.z }));
    await page.click("#act");
    await page.click('[data-a="rentgo"]');
    await page.evaluate(() => Object.assign(uam.P, { x: uam.rental.x - 2, z: uam.rental.z }));
    await page.click("#ent");
    await page.keyboard.down("KeyW");
    await page.waitForFunction(() => uam.P.v > 3);
    await open();
    if (!await page.evaluate(() => uam.S.rented && uam.S.scoot)) fail("uamobile/game.js", "the rented scooter is lost after a reload");
  });
}
