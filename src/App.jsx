import { Suspense, lazy, startTransition, useCallback, useEffect, useState } from 'react'
import useLanguage from './hooks/useLanguage'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import { setRevealLocked } from './utils/reveal'
import TimeMachineIntro from './components/TimeMachineIntro'
import TimeMachineTransition from './components/TimeMachineTransition'
import Home from './pages/Home'

// Secondary routes are code-split so the landing page and intro load a smaller bundle.
const loaders = {
  '/about': () => import('./pages/About'),
  '/timeline': () => import('./pages/Timeline'),
  '/explore': () => import('./pages/ExploreHistory'),
  '/journey': () => import('./pages/Journey'),
  '/world-map': () => import('./pages/WorldMap'),
  '/login': () => import('./pages/Login'),
  '/register': () => import('./pages/Register'),
}
const About = lazy(loaders['/about'])
const Timeline = lazy(loaders['/timeline'])
const ExploreHistory = lazy(loaders['/explore'])
const Journey = lazy(loaders['/journey'])
const WorldMap = lazy(loaders['/world-map'])
const Login = lazy(loaders['/login'])
const Register = lazy(loaders['/register'])
const NotFound = lazy(() => import('./pages/NotFound'))

const TITLE_KEYS = { '/': 'nav.home', '/about': 'nav.about', '/timeline': 'nav.timeline', '/explore': 'nav.explore', '/journey': 'nav.journey', '/world-map': 'nav.worldMap', '/login': 'nav.login', '/register': 'nav.register' }

export default function App() {
  // Component state starts fresh on every load/reload and on direct URL access,
  // so the full intro always plays then; client-side navigation never remounts App.
  const [introDone, setIntroDone] = useState(false)
  const finishIntro = useCallback(() => setIntroDone(true), [])
  const { pathname } = useLocation()
  const { t } = useLanguage()
  // The page behind the intro is mounted a moment after the intro's first frame, as a low-priority
  // transition. Rendering it in the same commit froze the intro's first frames while React built the page.
  const [siteReady, setSiteReady] = useState(false)
  useEffect(() => {
    loaders[pathname]?.() // start fetching the route's chunk now, so it is ready when the portal opens
    const id = setTimeout(() => startTransition(() => setSiteReady(true)), 400)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Translated per-route document title (announced by screen readers on navigation).
  useEffect(() => {
    const key = TITLE_KEYS[pathname]
    document.title = key ? `${t(key)} – TimeTrail` : `${t('notFound.title')} – TimeTrail`
  }, [pathname, t])

  useEffect(() => {
    document.body.classList.toggle('is-intro', !introDone)
    setRevealLocked(!introDone)
    // the intro's Skip button held focus; hand it to the page so Tab continues from the top of the content
    if (introDone) document.getElementById('main')?.focus({ preventScroll: true })
    return () => document.body.classList.remove('is-intro')
  }, [introDone])

  return (
    <>
      {(siteReady || introDone) && (
      <div className="site" inert={!introDone ? true : undefined} aria-hidden={!introDone ? true : undefined}>
        <a className="skip-link" href="#main">{t('a11y.skipToContent')}</a>
        <ScrollToTop />
        <Navbar />
        <main id="main" tabIndex={-1} key={pathname} className="page page--enter">
          <Suspense fallback={<div className="route-loading" role="status" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/explore" element={<ExploreHistory />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/world-map" element={<WorldMap />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
      )}
      <TimeMachineTransition enabled={introDone} />
      {!introDone && <TimeMachineIntro onDone={finishIntro} />}
    </>
  )
}
