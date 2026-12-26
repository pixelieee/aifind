import test from "node:test";
import assert from "node:assert/strict";
import { flagships, SOURCE_TYPES, headlines, comments } from "../src/aifind/aifindData.js";

const retained = ["minimax-m4", "kimi-k3", "wan-video"];
const links = e => [...e.sources, ...e.events.map(event => event[3])];

test("47 dossiers cover all 9 source types with distinct verified evidence", () => {
  assert.equal(flagships.length, 47);
  assert.equal(flagships.flatMap(e => e.sources).length, 242);
  assert.deepEqual(flagships.slice(0, 5).map(e => e.id), ["claude-5-6", "deepseek-v4-1-flash-1214", "gpt-6-3-astra", "gemini-4", "mimo-v2-6"]);
  const allTypes = new Set(flagships.flatMap(e => e.sourceTypes));
  assert.deepEqual([...allTypes].sort(), Object.keys(SOURCE_TYPES).sort());
  for (const e of flagships) {
    const kinds = new Set(e.sources.map(s => s.sourceType));
    assert.ok(kinds.size >= 2, e.id);
    assert.deepEqual(e.sourceTypes, [...kinds], e.id);
    assert.equal(new Set(e.sources.map(s => s.url)).size, e.sources.length, e.id);
    assert.ok(e.events.length, e.id);
    assert.ok(e.danmakuSeeds?.length >= 2, e.id);
    assert.equal(e.penaltyReasons.length, e.penalties.length, e.id);
    assert.ok(e.baseReason && e.data && e.roast && e.quip && e.tags.length, e.id);
  }
});

test("single-blogger funeralai share stays strictly below 10%", () => {
  const citing = flagships.filter(e => links(e).some(s => new URL(s.url).hostname === "funeralai.substack.com"));
  assert.ok(citing.length / flagships.length <= 0.10);
  assert.deepEqual(citing.map(e => e.id).sort(), [...retained].sort());
});

test("all evidence and timeline records have a named public HTTPS source and a known badge", () => {
  for (const e of flagships) for (const source of links(e)) {
    const { url, label, sourceType } = source;
    assert.ok(label && Object.hasOwn(SOURCE_TYPES, sourceType), e.id);
    assert.match(url, /^https:\/\/[^/]/, e.id);
    assert.doesNotMatch(decodeURIComponent(url), /vertexaisearch\.cloud\.google\.com|file:|\\|\b[a-z]:[\\/]|\/(?:Users|home|tmp)\//i, e.id);
    const { hostname, username, password } = new URL(url);
    assert.match(hostname, /\.[a-z]{2,}$/i);
    assert.doesNotMatch(hostname, /(?:^|\.)(localhost|local)$/i);
    assert.equal(username + password, "");
    if (sourceType === "self_test" && hostname === "pixelieee.github.io") {
      assert.match(url, /view=dossier&entity=/, e.id);
    }
  }
});

test("headlines and selected comments open their dossiers", () => {
  assert.equal(new Set(headlines.map(h => h.id)).size, 7);
  assert.equal(headlines[0].id, "claude-5-6");
  assert.ok(headlines.every(h => flagships.some(e => e.id === h.id)));
  const picks = comments.filter(([, url]) => url.startsWith("?"));
  assert.ok(picks.length >= 8 && picks.length <= 10);
  const vendors = picks.map(([text, url]) => {
    const e = flagships.find(item => item.id === new URLSearchParams(url).get("entity"));
    assert.ok(e.danmakuSeeds.includes(text), e.id);
    return e.vendor;
  });
  assert.equal(new Set(vendors).size, picks.length);
});

test("openrouter, huggingface, x_pulse and benchmark badges retain exact host assignments", () => {
  assert.ok(flagships.find(e => e.id === "gpt-6-3-astra").sourceTypes.includes("openrouter"));
  assert.ok(flagships.find(e => e.id === "gpt-6-3-astra").sourceTypes.includes("x_pulse"));
  assert.ok(flagships.find(e => e.id === "mimo-v2-6").sourceTypes.includes("huggingface"));
  assert.ok(flagships.find(e => e.id === "minimax-m4").sources.some(s => s.sourceType === "benchmark" && s.url.includes("miu-life-bench")));
  assert.ok(flagships.find(e => e.id === "deepseek-v4").sources.some(s => s.sourceType === "openrouter"));
  const ds1214 = flagships.find(e => e.id === "deepseek-v4-1-flash-1214");
  assert.equal(ds1214.sources.length, 11);
  assert.deepEqual(ds1214.sourceTypes, ["official", "huggingface", "openrouter", "x_pulse", "github", "benchmark", "hn_reddit"]);
  assert.equal(ds1214.selfTests.length, 0);
});
