import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  isLoading: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ isLoading }) => {
  const loadingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loadingRef.current) {
      if (isLoading) {
        gsap.to(loadingRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: "back.out(1.7)"
        });
      } else {
        gsap.to(loadingRef.current, {
          opacity: 0,
          scale: 0.8,
          duration: 0.3,
          ease: "power2.in"
        });
      }
    }
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div 
      ref={loadingRef}
      className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50"
    >
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20">
        <Loader2 className="animate-spin text-white mx-auto mb-4" size={48} />
        <p className="text-white text-lg font-medium">Loading weather data...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
