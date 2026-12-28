// Regenerates the résumé PDF, social preview image, and tab icons from
// src/data/portfolio.ts. Run after editing that file:
//   CHROME=/path/to/chrome npm run assets
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  about,
  certifications,
  courses,
  education,
  experience,
  languages,
  profile,
  skillGroups,
} from "../src/data/portfolio.ts";

const chrome = process.env.CHROME ?? "google-chrome";
const root = join(import.meta.dirname, "..");
const tmp = mkdtempSync(join(tmpdir(), "assets-"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const font = `font-family:"Segoe UI","Open Sans",Arial,"Liberation Sans",sans-serif`;

function render(html, args) {
  const file = join(tmp, "page.html");
  writeFileSync(file, `<!doctype html><html lang="en"><meta charset="utf-8">${html}</html>`);
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", ...args, `file://${file}`], { stdio: "ignore" });
}

const list = (items) =>
  items
    .map(
      (c) =>
        `<li>${c.verifyUrl ? `<a href="${esc(c.verifyUrl)}">${esc(c.name)}</a>` : esc(c.name)}, ${esc(c.issuer)} <span>(${esc(c.issuedLabel)}${c.expiresLabel ? `, ${esc(c.expiresLabel.toLowerCase().replace(/ (\w)/, (m) => m.toUpperCase()))}` : ""})</span></li>`,
    )
    .join("");

const resume = `<title>${esc(profile.name)} – Résumé</title><style>
@page{size:Letter;margin:.55in .65in}*{box-sizing:border-box;margin:0;padding:0}
body{${font};font-size:9.6pt;line-height:1.38;color:#201f1e}a{color:#0067b8;text-decoration:none}
h1{font-size:21pt;line-height:1.1}h2{font-size:10.5pt;text-transform:uppercase;letter-spacing:.06em;color:#0067b8;border-bottom:1px solid #c8c6c4;margin:11pt 0 5pt;padding-bottom:2pt;break-after:avoid}
.title{font-size:11.5pt;margin-top:2pt}.contact{color:#484644;margin-top:3pt}
.role{margin-bottom:7pt}.head{display:flex;justify-content:space-between;gap:12pt;break-after:avoid}.head b{font-size:10.2pt}.head span,li span,.org{color:#484644}
ul{margin:2pt 0 0 13pt}li{margin-bottom:1.5pt;break-inside:avoid}.skills p{margin-bottom:2pt}</style>
<h1>${esc(profile.name)}</h1><p class="title">SharePoint &amp; Power Platform Developer</p>
<p class="contact">${esc(profile.location)} · <a href="mailto:${profile.email}">${profile.email}</a> · <a href="${profile.linkedInUrl}">LinkedIn</a> · <a href="${profile.siteUrl}">${profile.siteUrl.replace("https://", "")}</a></p>
<h2>Summary</h2><p>${esc(about[0])} ${esc(about[2])}</p>
<h2>Experience</h2>${experience
  .flatMap((co) =>
    co.roles.map(
      (r) => `<div class="role"><div class="head"><b>${esc(r.title)}</b><span>${r.startLabel} – ${r.endLabel}</span></div>
<p class="org">${esc(co.company)}${co.location ? ` · ${esc(co.location)}` : ""}</p>
<ul>${r.contributions.map((c) => `<li>${esc(c.text)}</li>`).join("")}</ul></div>`,
    ),
  )
  .join("")}
<h2>Certifications</h2><ul>${list(certifications)}</ul>
<h2>Education</h2>${education.map((e) => `<div class="head"><b>${esc(e.degree)}</b><span>${e.startLabel} – ${e.endLabel}</span></div><p class="org">${esc(e.school)}</p>`).join("")}
<h2>Skills</h2><div class="skills">${skillGroups.map((g) => `<p><b>${esc(g.name)}:</b> ${esc(g.skills.join(", "))}</p>`).join("")}<p><b>Languages:</b> ${languages.join(", ")}</p></div>
<h2>Courses &amp; assessments</h2><ul>${list(courses)}</ul>`;
render(resume, ["--no-pdf-header-footer", `--print-to-pdf=${join(root, "public", profile.resumePath)}`]);

const photo = `data:image/jpeg;base64,${readFileSync(join(root, "public/profile.jpg")).toString("base64")}`;
render(
  `<style>*{margin:0;box-sizing:border-box}body{${font};width:1200px;height:630px;background:#f3f2f1;color:#201f1e;display:flex;align-items:center;gap:64px;padding:0 80px;border-top:14px solid #0067b8}
img{width:340px;height:340px;border-radius:50%;border:10px solid #fff;box-shadow:0 8px 30px #0003;flex-shrink:0}h1{font-size:68px;line-height:1.06;letter-spacing:-.02em}p{font-size:33px;margin-top:22px;color:#484644;line-height:1.35}.u{color:#0067b8;font-weight:600;font-size:27px}</style>
<img src="${photo}"><div><h1>${esc(profile.name)}</h1><p>SharePoint &amp; Power Platform Developer</p><p class="u">SPFx · Power Apps · Power Automate · Copilot</p></div>`,
  ["--window-size=1200,630", `--screenshot=${join(root, "public/og.png")}`],
);

for (const [size, name] of [[64, "icon.png"], [180, "apple-icon.png"]]) {
  render(
    `<style>*{margin:0}body{width:${size}px;height:${size}px;background:#0067b8;color:#fff;${font};font-weight:700;font-size:${size * 0.52}px;line-height:${size}px;text-align:center}</style>PC`,
    [`--window-size=${size},${size}`, `--screenshot=${join(root, "src/app", name)}`],
  );
}
rmSync(tmp, { recursive: true });
