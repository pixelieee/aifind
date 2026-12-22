import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { decodeRoute, encodeRoute, views } from "../src/aifind/urlState.js";

const app = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
const board = readFileSync(new URL("../src/VerdictBoard.jsx", import.meta.url), "utf8");

test("view and selected node are addressable through the URL", () => {
  const ids = new Map([["node-001", { node: true }]]);
  assert.equal(decodeRoute("", ids).view, "aifind");
  assert.equal(decodeRoute("?view=nope", ids).view, "aifind");
  assert.equal(decodeRoute("?node=node-001", ids).view, "index");
  assert.deepEqual(Object.entries(views), [
    ["aifind", "发现广场"], ["timeline", "时间线"], ["tree", "演进树"], ["dossier", "实体档案"],
    ["pk", "PK 对线"], ["verdict", "从夯到拉"], ["index", "全量图鉴"],
  ]);
  for (const view of [...Object.keys(views), "panorama"]) {
    const state = decodeRoute("?view=" + view + "&node=node-001", ids);
    assert.equal(state.view, view);
    assert.equal(state.nodeId, "node-001");
    assert.deepEqual(decodeRoute(encodeRoute(state), ids), state);
  }
  assert.match(app, /nodeId: selected\?\.id/);
  assert.match(app, /history\.pushState/);
  assert.match(app, /history\.replaceState/);
  assert.match(app, /addEventListener\("popstate"/);
});

test("the library first screen states what this atlas is", () => {
  assert.match(app, /library-lede/);
  assert.match(app, /条锐评/);
  assert.match(app, /私人判决/);
});

test("verdict cards show the hard evidence instead of hiding it in a tooltip", () => {
  assert.match(board, /verdict-proof/);
  assert.match(board, /硬证据/);
});

test("counterpoints render on their own line", () => {
  assert.match(board, /verdict-opposition/);
  assert.match(board, /opposition/);
});
