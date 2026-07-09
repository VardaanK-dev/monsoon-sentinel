export interface WeatherData {
  temperature: number
  humidity: number
  windSpeed: number
  rainfall: number
  weatherCode: number
  hourlyRainfall?: { hour: string; mm: number }[]
}

const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast'

export async function fetchWeatherData(lat: number, lon: number): Promise<WeatherData> {
  const url = `${OPEN_METEO_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,rain,weather_code,wind_speed_10m&daily=precipitation_sum&hourly=precipitation&wind_speed_unit=kmh&forecast_days=1`

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.statusText}`)
  }

  const data = await response.json()

  const dailyRain = data.daily?.precipitation_sum?.[0]
  const hourlyRain = data.hourly?.precipitation
  const hourlyTotal = hourlyRain?.length ? hourlyRain.reduce((a: number, b: number) => a + b, 0) : 0
  const currentRain = data.current?.rain ?? 0

  const hourlyRainfall = data.hourly?.time?.length
    ? data.hourly.time.map((t: string, i: number) => ({
        hour: new Date(t).getHours().toString().padStart(2, '0'),
        mm: data.hourly.precipitation[i] ?? 0,
      })).filter((_: any, i: number) => i % 3 === 0)
    : undefined

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m ?? 0,
    rainfall: dailyRain ?? hourlyTotal ?? currentRain,
    weatherCode: data.current.weather_code,
    hourlyRainfall,
  }
}

export function getWeatherEmoji(code: number): string {
  if (code === 0 || code === 1) return '☀️'
  if (code === 2) return '⛅'
  if (code === 3) return '☁️'
  if (code >= 45 && code <= 48) return '🌫️'
  if (code >= 51 && code <= 57) return '🌦️'
  if (code >= 61 && code <= 67) return '🌧️'
  if (code >= 71 && code <= 77) return '❄️'
  if (code >= 80 && code <= 82) return '🌦️'
  if (code >= 95 && code <= 99) return '⛈️'
  return '🌤️'
}

export function getWeatherDescription(code: number): string {
  if (code === 0) return 'Clear sky'
  if (code === 1) return 'Mainly clear'
  if (code === 2) return 'Partly cloudy'
  if (code === 3) return 'Overcast'
  if (code >= 45 && code <= 48) return 'Foggy'
  if (code >= 51 && code <= 57) return 'Drizzle'
  if (code >= 61 && code <= 67) return 'Rainy'
  if (code >= 71 && code <= 77) return 'Snowy'
  if (code >= 80 && code <= 82) return 'Rain showers'
  if (code >= 95 && code <= 99) return 'Thunderstorm'
  return 'Unknown'
}
