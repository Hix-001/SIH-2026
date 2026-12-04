import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import { Scale, Mic, FileText, ShieldCheck } from 'lucide-react';
import TriageForm from '../components/triage/TriageForm';
import VoiceInput from '../components/triage/VoiceInput';
import FileUpload from '../components/triage/FileUpload';
import AnalysisProgress from '../components/triage/AnalysisProgress';
import LegalDisclaimer from '../components/common/LegalDisclaimer';
import { useTriage } from '../context/TriageContext';

export const TriagePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { isAnalyzing } = useTriage();
  const [activeTab, setActiveTab] = useState<'form' | 'voice' | 'upload'>('form');

  useEffect(() => {
    const mode = searchParams.get('mode');
    if (mode === 'voice') {
      setActiveTab('voice');
    } else if (mode === 'upload') {
      setActiveTab('upload');
    }
  }, [searchParams]);

  return (
    <>
      <Helmet>
        <title>Legal Triage Studio | NyayaSetu</title>
        <meta
          name="description"
          content="Describe your dispute in plain text, voice recording, or document upload for automated BNS 2023 legal triage."
        />
      </Helmet>

      {/* Animated Analysis Modal when submitting */}
      {isAnalyzing && <AnalysisProgress />}

      <div className="min-h-screen py-12 bg-[#faf9f5] text-[#141413] transition-colors">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#8a5a00] font-mono text-[11px] font-bold uppercase tracking-wider border border-[#e6c97a] shadow-sm">
              <Scale className="w-4 h-4 text-[#c28b19]" />
              <span>Interactive Legal Triage Studio</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141413] font-sans tracking-[-0.02em]">
              Describe Your Legal Dispute
            </h1>

            <p className="text-sm sm:text-base text-[#6c6a64] leading-relaxed">
              Speak or write what happened in your own words. Personal identity data is stripped client-side before mapping Bharatiya Nyaya Sanhita (BNS 2023) provisions.
            </p>
          </div>

          {/* Top Multi-Modal Input Mode Switcher */}
          <div className="flex items-center justify-center mb-8">
            <div className="p-1.5 bg-[#f5f0e8] rounded-full flex flex-wrap justify-center items-center gap-1 border border-[#e6dfd8] shadow-sm">
              <button
                onClick={() => setActiveTab('form')}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                  activeTab === 'form'
                    ? 'bg-[#0f1c3f] text-white shadow-sm'
                    : 'text-[#6c6a64] hover:text-[#141413]'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Text Form</span>
              </button>

              <button
                onClick={() => setActiveTab('voice')}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                  activeTab === 'voice'
                    ? 'bg-[#0f1c3f] text-white shadow-sm'
                    : 'text-[#6c6a64] hover:text-[#141413]'
                }`}
              >
                <Mic className={`w-4 h-4 ${activeTab === 'voice' ? 'text-[#f5d76e]' : 'text-[#a6720a]'}`} />
                <span>Voice (Indic)</span>
              </button>

              <button
                onClick={() => setActiveTab('upload')}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                  activeTab === 'upload'
                    ? 'bg-[#0f1c3f] text-white shadow-sm'
                    : 'text-[#6c6a64] hover:text-[#141413]'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Document Evidence</span>
              </button>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-6">
              {activeTab === 'voice' ? (
                <VoiceInput />
              ) : activeTab === 'upload' ? (
                <FileUpload />
              ) : (
                <div className="space-y-6">
                  <VoiceInput />
                  <FileUpload />
                </div>
              )}
            </div>

            <div className="lg:col-span-8">
              <TriageForm />
            </div>
          </div>

          <div className="mt-12">
            <LegalDisclaimer />
          </div>
        </div>
      </div>
    </>
  );
};
export default TriagePage;
