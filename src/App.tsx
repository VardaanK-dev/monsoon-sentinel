import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Alerts from './pages/Alerts'
import Safety from './pages/Safety'
import Sources from './pages/Sources'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-white">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/sources" element={<Sources />} />
          </Routes>
        </AnimatePresence>
        <Navbar />
      </div>
    </BrowserRouter>
  )
}
