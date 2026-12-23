import { memo, useEffect, useMemo, useState } from 'react'
import { FastForward } from 'lucide-react'
import TimePortal from './TimePortal'
import useReducedMotion from '../hooks/useReducedMotion'
import useLanguage from '../hooks/useLanguage'

const ERA_COUNT = 6
const RING_YEARS = ['-3000', '-776', '-27', '476', '1066', '1453', '1776', '1969']

// Phase timeline in milliseconds (total ≈ 4.6 s).
const PHASES = [
  ['clock', 0],
  ['activate', 700],
  ['portal', 2400],
  ['tunnel', 3100],
  ['arrive', 3800],
]
const DURATION = 4700
const ERA_START = 750
const ERA_STEP = 560

// Fewer particles and rings on small or low-powered devices.
const isLite = () => typeof window !== 'undefined' && (window.innerWidth < 640 || (navigator.hardwareConcurrency || 8) <= 4)

// Portal aperture radius (px) and the scale that makes it cover the whole viewport. Both are computed once
// and handed to CSS, so the opening/expansion is a pure transform animation (no per-frame style or layout work).
function portalGeometry() {
  const w = window.innerWidth
  const h = window.innerHeight
  const vmin = Math.min(w, h)
  const radius = w <= 640 ? Math.min(0.42 * vmin, 220) : Math.min(0.34 * vmin, 250)
  return { radius, expand: (Math.hypot(w, h) / 2 / radius) * 1.06 }
}

// Particles are drawn as a few radial-gradient dots per layer (not one element each): the intro then
// animates 3 layers instead of dozens of separate elements, which keeps per-frame animation work small.
const PARTICLE_LAYERS = 3
function makeParticles(perLayer) {
  let seed = 7
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
  return Array.from({ length: PARTICLE_LAYERS }, (_, layer) => {
    const dots = Array.from({ length: perLayer }, (_, i) => {
      const size = Math.round(5 + rand() * 9)
      const colour = (i + layer) % 2 ? 'var(--tt-gold)' : 'var(--tt-electric)'
      return `radial-gradient(circle, ${colour} 0 22%, transparent 68%) ${(rand() * 100).toFixed(1)}% ${(rand() * 100).toFixed(1)}% / ${size}px ${size}px no-repeat`
    })
    return { id: layer, background: dots.join(','), duration: 7 + layer * 2.5, delay: -layer * 2.2 }
  })
}

// The era label changes every ~0.5 s. Keeping that state in its own tiny component means each change
// re-renders a couple of spans instead of the whole intro tree (clock SVGs, particles, portal).
const EraTicker = memo(function EraTicker({ eras }) {
  const [index, setIndex] = useState(-1)
  useEffect(() => {
    const timers = Array.from({ length: ERA_COUNT }, (_, i) => setTimeout(() => setIndex(i), ERA_START + i * ERA_STEP))
    return () => timers.forEach(clearTimeout)
  }, [])
  const era = eras[Math.max(index, 0)]
  return (
    <div className="tm-era" key={era.year}>
      <span className="tm-era__year">{index >= 0 ? era.year : ''}</span>
      <span className="tm-era__label">{index >= 0 ? era.label : ''}</span>
    </div>
  )
})

export default function TimeMachineIntro({ onDone }) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState('clock')
  const geometry = useMemo(() => portalGeometry(), [])
  const particles = useMemo(
    () => makeParticles(isLite() ? 4 : 9),
    [],
  )

  useEffect(() => {
    const timers = []
    if (reduced) {
      timers.push(setTimeout(onDone, 900))
      return () => timers.forEach(clearTimeout)
    }
    PHASES.forEach(([name, at]) => timers.push(setTimeout(() => setPhase(name), at)))
    timers.push(setTimeout(onDone, DURATION))
    return () => timers.forEach(clearTimeout)
  }, [reduced, onDone])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onDone()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onDone])

  const eras = t('intro.eras')
  const statusText = phase === 'arrive' ? t('intro.arriving') : t('intro.activating')

  if (reduced) {
    return (
      <div className="tm-intro tm-intro--reduced" role="dialog" aria-label={t('intro.label')}>
        <p className="tm-reduced__brand">Time<b>Trail</b></p>
        <button type="button" className="tm-skip" onClick={onDone} autoFocus>
          {t('intro.skip')}
        </button>
      </div>
    )
  }

  return (
    <div
      className="tm-intro"
      data-phase={phase}
      role="dialog"
      aria-label={t('intro.label')}
      style={{ '--hole-size': `${geometry.radius.toFixed(1)}px`, '--expand': geometry.expand.toFixed(3) }}
    >
      <div className="tm-dark" />

      <div className="tm-particles" aria-hidden="true">
        {particles.map((p) => (
          <i key={p.id} style={{ background: p.background, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }} />
        ))}
      </div>

      <div className="tm-disc" aria-hidden="true">
        <TimePortal live={phase !== 'clock' && phase !== 'activate'} rate={phase === 'tunnel' || phase === 'arrive' ? 2.6 : 1} rings={isLite() ? 5 : 8} />
      </div>
      <div className="tm-hole-ring" aria-hidden="true" />

      <div className="tm-stage" aria-hidden="true">
        <div className={`tm-clock${phase === 'clock' ? '' : ' is-live'}`}>
          <div className="tm-clock__glow" />
          <svg className="tm-layer" viewBox="-110 -110 220 220">
            <circle className="tm-clock__face" r="82" />
            <circle r="82" fill="none" stroke="var(--tt-gold)" strokeWidth="2" />
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} x1="0" y1="-72" x2="0" y2={i % 3 === 0 ? -62 : -67} transform={`rotate(${i * 30})`} stroke="var(--tt-gold)" strokeWidth={i % 3 === 0 ? 2.4 : 1.2} />
            ))}
          </svg>
          {/* Each moving part is its own small SVG so the browser can rotate it on the compositor. */}
          <svg className="tm-layer tm-spin tm-spin--outer" viewBox="-110 -110 220 220">
            <circle r="104" fill="none" stroke="var(--tt-gold)" strokeWidth="1.4" strokeDasharray="2 7" />
            <circle r="98" fill="none" stroke="var(--tt-electric)" strokeWidth=".8" strokeDasharray="30 12" />
          </svg>
          <svg className="tm-layer tm-spin tm-spin--mid" viewBox="-110 -110 220 220">
            <circle r="92" fill="none" stroke="var(--tt-electric)" strokeWidth="1.2" strokeDasharray="60 20 6 20" />
          </svg>
          <svg className="tm-layer tm-spin tm-spin--inner" viewBox="-110 -110 220 220">
            <circle r="86" fill="none" stroke="var(--tt-gold)" strokeWidth="1" strokeDasharray="14 10" />
          </svg>
          <svg className="tm-layer tm-spin tm-spin--hour" viewBox="-110 -110 220 220"><line y2="-34" stroke="var(--tt-gold)" strokeWidth="4" strokeLinecap="round" /></svg>
          <svg className="tm-layer tm-spin tm-spin--minute" viewBox="-110 -110 220 220"><line y2="-52" stroke="var(--tt-text)" strokeWidth="2.6" strokeLinecap="round" /></svg>
          <svg className="tm-layer tm-spin tm-spin--second" viewBox="-110 -110 220 220"><line y2="-60" y1="10" stroke="var(--tt-electric)" strokeWidth="1.4" strokeLinecap="round" /></svg>
          <svg className="tm-layer" viewBox="-110 -110 220 220"><circle r="4.5" fill="var(--tt-gold)" /></svg>
          <div className="tm-clock__years">
            {RING_YEARS.map((y, i) => (
              <span key={y} style={{ '--a': `${i * 45}deg`, '--d': `${(i * 0.32).toFixed(2)}s` }}>{y}</span>
            ))}
          </div>
        </div>

        <EraTicker eras={eras} />
      </div>

      <p className="sr-only" role="status">{statusText}</p>
      <button type="button" className="tm-skip" onClick={onDone} autoFocus>
        {t('intro.skip')} <FastForward size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
