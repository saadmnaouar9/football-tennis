import { lazy, Suspense, useCallback, useState } from 'react'
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation, Link } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AcademyProvider } from './store/AcademyContext'
import SmoothScroll from './components/SmoothScroll'
import Loader from './components/Loader'
import { PublicLayout } from './components/Layout'
import { PageHero } from './components/ui'
import Home from './pages/Home'
import About from './pages/About'
import Teams from './pages/Teams'
import Players from './pages/Players'
import PlayerProfile from './pages/PlayerProfile'
import Matches from './pages/Matches'
import Training from './pages/Training'
import Coaches from './pages/Coaches'
import { News, NewsArticle } from './pages/News'
import Register from './pages/Register'
import Contact from './pages/Contact'

const Admin = lazy(() => import('./admin/Admin'))

function NotFound() {
  return <PageHero eyebrow="Error 404" title="Offside!" accent="Page not found." sub="That page isn't in the squad."><Link to="/" className="btn btn-volt">Back to home</Link></PageHero>
}

function Shell() {
  const loc = useLocation()
  if (loc.pathname.startsWith('/admin'))
    return <Suspense fallback={<div className="grid min-h-screen place-items-center display text-3xl text-volt">Loading…</div>}><Routes><Route path="/admin/*" element={<Admin />} /></Routes></Suspense>
  return (
    <PublicLayout>
      <Routes location={loc}>
        <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/teams" element={<Teams />} />
        <Route path="/players" element={<Players />} /><Route path="/players/:id" element={<PlayerProfile />} />
        <Route path="/matches" element={<Matches />} /><Route path="/training" element={<Training />} /><Route path="/coaches" element={<Coaches />} />
        <Route path="/news" element={<News />} /><Route path="/news/:id" element={<NewsArticle />} />
        <Route path="/register" element={<Register />} /><Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PublicLayout>
  )
}

const Router = import.meta.env.VITE_MEMORY ? MemoryRouter : BrowserRouter

export default function App() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])
  return (
    <AcademyProvider>
      <Router>
        <SmoothScroll>
          <AnimatePresence>{loading && <Loader key="loader" onDone={done} />}</AnimatePresence>
          {!loading && <Shell />}
        </SmoothScroll>
      </Router>
    </AcademyProvider>
  )
}
