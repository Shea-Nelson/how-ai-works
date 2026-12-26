import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { RouteFallback } from './components/RouteFallback'
import { TermProvider } from './context/TermContext'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

const Chapter1 = lazy(() => import('./pages/Chapter1').then((mod) => ({ default: mod.Chapter1 })))
const Chapter2 = lazy(() => import('./pages/Chapter2').then((mod) => ({ default: mod.Chapter2 })))
const Chapter3 = lazy(() => import('./pages/Chapter3').then((mod) => ({ default: mod.Chapter3 })))
const Chapter4 = lazy(() => import('./pages/Chapter4').then((mod) => ({ default: mod.Chapter4 })))
const Chapter5 = lazy(() => import('./pages/Chapter5').then((mod) => ({ default: mod.Chapter5 })))
const Glossary = lazy(() => import('./pages/Glossary').then((mod) => ({ default: mod.Glossary })))
const Pioneers = lazy(() => import('./pages/Pioneers').then((mod) => ({ default: mod.Pioneers })))

export default function App() {
  return (
    <TermProvider>
      <Layout>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chapter/1-origins" element={<Chapter1 />} />
            <Route path="/chapter/2-learning" element={<Chapter2 />} />
            <Route path="/chapter/3-deep-learning" element={<Chapter3 />} />
            <Route path="/chapter/4-transformer" element={<Chapter4 />} />
            <Route path="/chapter/5-modern-ai" element={<Chapter5 />} />
            <Route path="/glossary" element={<Glossary />} />
            <Route path="/pioneers" element={<Pioneers />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </TermProvider>
  )
}
