import { useEffect, useState } from 'react';
import { getWeather, type SavedLocation } from './get-weather';
import type { SearchFormData } from '../../App';

export const useGetWeather = (searchFormData: SearchFormData) => {
  const [weather, setWeather] = useState<SavedLocation | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [isWeatherError, setIsWeatherError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (searchFormData.cityName.length === 0) return;
    const abortController = new AbortController();

    const getWeatherData = async () => {
      setErrorMessage('');
      setIsWeatherError(false);
      setLoadingWeather(true);

      try {
        const data = await getWeather(
          searchFormData?.cityName,
          searchFormData?.measureUnit,
          abortController.signal,
        );

        if (abortController.signal.aborted) {
          return;
        }
        setWeather(data);
      } catch (error) {
        if (abortController.signal.aborted) {
          return;
        }

        setIsWeatherError(true);

        if (error instanceof Error) {
          setErrorMessage(error.message);
        }
      } finally {
        if (!abortController.signal.aborted) {
          setLoadingWeather(false);
        }
      }
    };

    getWeatherData();

    return () => abortController.abort();
  }, [searchFormData]);

  return {
    weather,
    loadingWeather,
    isWeatherError,
    errorMessage,
  };
};
