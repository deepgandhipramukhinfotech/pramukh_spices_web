/**
 * Renders the share image (Open Graph, 1200x630 JPEG) of every page into
 * public/og/. The images are used by src/lib/seo.ts.
 *
 * Run again after adding or renaming a product, recipe or article, or after
 * changing pack artwork. Needs puppeteer-core and Google Chrome:
 *   npm i --no-save puppeteer-core
 *   node scripts/og-images/render.mjs              all pages
 *   node scripts/og-images/render.mjs products/hing   only paths starting with this
 */
import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { categories, getCategory, getProduct, products } from "../../src/data/products.ts";
import { posts, recipes } from "../../src/data/resources.ts";
import { company } from "../../src/data/site.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const only = process.argv[2] ?? "";
const pub = (p) => pathToFileURL(path.join(ROOT, "public", p)).href;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Load a site component, so the cards draw packs and rays exactly as the site does. */
const require = createRequire(import.meta.url);
async function component(file, name) {
  const source = readFileSync(path.join(ROOT, "src", file), "utf8");
  const js = ts
    .transpileModule(source, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } })
    .outputText.replace(/from "@\/(.*?)"/g, (_, p) => `from "${pathToFileURL(path.join(ROOT, "src", `${p}.ts`)).href}"`)
    .replace(/from "react\/jsx-runtime"/g, `from "${pathToFileURL(require.resolve("react/jsx-runtime")).href}"`);
  return (await import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`))[name];
}
const DrawnPack = await component("components/product/drawn-pack.tsx", "DrawnPack");
const Sunburst = await component("components/ui/sunburst.tsx", "Sunburst");

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@700&family=Oswald:wght@600;700&display=block');
:root{--font-oswald:Oswald;--font-inter:Inter;--font-deva:'Noto Sans Devanagari'}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#2b2a29}
.card{position:relative;width:1200px;height:630px;overflow:hidden;background:#fffaf6}
.fill{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.text{position:absolute;left:64px;top:52px;bottom:52px;width:620px;display:flex;flex-direction:column;align-items:flex-start}
.logo{height:112px}
.dark .logo{height:128px;padding:14px 20px;border-radius:22px;background:#fffaf6}
.body{margin:auto 0}
.eyebrow{font-size:23px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#c8161f}
h1{margin-top:14px;font-family:Fraunces,serif;font-weight:600;line-height:1.06;letter-spacing:-.01em;text-wrap:balance}
.sub{margin-top:18px;font-size:28px;line-height:1.4;color:#6f625b}
.foot{font-size:24px;font-weight:600}
.dark{color:#fff}.dark .eyebrow{color:#ffd56a}.dark .sub{color:rgba(255,255,255,.9)}
.art{position:absolute;right:0;top:0;bottom:0;width:470px;overflow:hidden}
.rays{position:absolute;left:50%;top:50%;width:1100px;height:1100px;transform:translate(-50%,-50%);opacity:.3}
.packs{position:absolute;display:flex;align-items:center;justify-content:center}
.pack{flex:none;height:100%;filter:drop-shadow(0 18px 22px rgba(40,10,5,.35))}
.pack>*{display:block;height:100%;width:auto}
.chip{position:absolute;right:16px;bottom:14px;padding:4px 10px;border-radius:7px;background:rgba(43,42,41,.7);color:#fff;font-size:15px;font-weight:500}
`;

const RED = "radial-gradient(120% 140% at 85% 0%,#f22d3a 0%,#c8161f 40%,#6e0b10 100%)";
const tinted = (c) => `radial-gradient(circle at 50% 45%,color-mix(in oklab,${c} 55%,white),${c} 75%)`;
const rays = renderToStaticMarkup(createElement(Sunburst, { color: "#fff", rays: 20, className: "rays" }));

const pack = (product, style = "") =>
  `<div class="pack" style="${style}">${
    product.images
      ? `<img src="${pub(product.images.front)}">`
      : renderToStaticMarkup(createElement(DrawnPack, { product })).replace(/href="(\/products[^"]+)"/, (_, p) => `href="${pub(p)}"`)
  }</div>`;

/** Three packs fanned out, the middle one in front. */
const fan = (slugs, style) => {
  const [a, b, c] = slugs.map(getProduct);
  return `<div class="packs" style="${style}">
    ${pack(a, "height:84%;margin-right:-70px;transform:rotate(-7deg)")}
    ${pack(b, "z-index:1")}
    ${pack(c, "height:84%;margin-left:-70px;transform:rotate(7deg)")}</div>`;
};

const text = ({ eyebrow, title, sub, foot, small }, width = 620) => {
  const size = title.length > 44 ? 50 : title.length > 30 ? 58 : title.length > 20 ? 66 : 76;
  return `<div class="text" style="width:${width}px"><img class="logo" src="${pub("brand/pramukh-logo.svg")}">
    <div class="body"><p class="eyebrow">${esc(eyebrow)}</p><h1 style="font-size:${size}px">${esc(title)}</h1>
    ${sub ? `<p class="sub"${small ? ' style="font-size:24px;white-space:nowrap"' : ""}>${esc(sub)}</p>` : ""}</div>
    ${foot ? `<p class="foot">${esc(foot)}</p>` : ""}</div>`;
};

/** White text over a photo, darkened on the text side. */
const photoCard = (photo, copy, art = "", position = "center") => `<div class="card dark">
  <img class="fill" src="${pub(photo)}" style="object-position:${position}">
  <div class="fill" style="background:linear-gradient(90deg,rgba(28,10,5,.92) 0%,rgba(28,10,5,.78) 45%,rgba(28,10,5,.08) 85%)"></div>
  ${art}${text(copy)}</div>`;

/** Dish photo on the right, fading into the dark text side, so the food stays visible. */
const recipeCard = (photo, copy, position = "center") => `<div class="card dark" style="background:#1c0a05">
  <img src="${pub(photo)}" style="position:absolute;right:0;top:0;width:740px;height:630px;object-fit:cover;object-position:${position}">
  <div style="position:absolute;right:0;top:0;width:741px;height:630px;background:linear-gradient(90deg,#1c0a05 0%,rgba(28,10,5,.72) 22%,rgba(28,10,5,0) 52%)"></div>
  ${text(copy, 540)}</div>`;

const redCard = (copy, art, width) => `<div class="card dark" style="background:${RED}">
  <div class="art" style="width:640px;overflow:visible">${rays}</div>${art}${text(copy, width)}</div>`;

const productCard = (p) => `<div class="card">
  <div class="art" style="background:${tinted(p.swatch)}">${rays}
    <div class="packs" style="inset:40px 0">${pack(p)}</div>
    ${p.images ? "" : `<span class="chip">For illustration only</span>`}
  </div>
  ${text({
    eyebrow: getCategory(p.category).name,
    title: p.name,
    small: true,
    sub: (p.claims ?? getCategory(p.category).promise).join(" · "),
    foot: `Pack sizes: ${p.sizes.length > 1 ? `${p.sizes[0]} to ${p.sizes.at(-1)}` : p.sizes[0]}`,
  })}</div>`;

/** Where the dish sits in its photo, when it is not in the middle. */
const PHOTO_POSITION = { "paneer-butter-masala": "left" };
const cards = {
  home: redCard(
    { eyebrow: `Since ${company.since} · Vadodara, India`, title: company.tagline, sub: "Ground spices, blended masalas and whole spices, exported worldwide." },
    fan(["kashmiri-chilli-powder", "turmeric-powder", "coriander-powder"], "right:36px;top:115px;height:400px;width:600px"),
    500,
  ),
  products: photoCard("images/spice-spoons.webp", {
    eyebrow: "Our products",
    title: "Spices for every Indian kitchen",
    sub: categories.map((c) => c.name).join(" · "),
    foot: `${products.length} products, 50 g to 5 kg packs`,
  }),
  about: photoCard("images/golden-spices.webp", {
    eyebrow: "About us",
    title: "Premium Indian spices from Vadodara",
    sub: "Manufacturer, exporter and supplier",
    foot: `${company.legalName} · Since ${company.since}`,
  }, "", "right"),
  contact: redCard(
    { eyebrow: "Contact us", title: "Let’s talk spices", sub: "Trade, export and private-label enquiries.", foot: `${company.phone.display}  ·  ${company.email}` },
    `<img src="${pub("images/spices-spread.webp")}" style="position:absolute;right:-50px;top:60px;width:570px;filter:drop-shadow(0 24px 26px rgba(0,0,0,.4))">`,
  ),
  resources: photoCard("images/turmeric-mound.webp", {
    eyebrow: "Recipes & Blog",
    title: "Recipes and stories from the spice box",
    sub: "Indian recipes, and guides to choosing, using and storing spices.",
  }),
  ...Object.fromEntries(products.map((p) => [`products/${p.slug}`, productCard(p)])),
  ...Object.fromEntries(
    recipes.map((r) => {
      const copy = { eyebrow: "Recipe", title: r.title, sub: r.excerpt, foot: `${r.time} · Serves ${r.serves} · ${r.level}` };
      return [`recipes/${r.slug}`, r.photo ? recipeCard(r.photo, copy, PHOTO_POSITION[r.slug]) : productCard(getProduct(r.uses[0]))];
    }),
  ),
  ...Object.fromEntries(
    posts.map((p) => {
      const copy = { eyebrow: "Spice guide", title: p.title, sub: p.excerpt, foot: p.readTime };
      const one = `<div class="packs" style="right:60px;top:90px;height:450px">${pack(getProduct(p.cover), "transform:rotate(4deg)")}</div>`;
      return [
        `blog/${p.slug}`,
        p.photo ? photoCard(p.photo, copy, one) : redCard(copy, p.covers ? fan(p.covers, "right:28px;top:145px;height:340px;width:520px") : one, 540),
      ];
    }),
  ),
};

const queue = Object.entries(cards).filter(([name]) => name.startsWith(only));
const total = queue.length;

/** Each worker has its own browser: Chrome pauses fonts and images in background tabs. */
async function worker(id) {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    args: ["--allow-file-access-from-files"],
    protocolTimeout: 30_000,
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });
  const tmp = path.join(import.meta.dirname, `.tmp-${id}.html`);
  try {
    for (let job; (job = queue.shift()); ) {
      const [name, html] = job;
      writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${CSS}</style>${html}`);
      await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
      const problem = await page.evaluate(async () => {
        await document.fonts.ready;
        if (![...document.fonts].some((f) => f.family.includes("Fraunces") && f.status === "loaded")) return "fonts did not load";
        if ([...document.images].some((i) => !i.naturalWidth)) return "an image did not load";
        await Promise.all([...document.images].map((i) => i.decode()));
        const kids = [...document.querySelector(".text").children].map((e) => e.getBoundingClientRect());
        if (kids.some((r, i) => i && r.top < kids[i - 1].bottom) || kids.at(-1).bottom > 630) return "text does not fit";
      });
      if (problem) throw new Error(`${name}: ${problem}`);
      const out = path.join(ROOT, "public/og", `${name}.jpg`);
      mkdirSync(path.dirname(out), { recursive: true });
      await page.screenshot({ path: out, type: "jpeg", quality: 84 });
      // WhatsApp can drop the preview when the image is too heavy.
      if (statSync(out).size > 300_000) console.warn(`${name}: over 300 KB`);
    }
  } finally {
    rmSync(tmp, { force: true });
    await browser.close();
  }
}

await Promise.all([1, 2, 3].map(worker));
console.log(`${total} share images written to public/og`);
