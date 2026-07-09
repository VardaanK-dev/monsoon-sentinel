import { useState, useEffect, useCallback } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Loader2, AlertTriangle, MapPin, RefreshCw, ArrowLeft } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import WeatherCard from '../components/WeatherCard'
import RiskCard from '../components/RiskCard'
import { fetchWeatherData } from '../services/weatherApi'
import { calculateFloodRisk } from '../utils/floodRiskCalculator'
import type { WeatherData } from '../services/weatherApi'

const fallbackChartData = [
  { hour: '00', mm: 0 }, { hour: '03', mm: 0 }, { hour: '06', mm: 0 },
  { hour: '09', mm: 0 }, { hour: '12', mm: 0 }, { hour: '15', mm: 0 },
  { hour: '18', mm: 0 }, { hour: '21', mm: 0 },
]

export default function Dashboard() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const lat = parseFloat(searchParams.get('lat') || '')
  const lon = parseFloat(searchParams.get('lon') || '')
  const name = decodeURIComponent(searchParams.get('name') || '')

  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [fetching, setFetching] = useState(false)
  const [error, setError] = useState('')

  const hasValidCoords = !isNaN(lat) && !isNaN(lon) && lat !== 0 && lon !== 0

  const load = useCallback(async () => {
    setFetching(true)
    setError('')
    try {
      const data = await fetchWeatherData(lat, lon)
      setWeather(data)
      setLoading(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not fetch weather data. Check your connection and try again.')
    } finally {
      setFetching(false)
      setLoading(false)
    }
  }, [lat, lon])

  useEffect(() => {
    if (!hasValidCoords) {
      setError('No location selected.')
      setLoading(false)
      return
    }
    load()
  }, [hasValidCoords, load])

  if (!hasValidCoords) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pb-24 px-4">
        <div className="text-center">
          <MapPin className="h-10 w-10 text-slate-600 mx-auto mb-4" />
          <p className="text-base text-slate-400 mb-2">{error}</p>
          <p className="text-sm text-slate-500 mb-6">Search for a location from the home screen.</p>
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 bg-monsoon-600 hover:bg-monsoon-500 text-white font-medium py-2.5 px-5 rounded-xl transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pb-24">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-monsoon-400 mx-auto mb-3" />
          <p className="text-sm text-slate-400">Fetching weather data for {name}...</p>
        </div>
      </div>
    )
  }

  if (error || !weather) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pb-24 px-4">
        <div className="text-center max-w-sm">
          <AlertTriangle className="h-10 w-10 text-red-400 mx-auto mb-3" />
          <p className="text-sm text-red-400 mb-2">{error || 'Failed to load weather data.'}</p>
          <p className="text-xs text-slate-500 mb-6">The weather API may be temporarily unavailable.</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium py-2.5 px-4 rounded-xl transition-all border border-slate-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </button>
            <button
              onClick={load}
              disabled={fetching}
              className="inline-flex items-center gap-2 bg-monsoon-600 hover:bg-monsoon-500 text-white font-medium py-2.5 px-4 rounded-xl transition-all disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${fetching ? 'animate-spin' : ''}`} />
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  const risk = calculateFloodRisk(weather.rainfall, weather.humidity, weather.windSpeed)
  const chartData = weather.hourlyRainfall ?? fallbackChartData

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-24 px-4 pt-4 max-w-lg mx-auto space-y-4"
    >
      <div className="flex items-center gap-2 mb-1">
        <MapPin className="h-4 w-4 text-monsoon-400" />
        <span className="text-sm text-slate-400 truncate">{name}</span>
      </div>

      <WeatherCard data={weather} location={name} />

      <RiskCard risk={risk} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 p-5"
      >
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Rainfall Forecast (24h)
        </h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="hour" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 11 }} unit="mm" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
                labelStyle={{ color: '#94a3b8' }}
              />
              <Line
                type="monotone"
                dataKey="mm"
                stroke="#6366f1"
                strokeWidth={2}
                dot={{ fill: '#6366f1', r: 3 }}
                activeDot={{ r: 5, fill: '#818cf8' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </motion.div>
  )
}
