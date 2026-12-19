import { useEffect } from 'react';
import type { SavedLocation } from '../features/search/get-weather';
import { isSavedLocation } from '../utils/check-type';

export const SAVED_LOCATIONS_KEY = 'saved-locations';

export const readSavedLocations = (): SavedLocation[] => {
  try {
    const item = window.localStorage.getItem(SAVED_LOCATIONS_KEY);

    if (item !== null) {
      const res: unknown = JSON.parse(item);

      if (isSavedLocation(res)) {
        return res;
      }
    }
  } catch {
    // Keep the initial value if stored data cannot be read
  }

  return [];
};

export const useLocalStorage = <T>(key: string, value: T) => {
  useEffect(() => {
    try {
      const strData = JSON.stringify(value);
      window.localStorage.setItem(key, strData);
    } catch {
      // keep
    }
  }, [key, value]);

  return value;
};
