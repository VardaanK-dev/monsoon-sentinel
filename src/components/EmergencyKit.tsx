import { useState } from 'react'
import { motion } from 'framer-motion'
import { emergencyKitItems } from '../data/emergencyData'
import { Package } from 'lucide-react'

export default function EmergencyKit() {
  const [checked, setChecked] = useState<Set<string>>(new Set())

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const progress = emergencyKitItems.length > 0
    ? Math.round((checked.size / emergencyKitItems.length) * 100)
    : 0

  return (
    <div>
      <div className="rounded-xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-monsoon-400" />
            <h3 className="font-semibold text-white">Emergency Kit</h3>
          </div>
          <span className="text-sm font-medium text-monsoon-400">{checked.size}/{emergencyKitItems.length}</span>
        </div>

        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-monsoon-500 to-monsoon-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">{progress}% ready</p>
      </div>

      <div className="space-y-2">
        {emergencyKitItems.map((item, i) => {
          const isChecked = checked.has(item.id)
          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => toggle(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 text-left ${
                isChecked
                  ? 'bg-green-500/10 border-green-500/30'
                  : 'bg-slate-800/80 border-slate-700/50 hover:border-slate-600'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                  isChecked
                    ? 'bg-green-500 border-green-500'
                    : 'border-slate-600 bg-slate-800'
                }`}
              >
                {isChecked && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="text-lg">{item.icon}</span>
              <span className={`text-sm flex-1 ${isChecked ? 'text-green-300 line-through' : 'text-slate-300'}`}>
                {item.label}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
