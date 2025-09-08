import axios from 'axios';
import { WeatherData, ForecastData } from '../types/weather';

const API_KEY = '8d9caf578ab44609bc1104727250609';
const BASE_URL = 'http://api.weatherapi.com/v1';

export const weatherAPI = {
  getCurrentWeather: async (location: string): Promise<WeatherData> => {
    try {
      const response = await axios.get(
        `${BASE_URL}/current.json?key=${API_KEY}&q=${location}&aqi=no`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching current weather:', error);
      throw new Error('Failed to fetch weather data');
    }
  },

  getForecast: async (location: string, days: number = 7): Promise<ForecastData> => {
    try {
      const response = await axios.get(
        `${BASE_URL}/forecast.json?key=${API_KEY}&q=${location}&days=${days}&aqi=no&alerts=no`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching forecast:', error);
      throw new Error('Failed to fetch forecast data');
    }
  },

  getWeatherByCoords: async (lat: number, lon: number): Promise<WeatherData> => {
    try {
      const response = await axios.get(
        `${BASE_URL}/current.json?key=${API_KEY}&q=${lat},${lon}&aqi=no`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching weather by coordinates:', error);
      throw new Error('Failed to fetch weather data');
    }
  }
};
