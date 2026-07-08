import { motion } from 'framer-motion'
import type { RiskResult } from '../utils/floodRiskCalculator'

interface RiskCardProps {
  risk: RiskResult
}

export default function RiskCard({ risk }: RiskCardProps) {
  const circumference = 2 * Math.PI * 54
  const offset = circumference - (risk.score / 100) * circumference

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-2xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 p-5"
    >
      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Flood Risk Assessment
      </h3>

      <div className="flex flex-col items-center">
        <div className="relative w-32 h-32 mb-3">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" fill="none" stroke="#1e293b" strokeWidth="8" />
            <motion.circle
              cx="60" cy="60" r="54" fill="none"
              stroke={risk.color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold" style={{ color: risk.color }}>
              {risk.score}
            </span>
            <span className="text-xs text-slate-400">/ 100</span>
          </div>
        </div>

        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-3"
          style={{ backgroundColor: risk.bgColor, color: risk.color }}
        >
          <span>{risk.emoji}</span>
          <span>{risk.level} Risk</span>
        </div>

        <div className="w-full space-y-1.5 mt-1">
          <p className="text-xs text-slate-400 font-medium">Why this result?</p>
          {risk.explanations.map((exp, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.15 }}
              className="text-sm text-slate-300"
            >
              {exp}
            </motion.p>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-500 italic border-t border-slate-700/50 pt-3">
        This is an educational estimate based on weather conditions. Not an official flood warning.
      </p>
    </motion.div>
  )
}
