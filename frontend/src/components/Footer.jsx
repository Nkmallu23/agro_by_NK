import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-r from-green-800 to-green-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold flex items-center gap-2">
              <span className="text-2xl">🌾</span>
              {t('footer.title')}
            </h3>
            <p className="mt-2 text-green-200 text-sm leading-relaxed">
              {t('footer.purpose')}
            </p>
            <p className="mt-3 text-emerald-300 text-xs font-medium px-3 py-1 bg-green-700/50 rounded-full inline-block">
              📚 {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-green-100 mb-3">{t('footer.about')}</h4>
            <ul className="space-y-2 text-sm text-green-200">
              <li>
                <Link to="/learning" className="hover:text-white transition-colors hover:underline">
                  {t('nav.learning')}
                </Link>
              </li>
              <li>
                <Link to="/expert-contact" className="hover:text-white transition-colors hover:underline">
                  {t('nav.expertContact')}
                </Link>
              </li>
              <li>
                <Link to="/organic-farming" className="hover:text-white transition-colors hover:underline">
                  {t('nav.organicFarming')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h4 className="font-semibold text-green-100 mb-3">{t('footer.contact')}</h4>
            <p className="text-sm text-green-200 leading-relaxed">
              {t('footer.disclaimer')}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-green-700/50 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-green-300 text-sm">
            {t('footer.madeWith')}
          </p>
          <p className="text-green-400/60 text-xs">
            © {new Date().getFullYear()} AgroGuide. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
