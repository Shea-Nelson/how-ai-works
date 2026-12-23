import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { TermProvider } from './context/TermContext'
import { Chapter1 } from './pages/Chapter1'
import { Chapter2 } from './pages/Chapter2'
import { Chapter3 } from './pages/Chapter3'
import { Chapter4 } from './pages/Chapter4'
import { Chapter5 } from './pages/Chapter5'
import { Glossary } from './pages/Glossary'
import { Home } from './pages/Home'
import { Pioneers } from './pages/Pioneers'

export default function App() {
  return (
    <TermProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chapter/1-origins" element={<Chapter1 />} />
          <Route path="/chapter/2-learning" element={<Chapter2 />} />
          <Route path="/chapter/3-deep-learning" element={<Chapter3 />} />
          <Route path="/chapter/4-transformer" element={<Chapter4 />} />
          <Route path="/chapter/5-modern-ai" element={<Chapter5 />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/pioneers" element={<Pioneers />} />
        </Routes>
      </Layout>
    </TermProvider>
  )
}
