import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import * as Icons from 'lucide-react';
import { WeatherData } from '../types/weather';
import { getWeatherCondition } from '../constants/weatherConditions';

interface CurrentWeatherProps {
  weatherData: WeatherData;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weatherData }) => {
  const weatherRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const tempRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (weatherRef.current) {
      gsap.fromTo(
        weatherRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, delay: 1 }
      );
    }
  }, []);

  useEffect(() => {
    if (iconRef.current && tempRef.current) {
      // Animate weather change
      gsap.timeline()
        .to([iconRef.current, tempRef.current], {
          scale: 0.8,
          opacity: 0.5,
          duration: 0.3
        })
        .to([iconRef.current, tempRef.current], {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.7)"
        });

      // Floating animation for icon
      gsap.to(iconRef.current, {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });
    }
  }, [weatherData]);

  const condition = getWeatherCondition(weatherData.current.condition.text);
  const IconComponent = Icons[condition.icon as keyof typeof Icons] as React.ComponentType<any>;

  const animateTemperature = () => {
    if (tempRef.current) {
      gsap.to(tempRef.current, {
        scale: 1.1,
        duration: 0.1,
        yoyo: true,
        repeat: 1
      });
    }
  };

  return (
    <div ref={weatherRef} className="flex justify-between items-center mb-8 relative z-10">
      {/* Weather Icon and Temperature */}
      <div className="flex items-center gap-6">
        <div
          ref={iconRef}
          className="text-6xl cursor-pointer transition-transform duration-300 hover:scale-110"
          style={{ color: condition.color }}
          onClick={animateTemperature}
        >
          {IconComponent && <IconComponent size={96} />}
        </div>
        
        <div ref={tempRef} className="text-white">
          <div className="flex items-baseline">
            <span className="text-8xl font-light tracking-tight">
              {Math.round(weatherData.current.temp_c)}
            </span>
            <span className="text-4xl font-light">°</span>
          </div>
        </div>
      </div>

      {/* Weather Info */}
      <div className="text-right text-white">
        <div className="text-2xl font-normal mb-2">
          {weatherData.current.condition.text}
        </div>
        <div className="text-lg text-white/80">
          Feels like {Math.round(weatherData.current.feelslike_c)}°
        </div>
        <div className="text-sm text-white/70 mt-2">
          Humidity: {weatherData.current.humidity}%
        </div>
        <div className="text-sm text-white/70">
          Wind: {Math.round(weatherData.current.wind_kph)} km/h
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
