import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import SafetyTips from '../components/SafetyTips'
import EmergencyKit from '../components/EmergencyKit'

export default function Safety() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-24 px-4 pt-4 max-w-lg mx-auto space-y-6"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <Shield className="h-5 w-5 text-emerald-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Safety Guide</h1>
          <p className="text-xs text-slate-400">Be prepared, stay safe</p>
        </div>
      </div>

      <EmergencyKit />

      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Safety Tips
        </h2>
        <SafetyTips />
      </div>
    </motion.div>
  )
}
