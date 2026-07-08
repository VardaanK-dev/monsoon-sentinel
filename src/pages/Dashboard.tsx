import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Loader2, AlertTriangle, MapPin } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import WeatherCard from '../components/WeatherCard'
import RiskCard from '../components/RiskCard'
import { fetchWeatherData } from '../services/weatherApi'
import { calculateFloodRisk } from '../utils/floodRiskCalculator'
import type { WeatherData } from '../services/weatherApi'

interface LocationState {
  lat: number
  lon: number
  name: string
}

const chartData = [
  { hour: '00', mm: 2 }, { hour: '03', mm: 5 }, { hour: '06', mm: 12 },
  { hour: '09', mm: 18 }, { hour: '12', mm: 22 }, { hour: '15', mm: 15 },
  { hour: '18', mm: 8 }, { hour: '21', mm: 3 },
]

export default function Dashboard() {
  const location = useLocation()
  const state = location.state as LocationState | null
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!state) {
      setError('No location selected. Go back and search for a location.')
      setLoading(false)
      return
    }

    const load = async () => {
      try {
        const data = await fetchWeatherData(state.lat, state.lon)
        setWeather(data)
      } catch {
        setError('Could not fetch weather data. Using simulated data for demonstration.')
        setWeather({
          temperature: 28,
          humidity: 82,
          windSpeed: 16,
          rainfall: 65,
          weatherCode: 61,
        })
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [state])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pb-24">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-monsoon-400 mx-auto mb-3" />
          <p className="text-sm text-slate-400">Fetching weather data...</p>
        </div>
      </div>
    )
  }

  if (!weather) {
    return (
      <div className="flex items-center justify-center min-h-screen pb-24 px-4">
        <div className="text-center">
          <AlertTriangle className="h-8 w-8 text-red-400 mx-auto mb-3" />
          <p className="text-sm text-red-400">{error}</p>
        </div>
      </div>
    )
  }

  const risk = calculateFloodRisk(weather.rainfall, weather.humidity, weather.windSpeed)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-24 px-4 pt-4 max-w-lg mx-auto space-y-4"
    >
      <div className="flex items-center gap-2 mb-1">
        <MapPin className="h-4 w-4 text-monsoon-400" />
        <span className="text-sm text-slate-400 truncate">
          {state?.name || 'Unknown Location'}
        </span>
      </div>

      <WeatherCard data={weather} location={state?.name || 'Unknown'} />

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
