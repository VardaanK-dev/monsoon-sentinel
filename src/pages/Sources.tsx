import { motion } from 'framer-motion'
import { BookOpen, ExternalLink } from 'lucide-react'
import LiquidGlass from '../components/LiquidGlass'

const sources = [
  {
    category: 'Frameworks & Libraries',
    items: [
      { name: 'React', url: 'https://react.dev', desc: 'UI library' },
      { name: 'Vite', url: 'https://vite.dev', desc: 'Build tool & dev server' },
      { name: 'TypeScript', url: 'https://typescriptlang.org', desc: 'Type-safe JavaScript' },
      { name: 'Tailwind CSS', url: 'https://tailwindcss.com', desc: 'Utility-first CSS framework' },
    ],
  },
  {
    category: 'Runtime & Package Manager',
    items: [
      { name: 'Node.js', url: 'https://nodejs.org', desc: 'JavaScript runtime' },
      { name: 'npm', url: 'https://npmjs.com', desc: 'Package manager' },
    ],
  },
  {
    category: 'React Ecosystem',
    items: [
      { name: 'React Router', url: 'https://reactrouter.com', desc: 'Client-side routing' },
      { name: 'Framer Motion', url: 'https://framermotion.framer.website', desc: 'Animation library' },
      { name: 'Recharts', url: 'https://recharts.org', desc: 'Charting library' },
      { name: 'Lucide React', url: 'https://lucide.dev', desc: 'Icon library' },
    ],
  },
  {
    category: 'APIs & Data',
    items: [
      { name: 'Open-Meteo API', url: 'https://open-meteo.com', desc: 'Free weather forecast API (no key required)' },
      { name: 'OpenStreetMap Nominatim', url: 'https://nominatim.openstreetmap.org', desc: 'Geocoding / location search' },
    ],
  },
  {
    category: 'PWA & Service Workers',
    items: [
      { name: 'vite-plugin-pwa', url: 'https://vite-pwa-org.netlify.app', desc: 'PWA integration for Vite' },
      { name: 'Workbox', url: 'https://developer.chrome.com/docs/workbox', desc: 'Service worker libraries' },
    ],
  },
  {
    category: 'Tools & Services',
    items: [
      { name: 'opencode', url: 'https://opencode.ai', desc: 'AI coding assistant used for development' },
      { name: 'ChatGPT', url: 'https://chatgpt.com', desc: 'AI assistance used for planning' },
      { name: 'GitHub', url: 'https://github.com', desc: 'Version control and project hosting' },
      { name: 'Vercel', url: 'https://vercel.com', desc: 'Deployment platform' },
    ],
  },
]

export default function Sources() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-24 px-4 pt-4 max-w-lg mx-auto"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-monsoon-500/10 border border-monsoon-500/20">
          <BookOpen className="h-5 w-5 text-monsoon-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Sources & Credits</h1>
          <p className="text-xs text-slate-400">Tools, libraries, and services used</p>
        </div>
      </div>

      <div className="space-y-5">
        {sources.map((section) => (
          <motion.div
            key={section.category}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 overflow-hidden"
          >
            <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
              <h2 className="text-sm font-semibold text-slate-300">{section.category}</h2>
            </div>
            <div className="divide-y divide-slate-700/30">
              {section.items.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 hover:bg-slate-700/30 transition-colors group"
                >
                  <div>
                    <span className="text-sm text-white font-medium group-hover:text-monsoon-400 transition-colors">
                      {item.name}
                    </span>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-600 group-hover:text-monsoon-400 transition-colors shrink-0" />
                </a>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 rounded-xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 p-4 text-center"
      >
        <p className="text-xs text-slate-500 mb-4">
          Monsoon Sentinel &mdash; Educational prototype for Monsoon Mania 2026.
        </p>

        <div className="flex justify-center">
          <LiquidGlass width={220} height={64}>
            <span className="text-sm font-semibold text-white/90 tracking-wide">
              Made by Vardaan
            </span>
          </LiquidGlass>
        </div>
      </motion.div>
    </motion.div>
  )
}
