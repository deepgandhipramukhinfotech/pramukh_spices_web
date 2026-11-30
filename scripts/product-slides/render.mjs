/**
 * Renders the designed gallery images for a product (hero, lifestyle, key
 * ingredient, applications, features, recipe) as 1200x1200 WebP files in
 * public/products/<slug>/gallery/.
 *
 * Needs puppeteer-core and Google Chrome:
 *   npm i -D puppeteer-core
 *   node scripts/product-slides/render.mjs turmeric-powder
 */
import { pathToFileURL } from "node:url";
import { mkdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { recipes } from "../../src/data/resources.ts";
import { PRODUCTS } from "./products.mjs";

const ROOT = path.resolve(import.meta.dirname, "../..");
const pub = (p) => pathToFileURL(path.join(ROOT, "public", p)).href;
const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

const slug = process.argv[2] ?? "turmeric-powder";
const p = PRODUCTS[slug];
if (!p) throw new Error(`No slide data for ${slug}`);
const recipe = recipes.find((r) => r.slug === p.recipe);
const pack = pub(`products/${slug}/front.webp`);

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Kalam:wght@700&family=Poppins:wght@400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:1200px;overflow:hidden;font-family:Poppins,sans-serif;color:#fff}
.s{position:relative;width:1200px;height:1200px;overflow:hidden}
.chalk{background:
  radial-gradient(60% 45% at 30% 25%,rgba(255,255,255,.07),transparent 70%),
  radial-gradient(50% 40% at 75% 80%,rgba(255,255,255,.05),transparent 70%),
  radial-gradient(120% 120% at 50% 50%,#33363a 0%,#232527 70%,#1b1c1e 100%)}
.chalk::after{content:"";position:absolute;inset:0;opacity:.35;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.hand{font-family:Kalam,cursive;font-weight:700;line-height:1.05}
.pack{position:absolute;filter:drop-shadow(0 40px 40px rgba(0,0,0,.45))}
.doodle{position:absolute;opacity:.55}
.logo{position:absolute;top:44px;right:52px;height:70px}
.dish{position:absolute;border-radius:50%;object-fit:cover;border:14px solid #f4efe8;box-shadow:0 30px 50px rgba(0,0,0,.5)}
.arrow{position:absolute;fill:none;stroke:#f4efe8;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
`;

const arrow = (style, d) =>
  `<svg class="arrow" style="${style}" viewBox="0 0 200 120"><path d="${d}"/></svg>`;
const ICONS = {
  pure: '<path d="M30 70c0-28 18-48 48-52-3 34-22 52-48 52Zm0 0 26-26"/>',
  noPres: '<path d="M50 14 22 26v20c0 16 11 27 28 34 17-7 28-18 28-34V26L50 14Zm-12 32 9 9 16-17"/>',
  cold: '<path d="M50 10v80M15 30l70 40M85 30 15 70M38 16l12 8 12-8M38 84l12-8 12 8"/>',
  globe: '<circle cx="50" cy="50" r="36"/><path d="M14 50h72M50 14c12 12 16 24 16 36s-4 24-16 36c-12-12-16-24-16-36s4-24 16-36Z"/>',
};

const slides = {
  // 1. Studio hero: pack with the spice bursting around it.
  hero: () => `<div class="s" style="background:radial-gradient(90% 90% at 70% 35%,${p.light} 0%,${p.accent} 45%,${p.deep} 100%)">
    <img src="${pub(p.scoop)}" style="position:absolute;right:-60px;top:-40px;width:520px;transform:rotate(160deg);opacity:.9;filter:drop-shadow(0 20px 20px rgba(0,0,0,.3))">
    <img class="pack" src="${pack}" style="left:120px;bottom:90px;height:880px;transform:rotate(-4deg)">
    <img src="${pub(p.scoop)}" style="position:absolute;right:40px;bottom:40px;width:520px;transform:rotate(-14deg);filter:drop-shadow(0 30px 30px rgba(0,0,0,.4))">
    <div style="position:absolute;left:0;right:0;bottom:0;height:140px;background:linear-gradient(transparent,rgba(0,0,0,.25))"></div>
  </div>`,

  // 2. Lifestyle: pack on a real photo of the spice.
  lifestyle: () => `<div class="s">
    ${p.photo
      ? `<img src="${pub(p.photo)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`
      : /* no photo of this spice yet: warm wood-tone studio with a large scoop */
        `<div style="position:absolute;inset:0;background:radial-gradient(80% 80% at 60% 70%,${p.deep} 0%,#3a2414 55%,#1c110a 100%)"></div>
         <img src="${pub(p.scoop)}" style="position:absolute;left:330px;bottom:-40px;width:640px;transform:rotate(-10deg);filter:drop-shadow(0 30px 30px rgba(0,0,0,.5))">`}
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,10,4,.75) 0%,rgba(20,10,4,.25) 55%,transparent)"></div>
    <div style="position:absolute;left:80px;top:110px;width:500px">
      <p class="hand" style="font-size:92px;color:${p.accent}">${p.lifestyleTitle}</p>
      <p style="margin-top:24px;font-size:30px;line-height:1.45;color:rgba(255,255,255,.9)">${p.lifestyleBody}</p>
    </div>
    <img class="pack" src="${pack}" style="right:70px;bottom:80px;height:700px;transform:rotate(3deg)">
  </div>`,

  // 3. Key ingredient (chalkboard).
  ingredient: () => `<div class="s chalk">
    <img class="doodle" src="${pub("images/line-art/star-anise.webp")}" style="right:40px;top:30px;width:200px">
    <img class="doodle" src="${pub("images/line-art/cinnamon-sticks.webp")}" style="left:-30px;bottom:300px;width:240px;transform:rotate(20deg)">
    <div style="position:absolute;left:90px;top:120px;width:560px">
      <p class="hand" style="font-size:${p.claims.join(". ").length > 20 ? 76 : 104}px;color:${p.accent}">${p.claims.join(". ")}.</p>
      <p style="margin-top:28px;font-size:30px;line-height:1.5;color:rgba(255,255,255,.88)">${p.ingredientBody}</p>
    </div>
    <p class="hand" style="position:absolute;left:110px;top:640px;font-size:64px;color:${p.accent}">Key ingredient</p>
    <img src="${pub(p.scoop)}" style="position:absolute;left:150px;bottom:110px;width:400px;filter:drop-shadow(0 20px 20px rgba(0,0,0,.5))">
    <p class="hand" style="position:absolute;left:90px;bottom:70px;font-size:40px;color:#f4efe8">100% ${p.ingredient}</p>
    ${arrow("left:520px;top:760px;width:170px;transform:scaleX(-1)", "M10 90 C60 20 140 10 190 40 M190 40 l-26 -4 M190 40 l-10 24")}
    <img class="pack" src="${pack}" style="right:70px;bottom:110px;height:620px">
  </div>`,

  // 4. Applications (chalkboard).
  applications: () => {
    const pos = [
      { img: "left:-60px;top:-60px;width:460px;height:460px", txt: "left:420px;top:150px", arr: ["left:300px;top:60px;width:150px", "M10 30 C80 0 140 30 170 90 M170 90 l-4 -26 M170 90 l-24 -6"] },
      { img: "left:-40px;bottom:150px;width:360px;height:360px", txt: "left:60px;bottom:60px", arr: ["left:250px;bottom:150px;width:140px", "M20 10 C10 60 60 100 120 110 M120 110 l-22 -14 M120 110 l-24 8"] },
      { img: "right:-60px;bottom:120px;width:420px;height:420px", txt: "right:70px;top:560px;text-align:right", arr: ["right:330px;top:660px;width:140px", "M180 10 C120 20 80 60 70 110 M70 110 l-10 -24 M70 110 l16 -20"] },
    ];
    return `<div class="s chalk">
      <img class="doodle" src="${pub("images/line-art/chilli-long.webp")}" style="right:60px;top:40px;width:220px">
      <p class="hand" style="position:absolute;left:0;right:0;top:400px;text-align:center;font-size:96px;color:${p.accent}">Uses</p>
      ${p.dishes.map((d, i) => `<img class="dish" src="${pub(d.img)}" style="${pos[i].img}">
        <p style="position:absolute;${pos[i].txt};font-size:40px;font-weight:600;line-height:1.2;color:#fff;max-width:340px">${d.label}</p>
        ${arrow(pos[i].arr[0], pos[i].arr[1])}`).join("")}
      <img class="pack" src="${pack}" style="left:50%;bottom:80px;height:640px;transform:translateX(-50%)">
      <p class="hand" style="position:absolute;left:0;right:0;bottom:24px;text-align:center;font-size:44px;color:#f4efe8">and more.</p>
    </div>`;
  },

  // 5. Why Pramukh: four promises, all already stated on the site.
  features: () => `<div class="s" style="background:radial-gradient(90% 90% at 75% 60%,#2d1a12 0%,#140c08 70%)">
    <img src="${pub("brand/pramukh-logo.svg")}" class="logo" onerror="this.remove()">
    <div style="position:absolute;left:80px;top:120px">
      <p class="hand" style="font-size:80px;color:${p.accent}">Why Pramukh?</p>
      ${[["pure", "100% Pure", "Nothing added for colour or bulk"], ["noPres", "No Preservatives", "Just the spice, sealed fresh"], ["cold", "Cold-Ground", "Keeps natural aroma and colour"], ["globe", "Export Quality", "Packed to international standards"]]
        .map(([ic, t, s]) => `<div style="display:flex;align-items:center;gap:32px;margin-top:52px">
          <span style="flex:none;width:130px;height:130px;border:5px solid #fff;border-radius:50%;display:grid;place-items:center">
            <svg viewBox="0 0 100 100" width="72" height="72" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${ICONS[ic]}</svg></span>
          <span><b style="display:block;font-size:44px;font-weight:600">${t}</b><span style="font-size:26px;color:rgba(255,255,255,.7)">${s}</span></span></div>`).join("")}
    </div>
    <img class="pack" src="${pack}" style="right:50px;top:170px;height:600px;transform:rotate(4deg)">
    <img src="${pub(p.scoop)}" style="position:absolute;right:30px;bottom:30px;width:380px;transform:rotate(-8deg);filter:drop-shadow(0 30px 30px rgba(0,0,0,.6))">
  </div>`,

  // 6. Recipe card (chalkboard), from the site's recipe data.
  recipe: () => `<div class="s chalk">
    <p class="hand" style="position:absolute;left:0;right:0;top:70px;text-align:center;font-size:${(p.recipeTitle ?? recipe.title).length > 16 ? 68 : 88}px;color:${p.accent}">• Recipe: ${p.recipeTitle ?? recipe.title} •</p>
    <img class="dish" src="${pub(recipe.photo)}" style="left:70px;top:270px;width:440px;height:440px">
    <div style="position:absolute;left:570px;top:250px;right:60px">
      <p style="font-size:44px;font-weight:600;color:${p.accent}">Ingredients</p>
      ${recipe.ingredients.map((x) => `<p class="hand" style="font-size:32px;margin-top:12px;color:#f4efe8">${x}</p>`).join("")}
    </div>
    <div style="position:absolute;left:80px;right:80px;top:800px">
      <p style="font-size:44px;font-weight:600;color:${p.accent}">Method</p>
      <p style="margin-top:12px;font-size:27px;line-height:1.5;color:rgba(255,255,255,.9)">${recipe.steps.join(" ")}</p>
    </div>
  </div>`,
};

const out = path.join(ROOT, "public/products", slug, "gallery");
mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--allow-file-access-from-files"] });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 1200 });
let n = 0;
for (const [name, html] of Object.entries(slides)) {
  n += 1;
  // Served from a file so the page may load the local images.
  const tmp = path.join(os.tmpdir(), `pramukh-slide-${name}.html`);
  writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${CSS}</style>${html()}`);
  await page.goto(pathToFileURL(tmp).href, { waitUntil: "load", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  const file = path.join(out, `${String(n).padStart(2, "0")}-${name}.webp`);
  await page.screenshot({ path: file, type: "webp", quality: 86 });
  console.log("wrote", path.relative(ROOT, file));
}
await browser.close();
