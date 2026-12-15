import { weatherByUnit } from './util';

import type { SavedLocation } from '../search/get-weather';
import { useEffect } from 'react';
import { getOpenMeteo } from '../search/open-meteo';

export function SavedLocationItem({
  location,
  handleRemove,
  refreshItem,
  updateLocation,
}: {
  location: SavedLocation;
  handleRemove: (id: string) => void;
  refreshItem: (id: string) => void;
  updateLocation: (location: SavedLocation) => void;
}) {
  useEffect(() => {
    if (location.status !== 'loading') {
      return;
    }

    const abortController = new AbortController();

    const refreshWeather = async () => {
      try {
        const data = await getOpenMeteo(
          location.latitude,
          location.longitude,
          location.units,
          abortController.signal,
        );

        if (abortController.signal.aborted) {
          return;
        }

        const updatedLocation: SavedLocation = {
          ...location,
          weather: {
            tempC:
              location.units === 'imperial'
                ? ((data.current.temperature_2m - 32) * 5) / 9
                : data.current.temperature_2m,
            fetchedAt: new Date().getTime(),
            code: data.current.weather_code,
          },
          status: 'success',
        };

        updateLocation(updatedLocation);
      } catch {
        if (abortController.signal.aborted) {
          return;
        }
        const updated: SavedLocation = {
          ...location,
          status: 'error',
        };

        updateLocation(updated);
      }
    };

    refreshWeather();

    return () => abortController.abort();
  }, [location.status, location.units, location.weather]);

  return (
    <div>
      {weatherByUnit(location)}
      <button onClick={() => handleRemove(location.id)}>Remove</button>
      <button onClick={() => refreshItem(location.id)}>Refresh</button>
    </div>
  );
}
