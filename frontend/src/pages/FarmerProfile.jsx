import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useFarmer } from '../context/FarmerContext';
import {
  UserCircleIcon,
  PencilSquareIcon,
  CheckIcon,
  XMarkIcon,
  MapPinIcon,
  GlobeAltIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline';

const CROP_OPTIONS = [
  { id: 'rice', emoji: '🌾', en: 'Rice', kn: 'ಭತ್ತ' },
  { id: 'ragi', emoji: '🌿', en: 'Ragi', kn: 'ರಾಗಿ' },
  { id: 'maize', emoji: '🌽', en: 'Maize', kn: 'ಜೋಳ' },
  { id: 'cotton', emoji: '🏵️', en: 'Cotton', kn: 'ಹತ್ತಿ' },
  { id: 'tomato', emoji: '🍅', en: 'Tomato', kn: 'ಟೊಮೇಟೊ' },
  { id: 'chilli', emoji: '🌶️', en: 'Chilli', kn: 'ಮೆಣಸಿನಕಾಯಿ' },
  { id: 'sugarcane', emoji: '🎋', en: 'Sugarcane', kn: 'ಕಬ್ಬು' },
  { id: 'coconut', emoji: '🥥', en: 'Coconut', kn: 'ತೆಂಗಿನಕಾಯಿ' },
];

const DISTRICTS = [
  'Bagalkot', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban',
  'Bidar', 'Chamarajanagar', 'Chikkaballapura', 'Chikkamagaluru', 'Chitradurga',
  'Dakshina Kannada', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan',
  'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal',
  'Mandya', 'Mysuru', 'Raichur', 'Ramanagara', 'Shivamogga',
  'Tumakuru', 'Udupi', 'Uttara Kannada', 'Vijayapura', 'Yadgir',
];

export default function FarmerProfile() {
  const { t, language } = useLanguage();
  const { farmer, updateFarmer, isProfileComplete } = useFarmer();

  const [editing, setEditing] = useState(!farmer?.name);
  const [form, setForm] = useState({
    name: farmer?.name || '',
    village: farmer?.village || '',
    district: farmer?.district || '',
    preferredLanguage: farmer?.preferredLanguage || 'kn',
    crops: farmer?.crops || [],
  });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (farmer) {
      setForm({
        name: farmer.name || '',
        village: farmer.village || '',
        district: farmer.district || '',
        preferredLanguage: farmer.preferredLanguage || 'kn',
        crops: farmer.crops || [],
      });
    }
  }, [farmer]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = language === 'kn' ? 'ಹೆಸರು ಅಗತ್ಯ' : 'Name is required';
    if (!form.village.trim()) errs.village = language === 'kn' ? 'ಗ್ರಾಮ ಅಗತ್ಯ' : 'Village is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    updateFarmer(form);
    setEditing(false);
    setToast(language === 'kn' ? '✅ ಪ್ರೊಫೈಲ್ ಉಳಿಸಲಾಗಿದೆ!' : '✅ Profile saved successfully!');
  };

  const handleCancel = () => {
    setForm({
      name: farmer?.name || '',
      village: farmer?.village || '',
      district: farmer?.district || '',
      preferredLanguage: farmer?.preferredLanguage || 'kn',
      crops: farmer?.crops || [],
    });
    setErrors({});
    setEditing(false);
  };

  const toggleCrop = (cropId) => {
    setForm((prev) => ({
      ...prev,
      crops: prev.crops.includes(cropId) ? prev.crops.filter((c) => c !== cropId) : [...prev.crops, cropId],
    }));
  };

  // Profile completion percentage
  const completionFields = ['name', 'village', 'district', 'preferredLanguage'];
  const filledCount = completionFields.filter((f) => form[f] && String(form[f]).trim()).length + (form.crops.length > 0 ? 1 : 0);
  const completionPct = Math.round((filledCount / (completionFields.length + 1)) * 100);

  const initials = form.name
    ? form.name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '👤';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg animate-bounce">
          {toast}
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            {language === 'kn' ? '👤 ರೈತ ಪ್ರೊಫೈಲ್' : '👤 Farmer Profile'}
          </h1>
          <p className="text-gray-500 mt-1">
            {language === 'kn' ? 'ವೈಯಕ್ತಿಕ ಸಲಹೆಗಳಿಗಾಗಿ ನಿಮ್ಮ ಮಾಹಿತಿ ನಮೂದಿಸಿ' : 'Enter your information for personalized advice'}
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Avatar + Completion */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-8 text-center text-white">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur rounded-full text-3xl font-bold border-2 border-white/40 mb-3">
              {initials}
            </div>
            <h2 className="text-xl font-semibold">{form.name || (language === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Your Name')}</h2>
            {form.village && (
              <p className="text-green-100 text-sm flex items-center justify-center gap-1 mt-1">
                <MapPinIcon className="w-4 h-4" />
                {form.village}{form.district ? `, ${form.district}` : ''}
              </p>
            )}
            {/* Completion bar */}
            <div className="mt-4 max-w-xs mx-auto">
              <div className="flex items-center justify-between text-xs text-green-100 mb-1">
                <span>{language === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಪೂರ್ಣ' : 'Profile complete'}</span>
                <span>{completionPct}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-white rounded-full h-2 transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Form / Display */}
          <div className="p-6 space-y-6">
            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              {editing ? (
                <>
                  <button
                    onClick={handleCancel}
                    className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
                  >
                    <XMarkIcon className="w-4 h-4" />
                    {language === 'kn' ? 'ರದ್ದುಮಾಡಿ' : 'Cancel'}
                  </button>
                  <button
                    onClick={handleSave}
                    className="inline-flex items-center gap-1 text-sm text-white bg-green-600 hover:bg-green-700 px-4 py-1.5 rounded-lg shadow-sm transition"
                  >
                    <CheckIcon className="w-4 h-4" />
                    {language === 'kn' ? 'ಉಳಿಸಿ' : 'Save'}
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-800 px-3 py-1.5 rounded-lg border border-green-200 hover:bg-green-50 transition"
                >
                  <PencilSquareIcon className="w-4 h-4" />
                  {language === 'kn' ? 'ಸಂಪಾದಿಸಿ' : 'Edit'}
                </button>
              )}
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <UserCircleIcon className="w-4 h-4 inline mr-1" />
                {language === 'kn' ? 'ಹೆಸರು *' : 'Name *'}
              </label>
              {editing ? (
                <div>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ' : 'Enter your name'}
                    className={`w-full border rounded-xl px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                      errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <ExclamationCircleIcon className="w-3.5 h-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-gray-800 py-2">{form.name || '—'}</p>
              )}
            </div>

            {/* Village */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <MapPinIcon className="w-4 h-4 inline mr-1" />
                {language === 'kn' ? 'ಗ್ರಾಮ *' : 'Village *'}
              </label>
              {editing ? (
                <div>
                  <input
                    type="text"
                    value={form.village}
                    onChange={(e) => setForm({ ...form, village: e.target.value })}
                    placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಗ್ರಾಮ' : 'Your village'}
                    className={`w-full border rounded-xl px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                      errors.village ? 'border-red-400 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {errors.village && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <ExclamationCircleIcon className="w-3.5 h-3.5" />
                      {errors.village}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-gray-800 py-2">{form.village || '—'}</p>
              )}
            </div>

            {/* District */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <MapPinIcon className="w-4 h-4 inline mr-1" />
                {language === 'kn' ? 'ಜಿಲ್ಲೆ' : 'District'}
              </label>
              {editing ? (
                <select
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white transition"
                >
                  <option value="">{language === 'kn' ? 'ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ' : 'Select district'}</option>
                  {DISTRICTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              ) : (
                <p className="text-gray-800 py-2">{form.district || '—'}</p>
              )}
            </div>

            {/* Preferred Language */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <GlobeAltIcon className="w-4 h-4 inline mr-1" />
                {language === 'kn' ? 'ಆದ್ಯತೆಯ ಭಾಷೆ' : 'Preferred Language'}
              </label>
              {editing ? (
                <select
                  value={form.preferredLanguage}
                  onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white transition"
                >
                  <option value="kn">ಕನ್ನಡ (Kannada)</option>
                  <option value="en">English</option>
                </select>
              ) : (
                <p className="text-gray-800 py-2">{form.preferredLanguage === 'kn' ? 'ಕನ್ನಡ' : 'English'}</p>
              )}
            </div>

            {/* Main Crops */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                🌱 {language === 'kn' ? 'ಮುಖ್ಯ ಬೆಳೆಗಳು' : 'Main Crops'}
              </label>
              {editing ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {CROP_OPTIONS.map((crop) => {
                    const selected = form.crops.includes(crop.id);
                    return (
                      <button
                        key={crop.id}
                        type="button"
                        onClick={() => toggleCrop(crop.id)}
                        className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all duration-200 ${
                          selected
                            ? 'border-green-500 bg-green-50 shadow-sm'
                            : 'border-gray-200 hover:border-green-300 hover:bg-green-50/50'
                        }`}
                      >
                        <span className="text-2xl">{crop.emoji}</span>
                        <span className={`text-xs font-medium ${selected ? 'text-green-700' : 'text-gray-600'}`}>
                          {language === 'kn' ? crop.kn : crop.en}
                        </span>
                        {selected && <CheckIcon className="w-4 h-4 text-green-600" />}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {form.crops.length > 0 ? (
                    form.crops.map((cropId) => {
                      const crop = CROP_OPTIONS.find((c) => c.id === cropId);
                      return crop ? (
                        <span
                          key={cropId}
                          className="inline-flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 rounded-full px-3 py-1 text-sm"
                        >
                          {crop.emoji} {language === 'kn' ? crop.kn : crop.en}
                        </span>
                      ) : null;
                    })
                  ) : (
                    <span className="text-gray-400 text-sm">
                      {language === 'kn' ? 'ಯಾವುದೇ ಬೆಳೆ ಆಯ್ಕೆಯಾಗಿಲ್ಲ' : 'No crops selected'}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Save Button (bottom) */}
            {editing && (
              <div className="pt-4 border-t border-gray-100">
                <button
                  onClick={handleSave}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
                >
                  {language === 'kn' ? '💾 ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ' : '💾 Save Profile'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
