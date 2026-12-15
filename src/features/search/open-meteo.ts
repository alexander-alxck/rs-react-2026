import type { Units } from './units';

type MeteoSuccess = {
  current_units: {
    time: string;
    interval: string;
    temperature_2m: string;
    weather_code: string;
  };
  current: {
    time: string;
    interval: number;
    temperature_2m: number;
    weather_code: number;
  };
};

type MeteoFail = {
  error: true;
  reason: string;
};

export type MeteoResponse = MeteoSuccess | MeteoFail;

export const baseOpenMeteoURL = 'https://api.open-meteo.com/v1/forecast';

export const getOpenMeteo = async (
  latitude: number,
  longitude: number,
  unitsType: Units,
  signal: AbortSignal,
) => {
  const url = `${baseOpenMeteoURL}/?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${unitsType === 'metric' ? 'celsius' : 'fahrenheit'}`;

  const response = await fetch(url, { signal: signal });

  const data: MeteoResponse = await response.json();

  if ('error' in data) {
    throw new Error(data.reason);
  }

  if (response.ok) {
    return data;
  }

  throw new Error(response.statusText);
};
