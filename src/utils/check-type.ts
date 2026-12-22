import type { SavedLocation } from '../features/search/get-weather';
import type { Units } from '../features/search/units';

export type SavedWeather = {
  id: string;
  name: string;
  latitude: string;
  longitude: string;
  weather: string;
  units: Units;
};

export const isSavedLocation = (candidate: unknown): candidate is SavedLocation[] => {
  if (Array.isArray(candidate)) {
    if (
      candidate.every((item) => {
        if (typeof item === 'object' && item !== null) {
          if (
            'id' in item &&
            typeof item.id === 'string' &&
            'name' in item &&
            typeof item.name === 'string' &&
            'latitude' in item &&
            typeof item.latitude === 'number' &&
            'longitude' in item &&
            typeof item.longitude === 'number' &&
            (item.weather === undefined ||
              (typeof item.weather === 'object' &&
                item.weather !== null &&
                'tempC' in item.weather &&
                typeof item.weather.tempC === 'number' &&
                'code' in item.weather &&
                typeof item.weather.code === 'number' &&
                'fetchedAt' in item.weather &&
                typeof item.weather.fetchedAt === 'number')) &&
            'units' in item &&
            (item.units === 'metric' || item.units === 'imperial') &&
            'status' in item &&
            (item.status === 'idle' ||
              item.status === 'loading' ||
              item.status === 'success' ||
              item.status === 'error') &&
            (item.error === undefined || typeof item.error === 'string')
          ) {
            return true;
          }
          return false;
        }
      })
    ) {
      return true;
    }
  }

  return false;
};
