export interface KitItem {
  id: string
  label: string
  icon: string
}

export interface SafetyTip {
  id: string
  phase: 'before' | 'during' | 'after'
  title: string
  description: string
  icon: string
}

export interface Alert {
  id: string
  type: 'red' | 'yellow' | 'green'
  title: string
  message: string
  time: string
  active: boolean
}

export const emergencyKitItems: KitItem[] = [
  { id: 'water', label: 'Water (3L per person)', icon: '💧' },
  { id: 'food', label: 'Non-perishable food', icon: '🍱' },
  { id: 'torch', label: 'Torch with extra batteries', icon: '🔦' },
  { id: 'medicine', label: 'First aid kit & medicine', icon: '💊' },
  { id: 'documents', label: 'Important documents', icon: '📄' },
  { id: 'radio', label: 'Battery-powered radio', icon: '📻' },
  { id: 'charger', label: 'Power bank & chargers', icon: '🔋' },
  { id: 'clothes', label: 'Warm clothes & blankets', icon: '👕' },
]

export const safetyTips: SafetyTip[] = [
  {
    id: 'before-1',
    phase: 'before',
    title: 'Prepare Emergency Kit',
    description: 'Pack water, food, medicine, documents, torch, and a radio. Keep it accessible at all times.',
    icon: '🎒',
  },
  {
    id: 'before-2',
    phase: 'before',
    title: 'Save Emergency Contacts',
    description: 'Keep local emergency numbers, hospital contacts, and family numbers saved and written down.',
    icon: '📞',
  },
  {
    id: 'before-3',
    phase: 'before',
    title: 'Secure Your Home',
    description: 'Move valuables to higher ground. Seal doors and windows with sandbags if possible.',
    icon: '🏠',
  },
  {
    id: 'during-1',
    phase: 'during',
    title: 'Avoid Waterlogged Roads',
    description: 'Never walk or drive through flood water. Just 15cm of moving water can knock you down.',
    icon: '🚫',
  },
  {
    id: 'during-2',
    phase: 'during',
    title: 'Move to Higher Ground',
    description: 'Evacuate to upper floors or designated shelters. Follow local authority instructions.',
    icon: '⬆️',
  },
  {
    id: 'during-3',
    phase: 'during',
    title: 'Stay Informed',
    description: 'Keep your radio or phone on for emergency broadcasts. Do not spread rumors.',
    icon: '📡',
  },
  {
    id: 'after-1',
    phase: 'after',
    title: 'Avoid Contaminated Water',
    description: 'Flood water may contain sewage and chemicals. Use purified or bottled water only.',
    icon: '🚱',
  },
  {
    id: 'after-2',
    phase: 'after',
    title: 'Check for Damage',
    description: 'Inspect your home for structural damage, gas leaks, and electrical hazards before entering.',
    icon: '🔍',
  },
  {
    id: 'after-3',
    phase: 'after',
    title: 'Help Your Community',
    description: 'Check on neighbors, especially the elderly and disabled. Report hazards to authorities.',
    icon: '🤝',
  },
]

export const emergencyAlerts: Alert[] = [
  {
    id: 'alert-1',
    type: 'red',
    title: 'RED ALERT',
    message: 'Heavy rainfall expected in your area. Stay indoors and monitor local warnings.',
    time: '2 hours ago',
    active: true,
  },
  {
    id: 'alert-2',
    type: 'yellow',
    title: 'YELLOW ALERT',
    message: 'Prepare emergency supplies and review your evacuation plan.',
    time: '5 hours ago',
    active: true,
  },
  {
    id: 'alert-3',
    type: 'green',
    title: 'GREEN ALERT',
    message: 'Weather conditions are normal. Stay prepared.',
    time: '1 day ago',
    active: false,
  },
]
