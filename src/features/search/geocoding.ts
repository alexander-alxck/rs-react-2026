export type GeocodingLocation = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
};

export type GeocodingResponse = {
  results?: GeocodingLocation[];
  generationtime_ms: number;
};

export const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export const getGeocodingLocation = async (
  cityName: string,
  signal: AbortSignal,
): Promise<GeocodingResponse> => {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(cityName)}`;

  const response = await fetch(url, { signal: signal });

  if (response.ok) {
    const data: GeocodingResponse = await response.json();

    if (data.results?.length) {
      return data;
    }

    throw new Error('No city.');
  }

  throw new Error(response.statusText);
};
