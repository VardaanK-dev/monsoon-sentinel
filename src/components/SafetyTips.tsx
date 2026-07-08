import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { safetyTips } from '../data/emergencyData'

const phases = [
  { key: 'before' as const, label: 'Before Flood', emoji: '📋' },
  { key: 'during' as const, label: 'During Flood', emoji: '⚠️' },
  { key: 'after' as const, label: 'After Flood', emoji: '🔄' },
]

export default function SafetyTips() {
  const [activePhase, setActivePhase] = useState<'before' | 'during' | 'after'>('before')

  const filtered = safetyTips.filter((t) => t.phase === activePhase)

  return (
    <div>
      <div className="flex gap-2 mb-4">
        {phases.map(({ key, label, emoji }) => (
          <button
            key={key}
            onClick={() => setActivePhase(key)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              activePhase === key
                ? 'bg-monsoon-600 text-white shadow-lg shadow-monsoon-600/30'
                : 'bg-slate-800 text-slate-400 border border-slate-700/50'
            }`}
          >
            <span>{emoji}</span>
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activePhase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-3"
        >
          {filtered.map((tip, i) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 p-4"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{tip.icon}</span>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-1">{tip.title}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{tip.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
