import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const useWeatherAnimations = () => {
  const createRainEffect = (container: HTMLElement) => {
    // Clear existing rain
    const existingRain = container.querySelectorAll('.rain-drop');
    existingRain.forEach(drop => drop.remove());

    const rainContainer = document.createElement('div');
    rainContainer.className = 'rain-container absolute inset-0 pointer-events-none z-5';
    
    for (let i = 0; i < 100; i++) {
      const drop = document.createElement('div');
      drop.className = 'rain-drop absolute w-0.5 h-4 bg-white/40';
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.animationDelay = `${Math.random() * 2}s`;
      
      gsap.set(drop, { y: -20 });
      gsap.to(drop, {
        y: window.innerHeight + 20,
        duration: Math.random() * 1 + 0.5,
        repeat: -1,
        ease: 'none',
        delay: Math.random() * 2
      });
      
      rainContainer.appendChild(drop);
    }
    
    container.appendChild(rainContainer);
    return rainContainer;
  };

  const createSnowEffect = (container: HTMLElement) => {
    // Clear existing snow
    const existingSnow = container.querySelectorAll('.snow-flake');
    existingSnow.forEach(flake => flake.remove());

    const snowContainer = document.createElement('div');
    snowContainer.className = 'snow-container absolute inset-0 pointer-events-none z-5';
    
    for (let i = 0; i < 50; i++) {
      const flake = document.createElement('div');
      const size = Math.random() * 6 + 2;
      flake.className = 'snow-flake absolute bg-white rounded-full opacity-80';
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.left = `${Math.random() * 100}%`;
      
      gsap.set(flake, { y: -20 });
      gsap.to(flake, {
        y: window.innerHeight + 20,
        x: `+=${Math.random() * 100 - 50}`,
        duration: Math.random() * 3 + 2,
        repeat: -1,
        ease: 'none',
        delay: Math.random() * 5
      });
      
      snowContainer.appendChild(flake);
    }
    
    container.appendChild(snowContainer);
    return snowContainer;
  };

  const createLightningEffect = (container: HTMLElement) => {
    const lightning = () => {
      const flash = document.createElement('div');
      flash.className = 'absolute inset-0 bg-white pointer-events-none z-10';
      container.appendChild(flash);
      
      gsap.timeline()
        .to(flash, { opacity: 0.8, duration: 0.05 })
        .to(flash, { opacity: 0, duration: 0.1 })
        .to(flash, { opacity: 0.6, duration: 0.05 })
        .to(flash, { opacity: 0, duration: 0.2 })
        .call(() => flash.remove());
    };

    const interval = setInterval(() => {
      if (Math.random() < 0.3) { // 30% chance every interval
        lightning();
      }
    }, 3000);

    return () => clearInterval(interval);
  };

  const createWeatherParticles = (weatherType: string, container: HTMLElement) => {
    // Clean up existing effects
    const existingEffects = container.querySelectorAll('.rain-container, .snow-container');
    existingEffects.forEach(effect => effect.remove());

    switch (weatherType.toLowerCase()) {
      case 'rain':
      case 'light rain':
      case 'heavy rain':
        return createRainEffect(container);
      case 'snow':
      case 'light snow':
      case 'heavy snow':
        return createSnowEffect(container);
      case 'thunderstorm':
        return createLightningEffect(container);
      default:
        return null;
    }
  };

  const animateWeatherTransition = (element: HTMLElement, callback?: () => void) => {
    gsap.timeline()
      .to(element, {
        scale: 1.05,
        opacity: 0.8,
        duration: 0.5,
        ease: 'power2.out'
      })
      .call(() => callback && callback())
      .to(element, {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: 'back.out(1.7)'
      });
  };

  return {
    createWeatherParticles,
    animateWeatherTransition,
    createRainEffect,
    createSnowEffect,
    createLightningEffect
  };
};

export default useWeatherAnimations;
