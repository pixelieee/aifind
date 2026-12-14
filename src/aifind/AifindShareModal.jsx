import { useLayoutEffect, useRef, useState } from "react";
import { DownloadSimple, X } from "@phosphor-icons/react";
import { buildDuelPair, scoreLabel, totalPenalty } from "./aifindData.js";

const types = { file: "成分鉴定卡", event: "回旋镖证据卡", pk: "PK 对线裁决卡" };
const hasBoomerang = entity => Boolean(entity?.events?.some(([, , , , meta]) => meta?.isBoomerang));
const typeLabel = (key, entity) => (key === "event" && !hasBoomerang(entity) ? "时间线证据卡" : types[key]);
const ink = "#17191c", red = "#c83228", muted = "#625948", blue = "#2456bc";

function draw(canvas, wide, type, mode, entity, sides) {
  const { width: w, height: h } = canvas;
  const ctx = canvas.getContext("2d");
  const pad = 76, width = w - 2 * pad;
  const pair = type === "pk" && buildDuelPair(...sides);
  function box(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }
  function text(value, x, y, size, color = ink, limit = width, lines = 1, weight = 750) {
    ctx.fillStyle = color;
    ctx.font = weight + " " + size + 'px "Microsoft YaHei", sans-serif';
    const tokens = String(value).match(/[a-zA-Z0-9]+(?:[./-][a-zA-Z0-9]+)*|./gu) || [];
    const chars = tokens.flatMap(token => ctx.measureText(token).width > limit ? Array.from(token) : token);
    for (let i = 0; i < lines && chars.length; i++) {
      let line = "";
      while (chars.length && ctx.measureText(line + chars[0]).width <= limit) line += chars.shift();
      if (i === lines - 1 && chars.length) {
        while (ctx.measureText(line + "…").width > limit) line = line.slice(0, -1);
        line += "…";
      }
      ctx.fillText(line, x, y + i * size * 1.45);
    }
  }
  function drawA1Mark(x, y, size) {
    const s = size / 256;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "#b02a23";
    ctx.beginPath();
    ctx.moveTo(56, 16);
    ctx.lineTo(186, 16);
    ctx.lineTo(240, 70);
    ctx.lineTo(240, 200);
    ctx.arcTo(240, 240, 200, 240, 40);
    ctx.lineTo(56, 240);
    ctx.arcTo(16, 240, 16, 200, 40);
    ctx.lineTo(16, 56);
    ctx.arcTo(16, 16, 56, 16, 40);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#f3eee0";
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.arc(116, 118, 64, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.moveTo(162, 164);
    ctx.lineTo(202, 204);
    ctx.stroke();
    ctx.fillStyle = "#100e0d";
    ctx.beginPath();
    ctx.arc(116, 118, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  box(0, 0, w, h, "#f7f2e4");
  box(36, 36, w - 72, h - 72, "#fffdf7");
  drawA1Mark(pad, 72, 66);
  text("AIFind", pad + 82, 123, 58);
  text(typeLabel(type, entity) + " / " + (mode === "roast" ? "毒舌" : "实测"), pad, 184, 32, muted);
  ctx.save();
  ctx.translate(w - 206, 139);
  ctx.rotate(-0.11);
  ctx.strokeStyle = red;
  ctx.lineWidth = 6;
  ctx.strokeRect(-122, -45, 244, 90);
  text(pair ? "对线裁决" : type === "event" ? "证据存档" : "成分鉴定", -100, 17, 50, red);
  ctx.restore();
  box(pad, 221, width, 5, ink);
  if (pair) {
    sides.forEach((e, i) => {
      const x = pad + (wide ? i * (width / 2 + 30) : 0);
      const y = wide ? 310 : 335 + i * 360;
      const limit = wide ? width / 2 - 50 : width;
      text((i ? "红方  " : "蓝方  ") + e.name, x, y, 48, ink, limit, 2);
      text(scoreLabel(e), x, y + (wide ? 197 : 238), wide ? 117 : 135, i ? red : blue, limit);
    });
    const y = wide ? 615 : 1090;
    text(pair.winner ? pair.winner.name + " 领先 " + pair.delta.toFixed(1) + " 分" : pair.delta === 0 ? "档案分持平（0.0 分差）" : "图鉴资料对照", pad, y, 46);
    text(pair[mode], pad, y + 86, wide ? 39 : 42, ink, width, wide ? 4 : 9, 500);
  } else {
    const x = wide ? 920 : pad, limit = wide ? 758 : width;
    text(entity.name, pad, wide ? 341 : 377, wide ? 66 : 88, ink, limit, 2);
    text(scoreLabel(entity), pad, wide ? 643 : 750, wide ? 164 : 210, red, limit);
    text(entity.node ? entity.node.date : entity.tier, pad, wide ? 742 : 856, 46, muted, limit);
    if (!entity.node) text(entity.baseScore.toFixed(1) + " − " + totalPenalty(entity).toFixed(1) + " = " + scoreLabel(entity), pad, wide ? 828 : 941, 40, ink, limit);
    const right = w - pad - x;
    const start = wide ? 330 : 1070;
    if (type === "event") {
      const step = (h - 149 - start) / Math.max(3, entity.events.length);
      const size = Math.min(32, Math.floor(step / 4));
      entity.events.forEach(([date, label, detail], i) => {
        const y = start + i * step;
        text(date + "  /  " + label, x, y, size + 3, red, right);
        text(detail, x, y + size * 1.5, size, ink, right, step >= 180 ? 3 : 2, 500);
      });
      if (entity.events.length < 3) text(mode === "roast" ? entity.quip : entity.data, x, start + 450, 36, muted, right, 3);
    } else {
      text(entity.node ? "图鉴记录" : mode === "roast" ? "毒舌锐评" : "冷峻实测数据", x, start, 39, red, right);
      text(mode === "data" && entity.summary ? entity.summary : entity[mode], x, start + 93, 43, ink, right, wide ? 8 : 10, 500);
    }
  }
  box(pad, h - 149, width, 3, ink);
  text("AIFind · 2026-12-15", pad, h - 80, 32);
  text("确定性硬分 · 锐评不改分", w - pad - 365, h - 80, 31, muted, 365);
}

export function AifindShareModal({ entity, sides, mode, initial, close }) {
  const modal = useRef(null);
  const canvas = useRef(null);
  const [wide, setWide] = useState(false);
  const [type, setType] = useState(initial);
  useLayoutEffect(() => {
    const dialog = modal.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  useLayoutEffect(() => draw(canvas.current, wide, type, mode, entity, sides), [wide, type, mode, entity, sides]);
  function save() {
    const link = document.createElement("a");
    link.download = ["AIFind", entity.id, type, mode, wide ? "16x9" : "9x16"].join("-") + ".png";
    link.href = canvas.current.toDataURL("image/png");
    link.click();
  }
  return <dialog ref={modal} className="af af-modal" aria-label="分享图工坊" onCancel={close} onClick={e => { if (e.target === modal.current) close(); }}>
    <div>
      <header><h2>分享图工坊</h2><button aria-label="关闭分享" onClick={close}><X size={22} /></button></header>
      <div className="af-presets">{Object.entries(types).filter(([key]) => key !== "pk" || initial === "pk").map(([key]) =>
        <button key={key} onClick={() => setType(key)} aria-pressed={type === key}>{typeLabel(key, entity)}</button>)}</div>
      <canvas ref={canvas} width={wide ? 1920 : 1080} height={wide ? 1080 : 1920} aria-label={typeLabel(type, entity)} />
      <footer className="af-presets">{["9:16", "16:9"].map((label, i) =>
        <button key={label} aria-pressed={wide === !!i} onClick={() => setWide(!!i)}>{label}</button>)}
        <button className="af-solid" onClick={save}><DownloadSimple /> 保存 PNG</button></footer>
    </div>
  </dialog>;
}
