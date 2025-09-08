// Weather API types
export interface WeatherData {
  location: {
    name: string;
    country: string;
    localtime: string;
  };
  current: {
    temp_c: number;
    feelslike_c: number;
    condition: {
      text: string;
      code: number;
    };
    humidity: number;
    wind_kph: number;
  };
}

export interface ForecastData {
  forecast: {
    forecastday: ForecastDay[];
  };
}

export interface ForecastDay {
  date: string;
  day: {
    maxtemp_c: number;
    mintemp_c: number;
    condition: {
      text: string;
      code: number;
    };
  };
}

export interface Task {
  id: number;
  time: string;
  description: string;
  isActive?: boolean;
}

export interface WeatherCondition {
  icon: string;
  background: string;
  video: string;
  color: string;
}
