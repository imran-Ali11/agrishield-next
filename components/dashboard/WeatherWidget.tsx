'use client';

import { useEffect, useState } from 'react';
import { Thermometer, Droplets, Wind, CloudRain, Cloud, AlertCircle } from 'lucide-react';
import type { WeatherData } from '@/types';

const DEMO: WeatherData = {
  city: 'Lahore (Demo)',
  temperature: 38.5,
  humidity: 45,
  windSpeed: 12,
  rainProbability: 20,
  condition: 'Sunny',
  isDemo: true,
};

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [status, setStatus] = useState('Detecting location...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.onLine) {
      setWeather(DEMO);
      setStatus('Offline — showing demo data');
      setLoading(false);
      return;
    }

    if (!navigator.geolocation) {
      setWeather(DEMO);
      setStatus('Location not supported — showing demo data');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `/api/weather?lat=${coords.latitude}&lon=${coords.longitude}`
          );
          const data: WeatherData = await res.json();
          setWeather(data);
          setStatus('Live weather for your location');
        } catch {
          setWeather(DEMO);
          setStatus('Weather API unavailable — showing demo data');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setWeather(DEMO);
        setStatus('Location denied — showing demo data / لوکیشن کی اجازت نہیں دی گئی');
        setLoading(false);
      }
    );
  }, []);

  const metrics = weather
    ? [
        { label: 'Temperature', value: `${weather.temperature}°C`, icon: <Thermometer size={20} className="text-orange-500" /> },
        { label: 'Humidity', value: `${weather.humidity}%`, icon: <Droplets size={20} className="text-blue-500" /> },
        { label: 'Wind Speed', value: `${weather.windSpeed} km/h`, icon: <Wind size={20} className="text-gray-500" /> },
        { label: 'Rain Probability', value: `${weather.rainProbability}%`, icon: <CloudRain size={20} className="text-blue-400" /> },
        { label: 'Condition', value: weather.condition, icon: <Cloud size={20} className="text-gray-400" /> },
      ]
    : [];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">🌦 Smart Weather</h2>
        {weather?.isDemo && (
          <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
            <AlertCircle size={12} />
            Demo Data
          </span>
        )}
      </div>
      <p className="text-sm text-gray-500 mb-4">{status}</p>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-4 animate-pulse">
              <div className="h-5 w-5 bg-gray-200 rounded mb-2" />
              <div className="h-3 bg-gray-200 rounded mb-1" />
              <div className="h-6 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {metrics.map((m) => (
            <div key={m.label} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4">
              <div className="mb-1">{m.icon}</div>
              <div className="text-xs text-gray-500 mb-0.5">{m.label}</div>
              <div className="text-lg font-bold text-green-800">{m.value}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
