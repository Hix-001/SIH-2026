import React from 'react';
import { motion } from 'framer-motion';
import { Scale, ShieldCheck, Clock, FileCheck, CheckCircle2, Loader2 } from 'lucide-react';
import { useTriage } from '../../context/TriageContext';

export const AnalysisProgress: React.FC = () => {
  const { analysisStage, analysisStageText } = useTriage();

  const stages = [
    {
      id: 1,
      title: 'Zero-Knowledge PII Redaction',
      desc: 'Sanitizing Aadhaar, phone, PAN, and banking identifiers client-side',
      icon: ShieldCheck
    },
    {
      id: 2,
      title: 'BNS 2023 & Acts Semantic Match',
      desc: 'Mapping dispute facts to Bharatiya Nyaya Sanhita, IT Act & CPA 2019',
      icon: Scale
    },
    {
      id: 3,
      title: 'Limitation Clock & Statutory Deadlines',
      desc: 'Checking statutory notice timelines and procedural prerequisites',
      icon: Clock
    },
    {
      id: 4,
      title: 'Legal Notice & Strategy Synthesis',
      desc: 'Drafting formal demand notice and compiling evidence checklist',
      icon: FileCheck
    }
  ];

  return (
    <div className="fixed inset-0 bg-[#141413]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-white rounded-3xl p-8 border border-[#e6dfd8] shadow-2xl space-y-6 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0f1c3f] via-[#c28b19] to-[#0f1c3f] animate-pulse" />

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#0f1c3f] flex items-center justify-center mx-auto text-[#f5d76e] shadow-md">
            <Scale className="w-7 h-7 animate-pulse" />
          </div>
          <h3 className="text-xl font-bold text-[#141413]">
            Analyzing Legal Standing
          </h3>
          <p className="font-mono text-xs text-[#6c6a64]">
            Smart Automation Engine • SIH 2026
          </p>
        </div>

        {/* Stage List */}
        <div className="space-y-3">
          {stages.map((stage) => {
            const isCompleted = analysisStage > stage.id;
            const isCurrent = analysisStage === stage.id;

            return (
              <div
                key={stage.id}
                className={`p-3.5 rounded-2xl border transition-all flex items-center gap-3.5 ${
                  isCompleted
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : isCurrent
                    ? 'bg-[#fdf6e4] border-[#e6c97a] shadow-sm text-[#141413]'
                    : 'bg-[#faf9f5] border-[#e6dfd8] text-[#8e8b82]'
                }`}
              >
                <div className="flex-shrink-0">
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  ) : isCurrent ? (
                    <Loader2 className="w-5 h-5 text-[#a6720a] animate-spin" />
                  ) : (
                    <stage.icon className="w-5 h-5" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="text-xs font-bold">{stage.title}</div>
                  <div className="text-[11px] opacity-85 leading-snug">{stage.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Current status text */}
        <div className="pt-2 text-center font-mono text-xs font-semibold text-[#8a5a00]">
          {analysisStageText || 'Processing legal intelligence...'}
        </div>
      </motion.div>
    </div>
  );
};
export default AnalysisProgress;
