export interface RiskResult {
  score: number
  level: 'Low' | 'Moderate' | 'High' | 'Severe'
  color: string
  bgColor: string
  emoji: string
  explanations: string[]
}

export function calculateFloodRisk(
  rainfall: number,
  humidity: number,
  windSpeed: number
): RiskResult {
  let score = 0
  const explanations: string[] = []

  if (rainfall <= 20) {
    score += 10
    explanations.push('✓ Light rainfall expected')
  } else if (rainfall <= 50) {
    score += 35
    explanations.push('⚠ Moderate rainfall expected')
  } else if (rainfall <= 100) {
    score += 60
    explanations.push('⚠ Heavy rainfall expected')
  } else {
    score += 80
    explanations.push('✗ Extreme rainfall expected')
  }

  if (humidity <= 50) {
    score += 5
  } else if (humidity <= 70) {
    score += 15
    explanations.push('✓ Elevated moisture conditions')
  } else {
    score += 25
    explanations.push('⚠ High moisture conditions')
  }

  if (windSpeed <= 20) {
    score += 5
  } else if (windSpeed <= 40) {
    score += 10
    explanations.push('⚠ Strong winds may worsen conditions')
  } else {
    score += 20
    explanations.push('✗ Severe wind speeds detected')
  }

  score = Math.min(100, Math.max(0, score))

  let level: RiskResult['level']
  let color: string
  let bgColor: string
  let emoji: string

  if (score <= 30) {
    level = 'Low'
    color = '#22c55e'
    bgColor = 'rgba(34,197,94,0.15)'
    emoji = '🟢'
  } else if (score <= 60) {
    level = 'Moderate'
    color = '#eab308'
    bgColor = 'rgba(234,179,8,0.15)'
    emoji = '🟡'
  } else if (score <= 80) {
    level = 'High'
    color = '#f97316'
    bgColor = 'rgba(249,115,22,0.15)'
    emoji = '🟠'
  } else {
    level = 'Severe'
    color = '#ef4444'
    bgColor = 'rgba(239,68,68,0.15)'
    emoji = '🔴'
  }

  return { score, level, color, bgColor, emoji, explanations }
}

export function getRiskLevel(score: number): RiskResult['level'] {
  if (score <= 30) return 'Low'
  if (score <= 60) return 'Moderate'
  if (score <= 80) return 'High'
  return 'Severe'
}
