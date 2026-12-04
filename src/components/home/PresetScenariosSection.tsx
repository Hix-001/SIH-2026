import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SAMPLE_SCENARIOS } from '../../utils/constants';
import { useTriage } from '../../context/TriageContext';
import { ArrowRight, Scale, ShieldAlert, ShoppingBag, CreditCard, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const PresetScenariosSection: React.FC = () => {
  const navigate = useNavigate();
  const { updateFormField } = useTriage();

  const handleLaunchPreset = (query: string, categoryHint: any) => {
    updateFormField('query', query);
    updateFormField('categoryHint', categoryHint);
    navigate('/triage');
  };

  const getCategoryStyle = (category: string) => {
    switch (category) {
      case 'property_landlord_dispute':
        return {
          icon: <Scale className="w-5 h-5 text-amber-700" />,
          bg: 'bg-amber-50 border-amber-200'
        };
      case 'online_financial_fraud':
        return {
          icon: <ShieldAlert className="w-5 h-5 text-red-700" />,
          bg: 'bg-red-50 border-red-200'
        };
      case 'consumer_deficiency':
        return {
          icon: <ShoppingBag className="w-5 h-5 text-blue-700" />,
          bg: 'bg-blue-50 border-blue-200'
        };
      default:
        return {
          icon: <CreditCard className="w-5 h-5 text-emerald-700" />,
          bg: 'bg-emerald-50 border-emerald-200'
        };
    }
  };

  return (
    <section className="py-20 sm:py-24 bg-[#f5f0e8] border-y border-[#e6dfd8] text-[#141413] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-[1440px] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#8a5a00] mb-3 px-3.5 py-1.5 bg-white rounded-full border border-[#e6c97a]">
              <Zap className="w-3.5 h-3.5 text-[#c28b19]" />
              <span>Presentation Ready Test Cases</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#141413] font-sans tracking-[-0.02em]">
              Everyday Citizen Legal Scenarios
            </h2>
            <p className="text-sm sm:text-base text-[#6c6a64] mt-2 max-w-2xl">
              Select any real-world dispute below to evaluate the complete triage engine, statutory mappings, and formal demand notice drafts.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SAMPLE_SCENARIOS.map((item, idx) => {
            const style = getCategoryStyle(item.category);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="p-6 rounded-3xl bg-white border border-[#e6dfd8] hover:border-[#0f1c3f]/30 shadow-glass hover:shadow-glass-hover flex flex-col justify-between transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center group-hover:scale-105 transition-transform shrink-0 ${style.bg}`}>
                      {style.icon}
                    </div>
                    <span className="font-mono text-[10px] uppercase font-semibold tracking-wider px-2.5 py-1 rounded-full bg-[#faf9f5] text-[#0f1c3f] border border-[#e6dfd8] truncate">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#141413] mb-2 group-hover:text-[#0f1c3f] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6c6a64] leading-relaxed line-clamp-3">
                    "{item.query}"
                  </p>
                </div>

                <div className="pt-5 border-t border-[#ebe6df] mt-5">
                  <button
                    onClick={() => handleLaunchPreset(item.query, item.category)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#faf9f5] hover:bg-[#0f1c3f] text-[#0f1c3f] hover:text-white font-semibold text-xs border border-[#e6dfd8] hover:border-[#0f1c3f] transition-all group/btn"
                  >
                    <span>Evaluate Scenario</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default PresetScenariosSection;
