import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { AI_SLOP_BLACKLIST, flagships, presets, buildDuelPair } from "../src/aifind/aifindData.js";

const root = new URL("../src/aifind/", import.meta.url);
const files = readdirSync(root, { recursive: true, withFileTypes: true }).filter(f => f.isFile());
const internal = /内部流程|工作树|验收门禁|待上线|占位文案|系统提示词|提示词模板|开发阶段|机器人生成|(?<!\.)\bbot\b|任务指令|测试账号|独立只读复核|清零\s*P[01]|ci-ok|API[_ -]?KEY|Bearer\s+[\w.-]+/i;

test("scan all feature sources for canned language and internal copy", () => {
  assert.ok(files.some(f => f.name === "aifindData.js"));
  for (const f of files) {
    const source = readFileSync(f.parentPath + "/" + f.name, "utf8");
    assert.doesNotMatch(source, AI_SLOP_BLACKLIST, f.name);
    assert.doesNotMatch(source, internal, f.name);
    for (const line of source.split("\n")) assert.ok((line.match(/——?/g) || []).length <= 1, f.name);
  }
});

test("review paragraphs stay within one dash and contain no process notes", () => {
  const pairs = presets.map(ids => buildDuelPair(...ids.map(id => flagships.find(e => e.id === id))));
  assert.equal(flagships.length, 47);
  const paragraphs = flagships.flatMap(e => [
    e.data, e.roast, e.summary, e.quip, ...e.tags, ...(e.danmakuSeeds ?? []),
    ...(e.selfTests ?? []).flatMap(card => [card.testName, card.sampleAndEnv, card.reproNote,
      ...card.metrics.flatMap(m => [m.label, String(m.value), ...(m.detail ? [m.detail] : [])])]),
    ...e.events.flatMap(([, title, text, , meta]) => [title, text, meta.summaryRoast ?? text]),
  ]).concat(pairs.flatMap(pair => [pair.data, pair.roast]));
  for (const text of paragraphs) {
    assert.ok(text.trim());
    assert.doesNotMatch(text, AI_SLOP_BLACKLIST);
    assert.doesNotMatch(text, internal);
    for (const paragraph of text.split("\n")) assert.ok((paragraph.match(/——?/g) || []).length <= 1, paragraph);
  }
});

test("feature styles use warm paper, ink and flat colors in both themes", () => {
  const css = files.filter(f => f.name.endsWith(".css")).map(f => readFileSync(f.parentPath + "/" + f.name, "utf8")).join("\n");
  assert.match(css, /--paper:\s*#f7f2e4/i);
  assert.match(css, /:root\[data-theme="dark"\]/);
  assert.doesNotMatch(css, /gradient\s*\(|neon|#(?:0[0-9a-f]){2}2[0-9a-f]|#(?:8b5cf6|7c3aed|a855f7)|text-shadow/i);
});
