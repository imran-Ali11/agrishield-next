import type { WeatherData } from '@/types';

export const DEMO_WEATHER: WeatherData = {
  city: 'Lahore (Demo)',
  temperature: 38.5,
  humidity: 45,
  windSpeed: 12,
  rainProbability: 20,
  condition: 'Sunny',
  isDemo: true,
};

export function weatherCodeToCondition(code: number): string {
  if (code === 0) return 'Clear / صاف';
  if ([1, 2, 3].includes(code)) return 'Partly Cloudy / جزوی ابر آلود';
  if ([45, 48].includes(code)) return 'Fog / دھند';
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'Rain / بارش';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm / طوفان';
  return 'Unknown';
}

export async function fetchWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
    `&hourly=precipitation_probability&timezone=auto`;

  const res = await fetch(url, { next: { revalidate: 600 } });
  if (!res.ok) throw new Error('Weather API error');
  const json = await res.json();

  const rainProb = json.hourly?.precipitation_probability?.[0] ?? 0;

  return {
    city: `Lat ${lat.toFixed(2)}, Lon ${lon.toFixed(2)}`,
    temperature: json.current.temperature_2m,
    humidity: json.current.relative_humidity_2m,
    windSpeed: json.current.wind_speed_10m,
    rainProbability: rainProb,
    condition: weatherCodeToCondition(json.current.weather_code),
    isDemo: false,
  };
}
