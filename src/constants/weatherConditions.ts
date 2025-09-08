import { WeatherCondition } from '../types/weather';

export const WEATHER_CONDITIONS: Record<string, WeatherCondition> = {
  'sunny': {
    icon: 'Sun',
    background: 'from-orange-400 via-yellow-400 to-yellow-500',
    video: 'https://cdn.pixabay.com/video/2016/06/05/3768-168051719_large.mp4',
    color: '#FFD700'
  },
  'clear': {
    icon: 'Moon',
    background: 'from-blue-900 via-purple-800 to-indigo-900',
    video: 'https://cdn.pixabay.com/video/2020/03/12/33850-397789230_large.mp4',
    color: '#E6E6FA'
  },
  'partly cloudy': {
    icon: 'CloudSun',
    background: 'from-blue-400 via-blue-500 to-blue-600',
    video: 'https://cdn.pixabay.com/video/2019/08/30/26193-359607648_large.mp4',
    color: '#87CEEB'
  },
  'cloudy': {
    icon: 'Cloud',
    background: 'from-gray-400 via-gray-500 to-gray-600',
    video: 'https://cdn.pixabay.com/video/2016/03/26/2389-159292424_large.mp4',
    color: '#87CEEB'
  },
  'overcast': {
    icon: 'Cloud',
    background: 'from-gray-500 via-gray-600 to-gray-700',
    video: 'https://cdn.pixabay.com/video/2017/08/24/12056-229909678_large.mp4',
    color: '#B0C4DE'
  },
  'rain': {
    icon: 'CloudRain',
    background: 'from-blue-600 via-blue-700 to-blue-800',
    video: 'https://cdn.pixabay.com/video/2020/06/21/43049-434515011_large.mp4',
    color: '#4682B4'
  },
  'light rain': {
    icon: 'CloudDrizzle',
    background: 'from-blue-500 via-blue-600 to-blue-700',
    video: 'https://cdn.pixabay.com/video/2020/05/21/40767-425066065_large.mp4',
    color: '#4682B4'
  },
  'heavy rain': {
    icon: 'CloudRain',
    background: 'from-slate-600 via-slate-700 to-slate-800',
    video: 'https://cdn.pixabay.com/video/2017/07/11/10760-223651234_large.mp4',
    color: '#2F4F4F'
  },
  'snow': {
    icon: 'Snowflake',
    background: 'from-slate-200 via-white to-slate-300',
    video: 'https://cdn.pixabay.com/video/2016/12/05/6557-192641002_large.mp4',
    color: '#E0E0E0'
  },
  'thunderstorm': {
    icon: 'Zap',
    background: 'from-gray-800 via-gray-900 to-black',
    video: 'https://cdn.pixabay.com/video/2020/05/28/41429-427798988_large.mp4',
    color: '#FFD700'
  },
  'mist': {
    icon: 'Cloud',
    background: 'from-gray-300 via-gray-400 to-gray-500',
    video: 'https://cdn.pixabay.com/video/2019/06/25/24533-345675123_large.mp4',
    color: '#B0C4DE'
  }
};

export const getWeatherCondition = (conditionText: string): WeatherCondition => {
  const condition = conditionText.toLowerCase();
  
  for (const [key, value] of Object.entries(WEATHER_CONDITIONS)) {
    if (condition.includes(key)) {
      return value;
    }
  }
  
  // Default to sunny if no match found
  return WEATHER_CONDITIONS['sunny'];
};
