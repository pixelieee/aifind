import test from "node:test";
import assert from "node:assert/strict";
import { flagships, SOURCE_TYPES, headlines, comments } from "../src/aifind/aifindData.js";

const retained = ["minimax-m4", "kimi-3-1-pro", "happywan"];
const links = e => [...e.sources, ...e.events.map(event => event[3])];
const added = flagships.filter(e => !retained.includes(e.id));

test("24 dossiers keep distinct evidence, without padding single-platform records", () => {
  assert.equal(flagships.length, 24);
  assert.equal(added.length, 21);
  assert.equal(added.flatMap(e => e.sources).length, 91);
  assert.deepEqual(flagships.slice(0, 2).map(e => e.id), ["gemini-4", "xiaomi-mimo"]);
  for (const e of flagships) {
    const kinds = new Set(e.sources.map(s => s.sourceType));
    const single = ["deepseek-harness", "doubao-seed"].includes(e.id);
    const dual = ["trae-ide", "cognition-devin", "google-antigravity"].includes(e.id);
    assert.ok(kinds.size >= (single ? 1 : dual ? 2 : 3), e.id);
    assert.deepEqual(e.sourceTypes, [...kinds], e.id);
    assert.equal(new Set(e.sources.map(s => s.url)).size, e.sources.length, e.id);
    assert.ok(e.events.length, e.id);
  }
  for (const e of added) {
    assert.equal(e.danmakuSeeds.length, 4, e.id);
    assert.equal(e.penaltyReasons.length, e.penalties.length, e.id);
    assert.ok(e.baseReason && e.data && e.roast && e.quip && e.tags.length, e.id);
  }
});

test("only the three retained dossiers cite funeralai, including timeline evidence", () => {
  const citing = flagships.filter(e => links(e).some(s => new URL(s.url).hostname === "funeralai.substack.com"));
  assert.ok(citing.length / flagships.length <= 0.20);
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
  assert.equal(new Set(headlines.map(h => h.id)).size, 6);
  assert.ok(headlines.every(h => flagships.some(e => e.id === h.id)));
  const picks = comments.filter(([, url]) => url.startsWith("?"));
  assert.ok(picks.length >= 8 && picks.length <= 10);
  const vendors = picks.map(([text, url]) => {
    const e = added.find(e => e.id === new URLSearchParams(url).get("entity"));
    assert.ok(e.danmakuSeeds.includes(text), e.id);
    return e.vendor;
  });
  assert.equal(new Set(vendors).size, picks.length);
});
test("supplemental evidence retains its assigned badge even on shared hosts", () => {
  for (const [id, required] of [
    ["minimax-m4", [
      ["benchmark", "github.com/js8544/miu-life-bench-lite"],
      ["x_pulse", "x.com/KernelAILab/status/2131937980059378146"],
      ["official", "www.minimax.io/news"],
      ["github", "github.com/MiniMax-AI"],
    ]],
    ["kimi-3-1-pro", [
      ["official", "www.kimi.com/blog/kimi-k3"],
      ["official", "www.kimi.ai/blog/kimi-k3-1-pro"],
      ["huggingface", "huggingface.co/moonshotai/Kimi-K3"],
      ["hn_reddit", "news.ycombinator.com/item?id=48935342"],
      ["github", "github.com/MoonshotAI/kimi-cli"],
    ]],
    ["deepseek-v4", [["openrouter", "openrouter.ai/deepseek/deepseek-v4-pro-0813"]]],
    ["happywan", [["github", "github.com/Wan-Video/Wan2.1"], ["official", "wan.video/"]]],
  ]) {
    const { sources } = flagships.find(e => e.id === id);
    for (const [type, path] of required) {
      assert.equal(sources.find(s => s.url === "https://" + path)?.sourceType, type, id + " " + path);
    }
  }
});

