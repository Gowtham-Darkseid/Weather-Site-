import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import VideoBackground from './components/VideoBackground';
import VideoToggle from './components/VideoToggle';
import TimeLocation from './components/TimeLocation';
import TaskList from './components/TaskList';
import CurrentWeather from './components/CurrentWeather';
import WeatherForecast from './components/WeatherForecast';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import ParticleEffects from './components/ParticleEffects';
import { weatherAPI } from './services/weatherAPI';
import { getWeatherCondition } from './constants/weatherConditions';
import { WeatherData, ForecastData, Task } from './types/weather';

const INITIAL_TASKS: Task[] = [
  { id: 1, time: '8:00', description: 'Check Dribbble Popular pages' },
  { id: 2, time: '12:00', description: 'Make Dribbble Shot' },
  { id: 3, time: '21:00', description: 'Check if you are on the Popular page', isActive: true }
];

function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [forecastData, setForecastData] = useState<ForecastData | null>(null);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCountryVideo, setShowCountryVideo] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getUserLocation();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (mainRef.current && weatherData) {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      );
    }
  }, [weatherData]);

  const getUserLocation = () => {
    setLoading(true);
    setError(null);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherData(`${latitude},${longitude}`);
        },
        (error) => {
          console.error('Geolocation error:', error);
          // Fallback to a default city
          fetchWeatherData('Stockholm');
        }
      );
    } else {
      fetchWeatherData('Stockholm');
    }
  };

  const fetchWeatherData = async (location: string) => {
    try {
      setLoading(true);
      setError(null);

      const [currentWeather, forecast] = await Promise.all([
        weatherAPI.getCurrentWeather(location),
        weatherAPI.getForecast(location, 7)
      ]);

      setWeatherData(currentWeather);
      setForecastData(forecast);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (city: string) => {
    fetchWeatherData(city);
  };

  const handleTaskClick = (taskId: number) => {
    setTasks(prevTasks =>
      prevTasks.map(task => ({
        ...task,
        isActive: task.id === taskId
      }))
    );
  };

  const handleVideoToggle = (showCountry: boolean) => {
    setShowCountryVideo(showCountry);
  };

  const currentCondition = weatherData ? getWeatherCondition(weatherData.current.condition.text) : null;

  return (
    <div className="min-h-screen relative overflow-hidden font-inter">
      {/* Video Background */}
      {currentCondition && (
        <VideoBackground
          videoUrl={currentCondition.video}
          gradient={currentCondition.background}
          country={weatherData?.location.country}
          showCountryVideo={showCountryVideo}
        />
      )}

      {/* Video Toggle */}
      {weatherData && (
        <VideoToggle
          showCountryVideo={showCountryVideo}
          onToggle={handleVideoToggle}
          countryName={weatherData.location.country}
        />
      )}

      {/* Particle Effects */}
      {weatherData && (
        <ParticleEffects weatherType={weatherData.current.condition.text} />
      )}

      {/* Loading Spinner */}
      <LoadingSpinner isLoading={loading} />

      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} loading={loading} />

      {/* Main Content */}
      {weatherData && forecastData && !loading && (
        <div ref={mainRef} className="relative z-10 max-w-7xl mx-auto p-6 h-screen flex flex-col">
          {/* Time and Location */}
          <TimeLocation
            city={weatherData.location.name}
            country={weatherData.location.country}
          />

          {/* Tasks Section */}
          <TaskList tasks={tasks} onTaskClick={handleTaskClick} />

          {/* Weather Section */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
            {/* Current Weather */}
            <CurrentWeather weatherData={weatherData} />

            {/* 7-Day Forecast */}
            <WeatherForecast forecastData={forecastData.forecast.forecastday} />
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && !loading && (
        <div className="fixed bottom-6 left-6 right-6 bg-red-500/80 backdrop-blur-md text-white p-4 rounded-2xl border border-red-400/50 z-20">
          <p className="text-center font-medium">{error}</p>
          <button
            onClick={getUserLocation}
            className="mt-2 w-full bg-white/20 hover:bg-white/30 transition-colors duration-300 py-2 rounded-lg font-medium"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
