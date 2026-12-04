import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useFarmer } from '../context/FarmerContext';
import Card from '../components/Card';
import {
  SunIcon,
  ShieldExclamationIcon,
  BeakerIcon,
  BookOpenIcon,
  CloudIcon,
  AcademicCapIcon,
  BugAntIcon,
  SparklesIcon,
  ChartBarIcon,
  ClockIcon,
  ArrowRightIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  CheckBadgeIcon,
  ViewfinderCircleIcon,
  CameraIcon,
} from '@heroicons/react/24/outline';

const TIPS = [
  { en: 'Always test soil before planting season to ensure optimal nutrient levels.', kn: 'ಬಿತ್ತನೆ ಕಾಲಕ್ಕೆ ಮುನ್ನ ಮಣ್ಣನ್ನು ಪರೀಕ್ಷಿಸಿ.' },
  { en: 'Use neem-based bio-pesticides as a safer alternative to chemical sprays.', kn: 'ರಾಸಾಯನಿಕ ಸಿಂಪಡಣೆಗೆ ಬದಲಾಗಿ ಬೇವಿನ ಜೈವಿಕ ಕೀಟನಾಶಕ ಬಳಸಿ.' },
  { en: 'Rotate crops every season to maintain soil health and reduce pest buildup.', kn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯಕ್ಕಾಗಿ ಪ್ರತಿ ಋತುವಿನಲ್ಲಿ ಬೆಳೆ ಬದಲಿಸಿ.' },
  { en: 'Mulching reduces water evaporation and suppresses weed growth.', kn: 'ಹೊದಿಕೆಯು ನೀರಿನ ಆವಿಯಾಗುವಿಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.' },
  { en: 'Harvest crops early in the morning for best quality produce.', kn: 'ಉತ್ತಮ ಗುಣಮಟ್ಟಕ್ಕಾಗಿ ಬೆಳಗ್ಗೆ ಬೇಗ ಬೆಳೆ ಕೊಯ್ಲು ಮಾಡಿ.' },
];

const SAFETY_ALERTS = [
  { type: 'danger', icon: ExclamationTriangleIcon, en: 'Never mix two different pesticides without expert guidance.', kn: 'ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನವಿಲ್ಲದೆ ಎರಡು ಕೀಟನಾಶಕಗಳನ್ನು ಬೆರೆಸಬೇಡಿ.' },
  { type: 'warning', icon: ShieldExclamationIcon, en: 'Wear gloves, mask, and goggles when handling any chemical spray.', kn: 'ರಾಸಾಯನಿಕ ಸಿಂಪಡಣೆ ಸಮಯದಲ್ಲಿ ಕೈಗವಸು, ಮಾಸ್ಕ್ ಧರಿಸಿ.' },
  { type: 'info', icon: InformationCircleIcon, en: 'Store pesticides away from food, water, and reach of children.', kn: 'ಕೀಟನಾಶಕಗಳನ್ನು ಆಹಾರ ಮತ್ತು ಮಕ್ಕಳ ಕೈಗೆಟುಕದಂತೆ ಇಡಿ.' },
];

const FEATURES = [
  { key: 'aiAssistant', emoji: '🤖', route: '/assistant', icon: SparklesIcon, isNew: true, en: { title: 'Farmer Assistant', desc: 'Conversational agricultural scientist in Kannada & English' }, kn: { title: 'ಕೃಷಿ ಮಿತ್ರ', desc: 'ಕೃಷಿ ವಿಜ್ಞಾನಿಯೊಂದಿಗೆ ಕನ್ನಡ/ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ' } },
  { key: 'smartScanner', emoji: '📸', route: '/scanner', icon: ViewfinderCircleIcon, isNew: true, en: { title: 'Smart Scanner', desc: 'Scan crops, soil, fertilizers, and seeds with smart vision' }, kn: { title: 'ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್', desc: 'ಬೆಳೆ, ಮಣ್ಣು, ಗೊಬ್ಬರ, ಬೀಜಗಳನ್ನು ಸ್ಮಾರ್ಟ್ ದೃಷ್ಟಿಯಿಂದ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ' } },
  { key: 'sprayingAdvisory', emoji: '🚿', route: '/spraying-advisory', icon: BeakerIcon, isNew: true, en: { title: 'Spraying Advisory', desc: 'Step-by-step crop, pest & intended-use check with verified PPQS/CIBRC labels' }, kn: { title: 'ಸಿಂಪಡಣೆ ಸಲಹೆ', desc: 'ಬೆಳೆ, ಕೀಟ ಮತ್ತು ಬಳಕೆಯ ಉದ್ದೇಶ ದೃಢೀಕರಿಸಿ ಅಧಿಕೃತ PPQS/CIBRC ಲೇಬಲ್ ಪಡೆಯಿರಿ' } },
  { key: 'seedScanner', emoji: '🌾', route: '/scanner/seed', icon: ViewfinderCircleIcon, isNew: true, en: { title: 'Seed Scanner', desc: 'Inspect seed photos or enter details manually for pest & treatment guidance' }, kn: { title: 'ಬೀಜ ಸ್ಕ್ಯಾನರ್', desc: 'ಬೀಜದ ಫೋಟೋ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಅಥವಾ ಕೈಯಾರೆ ನಮೂದಿಸಿ ಕೀಟ ಮತ್ತು ಚಿಕಿತ್ಸೆ ಮಾರ್ಗದರ್ಶಿ ಪಡೆಯಿರಿ' } },
  { key: 'cropAdvisory', emoji: '🌱', route: '/crops', icon: SunIcon, en: { title: 'Crop Advisory', desc: 'Get guidance on crop selection and management' }, kn: { title: 'ಬೆಳೆ ಸಲಹೆ', desc: 'ಬೆಳೆ ಆಯ್ಕೆ ಮತ್ತು ನಿರ್ವಹಣೆ ಮಾರ್ಗದರ್ಶನ' } },
  { key: 'pesticide', emoji: '🧪', route: '/pesticide-advisory', icon: BeakerIcon, en: { title: 'Pesticide Info', desc: 'Safe usage guidelines and alternatives' }, kn: { title: 'ಕೀಟನಾಶಕ ಮಾಹಿತಿ', desc: 'ಸುರಕ್ಷಿತ ಬಳಕೆ ಮಾರ್ಗಸೂಚಿಗಳು' } },
  { key: 'organic', emoji: '🌿', route: '/organic-farming', icon: SparklesIcon, en: { title: 'Organic Farming', desc: 'Natural methods for sustainable agriculture' }, kn: { title: 'ಸಾವಯವ ಕೃಷಿ', desc: 'ಸುಸ್ಥಿರ ಕೃಷಿಗಾಗಿ ನೈಸರ್ಗಿಕ ವಿಧಾನಗಳು' } },
  { key: 'disease', emoji: '🔬', route: '/crop-diseases', icon: BugAntIcon, en: { title: 'Disease Guide', desc: 'Identify and treat crop diseases early' }, kn: { title: 'ರೋಗ ಮಾರ್ಗದರ್ಶಿ', desc: 'ಬೆಳೆ ರೋಗಗಳನ್ನು ಗುರುತಿಸಿ ಚಿಕಿತ್ಸೆ ನೀಡಿ' } },
  { key: 'weather', emoji: '🌤️', route: '/weather', icon: CloudIcon, en: { title: 'Weather', desc: 'Local weather forecasts and advisories' }, kn: { title: 'ಹವಾಮಾನ', desc: 'ಸ್ಥಳೀಯ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಗಳು' } },
  { key: 'learning', emoji: '📚', route: '/learning', icon: AcademicCapIcon, en: { title: 'Learning Center', desc: 'Articles and videos on modern farming' }, kn: { title: 'ಕಲಿಕಾ ಕೇಂದ್ರ', desc: 'ಆಧುನಿಕ ಕೃಷಿ ಲೇಖನಗಳು ಮತ್ತು ವೀಡಿಯೊಗಳು' } },
];

const RECENT_ACTIVITY = [
  { en: 'Rice crop advisory updated', kn: 'ಭತ್ತದ ಬೆಳೆ ಸಲಹೆ ನವೀಕರಿಸಲಾಗಿದೆ', time: '2h ago', timeKn: '2 ಗಂಟೆ ಹಿಂದೆ' },
  { en: 'New organic pest control method added', kn: 'ಹೊಸ ಸಾವಯವ ಕೀಟ ನಿಯಂತ್ರಣ ವಿಧಾನ ಸೇರಿಸಲಾಗಿದೆ', time: '5h ago', timeKn: '5 ಗಂಟೆ ಹಿಂದೆ' },
  { en: 'Weather alert: Rain expected this week', kn: 'ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ: ಈ ವಾರ ಮಳೆ ನಿರೀಕ್ಷೆ', time: '1d ago', timeKn: '1 ದಿನ ಹಿಂದೆ' },
  { en: 'Tomato blight disease guide published', kn: 'ಟೊಮೇಟೊ ಸೊರಗು ರೋಗ ಮಾರ್ಗದರ್ಶಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ', time: '2d ago', timeKn: '2 ದಿನ ಹಿಂದೆ' },
];

const STATS = [
  { value: '75+', icon: CheckBadgeIcon, en: { label: 'Crops Supported' }, kn: { label: 'ಬೆಳೆಗಳು ಬೆಂಬಲಿತ' } },
  { value: '25+', icon: SparklesIcon, en: { label: 'Organic Methods' }, kn: { label: 'ಸಾವಯವ ವಿಧಾನಗಳು' } },
  { value: '50+', icon: ShieldExclamationIcon, en: { label: 'Safety Guidelines' }, kn: { label: 'ಸುರಕ್ಷತಾ ಮಾರ್ಗಸೂಚಿಗಳು' } },
];

export default function Home() {
  const { t, language } = useLanguage();
  const { farmer } = useFarmer();
  const navigate = useNavigate();
  const [tipIndex, setTipIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(new Set());
  const cardRefs = useRef([]);

  // Rotate tip every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % TIPS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Intersection observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, entry.target.dataset.idx]));
          }
        });
      },
      { threshold: 0.1 }
    );
    cardRefs.current.forEach((ref) => ref && observer.observe(ref));
    return () => observer.disconnect();
  }, []);

  const tip = TIPS[tipIndex];
  const alertColors = { danger: 'border-red-500 bg-red-50', warning: 'border-amber-500 bg-amber-50', info: 'border-blue-500 bg-blue-50' };
  const alertText = { danger: 'text-red-700', warning: 'text-amber-700', info: 'text-blue-700' };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl">🌾</div>
          <div className="absolute top-20 right-20 text-6xl">🌿</div>
          <div className="absolute bottom-10 left-1/3 text-7xl">🌱</div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 animate-fade-in flex items-center justify-center gap-3 flex-wrap">
              <span>{t('home.welcomeBanner') || (language === 'kn' ? 'ಸ್ವಾಗತ, ರೈತರೇ!' : 'Welcome, Farmer!')}</span>
              <img
                src="/images/agroguide-emblem.png"
                alt="AgroGuide"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain rounded-full bg-white/95 p-1 shadow-md inline-block"
              />
            </h1>
            <p className="text-lg sm:text-xl text-green-100 max-w-2xl mx-auto mb-6">
              {t('home.bannerSubtitle') || (language === 'kn'
                ? 'ನಿಮ್ಮ ಸಮಗ್ರ ಕೃಷಿ ಸಲಹೆಗಾರ - ಸುರಕ್ಷಿತ ಮತ್ತು ಸುಸ್ಥಿರ ಕೃಷಿಗಾಗಿ'
                : 'Your comprehensive agriculture advisor — for safe and sustainable farming')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={() => navigate('/assistant')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-300 text-green-950 font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:from-emerald-300 hover:to-teal-200 hover:scale-105 transition-all duration-300 ring-2 ring-emerald-300/50"
              >
                <SparklesIcon className="w-5 h-5 text-green-900 animate-pulse" />
                {language === 'kn' ? 'ಕೃಷಿ ಮಿತ್ರ' : 'Farmer Assistant'}
                <span className="text-[10px] uppercase font-black bg-green-900 text-emerald-300 px-2 py-0.5 rounded-full">Chat</span>
              </button>
              <button
                onClick={() => navigate('/scanner')}
                className="inline-flex items-center gap-2 bg-lime-400 text-green-950 font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:bg-lime-300 hover:scale-105 transition-all duration-300 ring-2 ring-lime-300/50"
              >
                <ViewfinderCircleIcon className="w-5 h-5 text-green-900 animate-spin-slow" />
                {language === 'kn' ? 'ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್' : 'Smart Scanner'}
                <span className="text-[10px] uppercase font-black bg-green-900 text-lime-300 px-2 py-0.5 rounded-full">New</span>
              </button>
              <button
                onClick={() => navigate('/crops')}
                className="inline-flex items-center gap-2 bg-white/90 text-green-800 font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-lg hover:bg-white hover:scale-105 transition-all duration-300"
              >
                {language === 'kn' ? 'ಬೆಳೆ ಸಲಹೆಗಳು' : 'Crop Advisory'}
                <ArrowRightIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0,60 L0,30 Q360,0 720,30 Q1080,60 1440,30 L1440,60 Z" fill="#f9fafb" />
        </svg>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Tip of the Day */}
        <section className="bg-gradient-to-r from-lime-50 to-green-50 border border-green-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <SunIcon className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-semibold text-green-800 mb-1">
                💡 {language === 'kn' ? 'ಇಂದಿನ ಸಲಹೆ' : 'Tip of the Day'}
              </h2>
              <p className="text-green-700 transition-all duration-500">
                {language === 'kn' ? tip.kn : tip.en}
              </p>
              <div className="flex gap-1.5 mt-3">
                {TIPS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTipIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${i === tipIndex ? 'bg-green-600 w-6' : 'bg-green-300'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Safety Alerts */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <ShieldExclamationIcon className="w-6 h-6 text-red-500" />
            {language === 'kn' ? '⚠️ ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆಗಳು' : '⚠️ Safety Alerts'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SAFETY_ALERTS.map((alert, i) => (
              <div
                key={i}
                className={`border-l-4 ${alertColors[alert.type]} rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-300`}
              >
                <div className="flex items-start gap-3">
                  <alert.icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${alertText[alert.type]}`} />
                  <p className={`text-sm font-medium ${alertText[alert.type]}`}>
                    {language === 'kn' ? alert.kn : alert.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            {language === 'kn' ? '🚀 ತ್ವರಿತ ಪ್ರವೇಶ' : '🚀 Quick Access'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature, i) => {
              const data = language === 'kn' ? feature.kn : feature.en;
              const isVisible = visibleCards.has(String(i));
              return (
                <div
                  key={feature.key}
                  ref={(el) => (cardRefs.current[i] = el)}
                  data-idx={i}
                  onClick={() => navigate(feature.route)}
                  className={`group cursor-pointer bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:border-green-200 hover:-translate-y-1 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{feature.emoji}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold text-gray-800 group-hover:text-green-700 transition-colors">
                          {data.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{data.desc}</p>
                  <div className="mt-4 flex items-center text-green-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {language === 'kn' ? 'ಹೆಚ್ಚು ತಿಳಿಯಿರಿ' : 'Learn more'}
                    <ArrowRightIcon className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Statistics */}
        <section className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-8 text-white shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {STATS.map((stat, i) => {
              const data = language === 'kn' ? stat.kn : stat.en;
              return (
                <div key={i} className="flex flex-col items-center">
                  <stat.icon className="w-8 h-8 mb-2 text-green-100" />
                  <span className="text-4xl font-extrabold">{stat.value}</span>
                  <span className="text-green-100 mt-1 text-sm font-medium">{data.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <ClockIcon className="w-6 h-6 text-gray-500" />
            {language === 'kn' ? 'ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ' : 'Recent Activity'}
          </h2>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-50">
            {RECENT_ACTIVITY.map((activity, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-4 hover:bg-green-50/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-gray-700 text-sm">{language === 'kn' ? activity.kn : activity.en}</span>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0 ml-4">
                  {language === 'kn' ? activity.timeKn : activity.time}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Profile Reminder */}
        {!farmer?.name && (
          <section
            onClick={() => navigate('/profile')}
            className="cursor-pointer bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl">👤</span>
              <div>
                <h3 className="font-semibold text-amber-800">
                  {language === 'kn' ? 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ' : 'Complete your profile'}
                </h3>
                <p className="text-sm text-amber-600">
                  {language === 'kn'
                    ? 'ವೈಯಕ್ತಿಕ ಬೆಳೆ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಲು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಹೊಂದಿಸಿ'
                    : 'Set up your profile to get personalized crop recommendations'}
                </p>
              </div>
              <ArrowRightIcon className="w-5 h-5 text-amber-500 ml-auto" />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
