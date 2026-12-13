import { flagships, totalPenalty } from "./aifindData.js";

const axes = [0, 1, 2, 3, 4, 5];
function point(i, radius) {
  const angle = i * Math.PI / 3;
  return [150 + radius * Math.sin(angle), 116 - radius * Math.cos(angle)];
}

const maxCount = field => Math.max(...flagships.map(e => e[field].length));

export function AifindRadar({ entity: e }) {
  const penalty = totalPenalty(e);
  const rows = [...e.signals, ["基础分", e.baseScore, 100], ["档案分", e.score, 100],
    ["扣分", penalty, e.baseScore], ["原链数", e.sources.length, maxCount("sources"), " 条"],
    ["时间记录", e.events.length, maxCount("events"), " 条"], ["成分标签", e.tags.length, maxCount("tags"), " 个"]].slice(0, 6);
  return <section className="af-paper af-panel">
    <h2>六维记录</h2>
    <div className="af-radar">
      <svg viewBox="0 0 300 232" role="img" aria-label="六项记录按各自标尺绘制">
        {[20, 40, 60, 80].map(r => <polygon key={r} points={axes.map(i => point(i, r)).join(" ")} />)}
        {rows.map(([name], i) => {
          const [x, y] = point(i, 80);
          return <g key={name}><line x1="150" y1="116" x2={x} y2={y} />
            <text x={point(i, 111)[0]} y={point(i, 99)[1]}>{name.length > 7 ? name.slice(0, 6) + "…" : name}</text></g>;
        })}
        <polygon className="af-shape" points={rows.map(([, n, max], i) => point(i, 80 * n / max)).join(" ")} />
        {rows.map(([, n, max], i) => <circle key={i} cx={point(i, 80 * n / max)[0]} cy={point(i, 80 * n / max)[1]} r="3" />)}
      </svg>
      <div>{rows.map(([name, n, max, unit]) =>
        <div className="af-measure" key={name}><span>{name}</span><b>{unit ? n + unit : n + "/" + max}</b>
          <progress value={n} max={max} aria-label={name} /></div>)}</div>
    </div>
    <small>各轴独立，长度表示占标尺的比例，未参与加权。{e.id === "minimax-m4" && "耗时和用量上限为 200 秒、15 万 Token。"}{e.signals.length < 4 && "资料数量以全部焦点档案中的最大值为标尺。"}</small>
    <details><summary>防水分扣分审计明细　−{penalty.toFixed(1)}</summary>
      {e.penaltyReasons ? <>
        <p>{e.baseReason}</p>
        {e.penaltyReasons.map((reason, i) => <p key={reason}><b>−{e.penalties[i].toFixed(1)}</b> {reason}</p>)}
      </> : <><p>{e.risk}</p><small>仅公布合计扣分，未分配单项权重。</small></>}
    </details>
  </section>;
}
