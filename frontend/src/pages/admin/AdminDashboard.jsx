import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/Card';
import LoadingSpinner from '../../components/LoadingSpinner';

const AdminDashboard = () => {
  const { t, language } = useLanguage();
  const { isAdmin, login, logout } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);
  const [stats, setStats] = useState({ totalQuestions: 0, pendingQuestions: 0, totalCrops: 0, totalArticles: 0 });
  const [recentQuestions, setRecentQuestions] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (isAdmin) loadDashboardData();
  }, [isAdmin]);

  const loadDashboardData = () => {
    try {
      const questions = JSON.parse(localStorage.getItem('agroguide_questions') || '[]');
      const articles = JSON.parse(localStorage.getItem('agroguide_admin_articles') || '[]');
      const crops = JSON.parse(localStorage.getItem('agroguide_admin_crops') || '[]');
      setStats({
        totalQuestions: questions.length,
        pendingQuestions: questions.filter((q) => q.status === 'Pending').length,
        totalCrops: crops.length || 12,
        totalArticles: articles.length || 8,
      });
      setRecentQuestions(questions.slice(0, 5));
    } catch {
      // ignore
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setLoginError(language === 'kn' ? 'ಬಳಕೆದಾರ ಹೆಸರು ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯ' : 'Username and password are required');
      return;
    }
    setLoggingIn(true);
    setLoginError('');
    try {
      const res = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        login();
        return;
      }
    } catch {
      // fallback to local check
    }
    // local admin credentials fallback
    if (username === 'admin' && password === 'admin123') {
      login();
    } else {
      setLoginError(language === 'kn' ? 'ತಪ್ಪಾದ ರುಜುವಾತುಗಳು' : 'Invalid credentials');
    }
    setLoggingIn(false);
  };

  // Login Gate
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔐</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">
                {language === 'kn' ? 'ನಿರ್ವಾಹಕ ಲಾಗಿನ್' : 'Admin Login'}
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                {language === 'kn' ? 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಪ್ರವೇಶಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ' : 'Sign in to access the admin dashboard'}
              </p>
            </div>

            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-6 text-sm">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {language === 'kn' ? 'ಬಳಕೆದಾರ ಹೆಸರು' : 'Username'}
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                  placeholder="admin"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {language === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್' : 'Password'}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                disabled={loggingIn}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loggingIn ? <LoadingSpinner /> : null}
                {language === 'kn' ? 'ಲಾಗಿನ್' : 'Login'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  const sidebarLinks = [
    { to: '/admin', label: language === 'kn' ? 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Dashboard', icon: '📊' },
    { to: '/admin/content', label: language === 'kn' ? 'ವಿಷಯ ನಿರ್ವಹಣೆ' : 'Manage Content', icon: '📝' },
    { to: '/admin/crops', label: language === 'kn' ? 'ಬೆಳೆ ನಿರ್ವಹಣೆ' : 'Manage Crops', icon: '🌾' },
    { to: '/admin/questions', label: language === 'kn' ? 'ಪ್ರಶ್ನೆಗಳು' : 'Questions', icon: '❓' },
  ];

  const statCards = [
    { label: language === 'kn' ? 'ಒಟ್ಟು ಪ್ರಶ್ನೆಗಳು' : 'Total Questions', value: stats.totalQuestions, icon: '❓', color: 'bg-blue-500' },
    { label: language === 'kn' ? 'ಬಾಕಿ ಪ್ರಶ್ನೆಗಳು' : 'Pending Questions', value: stats.pendingQuestions, icon: '⏳', color: 'bg-amber-500' },
    { label: language === 'kn' ? 'ಒಟ್ಟು ಬೆಳೆಗಳು' : 'Total Crops', value: stats.totalCrops, icon: '🌾', color: 'bg-green-500' },
    { label: language === 'kn' ? 'ಒಟ್ಟು ಲೇಖನಗಳು' : 'Total Articles', value: stats.totalArticles, icon: '📚', color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-green-800 text-white transform transition-transform lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-green-700">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span>🌱</span> AgroGuide
          </h2>
          <p className="text-green-200 text-sm mt-1">{language === 'kn' ? 'ನಿರ್ವಾಹಕ ಫಲಕ' : 'Admin Panel'}</p>
        </div>
        <nav className="p-4 space-y-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-green-100 hover:bg-green-700 hover:text-white transition-colors"
            >
              <span>{link.icon}</span>
              <span className="font-medium">{link.label}</span>
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-4 left-4 right-4">
          <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-3 rounded-lg text-green-200 hover:bg-red-600 hover:text-white transition-colors">
            <span>🚪</span>
            <span>{language === 'kn' ? 'ಲಾಗ್‌ಔಟ್' : 'Logout'}</span>
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-30 lg:hidden" />}

      {/* Main */}
      <main className="flex-1 min-w-0">
        {/* Top bar */}
        <div className="bg-white shadow-sm border-b px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-gray-600 hover:text-gray-800">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 className="text-xl font-bold text-gray-800">
              {language === 'kn' ? 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Dashboard'}
            </h1>
          </div>
          <button onClick={logout} className="text-sm text-red-600 hover:text-red-800 font-medium hidden lg:block">
            {language === 'kn' ? 'ಲಾಗ್‌ಔಟ್' : 'Logout'}
          </button>
        </div>

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {statCards.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md p-5 flex items-center gap-4 hover:shadow-lg transition-shadow">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-2xl text-white`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <Link to="/admin/content" className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all border-l-4 border-green-500 group">
              <div className="flex items-center gap-3">
                <span className="text-3xl">📝</span>
                <div>
                  <h3 className="font-bold text-gray-800 group-hover:text-green-700">{language === 'kn' ? 'ವಿಷಯ ನಿರ್ವಹಣೆ' : 'Manage Content'}</h3>
                  <p className="text-sm text-gray-500">{language === 'kn' ? 'ಲೇಖನಗಳನ್ನು ಸೇರಿಸಿ, ಸಂಪಾದಿಸಿ, ಅಳಿಸಿ' : 'Add, edit, and delete articles'}</p>
                </div>
              </div>
            </Link>
            <Link to="/admin/crops" className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all border-l-4 border-emerald-500 group">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🌾</span>
                <div>
                  <h3 className="font-bold text-gray-800 group-hover:text-green-700">{language === 'kn' ? 'ಬೆಳೆ ನಿರ್ವಹಣೆ' : 'Manage Crops'}</h3>
                  <p className="text-sm text-gray-500">{language === 'kn' ? 'ಬೆಳೆ ಮಾಹಿತಿ ನವೀಕರಿಸಿ' : 'Update crop information'}</p>
                </div>
              </div>
            </Link>
            <Link to="/admin/questions" className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all border-l-4 border-blue-500 group">
              <div className="flex items-center gap-3">
                <span className="text-3xl">❓</span>
                <div>
                  <h3 className="font-bold text-gray-800 group-hover:text-green-700">{language === 'kn' ? 'ಪ್ರಶ್ನೆಗಳು ನೋಡಿ' : 'View Questions'}</h3>
                  <p className="text-sm text-gray-500">{language === 'kn' ? 'ರೈತರ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ' : 'Respond to farmer queries'}</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Recent Questions */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span>📋</span>
              {language === 'kn' ? 'ಇತ್ತೀಚಿನ ಪ್ರಶ್ನೆಗಳು' : 'Recent Questions'}
            </h2>
            {recentQuestions.length === 0 ? (
              <p className="text-gray-500 text-center py-8">{language === 'kn' ? 'ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳಿಲ್ಲ' : 'No questions yet'}</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 px-4 text-sm font-semibold text-gray-600">{language === 'kn' ? 'ಹೆಸರು' : 'Name'}</th>
                      <th className="py-3 px-4 text-sm font-semibold text-gray-600">{language === 'kn' ? 'ಪ್ರಶ್ನೆ' : 'Question'}</th>
                      <th className="py-3 px-4 text-sm font-semibold text-gray-600">{language === 'kn' ? 'ಸ್ಥಿತಿ' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentQuestions.map((q) => (
                      <tr key={q.id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm text-gray-800">{q.name}</td>
                        <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">{q.question}</td>
                        <td className="py-3 px-4">
                          <span className={`text-xs font-bold px-2 py-1 rounded-full ${q.status === 'Answered' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                            {q.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
