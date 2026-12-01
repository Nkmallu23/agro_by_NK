import React from 'react';
import { Link } from 'react-router-dom';
import { Bars3Icon, UserCircleIcon, ShieldCheckIcon, ViewfinderCircleIcon, SparklesIcon } from '@heroicons/react/24/outline';
import LanguageSwitcher from './LanguageSwitcher';
import VoiceButton from './VoiceButton';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onMenuToggle }) {
  const { t } = useLanguage();
  const { isAdmin } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-green-100 shadow-sm">
      <div className="flex items-center justify-between h-16 px-2.5 sm:px-6">
        {/* Left: hamburger + logo */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={onMenuToggle}
            className="md:hidden p-1.5 sm:p-2 rounded-lg text-green-700 hover:bg-green-100 transition-colors"
            aria-label="Toggle menu"
          >
            <Bars3Icon className="w-6 h-6" />
          </button>

          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <img
              src="/images/agroguide-emblem.png"
              alt="AgroGuide"
              className="w-9 h-9 object-contain shrink-0 group-hover:scale-105 transition-transform"
            />
            <span className="text-xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent hidden sm:inline">
              AgroGuide
            </span>
            <span className="text-sm text-green-600 font-medium hidden lg:inline">
              ಅಗ್ರೋಗೈಡ್
            </span>
          </Link>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link
            to="/assistant"
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-full text-xs sm:text-sm font-semibold shadow hover:shadow-md hover:scale-105 transition-all duration-200"
            title={t('nav.aiAssistant')}
          >
            <SparklesIcon className="w-4 h-4 text-emerald-200 animate-pulse" />
            <span className="hidden sm:inline">{t('nav.aiAssistant')}</span>
            <span className="sm:hidden">Ask</span>
          </Link>

          <Link
            to="/scanner"
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full text-xs sm:text-sm font-semibold shadow hover:shadow-md hover:scale-105 transition-all duration-200"
            title={t('nav.smartScanner')}
          >
            <ViewfinderCircleIcon className="w-4 h-4 text-lime-200 animate-pulse" />
            <span className="hidden sm:inline">{t('nav.smartScanner')}</span>
            <span className="sm:hidden">Scan</span>
          </Link>

          <div className="hidden sm:block">
            <VoiceButton text={t('home.welcome')} lang="kn-IN" />
          </div>

          <LanguageSwitcher />

          <Link
            to="/profile"
            className="hidden sm:inline-flex p-2 rounded-lg text-green-700 hover:bg-green-100 transition-colors"
            title={t('nav.profile')}
          >
            <UserCircleIcon className="w-6 h-6" />
          </Link>

          {isAdmin && (
            <Link
              to="/admin"
              className="p-2 rounded-lg text-amber-600 hover:bg-amber-50 transition-colors"
              title={t('nav.admin')}
            >
              <ShieldCheckIcon className="w-6 h-6" />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
