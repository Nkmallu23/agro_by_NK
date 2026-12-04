import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  HomeIcon,
  UserIcon,
  Square3Stack3DIcon,
  ViewfinderCircleIcon,
  BeakerIcon,
  SparklesIcon,
  BugAntIcon,
  CloudIcon,
  AcademicCapIcon,
  ChatBubbleLeftRightIcon,
  ChatBubbleBottomCenterTextIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import { useLanguage } from '../context/LanguageContext';

const navItems = [
  { path: '/', icon: HomeIcon, labelKey: 'nav.home' },
  { path: '/assistant', icon: ChatBubbleBottomCenterTextIcon, labelKey: 'nav.aiAssistant', isHighlight: true },
  { path: '/scanner', icon: ViewfinderCircleIcon, labelKey: 'nav.smartScanner', isHighlight: true },
  { path: '/scanner/seed', icon: SparklesIcon, labelKey: 'nav.seedScanner', isHighlight: true },
  { path: '/spraying-advisory', icon: BeakerIcon, labelKey: 'nav.sprayingAdvisory', isHighlight: true },
  { path: '/profile', icon: UserIcon, labelKey: 'nav.profile' },
  { path: '/crops', icon: Square3Stack3DIcon, labelKey: 'nav.crops' },
  { path: '/pesticide-advisory', icon: BeakerIcon, labelKey: 'nav.pesticideAdvisory' },
  { path: '/organic-farming', icon: SparklesIcon, labelKey: 'nav.organicFarming' },
  { path: '/crop-diseases', icon: BugAntIcon, labelKey: 'nav.diseases' },
  { path: '/weather', icon: CloudIcon, labelKey: 'nav.weather' },
  { path: '/learning', icon: AcademicCapIcon, labelKey: 'nav.learning' },
  { path: '/expert-contact', icon: ChatBubbleLeftRightIcon, labelKey: 'nav.expertContact' },
  { path: '/admin', icon: ShieldCheckIcon, labelKey: 'nav.admin' },
];

export default function Sidebar({ isOpen, onClose }) {
  const { t } = useLanguage();

  return (
    <aside
      className={`
        fixed top-16 left-0 bottom-0 z-40 w-64
        bg-gradient-to-b from-green-800 to-green-900
        text-white overflow-y-auto
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0
        shadow-xl
      `}
    >
      {/* Decorative top stripe */}
      <div className="h-1 bg-gradient-to-r from-lime-400 via-emerald-400 to-green-400" />

      <nav className="p-4 space-y-1">
        {navItems.map(({ path, icon: Icon, labelKey, isHighlight }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
              ${
                isActive
                  ? 'bg-white/20 text-white shadow-lg shadow-green-900/30 scale-[1.02]'
                  : isHighlight
                  ? 'text-lime-200 bg-white/10 hover:bg-white/20 hover:text-white'
                  : 'text-green-100 hover:bg-white/10 hover:text-white hover:translate-x-1'
              }`
            }
          >
            <div className="flex items-center gap-3">
              <Icon className={`w-5 h-5 flex-shrink-0 ${isHighlight ? 'text-lime-300' : ''}`} />
              <span>{t(labelKey)}</span>
            </div>
          </NavLink>
        ))}
      </nav>

      {/* Bottom branding */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-green-700/50">
        <div className="text-center flex flex-col items-center">
          <p className="text-green-200 text-xs flex items-center justify-center gap-1.5 font-semibold">
            <img src="/images/agroguide-emblem.png" alt="AgroGuide" className="w-5 h-5 object-contain rounded-full bg-white p-0.5" />
            <span>AgroGuide v1.0</span>
          </p>
          <p className="text-green-400/60 text-[10px] mt-1">Community Project</p>
        </div>
      </div>
    </aside>
  );
}
