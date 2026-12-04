import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Scale, ShieldCheck, Globe, ArrowRight, Mic, Sparkles, AlertCircle, FileCheck, CheckCircle2 } from 'lucide-react';
import { SAMPLE_SCENARIOS } from '../../utils/constants';
import { useTriage } from '../../context/TriageContext';
import { useLanguage } from '../../context/LanguageContext';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const { updateFormField } = useTriage();
  const { t } = useLanguage();

  const handleSelectPreset = (query: string, category: any) => {
    updateFormField('query', query);
    updateFormField('categoryHint', category);
    navigate('/triage');
  };

  return (
    <section className="relative min-h-[calc(100vh-140px)] flex items-center overflow-hidden bg-[#faf9f5] bg-gradient-hero py-10 sm:py-14 lg:py-16 pb-20 sm:pb-24 border-b border-[#e6dfd8]">
      {/* Subtle Light Architectural Grid & Soft Atmospheric Blobs */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #e6dfd8 1px, transparent 1px), linear-gradient(to bottom, #e6dfd8 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 25%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 25%, #000 30%, transparent 100%)'
        }}
      />
      <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-amber-200/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-indigo-200/25 rounded-full blur-3xl pointer-events-none" />

      <div className="relative container mx-auto px-4 sm:px-6 max-w-[1440px] z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Pill Tag & Brand Badge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#e6c97a] text-[#8a5a00] text-xs font-semibold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#c28b19]" />
                <span>Constitution, BNS 2023 & Citizen Rights</span>
              </div>
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f5f0e8] border border-[#e6dfd8] text-xs text-[#252523]">
                <img src="/logo.png" alt="NyayaSetu Logo" className="w-4 h-4 object-contain" />
                <span className="font-serif font-bold text-[#0f1c3f]">Nyaya Setu</span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#6c6a64]">Justice Bridge</span>
              </div>
            </div>

            {/* Hero Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#141413] leading-[1.08] font-sans tracking-[-0.025em]">
              Know Your Legal Rights Under{' '}
              <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#0f1c3f] via-[#2d3e8f] to-[#9a6700]">
                BNS 2023 & IT Act
              </span>{' '}
              Instantly.
            </h1>

            {/* Hero Subtitle */}
            <p className="text-base sm:text-lg text-[#3d3d3a] max-w-2xl leading-relaxed font-normal">
              Empowering Indian citizens facing unlawful landlord actions, online UPI scams, and consumer disputes. Get AI legal triage, BNS section mappings, step-by-step guidance, and formal demand notice PDFs in seconds.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link to="/triage">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-7 py-3.5 rounded-full bg-[#0f1c3f] hover:bg-[#1a2c5e] text-white font-semibold text-sm sm:text-base shadow-blue-glow transition-all flex items-center gap-2.5"
                >
                  <Scale className="w-4 h-4 sm:w-5 sm:h-5 text-[#f5d76e]" />
                  <span>{t('Start Free Legal Triage')}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>

              <Link to="/triage?mode=voice">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3.5 rounded-full bg-white hover:bg-[#f5f0e8] text-[#141413] font-semibold text-sm sm:text-base border border-[#d4cbc0] shadow-sm transition-all flex items-center gap-2"
                >
                  <Mic className="w-4 h-4 sm:w-5 sm:h-5 text-[#a6720a]" />
                  <span>{t('Voice Triage (Indic)')}</span>
                </motion.button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#e6dfd8] max-w-xl">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-[#141413]">Zero-Log PII</div>
                  <div className="text-[#6c6a64]">Client-side scrub</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#fdf6e4] border border-[#e6c97a] flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4 text-[#8a5a00]" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-[#141413]">12+ Languages</div>
                  <div className="text-[#6c6a64]">Bhashini AI ready</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center shrink-0">
                  <FileCheck className="w-4 h-4 text-[#0f1c3f]" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-[#141413]">BNS 2023</div>
                  <div className="text-[#6c6a64]">IPC cross-mapped</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Column - Elevated Light Dashboard Composite */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative space-y-4">
              {/* Floating Card 1: BNS Section Match */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-white rounded-2xl p-5 border border-[#e6dfd8] shadow-glass relative overflow-hidden"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#fdf6e4] border border-[#e6c97a] flex items-center justify-center text-[#8a5a00]">
                      <Scale className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] font-bold text-[#8a5a00] uppercase tracking-wider">
                        Statutory Match
                      </div>
                      <h4 className="text-base font-bold text-[#0f1c3f]">BNS Section 316 & 318</h4>
                    </div>
                  </div>
                  <span className="font-mono tabular-nums text-[11px] font-bold px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full shrink-0">
                    95% Match
                  </span>
                </div>
                <p className="text-xs text-[#3d3d3a] mt-3 leading-relaxed">
                  Criminal Breach of Trust & Cheating (Replaces IPC 405/406 & 420). Up to 5–7 years imprisonment + recovery.
                </p>
              </motion.div>

              {/* Floating Card 2: Interactive Instant Preset Launcher */}
              <div className="bg-white rounded-2xl p-5 shadow-glass border border-[#e6dfd8]">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0f1c3f] flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    Quick Dispute Presets
                  </span>
                  <span className="font-mono text-[10px] text-[#6c6a64] bg-[#f5f0e8] px-2 py-0.5 rounded-full border border-[#e6dfd8]">
                    1-Click Triage
                  </span>
                </div>

                <div className="space-y-2">
                  {SAMPLE_SCENARIOS.slice(0, 3).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelectPreset(item.query, item.category)}
                      className="w-full text-left p-3 rounded-xl bg-[#faf9f5] hover:bg-[#f5f0e8] border border-[#e6dfd8] hover:border-[#b88214]/50 transition-all flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-[#141413] group-hover:text-[#0f1c3f] transition-colors truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-[#6c6a64] truncate mt-0.5">
                          {item.preview}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#8e8b82] group-hover:text-[#0f1c3f] group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Floating Card 3: PII Redaction Live Status */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="bg-white rounded-2xl p-4 border border-[#e6dfd8] shadow-glass flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#141413]">Client-Side PII Scrubbing</div>
                    <div className="font-mono text-[11px] text-[#6c6a64]">Aadhaar • PAN • Phone • UPI Masked</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Active</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
