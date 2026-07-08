import { motion } from 'framer-motion'
import { Droplets, Wind, Thermometer, CloudRain } from 'lucide-react'
import type { WeatherData } from '../services/weatherApi'
import { getWeatherEmoji } from '../services/weatherApi'

interface WeatherCardProps {
  data: WeatherData
  location: string
}

export default function WeatherCard({ data, location }: WeatherCardProps) {
  const items = [
    { label: 'Rainfall', value: `${data.rainfall} mm`, icon: CloudRain, color: 'text-blue-400' },
    { label: 'Humidity', value: `${data.humidity}%`, icon: Droplets, color: 'text-cyan-400' },
    { label: 'Wind', value: `${data.windSpeed} km/h`, icon: Wind, color: 'text-emerald-400' },
    { label: 'Temperature', value: `${data.temperature}°C`, icon: Thermometer, color: 'text-orange-400' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 p-5"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">{getWeatherEmoji(data.weatherCode)}</span>
        <div>
          <h2 className="text-lg font-semibold text-white">{location}</h2>
          <p className="text-sm text-slate-400">Current Weather</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl bg-slate-900/60 p-3 border border-slate-700/30"
          >
            <div className="flex items-center gap-2 mb-1">
              <item.icon className={`h-4 w-4 ${item.color}`} />
              <span className="text-xs text-slate-400">{item.label}</span>
            </div>
            <span className="text-lg font-bold text-white">{item.value}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
