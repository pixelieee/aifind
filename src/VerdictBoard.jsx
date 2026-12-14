import { useMemo, useState } from "react";
import { ArrowRight, ArrowSquareOut, Brain, CaretDown, CaretUp, CheckCircle, MagnifyingGlass, X } from "@phosphor-icons/react";
import { hasBrandMark } from "./brandAssets.jsx";
import { BrandMark, getDevelopmentStage } from "./nodeMeta.jsx";
import { ENTITY_TYPES } from "./aifind/aifindData.js";
import { filterRankingTrack } from "./aifind/data/ranking.js";
import { Logo, TrackTabs } from "./aifind/shared.jsx";
import { verdicts, verdictTiers } from "./verdicts.js";

function VerdictMark({ node }) {
  return hasBrandMark(node)
    ? <BrandMark node={node} />
    : <span className="verdict-research-mark" aria-hidden="true"><Brain size={23} weight="duotone" /></span>;
}

export function VerdictBoard({ ranking, nodes, selected, onSelect, onOpenLibrary }) {
  const [track, setTrack] = useState("all");
  const [query, setQuery] = useState("");
  const [collapsedTiers, setCollapsedTiers] = useState(() => new Set());
  const [mobileHeaderCollapsed, setMobileHeaderCollapsed] = useState(false);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matches = useMemo(() => ranking.filter(({ entity, review, community, evidence, opposition }) =>
    [entity.name, entity.short, entity.aliases, entity.vendor, review, community, evidence, opposition]
      .join(" ").toLocaleLowerCase().includes(normalizedQuery)), [ranking, normalizedQuery]);
  const entries = filterRankingTrack(matches, track);

  const toggleTier = (tierId) => setCollapsedTiers((current) => {
    const next = new Set(current);
    if (next.has(tierId)) next.delete(tierId);
    else next.add(tierId);
    return next;
  });

  return (
    <main className="verdict-page">
      <section className={`verdict-top-panel ${mobileHeaderCollapsed ? "collapsed" : ""}`} aria-label="锐评介绍与分类">
        <section className="verdict-hero">
          <div>
            <span className="eyebrow">{ranking.length} 条上榜 · {verdicts.length} 条编辑锐评</span>
            <h1>从夯到拉</h1>
          </div>
          <label className="verdict-search">
            <MagnifyingGlass size={19} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索产品、模型或技术" aria-label="搜索全部锐评" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="清空锐评搜索"><X size={17} /></button>}
          </label>
        </section>

        <TrackTabs className="verdict-filters" allLabel="全赛道" items={matches.map(entry => entry.entity)}
          value={track} onChange={setTrack} />
        <button type="button" className="mobile-top-panel-toggle" onClick={() => setMobileHeaderCollapsed((value) => !value)} aria-expanded={!mobileHeaderCollapsed} aria-label={mobileHeaderCollapsed ? "展开介绍与分类" : "收起介绍与分类"}>
          {mobileHeaderCollapsed ? <><span>展开介绍与分类</span><CaretDown size={15} /></> : <><span>收起</span><CaretUp size={15} /></>}
        </button>
      </section>

      <div className="verdict-board">
        {verdictTiers.map((tier) => {
          const tierEntries = entries
            .filter((entry) => entry.tier === tier.id)
            .sort((a, b) => b.date.localeCompare(a.date));
          if (!tierEntries.length) return null;
          const isCollapsed = collapsedTiers.has(tier.id);
          return (
            <section key={tier.id} className={`verdict-tier tier-${tier.id} ${isCollapsed ? "collapsed" : ""}`}>
              <header className="verdict-tier-label">
                <button type="button" onClick={() => toggleTier(tier.id)} aria-expanded={!isCollapsed} aria-label={`${isCollapsed ? "展开" : "收起"}${tier.label}档，共 ${tierEntries.length} 个节点`}>
                  <span>
                    <em className="verdict-grade">{tier.grade}</em>
                    <strong>{tier.label}</strong>
                    <small>{tierEntries.length}</small>
                  </span>
                  {isCollapsed ? <CaretDown size={15} /> : <CaretUp size={15} />}
                </button>
              </header>
              {!isCollapsed && <div className="verdict-tier-content">
                <p>{tier.description}</p>
                <div className="verdict-cards">
                  {tierEntries.map(({ entity: node, date, review, opposition, evidence, community, communitySources, source }) => (
                    <article key={node.id} className={`verdict-card ${selected?.id === node.id ? "selected" : ""}`}>
                      <button className="verdict-card-main" onClick={() => onSelect(node)} aria-pressed={selected?.id === node.id} aria-label={`${tier.label}：${node.name}。${review} 点击查看实体档案`}>
                        <span className="verdict-card-head">
                          {node.node ? <VerdictMark node={node.node} /> : <Logo entity={node} />}
                          <span><strong>{node.name}</strong><small>{ENTITY_TYPES[node.entityType]} · {node.node ? date + " · " + getDevelopmentStage(node.node).short : node.score.toFixed(1) + " 分"}</small></span>
                          {selected?.id === node.id ? <CheckCircle size={18} weight="fill" /> : <ArrowRight size={18} />}
                        </span>
                        <span className="verdict-copy">{review}</span>
                        {opposition ? <span className="verdict-opposition"><strong>反方</strong>{opposition}</span> : null}
                        <span className="verdict-proof"><strong>硬证据</strong>{evidence}</span>
                        {community ? <span className="verdict-evidence"><strong>社区风向</strong>{community}</span> : null}
                      </button>
                      <div className="verdict-links">
                        <a className="verdict-source" href={source.url} target="_blank" rel="noopener noreferrer" title={`硬证据：${evidence}`}><span>{source.label}</span><ArrowSquareOut size={15} /></a>
                        {communitySources.length > 0 && <span className="verdict-community-links" aria-label="社区样本">
                          {communitySources.map((item) => <a key={`${node.id}-${item.label}`} href={item.url} target="_blank" rel="noopener noreferrer" title={`社区样本：${item.label}`}>{item.label}</a>)}
                        </span>}
                      </div>
                    </article>
                  ))}
                </div>
              </div>}
            </section>
          );
        })}
        {!entries.length && <p className="verdict-empty">没有匹配的节点。</p>}
      </div>
      <footer className="verdict-note">
        本榜只收录完成编辑评级的 {verdicts.length} 个图鉴节点和有评分的焦点档案。同一产品合并展示，沿用编辑评级。
        其余档案按 90、85、75、65 分划档。另有 {nodes.length - verdicts.length} 个图鉴节点未评级。
        <button type="button" className="verdict-note-action" onClick={onOpenLibrary}>查看未评级节点</button>
      </footer>
    </main>
  );
}
