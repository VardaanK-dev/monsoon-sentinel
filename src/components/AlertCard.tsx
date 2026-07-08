import { motion } from 'framer-motion'
import { AlertTriangle, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import type { Alert } from '../data/emergencyData'

interface AlertCardProps {
  alert: Alert
  index: number
}

const typeConfig = {
  red: { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', glow: 'shadow-red-500/20' },
  yellow: { icon: AlertCircle, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', glow: 'shadow-yellow-500/20' },
  green: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30', glow: 'shadow-green-500/20' },
}

export default function AlertCard({ alert, index }: AlertCardProps) {
  const config = typeConfig[alert.type]
  const Icon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.15 }}
      className={`rounded-xl ${config.bg} border ${config.border} p-4 shadow-lg ${config.glow}`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${config.bg}`}>
          <Icon className={`h-5 w-5 ${config.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className={`font-bold text-sm ${config.color}`}>{alert.title}</h4>
            {alert.active && (
              <span className="text-[10px] font-medium text-red-400 bg-red-500/20 px-2 py-0.5 rounded-full">
                ACTIVE
              </span>
            )}
          </div>
          <p className="text-sm text-slate-300 mb-2">{alert.message}</p>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Clock className="h-3 w-3" />
            <span>{alert.time}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
