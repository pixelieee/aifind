import { useState } from "react";
import { Camera, Sword } from "@phosphor-icons/react";
import { bills, inferSourceType, scoreLabel, totalPenalty } from "./aifindData.js";
import { EntityPill, Logo, OpenRouterStats, Picker, RelatedEntities, Source, SourceBadge, SourceChips, useLocalVote } from "./shared.jsx";
import { AifindRadar } from "./AifindRadar.jsx";

function Reactions({ id }) {
  const [choice, vote, note] = useLocalVote("aifind:reaction:" + id, -1);
  return <section className="af-panel af-paper">
    <h2>你怎么看？ <small>{note} · 四选一</small></h2>
    <div className="af-reactions">{["😋 真香", "😤 被坑了", "🍿 坐等打脸", "🚑 建议进 ICU"].map((label, i) =>
      <button key={label} onClick={() => vote(i)} aria-pressed={choice === i}>{label} · {choice === i ? 100 : 0}%
        <progress aria-label={label} value={Number(choice === i)} max="1" /></button>)}</div>
  </section>;
}

function SelfTestSection({ cards }) {
  if (!cards?.length) return null;
  return <section className="af-self-test af-panel af-paper">
    <h2>自家实测 · 量化证据卡 <small>{cards.length} 组客观实测 · 脱敏可复现</small></h2>
    <div className="af-self-test-list">{cards.map((card, idx) => (
      <article className="af-self-test-item" key={card.testName + idx}>
        <div><b>{card.testName}</b> <time dateTime={card.date}>{card.date}</time></div>
        <p>{card.sampleAndEnv}</p>
        <dl>{card.metrics.map(({ label, value, detail }) =>
          <div key={label + value}><dt>{label}</dt><dd>{value}</dd>{detail && <dd>{detail}</dd>}</div>)}</dl>
        <p><b>复现口径　</b>{card.reproNote}</p>
      </article>
    ))}</div>
  </section>;
}

function Report({ entity: e, mode }) {
  const [selected, setSelected] = useState([]);
  const canonicalSelected = selected.map(t => inferSourceType({ sourceType: t }));
  const sources = e.sources.filter(s => !canonicalSelected.length || canonicalSelected.includes(s.sourceType));
  return <section className="af-panel af-paper">
    {mode === "data" ? <>
      <h2>{e.node ? "图鉴记录" : "数据与来源"}</h2>
      {e.openRouterStats && <OpenRouterStats stats={e.openRouterStats} />}
      <p>{e.data}</p>
      {e.bill && <table><caption>MiuLifeBench · 单轮账单</caption><tbody>{bills.map(([name, price]) =>
        <tr key={name} className={price === e.bill ? "af-highlight" : ""}><th>{name}</th><td>{price} 元</td></tr>)}</tbody></table>}
      {e.rows && !e.node && <table><tbody>{e.rows.map(([label, value]) => <tr key={label}><th>{label}</th><td>{value}</td></tr>)}</tbody></table>}
      {e.verdict && <p><b>硬证据　</b>{e.verdict.evidence}</p>}
    </> : <>
      <h2>{e.node ? "从夯到拉" : "毒舌锐评"}</h2>
      {!e.node && <strong className="af-highlight">硬分快照 · {scoreLabel(e)}（锐评不改分）</strong>}
      {e.node && !e.verdict && <small>暂未收录独立锐评</small>}
      <p>{e.roast}</p>
      {e.pr && <table><caption>公关黑话直译</caption><tbody>{e.pr.map(([term, text]) => <tr key={term}><th>{term}</th><td>{text}</td></tr>)}</tbody></table>}
      {e.verdict?.opposition && <p><b>反方　</b>{e.verdict.opposition}</p>}
      <div className="af-tags">{e.tags.map(tag => <span key={tag}>#{tag}</span>)}</div>
    </>}
    {(e.sourceTypes?.length ?? 0) > 1 && <SourceChips selected={selected} onChange={setSelected} types={e.sourceTypes} />}
    <div className="af-links">{sources.map(source => <span key={source.url}>
      <SourceBadge type={source.sourceType} /> <Source source={source} />
    </span>)}</div>
  </section>;
}

export function AifindDossierView({ entity: e, entities, byId, mode, dossier, duel, share, archive }) {
  return <main className="af af-file">
    <div className="af-filebar"><b>实体档案</b><Picker label="切换实体" entities={entities} value={e.id} onPick={dossier} /></div>
    <header className="af-paper af-profile">
      <Logo entity={e} />
      <div><h1>{e.name}</h1><EntityPill type={e.entityType} /> <b>{e.tier}</b></div>
      {!e.node && <><strong>{scoreLabel(e)}</strong>
        <div>基础分 {e.baseScore.toFixed(1)} − 扣分 {totalPenalty(e).toFixed(1)} = {scoreLabel(e)}<br /><small>算法复算，锐评不改分</small></div>
        <span className="af-stamp">{e.events?.some(([, , , , meta]) => meta?.isBoomerang) ? "啪啪打脸" : "多源实锤"}</span></>}
      <div className="af-actions"><button onClick={() => duel(e.id)}><Sword /> 拉它对线</button><button className="af-solid" onClick={() => share(e.id)}><Camera /> 9:16 出图</button></div>
      <RelatedEntities entity={e} byId={byId} dossier={dossier} />
    </header>
    {e.selfTests?.length > 0 && <SelfTestSection cards={e.selfTests} />}
    <div className="af-split">
      {e.node ? <section className="af-panel af-paper">
        <h2>全量图鉴 · {e.node.date}</h2>
        <table><tbody>{e.rows.map(([label, value]) => <tr key={label}><th>{label}</th><td>{value}</td></tr>)}</tbody></table>
        <button className="af-solid" onClick={() => archive(e.node)}>查看节点与演进链 ↗</button>
      </section> : <AifindRadar entity={e} />}
      <Report key={e.id} entity={e} mode={mode} />
    </div>
    <section className="af-paper af-panel">
      <h2>{e.node ? "来源时间线" : "回旋镖打脸时间轴"}</h2>
      <div className="af-events">{e.events.map(([date, type, text, source, meta]) =>
        <details key={date + type}><summary><time>{date}</time> {type} <SourceBadge type={meta?.sourceType ?? source.sourceType} /></summary><p>{text} <Source source={source} /></p></details>)}</div>
    </section>
    <Reactions key={e.id} id={e.id} />
  </main>;
}
