import { useState, useEffect } from 'react';
import { getWeather } from '../services/api';

export const useWeather = (lat = 22.7196, lon = 75.8577) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const responseData = await getWeather(lat, lon);
        setData(responseData);
        setError(null);
      } catch (err) {
        console.warn('Weather API error, using mock data', err);
        setData({
          current: { temperature: '28°C', humidity: '65%', rainfall: '20% chance', windSpeed: '14 km/h', condition: 'Partly Cloudy' },
          daily: Array.from({ length: 7 }, (_, i) => ({
            date: new Date(Date.now() + i * 86400000).toLocaleDateString('en-IN'),
            maxTemp: 32 - i, minTemp: 22 - i, rainChance: 20 + i * 5, condition: 'Partly Cloudy',
          })),
          hourly: [],
        });
        setError('Using offline data');
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [lat, lon]);

  return { data, loading, error };
};
