import { useMemo, useState } from "react";
import { ArrowSquareOut, CaretDown, Check, MagnifyingGlass } from "@phosphor-icons/react";
import { buildTimelineEvents, filterTimelineEvents, SOURCE_TYPES, TIMELINE_CATEGORIES, TIMELINE_VENDORS } from "./aifindData.js";
import { Logo, SourceBadge } from "./shared.jsx";

const initialFilters = { category: "all", sourceTypes: [], vendor: "全部", query: "" };
const filterGroups = [
  ["category", "事件分类", Object.entries(TIMELINE_CATEGORIES)],
  ["sourceTypes", "信源类型（可多选）", Object.entries({ all: "全部", ...SOURCE_TYPES })],
  ["vendor", "厂商快筛", TIMELINE_VENDORS.map(name => [name, name])],
];

function Filters({ filters, update, count }) {
  const toggleSource = value => {
    if (value === "all") return update({ sourceTypes: [] });
    const list = filters.sourceTypes;
    update({ sourceTypes: list.includes(value) ? list.filter(t => t !== value) : [...list, value] });
  };
  return <div className="af-facets">
    {filterGroups.map(([key, title, options]) => <section key={key}>
      <h3>{title}</h3>
      <div>{options.map(([value, label]) => {
        const pressed = key === "sourceTypes"
          ? (value === "all" ? !filters.sourceTypes.length : filters.sourceTypes.includes(value))
          : filters[key] === value;
        return <button key={value} aria-pressed={pressed}
          onClick={() => key === "sourceTypes" ? toggleSource(value) : update({ [key]: value })}>{label}</button>;
      })}</div>
    </section>)}
    {count > 0 && <button className="af-reset" onClick={() => update(initialFilters)}>清除筛选 · {count}</button>}
  </div>;
}

function EventCard({ event, mode, dossier }) {
  const { entity, date, title, source, category, isBoomerang } = event;
  const summary = mode === "roast" ? event.summaryRoast : event.summaryData;
  return <article className={"af-event" + (isBoomerang ? " af-reversal" : "")}>
    <time dateTime={date.includes("–") ? undefined : date}>{date}</time>
    <div className="af-paper af-story">
      <Logo entity={entity} />
      <h3><button onClick={() => dossier(event.entityId)}>{title}</button></h3>
      <span className="af-kind">{TIMELINE_CATEGORIES[category] ?? (category === "product" ? "产品发布" : "关键技术")}</span>
      <div className="af-story-labels">
        <SourceBadge type={event.sourceType} />
        {entity.verdict && <span className="af-grade" title="编辑评级">{entity.tier}</span>}
      </div>
      <p title={summary}>{summary}</p>
      <a href={source.url} target="_blank" rel="noreferrer" title={source.label} aria-label={`打开来源：${source.label}`}>来源 <ArrowSquareOut size={14} /></a>
    </div>
  </article>;
}

export function AifindTimelineView({ entities, mode, mobile, dossier, openPanorama }) {
  const events = useMemo(() => buildTimelineEvents(entities), [entities]);
  const [filters, setFilters] = useState(initialFilters);
  const [newestFirst, setNewestFirst] = useState(true);
  const [milestonesOnly, setMilestonesOnly] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const visible = filterTimelineEvents(events, { ...filters, newestFirst, milestonesOnly });
  const count = Object.keys(initialFilters).filter(key => Array.isArray(filters[key]) ? filters[key].length > 0 : filters[key] !== initialFilters[key]).length;
  const months = [...new Set(events.map(event => event.ym))].slice(0, 2);
  const years = [...new Set(events.map(event => event.year))];
  const periods = [...months, ...years];
  const groups = new Map();
  for (const event of visible) {
    const key = months.includes(event.ym) ? event.ym : event.year;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(event);
  }
  function update(changes) {
    setFilters({ ...filters, ...changes });
    window.scrollTo(0, 0);
  }
  function jump(period) {
    setExpanded(false);
    const first = groups.has(period) ? period : [...groups.keys()].find(key => key.startsWith(period));
    document.getElementById(`period-${first}`).scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  const anchors = <nav className="af-periods" aria-label="时间快跳">
    {periods.map(period => {
      const total = groups.get(period)?.length ?? visible.filter(event => event.date.startsWith(period)).length;
      const label = mobile && months.includes(period) ? Number(period.slice(5)) + "月" : period;
      return <button key={period} disabled={!total} onClick={() => jump(period)} aria-label={period + "，" + total + " 条"}>
        {label}<small>{total}</small>
      </button>;
    })}
  </nav>;
  const search = <label className="af-quick-search"><MagnifyingGlass size={16} />
    <input type="search" placeholder="搜索时间线" aria-label="搜索时间线" value={filters.query} onChange={event => update({ query: event.target.value })} />
  </label>;
  const panorama = <button className="af-old-view" onClick={openPanorama}>旧版全景泳道 ↗</button>;
  const facets = <Filters {...{ filters, count, update }} />;
  const changeScope = only => {
    setMilestonesOnly(only);
    if (!only && filters.category === "milestone") update({ category: "all" });
    else window.scrollTo(0, 0);
  };
  return <main className="af af-timeline">
    {!mobile && <aside className="af-rail"><h3>时间快跳</h3>{anchors}{facets}</aside>}
    <div className="af-feed">
      <header className="af-tools" onKeyDown={event => { if (event.key === "Escape") setExpanded(false); }}>
        <div className="af-tool-row">
          <h1 className={mobile ? "sr-only" : undefined}>时间线</h1>
          <strong aria-live="polite">{visible.length} 条</strong>
          <div className="af-segment">{[true, false].map(latest => <button key={String(latest)} aria-pressed={newestFirst === latest}
            onClick={() => { setNewestFirst(latest); window.scrollTo(0, 0); }}>
            {mobile ? latest ? "倒序" : "正序" : latest ? "倒序看最新" : "正序看演进"}
          </button>)}</div>
          {mobile ? <>
            <button className="af-only" aria-pressed={milestonesOnly} onClick={() => changeScope(!milestonesOnly)}>
              <span>{milestonesOnly && <Check weight="bold" />}</span>仅看重磅
            </button>
            <button className="af-expand" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>筛选{count > 0 && <b>{count}</b>}<CaretDown /></button>
          </> : <>
            <div className="af-segment">{[true, false].map(only => <button key={String(only)} aria-pressed={milestonesOnly === only}
              onClick={() => changeScope(only)}>{only ? "精简关键帧" : "全量事件"}</button>)}</div>
            {search}{panorama}
          </>}
        </div>
        {mobile && anchors}
        {mobile && expanded && <div className="af-filter-panel af-paper">
          {search}{facets}<div>{panorama}<button className="af-solid" onClick={() => setExpanded(false)}>查看 {visible.length} 条</button></div>
        </div>}
      </header>
      {[...groups].map(([period, items]) => <section className="af-period" id={`period-${period}`} key={period}>
        <h2>{period}<small>{items.length} 条</small></h2>
        {items.map(event => <EventCard key={event.id} {...{ event, mode, dossier }} />)}
      </section>)}
      {!visible.length && <div className="af-no-events"><p>没有匹配的事件</p>
        {milestonesOnly && <button onClick={() => changeScope(false)}>查看全量事件</button>}
        <button onClick={() => update(initialFilters)}>清除筛选</button>
      </div>}
    </div>
  </main>;
}
