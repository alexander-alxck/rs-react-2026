import { measureName } from '../search/units';

import type { SavedLocation } from '../search/get-weather';

export function WeatherResult({
  weather,
  loadingWeather,
  isWeatherError,
  errorMessage,
}: {
  weather: SavedLocation | null;
  loadingWeather: boolean;
  isWeatherError: boolean;
  errorMessage: string;
}) {
  if (loadingWeather) {
    return 'Weather loading...';
  }

  if (isWeatherError) {
    return errorMessage.length > 0 ? errorMessage : 'Unknown error';
  }

  if (weather?.weather) {
    return (
      <div>
        <div>
          {weather?.units === measureName[0]
            ? `${weather?.weather?.tempC.toFixed(1)}°C`
            : `${((weather?.weather?.tempC * 9) / 5 + 32)?.toFixed(1)}°F`}{' '}
          {weather?.name}
        </div>
      </div>
    );
  }
}
