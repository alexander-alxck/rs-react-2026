import { getGeocodingLocation } from './geocoding';
import { getOpenMeteo } from './open-meteo';
import type { Units } from './units';

type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export const getWeather = async (
  cityName: string,
  measureUnit: Units,
  signal: AbortSignal,
): Promise<SavedLocation> => {
  const location = await getGeocodingLocation(cityName, signal);

  if (!location.results?.length) {
    throw new Error('No result');
  }

  const { latitude, longitude, id, name } = location.results[0];
  const weather = await getOpenMeteo(latitude, longitude, measureUnit, signal);

  return {
    id: id.toString(),
    name,
    latitude,
    longitude,
    units: measureUnit,
    weather: {
      tempC:
        measureUnit === 'imperial'
          ? ((weather.current.temperature_2m - 32) * 5) / 9
          : weather.current.temperature_2m,
      code: weather.current.weather_code,
      fetchedAt: Date.now(),
    },
    status: 'success',
  };
};
