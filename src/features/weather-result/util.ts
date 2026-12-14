import type { SavedLocation } from '../search/get-weather';
import { measureName } from '../search/units';

export const weatherByUnit = (weather: SavedLocation) => {
  if (weather?.weather) {
    return `${
      weather.units === measureName[0]
        ? `${weather.weather.tempC.toFixed(1)}°C`
        : `${((weather.weather.tempC * 9) / 5 + 32)?.toFixed(1)}°F`
    } ${weather.name}`;
  }
};
