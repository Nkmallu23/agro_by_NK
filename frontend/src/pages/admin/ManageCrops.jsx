import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import Modal from '../../components/Modal';
import SearchBar from '../../components/SearchBar';
import LoadingSpinner from '../../components/LoadingSpinner';

const defaultCrops = [
  { id: 1, name: 'Rice', nameKn: 'ಭತ್ತ', season: 'Kharif', icon: '🌾', pests: ['Stem Borer', 'Brown Plant Hopper', 'Leaf Folder'], diseases: ['Blast', 'Sheath Blight'] },
  { id: 2, name: 'Ragi', nameKn: 'ರಾಗಿ', season: 'Kharif', icon: '🌿', pests: ['Shoot Fly', 'Stem Borer', 'Army Worm'], diseases: ['Blast', 'Leaf Blight'] },
  { id: 3, name: 'Maize', nameKn: 'ಮೆಕ್ಕೆಜೋಳ', season: 'Kharif/Rabi', icon: '🌽', pests: ['Fall Army Worm', 'Stem Borer', 'Aphids'], diseases: ['Downy Mildew', 'Turcicum Leaf Blight'] },
  { id: 4, name: 'Sugarcane', nameKn: 'ಕಬ್ಬು', season: 'Annual', icon: '🎋', pests: ['Internode Borer', 'Early Shoot Borer', 'Woolly Aphid'], diseases: ['Red Rot', 'Smut', 'Wilt'] },
  { id: 5, name: 'Tomato', nameKn: 'ಟೊಮೆಟೊ', season: 'Rabi', icon: '🍅', pests: ['Fruit Borer', 'Whitefly', 'Leaf Miner'], diseases: ['Early Blight', 'Late Blight', 'Bacterial Wilt'] },
  { id: 6, name: 'Mango', nameKn: 'ಮಾವು', season: 'Perennial', icon: '🥭', pests: ['Fruit Fly', 'Hopper', 'Mealy Bug'], diseases: ['Anthracnose', 'Powdery Mildew'] },
  { id: 7, name: 'Coconut', nameKn: 'ತೆಂಗಿನಕಾಯಿ', season: 'Perennial', icon: '🥥', pests: ['Rhinoceros Beetle', 'Red Palm Weevil', 'Black Headed Caterpillar'], diseases: ['Bud Rot', 'Root Wilt'] },
  { id: 8, name: 'Groundnut', nameKn: 'ಶೇಂಗಾ', season: 'Kharif', icon: '🥜', pests: ['Leaf Miner', 'Aphids', 'Tobacco Caterpillar'], diseases: ['Tikka Disease', 'Collar Rot', 'Rust'] },
  { id: 9, name: 'Cotton', nameKn: 'ಹತ್ತಿ', season: 'Kharif', icon: '🏵️', pests: ['Bollworm', 'Whitefly', 'Jassid'], diseases: ['Bacterial Blight', 'Fusarium Wilt'] },
  { id: 10, name: 'Turmeric', nameKn: 'ಅರಿಶಿನ', season: 'Kharif', icon: '🟡', pests: ['Shoot Borer', 'Scale Insect', 'Thrips'], diseases: ['Rhizome Rot', 'Leaf Spot'] },
  { id: 11, name: 'Banana', nameKn: 'ಬಾಳೆ', season: 'Perennial', icon: '🍌', pests: ['Rhizome Weevil', 'Pseudostem Weevil', 'Thrips'], diseases: ['Panama Wilt', 'Sigatoka Leaf Spot'] },
  { id: 12, name: 'Chilli', nameKn: 'ಮೆಣಸಿನಕಾಯಿ', season: 'Rabi', icon: '🌶️', pests: ['Thrips', 'Mite', 'Fruit Borer'], diseases: ['Anthracnose', 'Dieback', 'Leaf Curl'] },
];

const ManageCrops = () => {
  const { t, language } = useLanguage();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [crops, setCrops] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('agroguide_admin_crops'));
      return saved && saved.length ? saved : defaultCrops;
    } catch { return defaultCrops; }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [editCrop, setEditCrop] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', nameKn: '', season: '' });
  const [newPest, setNewPest] = useState('');
  const [newDisease, setNewDisease] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!isAdmin) navigate('/admin');
  }, [isAdmin]);

  useEffect(() => {
    localStorage.setItem('agroguide_admin_crops', JSON.stringify(crops));
  }, [crops]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const openEdit = (crop) => {
    setEditForm({ name: crop.name, nameKn: crop.nameKn || '', season: crop.season });
    setEditCrop(crop);
  };

  const saveEdit = () => {
    if (!editForm.name.trim()) {
      showToast(language === 'kn' ? 'ಬೆಳೆ ಹೆಸರು ಅಗತ್ಯ' : 'Crop name is required');
      return;
    }
    setCrops((prev) => prev.map((c) => (c.id === editCrop.id ? { ...c, ...editForm } : c)));
    setEditCrop(null);
    showToast(language === 'kn' ? 'ಬೆಳೆ ನವೀಕರಿಸಲಾಗಿದೆ' : 'Crop updated');
  };

  const addPest = (cropId) => {
    if (!newPest.trim()) return;
    setCrops((prev) => prev.map((c) => (c.id === cropId ? { ...c, pests: [...(c.pests || []), newPest.trim()] } : c)));
    setNewPest('');
    showToast(language === 'kn' ? 'ಕೀಟ ಸೇರಿಸಲಾಗಿದೆ' : 'Pest added');
  };

  const addDisease = (cropId) => {
    if (!newDisease.trim()) return;
    setCrops((prev) => prev.map((c) => (c.id === cropId ? { ...c, diseases: [...(c.diseases || []), newDisease.trim()] } : c)));
    setNewDisease('');
    showToast(language === 'kn' ? 'ರೋಗ ಸೇರಿಸಲಾಗಿದೆ' : 'Disease added');
  };

  const removePest = (cropId, pest) => {
    setCrops((prev) => prev.map((c) => (c.id === cropId ? { ...c, pests: c.pests.filter((p) => p !== pest) } : c)));
  };

  const removeDisease = (cropId, disease) => {
    setCrops((prev) => prev.map((c) => (c.id === cropId ? { ...c, diseases: c.diseases.filter((d) => d !== disease) } : c)));
  };

  const filtered = crops.filter((c) =>
    !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || (c.nameKn && c.nameKn.includes(searchQuery))
  );

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 px-5 py-3 rounded-xl shadow-lg bg-green-600 text-white font-medium">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span>🌾</span>
              {language === 'kn' ? 'ಬೆಳೆ ನಿರ್ವಹಣೆ' : 'Manage Crops'}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {language === 'kn' ? `${crops.length} ಬೆಳೆಗಳು` : `${crops.length} crops`}
            </p>
          </div>
          <button
            onClick={() => navigate('/admin')}
            className="text-green-700 hover:text-green-800 font-medium flex items-center gap-1"
          >
            ← {language === 'kn' ? 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Dashboard'}
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Search */}
        <div className="mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder={language === 'kn' ? 'ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ...' : 'Search crops...'} />
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-green-50 border-b border-green-100">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಬೆಳೆ' : 'Crop'}</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಋತು' : 'Season'}</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಕೀಟಗಳು' : 'Pests'}</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ರೋಗಗಳು' : 'Diseases'}</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{language === 'kn' ? 'ಕ್ರಿಯೆಗಳು' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((crop) => (
                <tr key={crop.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{crop.icon}</span>
                      <div>
                        <p className="font-medium text-gray-800">{crop.name}</p>
                        {crop.nameKn && <p className="text-xs text-gray-500">{crop.nameKn}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{crop.season}</td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {(crop.pests || []).slice(0, 3).map((p) => (
                        <span key={p} className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded">{p}</span>
                      ))}
                      {(crop.pests || []).length > 3 && <span className="text-xs text-gray-400">+{crop.pests.length - 3}</span>}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {(crop.diseases || []).slice(0, 2).map((d) => (
                        <span key={d} className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded">{d}</span>
                      ))}
                      {(crop.diseases || []).length > 2 && <span className="text-xs text-gray-400">+{crop.diseases.length - 2}</span>}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button onClick={() => setSelectedCrop(crop)} className="text-green-600 hover:text-green-800 text-sm font-medium px-2 py-1 rounded hover:bg-green-50 transition">
                        {language === 'kn' ? 'ನೋಡಿ' : 'View'}
                      </button>
                      <button onClick={() => openEdit(crop)} className="text-blue-600 hover:text-blue-800 text-sm font-medium px-2 py-1 rounded hover:bg-blue-50 transition">
                        {language === 'kn' ? 'ಸಂಪಾದಿಸಿ' : 'Edit'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p>{language === 'kn' ? 'ಯಾವುದೇ ಬೆಳೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : 'No crops found'}</p>
            </div>
          )}
        </div>

        {/* Mobile/Tablet Cards */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((crop) => (
            <div key={crop.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{crop.icon}</span>
                <div>
                  <h3 className="font-bold text-gray-800">{crop.name}</h3>
                  {crop.nameKn && <p className="text-sm text-gray-500">{crop.nameKn}</p>}
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-3">{language === 'kn' ? 'ಋತು' : 'Season'}: {crop.season}</p>
              <div className="mb-3">
                <p className="text-xs font-semibold text-gray-600 mb-1">{language === 'kn' ? 'ಕೀಟಗಳು' : 'Pests'}:</p>
                <div className="flex flex-wrap gap-1">
                  {(crop.pests || []).map((p) => <span key={p} className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded">{p}</span>)}
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={() => setSelectedCrop(crop)} className="flex-1 bg-green-50 text-green-700 py-2 rounded-lg text-sm font-medium hover:bg-green-100 transition">
                  {language === 'kn' ? 'ನೋಡಿ' : 'View'}
                </button>
                <button onClick={() => openEdit(crop)} className="flex-1 bg-blue-50 text-blue-700 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition">
                  {language === 'kn' ? 'ಸಂಪಾದಿಸಿ' : 'Edit'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* View Crop Detail Modal */}
      <Modal isOpen={!!selectedCrop} onClose={() => { setSelectedCrop(null); setNewPest(''); setNewDisease(''); }} title={selectedCrop ? `${selectedCrop.icon} ${selectedCrop.name}` : ''}>
        {selectedCrop && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 font-semibold mb-1">{language === 'kn' ? 'ಹೆಸರು (ಕನ್ನಡ)' : 'Name (Kannada)'}</p>
                <p className="text-gray-800 font-medium">{selectedCrop.nameKn || '-'}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 font-semibold mb-1">{language === 'kn' ? 'ಋತು' : 'Season'}</p>
                <p className="text-gray-800 font-medium">{selectedCrop.season}</p>
              </div>
            </div>

            {/* Pests */}
            <div>
              <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-1">🐛 {language === 'kn' ? 'ಕೀಟಗಳು' : 'Pests'}</h4>
              <div className="flex flex-wrap gap-2 mb-3">
                {(selectedCrop.pests || []).map((p) => (
                  <span key={p} className="inline-flex items-center gap-1 text-sm bg-amber-50 text-amber-700 px-3 py-1 rounded-full">
                    {p}
                    <button onClick={() => { removePest(selectedCrop.id, p); setSelectedCrop({ ...selectedCrop, pests: selectedCrop.pests.filter((x) => x !== p) }); }} className="text-amber-400 hover:text-red-500 ml-1">×</button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input type="text" value={newPest} onChange={(e) => setNewPest(e.target.value)} placeholder={language === 'kn' ? 'ಹೊಸ ಕೀಟ' : 'New pest'} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none" />
                <button onClick={() => { addPest(selectedCrop.id); setSelectedCrop({ ...selectedCrop, pests: [...(selectedCrop.pests || []), newPest.trim()] }); }} className="bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-600 transition">
                  {language === 'kn' ? 'ಸೇರಿಸಿ' : 'Add'}
                </button>
              </div>
            </div>

            {/* Diseases */}
            <div>
              <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-1">🦠 {language === 'kn' ? 'ರೋಗಗಳು' : 'Diseases'}</h4>
              <div className="flex flex-wrap gap-2 mb-3">
                {(selectedCrop.diseases || []).map((d) => (
                  <span key={d} className="inline-flex items-center gap-1 text-sm bg-red-50 text-red-700 px-3 py-1 rounded-full">
                    {d}
                    <button onClick={() => { removeDisease(selectedCrop.id, d); setSelectedCrop({ ...selectedCrop, diseases: selectedCrop.diseases.filter((x) => x !== d) }); }} className="text-red-400 hover:text-red-600 ml-1">×</button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input type="text" value={newDisease} onChange={(e) => setNewDisease(e.target.value)} placeholder={language === 'kn' ? 'ಹೊಸ ರೋಗ' : 'New disease'} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none" />
                <button onClick={() => { addDisease(selectedCrop.id); setSelectedCrop({ ...selectedCrop, diseases: [...(selectedCrop.diseases || []), newDisease.trim()] }); }} className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition">
                  {language === 'kn' ? 'ಸೇರಿಸಿ' : 'Add'}
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Crop Modal */}
      <Modal isOpen={!!editCrop} onClose={() => setEditCrop(null)} title={language === 'kn' ? 'ಬೆಳೆ ಸಂಪಾದಿಸಿ' : 'Edit Crop'}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ಹೆಸರು (English)' : 'Name (English)'}</label>
            <input type="text" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ಹೆಸರು (ಕನ್ನಡ)' : 'Name (Kannada)'}</label>
            <input type="text" value={editForm.nameKn} onChange={(e) => setEditForm({ ...editForm, nameKn: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{language === 'kn' ? 'ಋತು' : 'Season'}</label>
            <input type="text" value={editForm.season} onChange={(e) => setEditForm({ ...editForm, season: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
          </div>
          <button onClick={saveEdit} className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-semibold transition-colors">
            {language === 'kn' ? 'ಉಳಿಸಿ' : 'Save Changes'}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ManageCrops;
