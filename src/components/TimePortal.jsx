import { memo, useEffect, useMemo, useRef } from 'react'

const TUNNEL_YEARS = ['-2500', '100', '1200', '1500', '1800', '2000']

// Reusable time-warp tunnel: concentric rings, spokes and orbiting particles.
// Pure CSS animation on transform/opacity. `rate` speeds the whole tunnel up by changing the playback
// rate of the running animations, so the motion accelerates continuously instead of restarting
// (changing animation-duration mid-flight makes every ring jump).
function TimePortal({ rate = 1, rings = 7, showYears = true, live = true }) {
  const ref = useRef(null)
  const ringList = useMemo(() => Array.from({ length: rings }, (_, i) => i), [rings])

  useEffect(() => {
    const el = ref.current
    if (!el || !el.getAnimations) return undefined
    const apply = (r) => el.getAnimations({ subtree: true }).forEach((a) => a.updatePlaybackRate(r))
    // Ramp in three short steps so the acceleration is felt as a surge, not a snap.
    const timers = [0.4, 0.75, 1].map((k, i) => setTimeout(() => apply(1 + (rate - 1) * k), i * 80))
    return () => timers.forEach(clearTimeout)
  }, [rate])

  return (
    <div className={`portal${live ? '' : ' portal--hold'}`} ref={ref} aria-hidden="true">
      <div className="portal__glow" />
      <div className="portal__spokes" />
      {ringList.map((i) => (
        <span
          key={i}
          className={`portal__ring ${i % 2 ? 'portal__ring--gold' : 'portal__ring--blue'}`}
          style={{ '--i': i, '--n': rings }}
        />
      ))}
      {showYears &&
        TUNNEL_YEARS.map((y, i) => (
          <span key={y} className="portal__year" style={{ '--i': i, '--a': `${i * 60}deg` }}>
            <i>{y}</i>
          </span>
        ))}
      <svg className="portal__orbit" viewBox="-50 -50 100 100">
        <circle r="46" fill="none" stroke="var(--tt-electric)" strokeWidth=".4" strokeDasharray="1 3" />
        <circle r="38" fill="none" stroke="var(--tt-gold)" strokeWidth=".5" strokeDasharray="6 4" />
        <circle r="30" fill="none" stroke="var(--tt-electric)" strokeWidth=".3" strokeDasharray="2 6" />
      </svg>
      <div className="portal__core" />
    </div>
  )
}

export default memo(TimePortal)
