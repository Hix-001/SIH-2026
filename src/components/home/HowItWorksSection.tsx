import React from 'react';
import { Mic, ShieldCheck, Scale, FileText, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Describe or Speak Dispute',
      description: 'Input your issue in plain words in English, Hindi, or regional Indic languages via text, voice, or evidence upload.',
      icon: Mic,
      iconBg: 'bg-amber-50 border-amber-200 text-amber-700'
    },
    {
      number: '02',
      title: 'Client-Side PII Scrubbing',
      description: 'Sensitive personal data including Aadhaar, PAN, mobile numbers, and bank details are masked locally in your browser.',
      icon: ShieldCheck,
      iconBg: 'bg-emerald-50 border-emerald-200 text-emerald-700'
    },
    {
      number: '03',
      title: 'AI Statutory Mapping',
      description: 'The dual engine queries Bharatiya Nyaya Sanhita 2023, IT Act, and Consumer Protection Act, checking limitation periods.',
      icon: Scale,
      iconBg: 'bg-indigo-50 border-indigo-200 text-[#0f1c3f]'
    },
    {
      number: '04',
      title: 'Notice & Action Plan',
      description: 'Receive step-by-step resolution actions, authority portal links, and a formal 15-day demand notice ready as PDF.',
      icon: FileText,
      iconBg: 'bg-[#fdf6e4] border-[#e6c97a] text-[#8a5a00]'
    }
  ];

  return (
    <section className="py-20 sm:py-24 bg-[#faf9f5] text-[#141413] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-[1440px] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0f1c3f] px-3.5 py-1.5 bg-white rounded-full border border-[#e6dfd8] mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#c28b19]" />
            <span>Citizen Journey Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141413] font-sans tracking-[-0.02em]">
            How NyayaSetu Navigates Your Rights
          </h2>
          <p className="text-sm sm:text-base text-[#6c6a64] mt-3 leading-relaxed">
            A 4-step transparent, privacy-first pipeline from dispute description to instant legal notice drafting.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.45 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="p-7 rounded-3xl bg-white border border-[#e6dfd8] hover:border-[#b88214]/50 shadow-glass hover:shadow-glass-hover relative flex flex-col justify-between group transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-bold text-[#d4cbc0] group-hover:text-[#0f1c3f] font-mono tabular-nums transition-colors">
                    {step.number}
                  </span>
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center group-hover:scale-105 transition-transform ${step.iconBg}`}>
                    <step.icon className="w-6 h-6" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[#141413] mb-2.5 group-hover:text-[#0f1c3f] transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6c6a64] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-5 top-1/2 -translate-y-1/2 text-[#d4cbc0] z-20 pointer-events-none">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default HowItWorksSection;
