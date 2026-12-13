import { Camera, Swap } from "@phosphor-icons/react";
import { buildDuelPair, presets, scoreLabel } from "./aifindData.js";
import { Logo, Picker, useLocalVote } from "./shared.jsx";

function Votes({ ids }) {
  const [counts, vote, note] = useLocalVote("aifind:pk:" + [...ids].sort().join(","), {});
  const [blue, red] = ids.map(id => counts[id] || 0);
  const percent = blue + red ? Math.round(blue / (blue + red) * 100) : 50;
  const add = id => vote({ ...counts, [id]: (counts[id] || 0) + 1 });
  return <div className="af-votes">
    <button onClick={() => add(ids[0])}>站蓝方 +1</button>
    <div><b>{blue} 票 · {percent}%</b><small>{note}</small><b>{100 - percent}% · {red} 票</b>
      <div className="af-tug"><div style={{ width: percent + "%" }} /></div>
    </div>
    <button onClick={() => add(ids[1])}>站红方 +1</button>
  </div>;
}

export function AifindPkView({ entities, byId, pk, duel, dossier, mode, share }) {
  const sides = pk.map(id => byId.get(id));
  const pair = buildDuelPair(...sides);
  return <main className="af af-ring">
    <div className="af-presets"><h1>PK 对线</h1>{presets.map(ids =>
      <button key={ids.join()} aria-pressed={pk.join() === ids.join()} onClick={() => duel(...ids)}>{ids.map(id => byId.get(id).short).join(" vs ")}</button>)}</div>
    <div className="af-sides">
      {sides.map((e, i) => <section key={e.id} className="af-paper">
        <Picker label={i ? "红方" : "蓝方"} entities={entities} value={e.id} exclude={pk[1-i]} onPick={id => i ? duel(pk[0], id) : duel(id, pk[1])} />
        <button onClick={() => dossier(e.id)}><Logo entity={e} /><h2>{e.name}</h2>
          <strong>{scoreLabel(e)}</strong><span>{e.node ? e.node.date : e.tier}</span></button>
      </section>)}
      <div><b>VS</b>{pair.delta != null && <span>Δ {pair.delta.toFixed(1)}</span>}<button aria-label="交换双方" onClick={() => duel(pk[1], pk[0])}><Swap size={20} /></button></div>
    </div>
    <Votes key={[...pk].sort().join()} ids={pk} />
    <section className="af-panel af-paper">
      <h2>{pair.delta == null ? "资料对照 · 未实测项不折分" : "四项对照"}</h2>
      {pair.rows.map(([name, a, b, max]) => <div className="af-compare" key={name}>
        <b>{a ?? "未测"}</b><progress value={a ?? 0} max={max} aria-label={"蓝方" + name} />
        <span>{name}</span><progress value={b ?? 0} max={max} aria-label={"红方" + name} /><b>{b ?? "未测"}</b>
      </div>)}
    </section>
    <section className="af-panel af-paper">
      <h2>裁判判词 {pair.winner && "· " + pair.winner.name + " 领先 " + pair.delta.toFixed(1) + " 分"}</h2>
      <p>{pair[mode]}</p>
      <button className="af-solid" onClick={() => share(pk[0], "pk")}><Camera /> 生成对线分享图</button>
    </section>
  </main>;
}
