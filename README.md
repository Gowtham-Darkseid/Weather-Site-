# 🌦️ Dynamic Weather App with Country-Specific Backgrounds

A beautiful, interactive weather application built with React and TypeScript that features dynamic background videos based on both weather conditions and country locations.

![Weather App Preview](https://img.shields.io/badge/React-18.x-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-blue) ![GSAP](https://img.shields.io/badge/GSAP-3.13-green)

## ✨ Features

### 🌍 **Dynamic Background Videos**
- **Weather-based backgrounds**: Videos change based on current weather conditions (sunny, rainy, cloudy, etc.)
- **Country-specific backgrounds**: Over 20 countries with unique landscape videos
- **Smooth transitions**: GSAP-powered animations between video changes
- **Intelligent fallbacks**: Gradient backgrounds if videos fail to load

### 🎛️ **Interactive Controls**
- **Video Toggle**: Switch between weather-based and country-specific background videos
- **Search Functionality**: Search for any city worldwide
- **Geolocation Support**: Automatically detects user's location
- **Responsive Design**: Works seamlessly on all device sizes

### 🌤️ **Weather Features**
- **Current Weather**: Real-time temperature, feels-like, humidity, and wind speed
- **7-Day Forecast**: Extended weather predictions with daily highs and lows
- **Weather Icons**: Dynamic icons that match current conditions
- **Particle Effects**: Animated particles that respond to weather conditions

### 🎨 **Visual Enhancements**
- **Glassmorphism UI**: Modern backdrop blur effects
- **Smooth Animations**: GSAP-powered transitions and entrance effects
- **Custom Gradients**: Color schemes that match weather/country themes
- **Task Management**: Built-in task list with interactive features

## 🚀 Technologies Used

- **Frontend Framework**: React 19.1.1 with TypeScript
- **Styling**: Tailwind CSS 3.4 with custom configurations
- **Animations**: GSAP 3.13 for smooth transitions
- **Icons**: Lucide React for modern, clean icons
- **API**: Weather API integration for real-time data
- **Build Tool**: React Scripts 5.0.1
- **Development**: PostCSS for CSS processing

## 📱 Supported Countries

The app includes custom background videos for:

### 🇪🇺 Europe
- Sweden, Norway, France, United Kingdom, Germany, Italy, Spain

### 🌎 North America  
- United States, Canada, Mexico

### 🌏 Asia
- Japan, China, India, South Korea, Thailand

### 🌊 Oceania
- Australia, New Zealand

### 🌍 Africa
- South Africa, Egypt

### 🌎 South America
- Brazil, Argentina

### 🏜️ Middle East
- United Arab Emirates, Turkey

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
