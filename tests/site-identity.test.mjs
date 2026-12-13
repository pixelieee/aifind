import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const svg = read("../public/site-mark.svg");
const html = read("../index.html");
const app = read("../src/App.jsx");
const css = read("../src/styles.css");

test("favicon, manifest, touch icon and shared header reference the A1 brand suite under the app base", () => {
  assert.match(html, /<link rel="icon" href="%BASE_URL%favicon\.ico" sizes="any"/);
  assert.match(html, /<link rel="icon" type="image\/svg\+xml" href="%BASE_URL%site-mark\.svg"/);
  assert.match(html, /<link rel="icon" type="image\/png" sizes="32x32" href="%BASE_URL%favicon-32x32\.png"/);
  assert.match(html, /<link rel="icon" type="image\/png" sizes="16x16" href="%BASE_URL%favicon-16x16\.png"/);
  assert.match(html, /<link rel="apple-touch-icon" sizes="180x180" href="%BASE_URL%apple-touch-icon\.png"/);
  assert.match(html, /<link rel="manifest" href="%BASE_URL%site\.webmanifest"/);
  assert.match(app, /<span className="brand-icon" aria-hidden="true"><img src=\{`\$\{import.meta.env.BASE_URL\}aifind-logo\.png`\} width="33" height="33" alt=""/);
  for (const asset of ["favicon.ico", "favicon-16x16.png", "favicon-32x32.png", "apple-touch-icon.png", "aifind-logo.png", "icon-192.png", "icon-512.png", "site.webmanifest"]) {
    assert.ok(existsSync(new URL("../public/" + asset, import.meta.url)), asset);
  }
  assert.doesNotMatch(app, /BookOpenText/);
  assert.match(app, />AIFind</);
  assert.match(html, /<title>AIFind · AI 实证评鉴与回旋镖档案室<\/title>/);
  assert.doesNotMatch(app, /AI Coding Evolution|AI 编程工具、模型与关键技术/);
  assert.match(html, /property="og:title" content="AIFind · AI 实证评鉴与回旋镖档案室"/);
  assert.equal(html.match(/description" content="AIFind/g).length, 2);
  assert.match(svg, /<title>AIFind<\/title>/);
  assert.match(svg, /fill="#b02a23"/);
  assert.match(svg, /viewBox="0 0 256 256"/);
});

test("the A1 vector mark carries its own vermilion, paper and ink colors without external dependencies", () => {
  assert.match(svg, /fill="#b02a23"/);
  assert.match(svg, /stroke="#f3eee0"/);
  assert.match(svg, /fill="#100e0d"/);
  assert.doesNotMatch(svg, /currentColor|<script|<image|href=|<filter|<animate/);
  assert.match(read("../public/brand/LICENSE.txt"), /Copyright \(c\) 2020 Phosphor Icons/);
});

test("header keeps fixed logo space, centered artwork and existing small-screen sizing", () => {
  assert.match(css, /\.brand-icon \{[^}]*width: 38px;[^}]*height: 38px;[^}]*flex: 0 0 38px/);
  assert.match(css, /\.brand-icon img \{[^}]*width: 100%;[^}]*height: 100%;[^}]*object-fit: contain/);
  assert.match(read("../src/theme.css"), /\.header-brand \.brand-icon \{ width: 34px; height: 34px; flex: 0 0 34px; \}/);
});
