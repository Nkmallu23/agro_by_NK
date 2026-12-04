import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { FarmerProvider } from './context/FarmerContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import LoadingSpinner from './components/LoadingSpinner';

// Lazy-loaded pages for code splitting
const Home = React.lazy(() => import('./pages/Home'));
const AiAssistant = React.lazy(() => import('./pages/AiAssistant'));
const SmartScanner = React.lazy(() => import('./pages/SmartScanner'));
const FarmerProfile = React.lazy(() => import('./pages/FarmerProfile'));
const CropSelection = React.lazy(() => import('./pages/CropSelection'));
const CropDetail = React.lazy(() => import('./pages/CropDetail'));
const PesticideAdvisory = React.lazy(() => import('./pages/PesticideAdvisory'));
const SprayingAdvisory = React.lazy(() => import('./pages/SprayingAdvisory'));
const OrganicFarming = React.lazy(() => import('./pages/OrganicFarming'));
const CropDisease = React.lazy(() => import('./pages/CropDisease'));
const WeatherAdvisory = React.lazy(() => import('./pages/WeatherAdvisory'));
const LearningCenter = React.lazy(() => import('./pages/LearningCenter'));
const ExpertContact = React.lazy(() => import('./pages/ExpertContact'));
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'));
const ManageContent = React.lazy(() => import('./pages/admin/ManageContent'));
const ManageCrops = React.lazy(() => import('./pages/admin/ManageCrops'));
const ViewQuestions = React.lazy(() => import('./pages/admin/ViewQuestions'));

function App() {
  return (
    <LanguageProvider>
      <FarmerProvider>
        <AuthProvider>
          <Layout>
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/assistant" element={<AiAssistant />} />
                <Route path="/scanner" element={<SmartScanner />} />
                <Route path="/scanner/:categoryId" element={<SmartScanner />} />
                <Route path="/profile" element={<FarmerProfile />} />
                <Route path="/crops" element={<CropSelection />} />
                <Route path="/crops/:cropId" element={<CropDetail />} />
                <Route path="/pesticide-advisory" element={<PesticideAdvisory />} />
                <Route path="/pesticides" element={<PesticideAdvisory />} />
                <Route path="/spraying-advisory" element={<SprayingAdvisory />} />
                <Route path="/organic-farming" element={<OrganicFarming />} />
                <Route path="/crop-diseases" element={<CropDisease />} />
                <Route path="/weather" element={<WeatherAdvisory />} />
                <Route path="/learning" element={<LearningCenter />} />
                <Route path="/expert-contact" element={<ExpertContact />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/content" element={<ManageContent />} />
                <Route path="/admin/crops" element={<ManageCrops />} />
                <Route path="/admin/questions" element={<ViewQuestions />} />
              </Routes>
            </Suspense>
          </Layout>
        </AuthProvider>
      </FarmerProvider>
    </LanguageProvider>
  );
}

export default App;
