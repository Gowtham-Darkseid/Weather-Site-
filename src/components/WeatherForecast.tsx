import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import * as Icons from 'lucide-react';
import { ForecastDay } from '../types/weather';
import { getWeatherCondition } from '../constants/weatherConditions';

interface WeatherForecastProps {
  forecastData: ForecastDay[];
}

const WeatherForecast: React.FC<WeatherForecastProps> = ({ forecastData }) => {
  const forecastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (forecastRef.current) {
      const dayElements = forecastRef.current.children;
      
      gsap.fromTo(
        dayElements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 1.2,
          ease: "back.out(1.7)"
        }
      );
    }
  }, [forecastData]);

  const getDayName = (dateString: string, index: number) => {
    if (index === 0) return 'TODAY';
    
    const date = new Date(dateString);
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    return days[date.getDay()];
  };

  const handleDayHover = (element: EventTarget | null, isEntering: boolean) => {
    if (element) {
      gsap.to(element, {
        scale: isEntering ? 1.05 : 1,
        y: isEntering ? -5 : 0,
        duration: 0.3,
        ease: "power2.out"
      });

      const icon = (element as HTMLElement).querySelector('.forecast-icon');
      if (icon) {
        gsap.to(icon, {
          scale: isEntering ? 1.2 : 1,
          rotate: isEntering ? 10 : 0,
          duration: 0.3,
          ease: "back.out(1.7)"
        });
      }
    }
  };

  return (
    <div ref={forecastRef} className="flex justify-between gap-2 relative z-10">
      {forecastData.map((day, index) => {
        const condition = getWeatherCondition(day.day.condition.text);
        const IconComponent = Icons[condition.icon as keyof typeof Icons] as React.ComponentType<any>;
        
        return (
          <div
            key={day.date}
            className={`
              flex-1 text-center p-4 rounded-2xl transition-all duration-300 cursor-pointer
              ${index === 0 ? 'bg-white/15' : 'bg-white/5'} 
              backdrop-blur-sm border border-white/10
              hover:bg-white/10
            `}
            onMouseEnter={(e) => handleDayHover(e.currentTarget, true)}
            onMouseLeave={(e) => handleDayHover(e.currentTarget, false)}
          >
            <div className="text-xs text-white/80 font-medium mb-3 tracking-wider">
              {getDayName(day.date, index)}
            </div>
            
            <div 
              className="forecast-icon flex justify-center mb-4 transition-transform duration-300"
              style={{ color: condition.color }}
            >
              {IconComponent && <IconComponent size={32} />}
            </div>
            
            <div className="text-white font-medium">
              {Math.round(day.day.maxtemp_c)}°
            </div>
            
            {index > 0 && (
              <div className="text-white/60 text-sm mt-1">
                {Math.round(day.day.mintemp_c)}°
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default WeatherForecast;
