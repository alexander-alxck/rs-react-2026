import type { SavedLocation } from '../search/get-weather';
import { weatherByUnit } from './util';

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
        {weatherByUnit(weather)} {weather.name}
      </div>
    );
  }
}
