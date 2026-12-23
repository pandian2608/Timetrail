import { memo, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import TimePortal from './TimePortal'
import useReducedMotion from '../hooks/useReducedMotion'

// Short (≈0.8 s) portal burst played on internal navigation. It keys on pathname, so back/forward
// trigger it too, and it never plays for the first render or while the full intro is showing.
function TimeMachineTransition({ enabled = true }) {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()
  const [seenPath, setSeenPath] = useState(pathname)
  const [run, setRun] = useState(0)

  // Adjust state during render when the route changes (avoids an extra effect pass).
  if (seenPath !== pathname) {
    setSeenPath(pathname)
    if (enabled && !reduced) setRun((n) => n + 1)
  }

  useEffect(() => {
    if (!run) return undefined
    const timer = setTimeout(() => setRun(0), 850)
    return () => clearTimeout(timer)
  }, [run])

  if (!run) return null
  return (
    <div className="tm-transition" key={run} aria-hidden="true">
      <TimePortal rate={3} rings={5} showYears={false} />
    </div>
  )
}

export default memo(TimeMachineTransition)
