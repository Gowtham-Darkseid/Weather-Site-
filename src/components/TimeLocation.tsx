import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface TimeLocationProps {
  city: string;
  country: string;
}

const TimeLocation: React.FC<TimeLocationProps> = ({ city, country }) => {
  const [currentTime, setCurrentTime] = React.useState(new Date());
  const timeRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timeRef.current && locationRef.current) {
      gsap.timeline()
        .fromTo(
          timeRef.current,
          { opacity: 0, x: -50 },
          { opacity: 1, x: 0, duration: 1, delay: 0.2 }
        )
        .fromTo(
          locationRef.current,
          { opacity: 0, x: 50 },
          { opacity: 1, x: 0, duration: 1 },
          "-=0.5"
        );
    }
  }, []);

  useEffect(() => {
    if (locationRef.current) {
      gsap.fromTo(
        locationRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }
      );
    }
  }, [city, country]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const [time, period] = formatTime(currentTime).split(' ');

  return (
    <div className="flex justify-between items-start mb-8 relative z-10">
      <div ref={timeRef} className="text-white">
        <div className="flex items-baseline gap-2">
          <span className="text-6xl md:text-7xl font-light tracking-tight">
            {time}
          </span>
          <span className="text-2xl font-normal opacity-80">
            {period}
          </span>
        </div>
        <div className="text-lg text-white/80 mt-1 font-light">
          {formatDate(currentTime)}
        </div>
      </div>

      <div ref={locationRef} className="text-white text-right">
        <div className="text-3xl md:text-4xl font-normal">
          {city}
        </div>
        <div className="text-lg text-white/80 mt-1">
          {country}
        </div>
      </div>
    </div>
  );
};

export default TimeLocation;
