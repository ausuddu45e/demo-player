// build.js — runs on Cloudflare Pages each time the profile is saved (Build command: node build.js).
// It copies the player's name, team and photo from content/player.json into the top of index.html,
// so link previews (texts, email, Facebook, X, WhatsApp) and Google show the right player.
// No packages needed. If anything is missing it falls back to safe defaults and never fails the deploy.

const fs = require("fs");

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let D = {};
try { D = JSON.parse(fs.readFileSync("content/player.json", "utf8")); }
catch (e) { console.log("build.js: could not read content/player.json (" + e.message + ") — keeping default share tags."); process.exit(0); }

const P = D.player || {}, S = D.site || {};
const name = `${P.firstName || ""} ${P.lastName || ""}`.trim() || "Player";
const pos = P.position || "Player";
const head = [P.number ? `#${P.number}` : "", pos].filter(Boolean).join(" ");

// Full web address of the site, e.g. https://jordanreyes.s-45.ca (from the form), else Cloudflare's own address
const base = (S.url || process.env.CF_PAGES_URL || "").replace(/\/+$/, "");
const abs = p => !p ? "" : /^https?:\/\//.test(p) ? p : base ? `${base}/${String(p).replace(/^\/+/, "")}` : "";

const title = `${name} · ${head} · Recruiting Profile`;
const ogTitle = `${name} · ${head}`;
const bits = [P.gradYear && `Class of ${P.gradYear}`, pos.toLowerCase(), P.team && `for ${P.team}`].filter(Boolean).join(" ");
const desc = `${name}${bits ? ", " + bits : ""}${P.league ? ` (${P.league})` : ""}. Highlights, stats, schedule and contact.`;

// Preview picture: the "Share image" field if set, else the hero photo (JPEG/PNG — SVG does not show in previews)
const imgPath = S.shareImage || P.headshot || "";
const img = /\.(jpe?g|png|webp)$/i.test(imgPath) ? abs(imgPath) : "";

const tags = [
  `<meta name="description" content="${esc(desc)}">`,
  `<meta property="og:type" content="profile">`,
  `<meta property="og:site_name" content="Au sud du 45e">`,
  `<meta property="og:title" content="${esc(ogTitle)}">`,
  `<meta property="og:description" content="${esc(desc)}">`,
  S.url && `<meta property="og:url" content="${esc(base + "/")}">`,
  S.url && `<link rel="canonical" href="${esc(base + "/")}">`,
  img && `<meta property="og:image" content="${esc(img)}">`,
  `<meta name="twitter:card" content="${img ? "summary_large_image" : "summary"}">`,
].filter(Boolean).join("\n");

let html = fs.readFileSync("index.html", "utf8");
html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
html = html.replace(/(<!-- SHARE:START[^>]*-->)[\s\S]*?(<!-- SHARE:END -->)/, `$1\n${tags}\n$2`);
fs.writeFileSync("index.html", html);

console.log(`build.js: share tags set for ${name}${img ? " with picture " + img : " (no JPEG/PNG picture yet)"}`);
