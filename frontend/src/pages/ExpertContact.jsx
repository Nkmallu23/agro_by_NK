import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useFarmer } from '../context/FarmerContext';
import Card from '../components/Card';
import Modal from '../components/Modal';
import SearchBar from '../components/SearchBar';
import VoiceButton from '../components/VoiceButton';
import LoadingSpinner from '../components/LoadingSpinner';

const expertCategories = [
  { id: 1, category: 'Pest Management', categoryKn: 'ಕೀಟ ನಿರ್ವಹಣೆ', icon: '🐛', description: 'Get advice on identifying and managing crop pests using safe and effective methods.', descriptionKn: 'ಸುರಕ್ಷಿತ ಮತ್ತು ಪರಿಣಾಮಕಾರಿ ವಿಧಾನಗಳನ್ನು ಬಳಸಿ ಬೆಳೆ ಕೀಟಗಳನ್ನು ಗುರುತಿಸುವ ಮತ್ತು ನಿರ್ವಹಿಸುವ ಬಗ್ಗೆ ಸಲಹೆ ಪಡೆಯಿರಿ.' },
  { id: 2, category: 'Organic Farming', categoryKn: 'ಸಾವಯವ ಕೃಷಿ', icon: '🌿', description: 'Expert guidance on transitioning to and maintaining organic farming practices.', descriptionKn: 'ಸಾವಯವ ಕೃಷಿ ಅಭ್ಯಾಸಗಳಿಗೆ ಪರಿವರ್ತನೆ ಮತ್ತು ನಿರ್ವಹಣೆಯ ಬಗ್ಗೆ ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನ.' },
  { id: 3, category: 'Soil Science', categoryKn: 'ಮಣ್ಣು ವಿಜ್ಞಾನ', icon: '🧪', description: 'Consult soil specialists for soil testing interpretation and nutrient management.', descriptionKn: 'ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ವ್ಯಾಖ್ಯಾನ ಮತ್ತು ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆಗಾಗಿ ಮಣ್ಣು ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.' },
  { id: 4, category: 'Crop Advisory', categoryKn: 'ಬೆಳೆ ಸಲಹೆ', icon: '🌾', description: 'Receive personalized crop recommendations based on your region and soil conditions.', descriptionKn: 'ನಿಮ್ಮ ಪ್ರದೇಶ ಮತ್ತು ಮಣ್ಣಿನ ಪರಿಸ್ಥಿತಿಗಳ ಆಧಾರದ ಮೇಲೆ ವೈಯಕ್ತಿಕ ಬೆಳೆ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ.' },
];

const cropOptions = [
  { value: 'rice', label: 'Rice / ಭತ್ತ' },
  { value: 'ragi', label: 'Ragi / ರಾಗಿ' },
  { value: 'maize', label: 'Maize / ಮೆಕ್ಕೆಜೋಳ' },
  { value: 'sugarcane', label: 'Sugarcane / ಕಬ್ಬು' },
  { value: 'tomato', label: 'Tomato / ಟೊಮೆಟೊ' },
  { value: 'mango', label: 'Mango / ಮಾವು' },
  { value: 'coconut', label: 'Coconut / ತೆಂಗಿನಕಾಯಿ' },
  { value: 'other', label: 'Other / ಇತರೆ' },
];

const questionCategories = [
  { value: 'pest', label: 'Pest Management' },
  { value: 'organic', label: 'Organic Farming' },
  { value: 'soil', label: 'Soil & Nutrients' },
  { value: 'crop', label: 'Crop Advisory' },
  { value: 'weather', label: 'Weather Related' },
  { value: 'other', label: 'Other' },
];

const ExpertContact = () => {
  const { t, language } = useLanguage();
  const { farmer } = useFarmer();
  const [formData, setFormData] = useState({
    name: farmer?.name || '',
    crop: '',
    category: '',
    question: '',
    contact: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [previousQuestions, setPreviousQuestions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('agroguide_questions') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    if (farmer?.name && !formData.name) {
      setFormData((prev) => ({ ...prev, name: farmer.name }));
    }
  }, [farmer]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = language === 'kn' ? 'ಹೆಸರು ಅಗತ್ಯ' : 'Name is required';
    if (!formData.question.trim()) errs.question = language === 'kn' ? 'ಪ್ರಶ್ನೆ ಅಗತ್ಯ' : 'Question is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, date: new Date().toISOString(), status: 'Pending' }),
      });
    } catch {
      // save locally if API fails
    }
    const newQ = { ...formData, id: Date.now(), date: new Date().toISOString(), status: 'Pending' };
    const updatedQuestions = [newQ, ...previousQuestions];
    setPreviousQuestions(updatedQuestions);
    localStorage.setItem('agroguide_questions', JSON.stringify(updatedQuestions));
    setSubmitted(true);
    setFormData({ name: farmer?.name || '', crop: '', category: '', question: '', contact: '' });
    setSubmitting(false);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-5xl mb-4">👨‍🌾</div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            {language === 'kn' ? 'ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ' : 'Contact Agriculture Experts'}
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            {language === 'kn' ? 'ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆಗಳಿಗೆ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ' : 'Get expert advice for your farming questions and challenges'}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Section 1: Expert Categories */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span>🏫</span>
            {language === 'kn' ? 'ತಜ್ಞರ ವಿಭಾಗಗಳು' : 'Expert Categories'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {expertCategories.map((expert) => (
              <div key={expert.id} className="bg-white rounded-xl shadow-md p-6 border-t-4 border-green-500 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">{expert.icon}</div>
                <h3 className="font-bold text-gray-800 text-lg mb-2">
                  {language === 'kn' ? expert.categoryKn : expert.category}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {language === 'kn' ? expert.descriptionKn : expert.description}
                </p>
                <p className="text-xs text-amber-600 bg-amber-50 rounded-lg px-3 py-2 font-medium">
                  {language === 'kn'
                    ? 'ನಿಮ್ಮ ಸ್ಥಳೀಯ ಕೃಷಿ ಕಚೇರಿಯ ಮೂಲಕ ಪರಿಶೀಲನೆಯ ನಂತರ ಸಂಪರ್ಕ ವಿವರಗಳು ಲಭ್ಯ'
                    : 'Contact details available upon verification through your local agriculture office'}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Submit Question */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span>✍️</span>
            {language === 'kn' ? 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಸಲ್ಲಿಸಿ' : 'Submit Your Question'}
          </h2>

          {submitted && (
            <div className="mb-6 bg-green-50 border border-green-300 text-green-800 rounded-xl px-5 py-4 flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-semibold">{language === 'kn' ? 'ಪ್ರಶ್ನೆ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!' : 'Question submitted successfully!'}</p>
                <p className="text-sm">{language === 'kn' ? 'ನಮ್ಮ ತಜ್ಞರು ಶೀಘ್ರದಲ್ಲೇ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತಾರೆ.' : 'Our experts will respond shortly.'}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {language === 'kn' ? 'ರೈತರ ಹೆಸರು *' : 'Farmer Name *'}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Your name'}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Crop */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {language === 'kn' ? 'ಬೆಳೆ' : 'Crop'}
                </label>
                <select
                  value={formData.crop}
                  onChange={(e) => handleChange('crop', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white"
                >
                  <option value="">{language === 'kn' ? 'ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ' : 'Select crop'}</option>
                  {cropOptions.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {language === 'kn' ? 'ಪ್ರಶ್ನೆ ವಿಭಾಗ' : 'Question Category'}
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white"
                >
                  <option value="">{language === 'kn' ? 'ವಿಭಾಗ ಆಯ್ಕೆಮಾಡಿ' : 'Select category'}</option>
                  {questionCategories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>

              {/* Contact */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {language === 'kn' ? 'ಸಂಪರ್ಕ ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ)' : 'Contact Number (Optional)'}
                </label>
                <input
                  type="tel"
                  value={formData.contact}
                  onChange={(e) => handleChange('contact', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                  placeholder={language === 'kn' ? 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' : 'Mobile number'}
                />
              </div>
            </div>

            {/* Question */}
            <div className="mt-6">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                {language === 'kn' ? 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ *' : 'Your Question *'}
              </label>
              <textarea
                value={formData.question}
                onChange={(e) => handleChange('question', e.target.value)}
                rows={4}
                className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none resize-none transition ${errors.question ? 'border-red-500' : 'border-gray-300'}`}
                placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ವಿವರವಾಗಿ ಬರೆಯಿರಿ...' : 'Describe your question in detail...'}
              />
              {errors.question && <p className="text-red-500 text-xs mt-1">{errors.question}</p>}
            </div>

            <div className="mt-6 flex items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {submitting ? (
                  <><LoadingSpinner /> {language === 'kn' ? 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Submitting...'}</>
                ) : (
                  <>{language === 'kn' ? 'ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ' : 'Submit Question'}</>
                )}
              </button>
              <VoiceButton text={language === 'kn' ? 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಮತ್ತು ಸಲ್ಲಿಸಿ' : 'Type your question and submit the form'} lang={language === 'kn' ? 'kn-IN' : 'en-US'} />
            </div>
          </form>
        </section>

        {/* Section 3: Previous Questions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span>📋</span>
            {language === 'kn' ? 'ನಿಮ್ಮ ಹಿಂದಿನ ಪ್ರಶ್ನೆಗಳು' : 'Your Previous Questions'}
          </h2>
          {previousQuestions.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-500">
              <div className="text-4xl mb-3">📭</div>
              <p>{language === 'kn' ? 'ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳನ್ನು ಸಲ್ಲಿಸಿಲ್ಲ' : 'No questions submitted yet'}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {previousQuestions.map((q) => (
                <div key={q.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${q.status === 'Answered' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {q.status === 'Answered' ? (language === 'kn' ? 'ಉತ್ತರಿಸಲಾಗಿದೆ' : 'Answered') : (language === 'kn' ? 'ಬಾಕಿ' : 'Pending')}
                      </span>
                      {q.crop && <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{q.crop}</span>}
                    </div>
                    <span className="text-xs text-gray-400">{new Date(q.date).toLocaleDateString()}</span>
                  </div>
                  <p className="text-gray-800 font-medium">{q.question}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ExpertContact;
