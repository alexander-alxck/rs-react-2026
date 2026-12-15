import { http, HttpResponse } from 'msw';
import { GEOCODING_URL } from '../features/search/geocoding';
import { baseOpenMeteoURL } from '../features/search/open-meteo';

export const handlers = [
  http.get(GEOCODING_URL, () => {
    return HttpResponse.json({
      results: [
        {
          id: 1,
          name: 'Minsk',
          latitude: 21.22,
          longitude: 34.2,
          country: 'Belarus',
        },
      ],
      generationtime_ms: 22,
    });
  }),
  http.get(baseOpenMeteoURL, () => {
    return HttpResponse.json({
      current_units: {
        time: 'iso8601',
        interval: 'seconds',
        temperature_2m: '°C',
        weather_code: 'wmo code',
      },
      current: {
        time: '2026-12-15T00:30',
        interval: 900,
        temperature_2m: 20,
        weather_code: 0,
      },
    });
  }),
];
