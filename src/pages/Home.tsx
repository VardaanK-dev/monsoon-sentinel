import { useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, MapPin, Navigation, Loader2 } from 'lucide-react'
import { searchLocation, getCurrentPosition } from '../services/locationApi'
import type { LocationResult } from '../services/locationApi'

const RAINDROPS = 30

function RainBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: RAINDROPS }).map((_, i) => (
        <div
          key={i}
          className="absolute w-[1px] bg-gradient-to-b from-transparent via-monsoon-400/40 to-monsoon-500/20"
          style={{
            left: `${Math.random() * 100}%`,
            height: `${20 + Math.random() * 40}px`,
            animation: `rain ${0.8 + Math.random() * 1.5}s linear infinite`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: 0.3 + Math.random() * 0.4,
          }}
        />
      ))}
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<LocationResult[]>([])
  const [searching, setSearching] = useState(false)
  const [gpsLoading, setGpsLoading] = useState(false)
  const [error, setError] = useState('')
  const [showResults, setShowResults] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  const handleSearch = useCallback(async (value: string) => {
    setQuery(value)
    if (value.length < 2) {
      setResults([])
      setShowResults(false)
      return
    }
    setSearching(true)
    setError('')
    try {
      const data = await searchLocation(value)
      setResults(data)
      setShowResults(true)
    } catch {
      setError('Could not find location. Try again.')
    } finally {
      setSearching(false)
    }
  }, [])

  const selectLocation = (location: LocationResult) => {
    setShowResults(false)
    setQuery('')
    const name = encodeURIComponent(location.displayName.split(',')[0])
    navigate(`/dashboard?lat=${location.lat}&lon=${location.lon}&name=${name}`)
  }

  const handleGps = async () => {
    setGpsLoading(true)
    setError('')
    try {
      const pos = await getCurrentPosition()
      const name = encodeURIComponent('Current Location')
      navigate(`/dashboard?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&name=${name}`)
    } catch {
      setError('Could not get location. Please allow GPS access or search manually.')
    } finally {
      setGpsLoading(false)
    }
  }

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 pb-24">
      <RainBackground />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center text-center max-w-sm w-full"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-6xl mb-4"
        >
          🌧
        </motion.div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          Monsoon Sentinel
        </h1>

        <p className="text-sm sm:text-base text-slate-400 mb-8 max-w-xs">
          Smart Flood Risk Awareness for Safer Communities
        </p>

        <div ref={searchRef} className="w-full relative mb-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search city or location..."
              className="w-full bg-slate-800/90 border border-slate-700/50 rounded-xl py-3.5 pl-10 pr-4 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-monsoon-500/50 focus:border-monsoon-500/50 transition-all"
            />
            {searching && (
              <Loader2 className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-monsoon-400 animate-spin" />
            )}
          </div>

          {showResults && results.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full mt-1 w-full bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-xl z-20"
            >
              {results.map((loc) => (
                <button
                  key={`${loc.lat}-${loc.lon}`}
                  onClick={() => selectLocation(loc)}
                  className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-slate-700/50 transition-colors border-b border-slate-700/50 last:border-0 flex items-start gap-2"
                >
                  <MapPin className="h-4 w-4 text-monsoon-400 mt-0.5 shrink-0" />
                  <span className="line-clamp-2">{loc.displayName}</span>
                </button>
              ))}
            </motion.div>
          )}
        </div>

        <div className="flex items-center gap-3 w-full mb-6">
          <div className="flex-1 h-px bg-slate-700/50" />
          <span className="text-xs text-slate-500">or</span>
          <div className="flex-1 h-px bg-slate-700/50" />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGps}
          disabled={gpsLoading}
          className="w-full flex items-center justify-center gap-2 bg-monsoon-600 hover:bg-monsoon-500 text-white font-semibold py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-monsoon-600/25 disabled:opacity-60"
        >
          {gpsLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Navigation className="h-5 w-5" />
          )}
          {gpsLoading ? 'Getting location...' : 'Use My Current Location'}
        </motion.button>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-400 text-sm mt-3"
          >
            {error}
          </motion.p>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-28 left-0 right-0 text-center"
      >
        <p className="text-[10px] text-slate-600 px-4">
          Educational prototype. Not an official flood warning system.
        </p>
      </motion.div>
    </div>
  )
}
