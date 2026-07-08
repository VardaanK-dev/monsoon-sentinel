export interface LocationResult {
  lat: number
  lon: number
  displayName: string
}

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search'

export async function searchLocation(query: string): Promise<LocationResult[]> {
  const url = `${NOMINATIM_URL}?q=${encodeURIComponent(query)}&format=json&limit=5&addressdetails=1`

  const response = await fetch(url, {
    headers: {
      'Accept-Language': 'en',
      'User-Agent': 'MonsoonSentinel/1.0',
    },
  })

  if (!response.ok) {
    throw new Error(`Location API error: ${response.statusText}`)
  }

  const data = await response.json()

  return data.map((item: any) => ({
    lat: parseFloat(item.lat),
    lon: parseFloat(item.lon),
    displayName: item.display_name,
  }))
}

export function getCurrentPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'))
      return
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    })
  })
}
