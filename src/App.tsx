import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { TriageProvider } from './context/TriageContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import TriagePage from './pages/TriagePage';
import ResultsPage from './pages/ResultsPage';
import AboutPage from './pages/AboutPage';
import LegalPage from './pages/LegalPage';
import PrivacyPage from './pages/PrivacyPage';
import ErrorBoundary from './components/common/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider>
          <LanguageProvider>
            <TriageProvider>
              <BrowserRouter>
                <Layout>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/triage" element={<TriagePage />} />
                    <Route path="/results" element={<ResultsPage />} />
                    <Route path="/legal" element={<LegalPage />} />
                    <Route path="/constitution" element={<LegalPage />} />
                    <Route path="/rights" element={<LegalPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/architecture" element={<AboutPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    {/* Fallback */}
                    <Route path="*" element={<HomePage />} />
                  </Routes>
                </Layout>
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: '#ffffff',
                      color: '#141413',
                      borderRadius: '14px',
                      padding: '12px 16px',
                      fontSize: '13px',
                      fontWeight: 600,
                      border: '1px solid #e6dfd8',
                      boxShadow: '0 10px 30px -6px rgba(15, 28, 63, 0.12)'
                    }
                  }}
                />
              </BrowserRouter>
            </TriageProvider>
          </LanguageProvider>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
