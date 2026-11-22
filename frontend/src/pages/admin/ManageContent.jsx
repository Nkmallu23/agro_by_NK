import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import Modal from '../../components/Modal';
import SearchBar from '../../components/SearchBar';
import LoadingSpinner from '../../components/LoadingSpinner';

const defaultArticles = [
  { id: 1, title: 'Introduction to Organic Farming', category: 'Organic Farming', content: 'Organic farming is a method of crop production that involves growing crops without synthetic chemicals.', language: 'en' },
  { id: 2, title: 'Safe Pesticide Application', category: 'Pesticide Safety', content: 'Learn how to safely handle, store, and apply pesticides to protect your health and crops.', language: 'en' },
  { id: 3, title: 'Crop Rotation Techniques', category: 'Crop Management', content: 'Crop rotation improves soil fertility and reduces pest pressure naturally.', language: 'en' },
  { id: 4, title: 'ಸಾವಯವ ಕೃಷಿ ಪರಿಚಯ', category: 'Organic Farming', content: 'ಸಾವಯವ ಕೃಷಿ ಸಂಶ್ಲೇಷಿತ ರಾಸಾಯನಿಕಗಳಿಲ್ಲದೆ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಸುವ ವಿಧಾನ.', language: 'kn' },
  { id: 5, title: 'Water Management in Agriculture', category: 'Crop Management', content: 'Efficient irrigation and water conservation are critical for sustainable farming.', language: 'en' },
];

const categories = ['Organic Farming', 'Pesticide Safety', 'Crop Management', 'FAQs', 'General'];

const ManageContent = () => {
  const { t, language } = useLanguage();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [articles, setArticles] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('agroguide_admin_articles'));
      return saved && saved.length ? saved : defaultArticles;
    } catch { return defaultArticles; }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editArticle, setEditArticle] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({ title: '', category: '', content: '', language: 'en' });

  useEffect(() => {
    if (!isAdmin) navigate('/admin');
  }, [isAdmin]);

  useEffect(() => {
    localStorage.setItem('agroguide_admin_articles', JSON.stringify(articles));
  }, [articles]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const resetForm = () => setFormData({ title: '', category: '', content: '', language: 'en' });

  const handleAdd = () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      showToast(language === 'kn' ? 'ಶೀರ್ಷಿಕೆ ಮತ್ತು ವಿಷಯ ಅಗತ್ಯ' : 'Title and content are required', 'error');
      return;
    }
    const newArticle = { ...formData, id: Date.now() };
    setArticles((prev) => [newArticle, ...prev]);
    setShowAddModal(false);
    resetForm();
    showToast(language === 'kn' ? 'ಲೇಖನ ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ' : 'Article added successfully');
  };

  const handleEdit = () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      showToast(language === 'kn' ? 'ಶೀರ್ಷಿಕೆ ಮತ್ತು ವಿಷಯ ಅಗತ್ಯ' : 'Title and content are required', 'error');
      return;
    }
    setArticles((prev) => prev.map((a) => (a.id === editArticle.id ? { ...a, ...formData } : a)));
    setEditArticle(null);
    resetForm();
    showToast(language === 'kn' ? 'ಲೇಖನ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ' : 'Article updated successfully');
  };

  const handleDelete = (id) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    setDeleteConfirm(null);
    showToast(language === 'kn' ? 'ಲೇಖನ ಅಳಿಸಲಾಗಿದೆ' : 'Article deleted');
  };

  const openEdit = (article) => {
    setFormData({ title: article.title, category: article.category, content: article.content, language: article.language || 'en' });
    setEditArticle(article);
  };

  const filtered = articles.filter((a) =>
    !searchQuery || a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-5 py-3 rounded-xl shadow-lg text-white font-medium animate-fade-in ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-600'}`}>
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span>📝</span>
              {language === 'kn' ? 'ವಿಷಯ ನಿರ್ವಹಣೆ' : 'Manage Content'}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {language === 'kn' ? `${articles.length} ಲೇಖನಗಳು` : `${articles.length} articles`}
            </p>
          </div>
          <button
            onClick={() => { resetForm(); setShowAddModal(true); }}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            <span>+</span>
            {language === 'kn' ? 'ಹೊಸ ಲೇಖನ ಸೇರಿಸಿ' : 'Add New Article'}
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Search */}
        <div className="mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder={language === 'kn' ? 'ಲೇಖನಗಳನ್ನು ಹುಡುಕಿ...' : 'Search articles...'} />
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-green-50 border-b border-green-100">
                <th className="text-left py-3 px-5 text-sm font-semibold text-gray-700">#</th>
                <th className="text-left py-3 px-5 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಶೀರ್ಷಿಕೆ' : 'Title'}</th>
                <th className="text-left py-3 px-5 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ವಿಭಾಗ' : 'Category'}</th>
                <th className="text-left py-3 px-5 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಭಾಷೆ' : 'Language'}</th>
                <th className="text-left py-3 px-5 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಕ್ರಿಯೆಗಳು' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((article, idx) => (
                <tr key={article.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-5 text-sm text-gray-500">{idx + 1}</td>
                  <td className="py-3 px-5 text-sm font-medium text-gray-800 max-w-xs truncate">{article.title}</td>
                  <td className="py-3 px-5">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700">{article.category}</span>
                  </td>
                  <td className="py-3 px-5 text-sm text-gray-500 uppercase">{article.language || 'en'}</td>
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(article)} className="text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-1 rounded hover:bg-blue-50 transition">
                        {language === 'kn' ? 'ಸಂಪಾದಿಸಿ' : 'Edit'}
                      </button>
                      <button onClick={() => setDeleteConfirm(article)} className="text-red-600 hover:text-red-800 text-sm font-medium px-3 py-1 rounded hover:bg-red-50 transition">
                        {language === 'kn' ? 'ಅಳಿಸಿ' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p>{language === 'kn' ? 'ಯಾವುದೇ ಲೇಖನಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : 'No articles found'}</p>
            </div>
          )}
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {filtered.map((article) => (
            <div key={article.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700">{article.category}</span>
                <span className="text-xs text-gray-400 uppercase">{article.language || 'en'}</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{article.title}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{article.content}</p>
              <div className="flex gap-2">
                <button onClick={() => openEdit(article)} className="flex-1 bg-blue-50 text-blue-700 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition">
                  {language === 'kn' ? 'ಸಂಪಾದಿಸಿ' : 'Edit'}
                </button>
                <button onClick={() => setDeleteConfirm(article)} className="flex-1 bg-red-50 text-red-700 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition">
                  {language === 'kn' ? 'ಅಳಿಸಿ' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title={language === 'kn' ? 'ಹೊಸ ಲೇಖನ ಸೇರಿಸಿ' : 'Add New Article'}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ಶೀರ್ಷಿಕೆ' : 'Title'}</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ವಿಭಾಗ' : 'Category'}</label>
            <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white">
              <option value="">{language === 'kn' ? 'ಆಯ್ಕೆಮಾಡಿ' : 'Select'}</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ಭಾಷೆ' : 'Language'}</label>
            <select value={formData.language} onChange={(e) => setFormData({ ...formData, language: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white">
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ವಿಷಯ' : 'Content'}</label>
            <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} rows={5} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none resize-none" />
          </div>
          <button onClick={handleAdd} className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-semibold transition-colors">
            {language === 'kn' ? 'ಲೇಖನ ಸೇರಿಸಿ' : 'Add Article'}
          </button>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={!!editArticle} onClose={() => { setEditArticle(null); resetForm(); }} title={language === 'kn' ? 'ಲೇಖನ ಸಂಪಾದಿಸಿ' : 'Edit Article'}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ಶೀರ್ಷಿಕೆ' : 'Title'}</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ವಿಭಾಗ' : 'Category'}</label>
            <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white">
              <option value="">{language === 'kn' ? 'ಆಯ್ಕೆಮಾಡಿ' : 'Select'}</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ಭಾಷೆ' : 'Language'}</label>
            <select value={formData.language} onChange={(e) => setFormData({ ...formData, language: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white">
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ವಿಷಯ' : 'Content'}</label>
            <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} rows={5} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none resize-none" />
          </div>
          <button onClick={handleEdit} className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-semibold transition-colors">
            {language === 'kn' ? 'ನವೀಕರಿಸಿ' : 'Update Article'}
          </button>
        </div>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title={language === 'kn' ? 'ಅಳಿಸುವಿಕೆ ಖಚಿತಪಡಿಸಿ' : 'Confirm Delete'}>
        <div className="text-center">
          <div className="text-5xl mb-4">⚠️</div>
          <p className="text-gray-700 mb-2">
            {language === 'kn' ? 'ಈ ಲೇಖನವನ್ನು ಅಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿದ್ದೀರಾ?' : 'Are you sure you want to delete this article?'}
          </p>
          <p className="text-sm text-gray-500 mb-6 font-medium">"{deleteConfirm?.title}"</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setDeleteConfirm(null)} className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition">
              {language === 'kn' ? 'ರದ್ದುಮಾಡಿ' : 'Cancel'}
            </button>
            <button onClick={() => handleDelete(deleteConfirm.id)} className="px-6 py-2.5 rounded-lg bg-red-600 text-white hover:bg-red-700 font-medium transition">
              {language === 'kn' ? 'ಅಳಿಸಿ' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ManageContent;
