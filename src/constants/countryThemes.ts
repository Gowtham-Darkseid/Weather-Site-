// Country-specific background videos and themes
export interface CountryTheme {
  video: string;
  fallbackGradient: string;
  name: string;
}

export const COUNTRY_THEMES: Record<string, CountryTheme> = {
  // European Countries
  'Sweden': {
    video: 'https://cdn.pixabay.com/video/2020/04/15/37058-409851547_large.mp4', // Forest landscape
    fallbackGradient: 'from-blue-600 via-green-500 to-yellow-400',
    name: 'Swedish Landscapes'
  },
  'Norway': {
    video: 'https://cdn.pixabay.com/video/2019/10/28/28626-366890234_large.mp4', // Mountain landscape
    fallbackGradient: 'from-blue-800 via-blue-600 to-white',
    name: 'Norwegian Fjords'
  },
  'France': {
    video: 'https://cdn.pixabay.com/video/2020/07/07/44219-437850298_large.mp4', // Countryside
    fallbackGradient: 'from-purple-500 via-blue-400 to-red-400',
    name: 'French Countryside'
  },
  'United Kingdom': {
    video: 'https://cdn.pixabay.com/video/2019/05/17/23268-339001234_large.mp4', // Green hills
    fallbackGradient: 'from-green-600 via-gray-500 to-green-400',
    name: 'British Countryside'
  },
  'Germany': {
    video: 'https://cdn.pixabay.com/video/2020/09/15/50123-456789123_large.mp4', // Forest and mountains
    fallbackGradient: 'from-green-700 via-gray-600 to-red-500',
    name: 'German Landscapes'
  },
  'Italy': {
    video: 'https://cdn.pixabay.com/video/2019/12/03/30456-378901234_large.mp4', // Mediterranean coast
    fallbackGradient: 'from-orange-400 via-yellow-500 to-green-500',
    name: 'Italian Countryside'
  },
  'Spain': {
    video: 'https://cdn.pixabay.com/video/2020/08/20/47890-445123456_large.mp4', // Spanish coast
    fallbackGradient: 'from-red-500 via-yellow-400 to-orange-500',
    name: 'Spanish Landscapes'
  },

  // North American Countries
  'United States': {
    video: 'https://cdn.pixabay.com/video/2016/03/26/2389-159292424_large.mp4', // American landscapes
    fallbackGradient: 'from-blue-600 via-white to-red-500',
    name: 'American Landscapes'
  },
  'Canada': {
    video: 'https://cdn.pixabay.com/video/2020/10/12/52345-467890123_large.mp4', // Canadian forests
    fallbackGradient: 'from-red-500 via-white to-red-500',
    name: 'Canadian Wilderness'
  },
  'Mexico': {
    video: 'https://cdn.pixabay.com/video/2019/11/08/29567-372345678_large.mp4', // Desert landscapes
    fallbackGradient: 'from-green-500 via-white to-red-500',
    name: 'Mexican Landscapes'
  },

  // Asian Countries
  'Japan': {
    video: 'https://cdn.pixabay.com/video/2020/03/25/35678-401234567_large.mp4', // Cherry blossoms
    fallbackGradient: 'from-pink-400 via-white to-red-600',
    name: 'Japanese Serenity'
  },
  'China': {
    video: 'https://cdn.pixabay.com/video/2017/08/24/12056-229909678_large.mp4', // Mountain landscapes
    fallbackGradient: 'from-red-600 via-yellow-400 to-red-600',
    name: 'Chinese Landscapes'
  },
  'India': {
    video: 'https://cdn.pixabay.com/video/2020/01/14/32901-385678901_large.mp4', // Tropical landscapes
    fallbackGradient: 'from-orange-500 via-white to-green-500',
    name: 'Indian Landscapes'
  },
  'South Korea': {
    video: 'https://cdn.pixabay.com/video/2019/06/22/24567-342345678_large.mp4', // Mountain scenery
    fallbackGradient: 'from-blue-500 via-white to-red-500',
    name: 'Korean Landscapes'
  },
  'Thailand': {
    video: 'https://cdn.pixabay.com/video/2020/05/08/39234-421234567_large.mp4', // Tropical paradise
    fallbackGradient: 'from-blue-400 via-yellow-300 to-red-500',
    name: 'Thai Paradise'
  },

  // Oceania
  'Australia': {
    video: 'https://cdn.pixabay.com/video/2019/12/15/31678-381234567_large.mp4', // Coastal landscapes
    fallbackGradient: 'from-red-600 via-yellow-400 to-blue-500',
    name: 'Australian Outback'
  },
  'New Zealand': {
    video: 'https://cdn.pixabay.com/video/2020/06/30/42567-433456789_large.mp4', // Mountain landscapes
    fallbackGradient: 'from-green-600 via-blue-400 to-white',
    name: 'New Zealand Beauty'
  },

  // African Countries
  'South Africa': {
    video: 'https://cdn.pixabay.com/video/2020/02/18/34789-393456789_large.mp4', // Savanna
    fallbackGradient: 'from-orange-600 via-yellow-400 to-green-500',
    name: 'African Savanna'
  },
  'Egypt': {
    video: 'https://cdn.pixabay.com/video/2019/08/05/26345-356789012_large.mp4', // Desert
    fallbackGradient: 'from-yellow-600 via-orange-400 to-red-500',
    name: 'Egyptian Desert'
  },

  // South American Countries
  'Brazil': {
    video: 'https://cdn.pixabay.com/video/2020/04/22/37890-413456789_large.mp4', // Tropical forest
    fallbackGradient: 'from-green-600 via-yellow-400 to-blue-500',
    name: 'Brazilian Paradise'
  },
  'Argentina': {
    video: 'https://cdn.pixabay.com/video/2019/10/11/28123-365678901_large.mp4', // Mountain landscapes
    fallbackGradient: 'from-blue-500 via-white to-blue-600',
    name: 'Argentinian Landscapes'
  },

  // Middle Eastern Countries
  'United Arab Emirates': {
    video: 'https://cdn.pixabay.com/video/2020/07/19/44890-441234567_large.mp4', // Desert and modern city
    fallbackGradient: 'from-gold via-orange-400 to-blue-500',
    name: 'UAE Luxury'
  },
  'Turkey': {
    video: 'https://cdn.pixabay.com/video/2019/05/30/23901-341234567_large.mp4', // Unique landscapes
    fallbackGradient: 'from-red-500 via-orange-400 to-yellow-400',
    name: 'Turkish Landscapes'
  },

  // Default fallback for countries not listed
  'default': {
    video: 'https://cdn.pixabay.com/video/2016/06/05/3768-168051719_large.mp4', // Generic nature scenery
    fallbackGradient: 'from-blue-500 via-green-400 to-blue-600',
    name: 'World Landscapes'
  }
};

export const getCountryTheme = (country: string): CountryTheme => {
  return COUNTRY_THEMES[country] || COUNTRY_THEMES['default'];
};
