import { useState, useEffect } from 'react';

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  weatherCode: number;
  conditionLabel: string;
  isDay: boolean;
  source: 'live' | 'istanbul' | 'ankara' | 'jakarta';
}

export interface LiveDateTimeWeather {
  timeStr: string;
  dateStr: string;
  weather: WeatherData | null;
  isLoadingWeather: boolean;
  weatherError: string | null;
  activePreset: 'live' | 'istanbul' | 'ankara' | 'jakarta';
  setPreset: (preset: 'live' | 'istanbul' | 'ankara' | 'jakarta') => void;
}

const PRESET_COORDINATES: Record<'istanbul' | 'ankara' | 'jakarta', { lat: number; lon: number; city: string; country: string }> = {
  istanbul: { lat: 41.0082, lon: 28.9784, city: 'İstanbul', country: 'Türkiye' },
  ankara: { lat: 39.9334, lon: 32.8597, city: 'Ankara', country: 'Türkiye' },
  jakarta: { lat: -6.2088, lon: 106.8456, city: 'Jakarta', country: 'Indonesia' },
};

import { translations, Language } from '../i18n/translations';

function getWeatherCondition(code: number, locale: Language): string {
  const t = translations[locale] || translations.id;
  if (code === 0) return t.weatherClear;
  if (code === 1 || code === 2) return t.weatherPartlyCloudy;
  if (code === 3) return t.weatherCloudy;
  if (code === 45 || code === 48) return t.weatherFoggy;
  if (code >= 51 && code <= 55) return t.weatherDrizzle;
  if (code >= 61 && code <= 65) return t.weatherRain;
  if (code >= 71 && code <= 77) return t.weatherSnow;
  if (code >= 80 && code <= 82) return t.weatherHeavyRain;
  if (code >= 95) return t.weatherThunderstorm;
  return t.weatherClear;
}

export function useLiveDateTimeWeather(locale: Language = 'id'): LiveDateTimeWeather {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [activePreset, setActivePreset] = useState<'live' | 'istanbul' | 'ankara' | 'jakarta'>('live');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoadingWeather, setIsLoadingWeather] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  // Live clock updating every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch weather based on active preset or live geolocation
  useEffect(() => {
    let isCancelled = false;
    const controller = new AbortController();
    const t = translations[locale] || translations.id;

    async function fetchWeather(lat: number, lon: number, cityName: string, countryName: string, source: 'live' | 'istanbul' | 'ankara' | 'jakarta') {
      if (isCancelled) return;
      try {
        setIsLoadingWeather(true);
        setWeatherError(null);

        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&timezone=auto`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('Failed to fetch weather');
        const data = await res.json();

        if (isCancelled) return;

        const current = data.current;
        const temp = Math.round(current.temperature_2m);
        const code = current.weather_code ?? 0;
        const isDay = current.is_day === 1;

        setWeather({
          city: cityName,
          country: countryName,
          temperature: temp,
          weatherCode: code,
          conditionLabel: getWeatherCondition(code, locale),
          isDay,
          source,
        });
      } catch (err: unknown) {
        if (!isCancelled) {
          const message = err instanceof Error ? err.message : 'Weather unavailable';
          setWeatherError(message);
          // Fallback to cached default
          setWeather((prev) => prev ? {
            ...prev,
            conditionLabel: getWeatherCondition(prev.weatherCode, locale),
          } : {
            city: cityName,
            country: countryName,
            temperature: 17,
            weatherCode: 1,
            conditionLabel: getWeatherCondition(1, locale),
            isDay: true,
            source,
          });
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingWeather(false);
        }
      }
    }

    if (activePreset === 'live') {
      if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            if (isCancelled) return;
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            let city = t.weatherYourLocation;
            let country = '';

            try {
              // Lightweight reverse geocoding via bigdatacloud client API (CORS friendly, no key needed)
              const geoRes = await fetch(
                `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=${locale}`,
                { signal: controller.signal }
              );
              if (geoRes.ok) {
                const geoData = await geoRes.json();
                city = geoData.city || geoData.locality || geoData.principalSubdivision || t.weatherYourLocation;
                country = geoData.countryCode || '';
              }
            } catch {
              // ignore reverse geocode fail, use fallback label
            }

            if (!isCancelled) {
              void fetchWeather(lat, lon, city, country, 'live');
            }
          },
          () => {
            if (isCancelled) return;
            // Permission denied or unavailable: fallback gracefully to Istanbul
            const istanbul = PRESET_COORDINATES.istanbul;
            void fetchWeather(istanbul.lat, istanbul.lon, istanbul.city, istanbul.country, 'istanbul');
          },
          { timeout: 8000 }
        );
      } else {
        const istanbul = PRESET_COORDINATES.istanbul;
        void fetchWeather(istanbul.lat, istanbul.lon, istanbul.city, istanbul.country, 'istanbul');
      }
    } else {
      const target = PRESET_COORDINATES[activePreset];
      void fetchWeather(target.lat, target.lon, target.city, target.country, activePreset);
    }

    return () => {
      isCancelled = true;
      controller.abort();
    };
  }, [activePreset, locale]);

  // Formatted date and time strings
  const timeStr = currentDate.toLocaleTimeString(
    locale === 'id' ? 'id-ID' : locale === 'tr' ? 'tr-TR' : 'en-US',
    { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }
  );

  const dateStr = currentDate.toLocaleDateString(
    locale === 'id' ? 'id-ID' : locale === 'tr' ? 'tr-TR' : 'en-US',
    { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' }
  );

  return {
    timeStr,
    dateStr,
    weather,
    isLoadingWeather,
    weatherError,
    activePreset,
    setPreset: setActivePreset,
  };
}
