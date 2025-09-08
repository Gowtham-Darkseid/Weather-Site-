import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface ParticleEffectsProps {
  weatherType: string;
}

const ParticleEffects: React.FC<ParticleEffectsProps> = ({ weatherType }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const effectRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clean up previous effects
    if (effectRef.current) {
      effectRef.current.remove();
    }

    // Create new effect based on weather type
    const container = containerRef.current;
    
    switch (weatherType.toLowerCase()) {
      case 'rain':
      case 'light rain':
      case 'patchy rain possible':
        effectRef.current = createRainEffect(container);
        break;
      case 'heavy rain':
      case 'moderate rain':
        effectRef.current = createHeavyRainEffect(container);
        break;
      case 'snow':
      case 'light snow':
      case 'patchy snow possible':
        effectRef.current = createSnowEffect(container);
        break;
      case 'heavy snow':
      case 'blizzard':
        effectRef.current = createBlizzardEffect(container);
        break;
      case 'thunderstorm':
      case 'thundery outbreaks possible':
        createLightningEffect(container);
        break;
      default:
        break;
    }

    return () => {
      if (effectRef.current) {
        effectRef.current.remove();
      }
    };
  }, [weatherType]);

  const createRainEffect = (container: HTMLElement) => {
    const rainContainer = document.createElement('div');
    rainContainer.className = 'absolute inset-0 pointer-events-none z-5';
    
    for (let i = 0; i < 80; i++) {
      const drop = document.createElement('div');
      drop.className = 'absolute bg-gradient-to-b from-transparent via-white/60 to-transparent';
      drop.style.width = '2px';
      drop.style.height = '20px';
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.transform = 'rotate(10deg)';
      
      gsap.fromTo(drop, 
        { y: -30, opacity: 0 },
        {
          y: window.innerHeight + 30,
          opacity: 1,
          duration: Math.random() * 1 + 0.5,
          repeat: -1,
          delay: Math.random() * 2,
          ease: 'none'
        }
      );
      
      rainContainer.appendChild(drop);
    }
    
    container.appendChild(rainContainer);
    return rainContainer;
  };

  const createHeavyRainEffect = (container: HTMLElement) => {
    const rainContainer = document.createElement('div');
    rainContainer.className = 'absolute inset-0 pointer-events-none z-5';
    
    for (let i = 0; i < 150; i++) {
      const drop = document.createElement('div');
      drop.className = 'absolute bg-gradient-to-b from-transparent via-white/70 to-transparent';
      drop.style.width = '3px';
      drop.style.height = '25px';
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.transform = 'rotate(15deg)';
      
      gsap.fromTo(drop,
        { y: -40, opacity: 0 },
        {
          y: window.innerHeight + 40,
          opacity: 1,
          duration: Math.random() * 0.5 + 0.3,
          repeat: -1,
          delay: Math.random() * 1,
          ease: 'none'
        }
      );
      
      rainContainer.appendChild(drop);
    }
    
    container.appendChild(rainContainer);
    return rainContainer;
  };

  const createSnowEffect = (container: HTMLElement) => {
    const snowContainer = document.createElement('div');
    snowContainer.className = 'absolute inset-0 pointer-events-none z-5';
    
    for (let i = 0; i < 50; i++) {
      const flake = document.createElement('div');
      const size = Math.random() * 6 + 3;
      flake.className = 'absolute bg-white rounded-full opacity-90 shadow-lg';
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.boxShadow = '0 0 10px rgba(255,255,255,0.5)';
      
      gsap.fromTo(flake,
        { y: -20, rotation: 0 },
        {
          y: window.innerHeight + 20,
          x: `+=${Math.random() * 100 - 50}`,
          rotation: 360,
          duration: Math.random() * 4 + 3,
          repeat: -1,
          delay: Math.random() * 5,
          ease: 'none'
        }
      );
      
      snowContainer.appendChild(flake);
    }
    
    container.appendChild(snowContainer);
    return snowContainer;
  };

  const createBlizzardEffect = (container: HTMLElement) => {
    const blizzardContainer = document.createElement('div');
    blizzardContainer.className = 'absolute inset-0 pointer-events-none z-5';
    
    for (let i = 0; i < 100; i++) {
      const flake = document.createElement('div');
      const size = Math.random() * 4 + 2;
      flake.className = 'absolute bg-white rounded-full opacity-80';
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.left = `${Math.random() * 100}%`;
      
      gsap.fromTo(flake,
        { y: -20, rotation: 0 },
        {
          y: window.innerHeight + 20,
          x: `+=${Math.random() * 200 - 100}`,
          rotation: 720,
          duration: Math.random() * 2 + 1,
          repeat: -1,
          delay: Math.random() * 2,
          ease: 'none'
        }
      );
      
      blizzardContainer.appendChild(flake);
    }
    
    container.appendChild(blizzardContainer);
    return blizzardContainer;
  };

  const createLightningEffect = (container: HTMLElement) => {
    const lightning = () => {
      const flash = document.createElement('div');
      flash.className = 'absolute inset-0 pointer-events-none z-10';
      flash.style.background = 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)';
      container.appendChild(flash);
      
      gsap.timeline()
        .to(flash, { opacity: 1, duration: 0.03 })
        .to(flash, { opacity: 0, duration: 0.1 })
        .to(flash, { opacity: 0.7, duration: 0.03 })
        .to(flash, { opacity: 0, duration: 0.15 })
        .call(() => flash.remove());
    };

    const interval = setInterval(() => {
      if (Math.random() < 0.4) {
        lightning();
      }
    }, 4000);

    setTimeout(() => clearInterval(interval), 60000); // Stop after 1 minute
  };

  return <div ref={containerRef} className="absolute inset-0 pointer-events-none" />;
};

export default ParticleEffects;
