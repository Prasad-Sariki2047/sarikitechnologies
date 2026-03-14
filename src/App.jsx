import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import HomePage from '@/pages/HomePage';
import DataCollectionPage from '@/pages/DataCollectionPage';
import AnalyticsVisualizationPage from '@/pages/AnalyticsVisualizationPage';
import AIPoweredInsightsPage from '@/pages/AIPoweredInsightsPage';
import DataGovernancePage from '@/pages/DataGovernancePage';
import GovernancePage from '@/pages/GovernancePage';
import CivicTechPage from '@/pages/CivicTechPage';
import FarmTechPage from '@/pages/FarmTechPage';
import EdTechPage from '@/pages/EdTechPage';
import GovernmentOperationsPage from '@/pages/GovernmentOperationsPage';
import DiaasPage from '@/pages/DiaasPage';
import CookiePolicyPage from '@/pages/CookiePolicyPage';
import TermsOfServicePage from '@/pages/TermsOfServicePage';
import ScrollToTop from '@/components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-transparent text-white">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/data-collection" element={<DataCollectionPage />} />
          <Route path="/services/analytics-visualization" element={<AnalyticsVisualizationPage />} />
          <Route path="/services/ai-powered-insights" element={<AIPoweredInsightsPage />} />
          <Route path="/services/data-governance" element={<DataGovernancePage />} />
          <Route path="/focus-areas/governance" element={<GovernancePage />} />
          <Route path="/focus-areas/civic-tech" element={<CivicTechPage />} />
          <Route path="/focus-areas/farm-tech" element={<FarmTechPage />} />
          <Route path="/focus-areas/edtech" element={<EdTechPage />} />
          <Route path="/focus-areas/government-operations" element={<GovernmentOperationsPage />} />
          <Route path="/diaas" element={<DiaasPage />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
