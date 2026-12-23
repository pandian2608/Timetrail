import { useEffect, useMemo, useRef, useState } from 'react'
import { reveal } from '../utils/reveal'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Compass, MapPin } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import iconMap from '../components/iconMap'
import worldLand from '../assets/map/worldLand'
import { journeys, worldMap } from '../data'
import useLanguage from '../hooks/useLanguage'

// Map space: equirectangular degrees, x = lon + 180, y = 90 - lat (matches worldLand).
const VIEWS = {
  world: { cx: 0, cy: 12, span: 360 },
  old: { cx: 55, cy: 26, span: 150 },
  europe: { cx: 20, cy: 38, span: 56 },
}
const VIEW_KEYS = { world: 'viewWorld', old: 'viewOld', europe: 'viewEurope' }
const GRATICULE = (() => {
  let d = ''
  for (let lon = -180; lon <= 180; lon += 30) d += `M${lon + 180} 0V180`
  for (let lat = -60; lat <= 90; lat += 30) d += `M0 ${90 - lat}H360`
  return d
})()
const journeyById = Object.fromEntries(journeys.map((j) => [j.id, j]))
const periodById = Object.fromEntries(worldMap.periods.map((p) => [p.id, p]))

// Track the stage's real aspect ratio so SVG map and HTML markers stay aligned at every screen size.
function useAspect() {
  const ref = useRef(null)
  const [aspect, setAspect] = useState(3 / 2)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width && height) { setAspect(width / height); setWidth(width) }
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, aspect, width]
}

export default function WorldMap() {
  const { t, tr } = useLanguage()
  const [period, setPeriod] = useState('all')
  const [selectedId, setSelectedId] = useState('egypt')
  const [view, setView] = useState('old')
  const [stageRef, aspect, stageWidth] = useAspect()

  const visible = useMemo(
    () => worldMap.locations.filter((l) => period === 'all' || l.periods.includes(period)),
    [period],
  )
  // If the filter hides the selected civilization, fall back to the first visible one.
  const activeId = visible.some((l) => l.id === selectedId) ? selectedId : visible[0].id
  const loc = worldMap.locations.find((l) => l.id === activeId)
  const journey = journeyById[activeId]

  const v = VIEWS[view]
  const w = v.span
  const h = v.span / aspect
  const x0 = v.cx + 180 - w / 2
  const y0 = 90 - v.cy - h / 2
  const pos = (lon, lat) => ({ left: `${(((lon + 180) - x0) / w) * 100}%`, top: `${(((90 - lat) - y0) / h) * 100}%` })

  // Markers that would sit on top of each other at this zoom level are pushed apart a little (screen space),
  // so each one can be clicked. The shaded area and the real coordinates stay where they are.
  const spread = useMemo(() => {
    const pxPerDeg = stageWidth / w
    const pts = visible.map((l) => ({ id: l.id, x: (l.lon - v.cx) * pxPerDeg, y: -(l.lat - v.cy) * pxPerDeg, dx: 0, dy: 0 }))
    const MIN = 40
    for (let pass = 0; pass < 6; pass += 1) {
      for (let i = 0; i < pts.length; i += 1) {
        for (let j = i + 1; j < pts.length; j += 1) {
          const ax = pts[i].x + pts[i].dx; const ay = pts[i].y + pts[i].dy
          const bx = pts[j].x + pts[j].dx; const by = pts[j].y + pts[j].dy
          let ddx = bx - ax; let ddy = by - ay
          const dist = Math.hypot(ddx, ddy)
          if (dist >= MIN) continue
          if (dist < 0.01) { ddx = 1; ddy = 0 }
          const push = (MIN - dist) / 2 + 0.5
          const ux = ddx / (dist || 1); const uy = ddy / (dist || 1)
          pts[i].dx -= ux * push; pts[i].dy -= uy * push
          pts[j].dx += ux * push; pts[j].dy += uy * push
        }
      }
    }
    return Object.fromEntries(pts.map((p) => [p.id, [Math.round(p.dx), Math.round(p.dy)]]))
  }, [visible, stageWidth, w, v.cx, v.cy])

  const periodIds = worldMap.periods.map((p) => p.id)
  const periodIndex = periodIds.indexOf(period)
  const step = (d) => setPeriod(d < 0 ? (periodIndex <= 0 ? 'all' : periodIds[periodIndex - 1]) : periodIds[periodIndex + 1] || periodIds[periodIds.length - 1])
  const current = periodById[period]

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 ref={reveal} data-reveal>{t('worldMap.title')}</h1>
          <p ref={reveal} data-reveal data-rd style={{ '--rd': '120ms' }}>{t('worldMap.subtitle')}</p>
        </div>
      </section>

      <section className="container section wmap">
        <div className="wmap__controls">
          <div className="chips" role="group" aria-label={t('worldMap.filters')}>
            <button type="button" className={period === 'all' ? 'is-active' : ''} aria-pressed={period === 'all'} onClick={() => setPeriod('all')}>{t('worldMap.allPeriods')}</button>
            {worldMap.periods.map((p) => (
              <button key={p.id} type="button" className={period === p.id ? 'is-active' : ''} aria-pressed={period === p.id} onClick={() => setPeriod(p.id)}>{tr(p.name)}</button>
            ))}
          </div>
          <div className="chips chips--views" role="group" aria-label={t('worldMap.views')}>
            {Object.keys(VIEWS).map((k) => (
              <button key={k} type="button" className={view === k ? 'is-active' : ''} aria-pressed={view === k} onClick={() => setView(k)}>{t(`worldMap.${VIEW_KEYS[k]}`)}</button>
            ))}
          </div>
        </div>
        <p className="result-count" role="status">{t('worldMap.showing', { count: visible.length, total: worldMap.locations.length })}</p>

        <div className="wmap__layout">
          <div className="wmap__stage" ref={stageRef} role="group" aria-label={t('worldMap.mapLabel')}>
            <svg className="wmap__svg" viewBox={`${x0} ${y0} ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="wm-land" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1b2a47" /><stop offset="1" stopColor="#101a30" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="360" height="180" fill="#070c18" />
              <path className="wmap__grid" d={GRATICULE} />
              <path className="wmap__land" d={worldLand} fill="url(#wm-land)" />
              {worldMap.locations.map((l) => {
                const on = l.id === activeId
                const shown = visible.includes(l)
                return (
                  <ellipse
                    key={l.id}
                    className={`wmap__area${on ? ' is-on' : ''}${shown ? '' : ' is-off'}`}
                    cx={l.lon + 180} cy={90 - l.lat} rx={l.rx} ry={l.ry}
                  />
                )
              })}
            </svg>
            <span className="jportal wmap__pulse" key={period} aria-hidden="true" />

            {visible.map((l) => {
              const Icon = iconMap[l.icon] || MapPin
              const j = journeyById[l.id]
              const on = l.id === activeId
              return (
                <button
                  key={l.id}
                  type="button"
                  className={`wmap__marker${on ? ' is-selected' : ''}`}
                  style={{ ...pos(l.lon, l.lat), '--dx': `${spread[l.id]?.[0] || 0}px`, '--dy': `${spread[l.id]?.[1] || 0}px` }}
                  aria-pressed={on}
                  aria-label={t('worldMap.marker', { name: tr(j.name), region: tr(l.region) })}
                  onClick={() => setSelectedId(l.id)}
                >
                  <span className="wmap__dot"><Icon size={16} aria-hidden="true" /></span>
                  <span className="wmap__label" aria-hidden="true">{tr(j.name)}</span>
                </button>
              )
            })}
          </div>

          <aside className="wmap__panel" aria-label={t('worldMap.panel')} aria-live="polite" key={activeId}>
            <SmartImage imageKey={journey.image} alt={tr(journey.name)} className="wmap__image" eager />
            <div className="wmap__panelbody">
              <p className="era__kicker">{t('worldMap.panel')}</p>
              <h2>{tr(journey.name)}</h2>
              <dl className="wmap__facts">
                <dt>{t('worldMap.period')}</dt><dd>{tr(journey.range)}</dd>
                <dt>{t('worldMap.periods')}</dt><dd>{loc.periods.map((p) => tr(periodById[p].name)).join(' · ')}</dd>
                <dt>{t('worldMap.region')}</dt><dd>{tr(loc.region)}</dd>
              </dl>
              <p>{tr(journey.intro)}</p>
              <Link className="btn btn--gold btn--sm" to={`/journey?c=${journey.id}`}>
                <Compass size={18} aria-hidden="true" /> {t('worldMap.explore')}
              </Link>
            </div>
          </aside>
        </div>

        <p className="wmap__note">{t('worldMap.note')}</p>

        <h2 className="subhead">{t('worldMap.timeline')}</h2>
        <p>{t('worldMap.timelineHint')}</p>
        <ol className="jrail wmap__rail" aria-label={t('worldMap.timeline')} style={{ '--n': worldMap.periods.length, '--p': periodIndex < 0 ? 0 : periodIndex / (worldMap.periods.length - 1) }}>
          {worldMap.periods.map((p, i) => (
            <li key={p.id} className={i === periodIndex ? 'is-active' : i < periodIndex ? 'is-past' : ''}>
              <button type="button" onClick={() => setPeriod(p.id)} aria-current={i === periodIndex ? 'step' : undefined}>
                <span className="rail__dot" aria-hidden="true" />
                <span className="rail__text">
                  <span className="rail__years">{tr(p.range)}</span>
                  <span className="rail__title">{tr(p.name)}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className="wmap__step">
          <button type="button" className="btn btn--outline btn--sm" disabled={period === 'all'} onClick={() => step(-1)}>
            <ChevronLeft size={18} aria-hidden="true" /> {t('worldMap.prev')}
          </button>
          <p className="wmap__stepinfo" role="status">
            {current ? <><strong>{tr(current.name)}</strong> · {tr(current.range)}</> : t('worldMap.allSelected')}
          </p>
          <button type="button" className="btn btn--gold btn--sm" disabled={period === periodIds[periodIds.length - 1]} onClick={() => step(1)}>
            {t('worldMap.next')} <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <h2 className="subhead">{t('worldMap.list')}</h2>
        <p>{t('worldMap.listHint')}</p>
        <ul className="wmap__list">
          {visible.map((l) => {
            const j = journeyById[l.id]
            const Icon = iconMap[l.icon] || MapPin
            const on = l.id === activeId
            return (
              <li key={l.id}>
                <button type="button" className={on ? 'is-selected' : ''} aria-pressed={on} onClick={() => setSelectedId(l.id)}>
                  <span className="wmap__dot wmap__dot--sm"><Icon size={16} aria-hidden="true" /></span>
                  <span className="wmap__listtext"><strong>{tr(j.name)}</strong><span>{tr(j.range)}</span></span>
                </button>
              </li>
            )
          })}
        </ul>
        <p className="wmap__credit">{t('worldMap.credit')}</p>
      </section>
    </>
  )
}
