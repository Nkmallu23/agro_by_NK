import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import Modal from '../../components/Modal';
import SearchBar from '../../components/SearchBar';
import LoadingSpinner from '../../components/LoadingSpinner';
import { apiFetch } from '../../config/api';

const ViewQuestions = () => {
  const { t, language } = useLanguage();
  const { isAdmin, token } = useAuth();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!isAdmin) navigate('/admin');
  }, [isAdmin]);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/questions', {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      if (res.ok) {
        const data = await res.json();
        const items = Array.isArray(data) ? data : (data.data || []);
        if (items && items.length) {
          setQuestions(items);
          setLoading(false);
          return;
        }
      }
    } catch {
      // fallback to localStorage
    }
    try {
      const local = JSON.parse(localStorage.getItem('agroguide_questions') || '[]');
      setQuestions(local);
    } catch {
      setQuestions([]);
    }
    setLoading(false);
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const markAnswered = (id) => {
    const updated = questions.map((q) => (q.id === id ? { ...q, status: 'Answered' } : q));
    setQuestions(updated);
    localStorage.setItem('agroguide_questions', JSON.stringify(updated));
    showToast(language === 'kn' ? 'ಉತ್ತರಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ' : 'Marked as answered');
  };

  const markPending = (id) => {
    const updated = questions.map((q) => (q.id === id ? { ...q, status: 'Pending' } : q));
    setQuestions(updated);
    localStorage.setItem('agroguide_questions', JSON.stringify(updated));
    showToast(language === 'kn' ? 'ಬಾಕಿ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ' : 'Marked as pending');
  };

  const deleteQuestion = async (id) => {
    try {
      await apiFetch(`/api/questions/${id}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
    } catch {
      // ignore API error
    }
    const updated = questions.filter((q) => q.id !== id);
    setQuestions(updated);
    localStorage.setItem('agroguide_questions', JSON.stringify(updated));
    setDeleteConfirm(null);
    showToast(language === 'kn' ? 'ಪ್ರಶ್ನೆ ಅಳಿಸಲಾಗಿದೆ' : 'Question deleted');
  };

  const filtered = questions.filter((q) => {
    const matchStatus = statusFilter === 'All' || q.status === statusFilter;
    const matchSearch = !searchQuery ||
      (q.name && q.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (q.question && q.question.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (q.crop && q.crop.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchStatus && matchSearch;
  });

  const statusCounts = {
    All: questions.length,
    Pending: questions.filter((q) => q.status === 'Pending').length,
    Answered: questions.filter((q) => q.status === 'Answered').length,
  };

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-5 py-3 rounded-xl shadow-lg text-white font-medium ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-600'}`}>
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span>❓</span>
              {language === 'kn' ? 'ರೈತರ ಪ್ರಶ್ನೆಗಳು' : 'Farmer Questions'}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {language === 'kn' ? `${questions.length} ಒಟ್ಟು ಪ್ರಶ್ನೆಗಳು` : `${questions.length} total questions`}
            </p>
          </div>
          <button onClick={() => navigate('/admin')} className="text-green-700 hover:text-green-800 font-medium flex items-center gap-1">
            ← {language === 'kn' ? 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Dashboard'}
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder={language === 'kn' ? 'ಹೆಸರು ಅಥವಾ ಪ್ರಶ್ನೆಯಿಂದ ಹುಡುಕಿ...' : 'Search by name or keyword...'} />
          </div>
          <div className="flex gap-2">
            {['All', 'Pending', 'Answered'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                  statusFilter === status
                    ? 'bg-green-700 text-white shadow-md'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-green-300'
                }`}
              >
                {status === 'All' ? (language === 'kn' ? 'ಎಲ್ಲಾ' : 'All')
                  : status === 'Pending' ? (language === 'kn' ? 'ಬಾಕಿ' : 'Pending')
                  : (language === 'kn' ? 'ಉತ್ತರಿಸಲಾಗಿದೆ' : 'Answered')}
                <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded">{statusCounts[status]}</span>
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><LoadingSpinner /></div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500">
            <div className="text-5xl mb-3">📭</div>
            <p className="text-lg font-medium">{language === 'kn' ? 'ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : 'No questions found'}</p>
            <p className="text-sm mt-1">{language === 'kn' ? 'ಹುಡುಕಾಟ ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಬದಲಾಯಿಸಿ ಪ್ರಯತ್ನಿಸಿ' : 'Try adjusting your search filters'}</p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block bg-white rounded-xl shadow-md overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-green-50 border-b border-green-100">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ರೈತರ ಹೆಸರು' : 'Farmer Name'}</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಬೆಳೆ' : 'Crop'}</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ವಿಭಾಗ' : 'Category'}</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಪ್ರಶ್ನೆ' : 'Question'}</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ದಿನಾಂಕ' : 'Date'}</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಸ್ಥಿತಿ' : 'Status'}</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಕ್ರಿಯೆಗಳು' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((q) => (
                    <tr key={q.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium text-gray-800">{q.name || '-'}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{q.crop || '-'}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{q.category || '-'}</td>
                      <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">{q.question}</td>
                      <td className="py-3 px-4 text-sm text-gray-400">{q.date ? new Date(q.date).toLocaleDateString() : '-'}</td>
                      <td className="py-3 px-4">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${q.status === 'Answered' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                          {q.status === 'Answered' ? (language === 'kn' ? 'ಉತ್ತರಿಸಲಾಗಿದೆ' : 'Answered') : (language === 'kn' ? 'ಬಾಕಿ' : 'Pending')}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          {q.status === 'Pending' ? (
                            <button onClick={() => markAnswered(q.id)} className="text-green-600 hover:text-green-800 text-xs font-medium px-2 py-1 rounded hover:bg-green-50 transition" title="Mark Answered">
                              ✓ {language === 'kn' ? 'ಉತ್ತರಿಸಿ' : 'Answer'}
                            </button>
                          ) : (
                            <button onClick={() => markPending(q.id)} className="text-amber-600 hover:text-amber-800 text-xs font-medium px-2 py-1 rounded hover:bg-amber-50 transition" title="Mark Pending">
                              ↩ {language === 'kn' ? 'ಬಾಕಿ' : 'Reopen'}
                            </button>
                          )}
                          <button onClick={() => setDeleteConfirm(q)} className="text-red-500 hover:text-red-700 text-xs font-medium px-2 py-1 rounded hover:bg-red-50 transition" title="Delete">
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
              {filtered.map((q) => (
                <div key={q.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${q.status === 'Answered' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {q.status === 'Answered' ? (language === 'kn' ? 'ಉತ್ತರಿಸಲಾಗಿದೆ' : 'Answered') : (language === 'kn' ? 'ಬಾಕಿ' : 'Pending')}
                    </span>
                    <span className="text-xs text-gray-400">{q.date ? new Date(q.date).toLocaleDateString() : ''}</span>
                  </div>
                  <div className="mb-3">
                    <p className="text-sm font-semibold text-gray-800">{q.name || 'Unknown'}</p>
                    <div className="flex gap-2 mt-1">
                      {q.crop && <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{q.crop}</span>}
                      {q.category && <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded">{q.category}</span>}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-4 leading-relaxed">{q.question}</p>
                  <div className="flex gap-2 border-t border-gray-100 pt-3">
                    {q.status === 'Pending' ? (
                      <button onClick={() => markAnswered(q.id)} className="flex-1 bg-green-50 text-green-700 py-2 rounded-lg text-sm font-medium hover:bg-green-100 transition">
                        ✓ {language === 'kn' ? 'ಉತ್ತರಿಸಿ' : 'Mark Answered'}
                      </button>
                    ) : (
                      <button onClick={() => markPending(q.id)} className="flex-1 bg-amber-50 text-amber-700 py-2 rounded-lg text-sm font-medium hover:bg-amber-100 transition">
                        ↩ {language === 'kn' ? 'ಬಾಕಿ' : 'Reopen'}
                      </button>
                    )}
                    <button onClick={() => setDeleteConfirm(q)} className="bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition">
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Delete Confirm Modal */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title={language === 'kn' ? 'ಪ್ರಶ್ನೆ ಅಳಿಸಿ' : 'Delete Question'}>
        <div className="text-center">
          <div className="text-5xl mb-4">⚠️</div>
          <p className="text-gray-700 mb-2">
            {language === 'kn' ? 'ಈ ಪ್ರಶ್ನೆಯನ್ನು ಅಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿದ್ದೀರಾ?' : 'Are you sure you want to delete this question?'}
          </p>
          <p className="text-sm text-gray-500 mb-6 italic">"{deleteConfirm?.question?.substring(0, 80)}{deleteConfirm?.question?.length > 80 ? '...' : ''}"</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setDeleteConfirm(null)} className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition">
              {language === 'kn' ? 'ರದ್ದುಮಾಡಿ' : 'Cancel'}
            </button>
            <button onClick={() => deleteQuestion(deleteConfirm.id)} className="px-6 py-2.5 rounded-lg bg-red-600 text-white hover:bg-red-700 font-medium transition">
              {language === 'kn' ? 'ಅಳಿಸಿ' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ViewQuestions;
