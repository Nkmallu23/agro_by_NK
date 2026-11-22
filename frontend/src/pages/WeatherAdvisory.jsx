import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Card from '../components/Card';
import VoiceButton from '../components/VoiceButton';
import LoadingSpinner from '../components/LoadingSpinner';

const SAMPLE_CURRENT = {
  city: { en: 'Bangalore, Karnataka', kn: 'ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ' },
  temp: 28,
  feelsLike: 30,
  humidity: 65,
  wind: 12,
  windDir: { en: 'SW', kn: 'ನೈ-ಪ' },
  condition: { en: 'Partly Cloudy', kn: 'ಭಾಗಶಃ ಮೋಡ' },
  icon: '⛅',
  uv: 6,
  visibility: 8,
  pressure: 1012,
  sunrise: '06:15',
  sunset: '18:02',
};

const SAMPLE_FORECAST = [
  { day: { en: 'Today', kn: 'ಇಂದು' }, icon: '⛅', high: 29, low: 19, condition: { en: 'Partly Cloudy', kn: 'ಭಾಗಶಃ ಮೋಡ' }, rain: 20, humidity: 65 },
  { day: { en: 'Tomorrow', kn: 'ನಾಳೆ' }, icon: '🌧️', high: 26, low: 18, condition: { en: 'Light Rain', kn: 'ಸಣ್ಣ ಮಳೆ' }, rain: 70, humidity: 80 },
  { day: { en: 'Day 3', kn: 'ದಿನ 3' }, icon: '⛈️', high: 24, low: 17, condition: { en: 'Thunderstorm', kn: 'ಗುಡುಗು ಮಳೆ' }, rain: 85, humidity: 90 },
  { day: { en: 'Day 4', kn: 'ದಿನ 4' }, icon: '🌤️', high: 27, low: 18, condition: { en: 'Mostly Sunny', kn: 'ಹೆಚ್ಚಾಗಿ ಬಿಸಿಲು' }, rain: 10, humidity: 55 },
  { day: { en: 'Day 5', kn: 'ದಿನ 5' }, icon: '☀️', high: 30, low: 19, condition: { en: 'Sunny', kn: 'ಬಿಸಿಲು' }, rain: 5, humidity: 50 },
];

const WEATHER_ADVISORIES = [
  {
    id: 'rain',
    icon: '🌧️',
    title: { en: 'Rain Advisory', kn: 'ಮಳೆ ಸಲಹೆ' },
    condition: { en: 'Expected rainfall in next 48 hours', kn: 'ಮುಂದಿನ 48 ಗಂಟೆಗಳಲ್ಲಿ ಮಳೆ ನಿರೀಕ್ಷಿತ' },
    tips: {
      en: [
        '🚫 Do NOT spray pesticides or fertilizers – rain will wash them away',
        '💧 Stop irrigation – natural rainfall will suffice',
        '🌾 Harvest mature crops immediately to avoid grain damage',
        '🏗️ Ensure proper drainage channels are clear',
        '🛡️ Cover harvested produce with tarpaulin',
        '⏰ Delay transplanting by 2-3 days until soil settles',
      ],
      kn: [
        '🚫 ಕೀಟನಾಶಕ ಅಥವಾ ಗೊಬ್ಬರ ಸಿಂಪಡಿಸಬೇಡಿ',
        '💧 ನೀರಾವರಿ ನಿಲ್ಲಿಸಿ',
        '🌾 ಪಕ್ವ ಬೆಳೆಗಳನ್ನು ತಕ್ಷಣ ಕೊಯ್ಲು ಮಾಡಿ',
        '🏗️ ಒಳಚರಂಡಿ ಕಾಲುವೆಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ',
        '🛡️ ಕೊಯ್ಲು ಮಾಡಿದ ಉತ್ಪನ್ನಗಳನ್ನು ಮುಚ್ಚಿ',
      ],
    },
    color: 'blue',
  },
  {
    id: 'heat',
    icon: '🌡️',
    title: { en: 'High Temperature Advisory', kn: 'ಹೆಚ್ಚಿನ ತಾಪಮಾನ ಸಲಹೆ' },
    condition: { en: 'Temperature above 35°C expected', kn: '35°C ಮೇಲೆ ತಾಪಮಾನ ನಿರೀಕ್ಷಿತ' },
    tips: {
      en: [
        '💦 Irrigate in early morning (before 8 AM) or late evening',
        '🌿 Apply mulch (5-10 cm) to retain soil moisture',
        '🏕️ Provide temporary shade for nursery seedlings',
        '🧴 Apply kaolin clay spray on fruit crops to reduce heat stress',
        '⏰ Avoid field work during 11 AM - 3 PM',
        '💧 Increase irrigation frequency – lighter but more frequent watering',
      ],
      kn: [
        '💦 ಬೆಳಿಗ್ಗೆ (8 AM ಮೊದಲು) ಅಥವಾ ಸಂಜೆ ನೀರು ಹಾಕಿ',
        '🌿 ಮಣ್ಣಿನ ತೇವಾಂಶ ಕಾಪಾಡಲು ಮಲ್ಚಿಂಗ್ ಹಾಕಿ',
        '🏕️ ನರ್ಸರಿ ಸಸಿಗಳಿಗೆ ತಾತ್ಕಾಲಿಕ ನೆರಳು ಒದಗಿಸಿ',
        '⏰ 11 AM - 3 PM ನಡುವೆ ಹೊಲ ಕೆಲಸ ತಪ್ಪಿಸಿ',
      ],
    },
    color: 'red',
  },
  {
    id: 'cold',
    icon: '❄️',
    title: { en: 'Cold Weather Advisory', kn: 'ಶೀತ ಹವಾಮಾನ ಸಲಹೆ' },
    condition: { en: 'Temperature below 10°C expected', kn: '10°C ಕೆಳಗೆ ತಾಪಮಾನ ನಿರೀಕ್ಷಿತ' },
    tips: {
      en: [
        '🧊 Cover tender crops with straw or polythene sheets at night',
        '🔥 Create smoke screens at field borders during frost nights',
        '💧 Light irrigation in evening – wet soil releases heat at night',
        '🌱 Delay sowing of cold-sensitive crops',
        '🏠 Move nursery trays to sheltered locations',
        '🌾 Apply potassium fertilizer to improve frost tolerance',
      ],
      kn: [
        '🧊 ರಾತ್ರಿ ಮೃದು ಬೆಳೆಗಳನ್ನು ಹುಲ್ಲು ಅಥವಾ ಪಾಲಿಥೀನ್ ಹಾಳೆಗಳಿಂದ ಮುಚ್ಚಿ',
        '💧 ಸಂಜೆ ಹಗುರ ನೀರಾವರಿ',
        '🌱 ಶೀತ-ಸಂವೇದನಾ ಬೆಳೆಗಳ ಬಿತ್ತನೆ ವಿಳಂಬಿಸಿ',
      ],
    },
    color: 'cyan',
  },
  {
    id: 'wind',
    icon: '💨',
    title: { en: 'Wind Advisory', kn: 'ಗಾಳಿ ಸಲಹೆ' },
    condition: { en: 'Wind speed above 30 km/h expected', kn: '30 km/h ಮೇಲೆ ಗಾಳಿ ವೇಗ ನಿರೀಕ್ಷಿತ' },
    tips: {
      en: [
        '🚫 Do NOT spray any chemicals – drift will waste chemicals and harm other crops',
        '🌾 Stake tall crops (banana, sugarcane) to prevent lodging',
        '🏗️ Secure greenhouse/polyhouse covers and nursery shade nets',
        '💧 Avoid sprinkler irrigation – wind causes uneven distribution',
        '🌳 Check windbreaks and repair damaged shelterbelts',
      ],
      kn: [
        '🚫 ರಾಸಾಯನಿಕಗಳನ್ನು ಸಿಂಪಡಿಸಬೇಡಿ',
        '🌾 ಎತ್ತರದ ಬೆಳೆಗಳಿಗೆ ಆಧಾರ ಕೊಡಿ',
        '💧 ಸ್ಪ್ರಿಂಕ್ಲರ್ ನೀರಾವರಿ ತಪ್ಪಿಸಿ',
      ],
    },
    color: 'gray',
  },
];

const SEASON_CALENDAR = [
  {
    season: { en: 'Kharif (June-Oct)', kn: 'ಖಾರಿಫ್ (ಜೂನ್-ಅಕ್ಟೋ)' },
    icon: '🌧️',
    crops: { en: 'Rice, Ragi, Maize, Groundnut, Cotton, Soybean', kn: 'ಭತ್ತ, ರಾಗಿ, ಮೆಕ್ಕೆಜೋಳ, ಕಡಲೆಕಾಯಿ' },
    activities: {
      en: 'Land preparation, sowing, transplanting, pest monitoring',
      kn: 'ಭೂಮಿ ತಯಾರಿಕೆ, ಬಿತ್ತನೆ, ನಾಟಿ, ಕೀಟ ಮೇಲ್ವಿಚಾರಣೆ',
    },
    color: 'bg-green-100 border-green-300',
  },
  {
    season: { en: 'Rabi (Oct-Feb)', kn: 'ರಬಿ (ಅಕ್ಟೋ-ಫೆಬ್ರ)' },
    icon: '❄️',
    crops: { en: 'Wheat, Bengal Gram, Sunflower, Safflower, Jowar', kn: 'ಗೋಧಿ, ಕಡಲೆ, ಸೂರ್ಯಕಾಂತಿ, ಕುಸುಬೆ, ಜೋಳ' },
    activities: {
      en: 'Winter sowing, irrigation management, harvest planning',
      kn: 'ಚಳಿಗಾಲದ ಬಿತ್ತನೆ, ನೀರಾವರಿ ನಿರ್ವಹಣೆ',
    },
    color: 'bg-blue-100 border-blue-300',
  },
  {
    season: { en: 'Summer (Feb-May)', kn: 'ಬೇಸಿಗೆ (ಫೆಬ್ರ-ಮೇ)' },
    icon: '☀️',
    crops: { en: 'Watermelon, Cucumber, Sunflower, Groundnut, Vegetables', kn: 'ಕಲ್ಲಂಗಡಿ, ಸೌತೆಕಾಯಿ, ಸೂರ್ಯಕಾಂತಿ, ತರಕಾರಿಗಳು' },
    activities: {
      en: 'Summer plowing, green manure crops, land preparation for Kharif',
      kn: 'ಬೇಸಿಗೆ ಉಳುಮೆ, ಹಸಿರೆಲೆ ಗೊಬ್ಬರ ಬೆಳೆಗಳು',
    },
    color: 'bg-amber-100 border-amber-300',
  },
];

const advisoryColors = {
  blue: { bg: 'bg-blue-50', border: 'border-blue-300', heading: 'text-blue-800' },
  red: { bg: 'bg-red-50', border: 'border-red-300', heading: 'text-red-800' },
  cyan: { bg: 'bg-cyan-50', border: 'border-cyan-300', heading: 'text-cyan-800' },
  gray: { bg: 'bg-gray-50', border: 'border-gray-300', heading: 'text-gray-800' },
};

export default function WeatherAdvisory() {
  const { t, language } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [activeAdvisory, setActiveAdvisory] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 text-white">
        <div className="max-w-5xl mx-auto px-4 py-10 sm:py-14 text-center">
          <div className="text-5xl mb-3">🌦️</div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            {language === 'kn' ? 'ಹವಾಮಾನ ಮತ್ತು ಕೃಷಿ ಸಲಹೆ' : 'Weather & Farming Advisory'}
          </h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            {language === 'kn'
              ? 'ಹವಾಮಾನ ಆಧಾರಿತ ಕೃಷಿ ಸಲಹೆ ಮತ್ತು ಋತು ಕ್ಯಾಲೆಂಡರ್'
              : 'Weather-based farming advice and seasonal calendar'}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Sample Data Banner */}
        <div className="bg-blue-50 border-2 border-blue-400 rounded-xl p-4 mb-6 flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">📊</span>
          <div>
            <p className="font-bold text-blue-800 text-sm">
              {language === 'kn' ? 'ಮಾದರಿ/ಡೆಮೊ ಹವಾಮಾನ ಡೇಟಾ' : 'Sample / Demo Weather Data'}
            </p>
            <p className="text-blue-700 text-sm mt-1">
              {language === 'kn'
                ? 'ಇದು ಮಾದರಿ ಡೇಟಾ. ನೈಜ ಸಮಯದ ಡೇಟಾಗಾಗಿ ಹವಾಮಾನ API ಸಂಪರ್ಕಿಸಿ.'
                : 'This displays sample data for demonstration. Connect a weather API for live, real-time data.'}
            </p>
          </div>
        </div>

        {/* Current Weather Card */}
        <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl text-white p-6 sm:p-8 mb-6 shadow-lg">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="text-center sm:text-left flex-1">
              <p className="text-blue-200 text-sm font-medium mb-1">
                📍 {SAMPLE_CURRENT.city[language]}
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-4">
                <span className="text-7xl">{SAMPLE_CURRENT.icon}</span>
                <div>
                  <div className="text-5xl sm:text-6xl font-bold">{SAMPLE_CURRENT.temp}°C</div>
                  <p className="text-blue-200 text-sm mt-1">
                    {language === 'kn' ? 'ಅನಿಸಿಕೆ' : 'Feels like'} {SAMPLE_CURRENT.feelsLike}°C
                  </p>
                </div>
              </div>
              <p className="text-xl mt-2">{SAMPLE_CURRENT.condition[language]}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm w-full sm:w-auto">
              <div className="bg-white/15 backdrop-blur rounded-lg p-3 text-center">
                <p className="text-blue-200 text-xs">{language === 'kn' ? 'ಆರ್ದ್ರತೆ' : 'Humidity'}</p>
                <p className="text-lg font-semibold">💧 {SAMPLE_CURRENT.humidity}%</p>
              </div>
              <div className="bg-white/15 backdrop-blur rounded-lg p-3 text-center">
                <p className="text-blue-200 text-xs">{language === 'kn' ? 'ಗಾಳಿ' : 'Wind'}</p>
                <p className="text-lg font-semibold">💨 {SAMPLE_CURRENT.wind} km/h</p>
              </div>
              <div className="bg-white/15 backdrop-blur rounded-lg p-3 text-center">
                <p className="text-blue-200 text-xs">{language === 'kn' ? 'UV ಸೂಚ್ಯಂಕ' : 'UV Index'}</p>
                <p className="text-lg font-semibold">☀️ {SAMPLE_CURRENT.uv}</p>
              </div>
              <div className="bg-white/15 backdrop-blur rounded-lg p-3 text-center">
                <p className="text-blue-200 text-xs">{language === 'kn' ? 'ಒತ್ತಡ' : 'Pressure'}</p>
                <p className="text-lg font-semibold">🔵 {SAMPLE_CURRENT.pressure} hPa</p>
              </div>
              <div className="bg-white/15 backdrop-blur rounded-lg p-3 text-center">
                <p className="text-blue-200 text-xs">{language === 'kn' ? 'ಸೂರ್ಯೋದಯ' : 'Sunrise'}</p>
                <p className="text-lg font-semibold">🌅 {SAMPLE_CURRENT.sunrise}</p>
              </div>
              <div className="bg-white/15 backdrop-blur rounded-lg p-3 text-center">
                <p className="text-blue-200 text-xs">{language === 'kn' ? 'ಸೂರ್ಯಾಸ್ತ' : 'Sunset'}</p>
                <p className="text-lg font-semibold">🌇 {SAMPLE_CURRENT.sunset}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Day Forecast */}
        <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
          📅 {language === 'kn' ? '5-ದಿನ ಮುನ್ಸೂಚನೆ' : '5-Day Forecast'}
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-4 mb-8 snap-x snap-mandatory scrollbar-thin">
          {SAMPLE_FORECAST.map((day, i) => (
            <div
              key={i}
              className={`flex-shrink-0 w-36 snap-start bg-white rounded-xl border-2 p-4 text-center transition-all hover:shadow-md ${
                i === 0 ? 'border-blue-400 shadow-md' : 'border-gray-200'
              }`}
            >
              <p className="text-sm font-semibold text-gray-700 mb-2">{day.day[language]}</p>
              <div className="text-4xl mb-2">{day.icon}</div>
              <p className="text-xs text-gray-500 mb-2">{day.condition[language]}</p>
              <div className="flex justify-center items-center gap-2 text-sm mb-2">
                <span className="font-bold text-red-500">{day.high}°</span>
                <span className="text-gray-400">/</span>
                <span className="font-bold text-blue-500">{day.low}°</span>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>🌧️ {day.rain}%</span>
                <span>💧 {day.humidity}%</span>
              </div>
            </div>
          ))}
        </div>

        {/* Alert Cards */}
        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 mb-8 flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">🚨</span>
          <div>
            <p className="font-bold text-red-800">
              {language === 'kn' ? 'ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ' : 'Weather Alert'}
            </p>
            <p className="text-red-700 text-sm mt-1">
              ⛈️ {language === 'kn'
                ? 'ಮುಂದಿನ 2 ದಿನಗಳಲ್ಲಿ ಗುಡುಗು ಮಳೆ ನಿರೀಕ್ಷಿತ. ಬೆಳೆ ರಕ್ಷಣೆ ಕ್ರಮಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.'
                : 'Thunderstorms expected in next 2 days. Take crop protection measures. Avoid field work during lightning.'}
            </p>
          </div>
        </div>

        {/* Farming Advisories */}
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          🌾 {language === 'kn' ? 'ಕೃಷಿ ಸಲಹೆಗಳು' : 'Farming Advisories'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {WEATHER_ADVISORIES.map((adv) => {
            const colors = advisoryColors[adv.color];
            const isActive = activeAdvisory === adv.id;

            return (
              <div
                key={adv.id}
                className={`rounded-xl border-2 overflow-hidden transition-all duration-300 ${colors.bg} ${colors.border} ${
                  isActive ? 'shadow-lg' : 'shadow-sm'
                }`}
              >
                <button
                  onClick={() => setActiveAdvisory(isActive ? null : adv.id)}
                  className="w-full text-left p-4 focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{adv.icon}</span>
                    <div className="flex-1">
                      <h3 className={`font-bold ${colors.heading}`}>{adv.title[language]}</h3>
                      <p className="text-sm text-gray-600 mt-0.5">{adv.condition[language]}</p>
                    </div>
                    <svg
                      className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    isActive ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-4 pb-4 border-t border-gray-200/50">
                    <div className="flex justify-end mt-2 mb-2">
                      <VoiceButton
                        text={`${adv.title[language]}. ${adv.tips[language].join('. ')}`}
                        lang={language === 'kn' ? 'kn-IN' : 'en-IN'}
                      />
                    </div>
                    <ul className="space-y-2">
                      {adv.tips[language].map((tip, i) => (
                        <li key={i} className="text-sm text-gray-700 leading-relaxed">{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Seasonal Calendar */}
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          📆 {language === 'kn' ? 'ಋತು ಕೃಷಿ ಕ್ಯಾಲೆಂಡರ್' : 'Seasonal Farming Calendar'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {SEASON_CALENDAR.map((season, i) => (
            <div key={i} className={`rounded-xl border-2 ${season.color} p-5`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">{season.icon}</span>
                <h3 className="font-bold text-gray-800">{season.season[language]}</h3>
              </div>
              <div className="mb-3">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  {language === 'kn' ? 'ಬೆಳೆಗಳು' : 'Crops'}
                </p>
                <p className="text-sm text-gray-700">{season.crops[language]}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  {language === 'kn' ? 'ಚಟುವಟಿಕೆಗಳು' : 'Activities'}
                </p>
                <p className="text-sm text-gray-700">{season.activities[language]}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Info */}
        <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-6 text-center mb-6">
          <div className="text-3xl mb-2">📡</div>
          <p className="font-semibold text-blue-800">
            {language === 'kn' ? 'ನೈಜ-ಸಮಯ ಡೇಟಾ ಬೇಕೇ?' : 'Need Real-Time Data?'}
          </p>
          <p className="text-blue-700 text-sm mt-1 max-w-lg mx-auto">
            {language === 'kn'
              ? 'ನೈಜ-ಸಮಯದ ಹವಾಮಾನ ನವೀಕರಣಗಳಿಗಾಗಿ ನಿಮ್ಮ ಸ್ಥಳೀಯ ಕೃಷಿ ಇಲಾಖೆಯ ಹವಾಮಾನ ಸೇವೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.'
              : 'Check IMD (India Meteorological Department) or your local agriculture department for real-time weather updates and alerts.'}
          </p>
        </div>
      </div>
    </div>
  );
}
