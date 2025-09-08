import React from 'react';
import { Globe, Cloud } from 'lucide-react';

interface VideoToggleProps {
  showCountryVideo: boolean;
  onToggle: (showCountry: boolean) => void;
  countryName?: string;
}

const VideoToggle: React.FC<VideoToggleProps> = ({ 
  showCountryVideo, 
  onToggle, 
  countryName 
}) => {
  return (
    <div className="fixed top-20 right-6 z-20 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-2">
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onToggle(false)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
            !showCountryVideo
              ? 'bg-white/20 text-white shadow-lg'
              : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
          title="Weather-based background"
        >
          <Cloud size={18} />
          <span className="text-sm font-medium">Weather</span>
        </button>
        
        <button
          onClick={() => onToggle(true)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
            showCountryVideo
              ? 'bg-white/20 text-white shadow-lg'
              : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
          title={`${countryName || 'Country'}-based background`}
        >
          <Globe size={18} />
          <span className="text-sm font-medium">{countryName || 'Country'}</span>
        </button>
      </div>
    </div>
  );
};

export default VideoToggle;
