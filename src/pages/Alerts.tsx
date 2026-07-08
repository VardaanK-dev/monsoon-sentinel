import { motion } from 'framer-motion'
import { Bell } from 'lucide-react'
import AlertCard from '../components/AlertCard'
import { emergencyAlerts } from '../data/emergencyData'

export default function Alerts() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-24 px-4 pt-4 max-w-lg mx-auto"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20">
          <Bell className="h-5 w-5 text-red-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Alert Center</h1>
          <p className="text-xs text-slate-400">Stay informed about weather conditions</p>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-slate-700/50" />
        <div className="space-y-4 relative">
          {emergencyAlerts.map((alert, i) => (
            <div key={alert.id} className="flex gap-4">
              <div className="relative z-10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    alert.type === 'red'
                      ? 'bg-red-500/20 border-red-500/40'
                      : alert.type === 'yellow'
                      ? 'bg-yellow-500/20 border-yellow-500/40'
                      : 'bg-green-500/20 border-green-500/40'
                  }`}
                >
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      alert.active ? 'bg-red-500 animate-pulse' :
                      alert.type === 'yellow' ? 'bg-yellow-400' : 'bg-green-400'
                    }`}
                  />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <AlertCard alert={alert} index={i} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 rounded-xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 p-4"
      >
        <p className="text-xs text-slate-500 text-center">
          This is a simulated alert system for educational purposes.
          Always follow official government warnings and local authorities.
        </p>
      </motion.div>
    </motion.div>
  )
}
