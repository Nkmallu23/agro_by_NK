import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'kn' ? 'en' : 'kn');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
        bg-green-100 text-green-800 hover:bg-green-200 
        transition-all duration-300 ease-in-out
        border border-green-200 hover:border-green-300
        shadow-sm hover:shadow"
      aria-label={`Switch to ${language === 'kn' ? 'English' : 'Kannada'}`}
    >
      <span className="text-base">🌐</span>
      <span className="transition-all duration-300">
        {language === 'kn' ? 'English' : 'ಕನ್ನಡ'}
      </span>
    </button>
  );
}
