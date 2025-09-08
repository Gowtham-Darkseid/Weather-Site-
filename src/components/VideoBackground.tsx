import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { getCountryTheme } from '../constants/countryThemes';

interface VideoBackgroundProps {
  videoUrl: string;
  gradient: string;
  country?: string;
  showCountryVideo?: boolean;
}

const VideoBackground: React.FC<VideoBackgroundProps> = ({ 
  videoUrl, 
  gradient, 
  country, 
  showCountryVideo = false 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [currentVideo, setCurrentVideo] = useState(videoUrl);
  const [currentGradient, setCurrentGradient] = useState(gradient);

  useEffect(() => {
    if (showCountryVideo && country) {
      const countryTheme = getCountryTheme(country);
      setCurrentVideo(countryTheme.video);
      setCurrentGradient(countryTheme.fallbackGradient);
    } else {
      setCurrentVideo(videoUrl);
      setCurrentGradient(gradient);
    }
  }, [videoUrl, gradient, country, showCountryVideo]);

  useEffect(() => {
    if (videoRef.current && overlayRef.current) {
      // Animate video transition
      gsap.timeline()
        .to(overlayRef.current, { opacity: 0.8, duration: 0.5 })
        .to(videoRef.current, { opacity: 1, duration: 1.5, ease: "power2.out" }, "-=0.3")
        .to(overlayRef.current, { opacity: 0.3, duration: 1 }, "-=1");
    }
  }, [currentVideo]);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-1000"
        key={currentVideo}
      >
        <source src={currentVideo} type="video/mp4" />
        {/* Fallback gradient if video fails to load */}
        <div className={`w-full h-full bg-gradient-to-br ${currentGradient}`} />
      </video>

      {/* Gradient Overlay */}
      <div
        ref={overlayRef}
        className={`absolute inset-0 bg-gradient-to-br ${currentGradient} opacity-30 transition-opacity duration-1000`}
      />

      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
};

export default VideoBackground;
