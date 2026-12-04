import React from 'react';
import { Scale, Users, FileCheck, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { STATUTE_KNOWLEDGE_BASE } from '../../utils/constants';
import { CONSTITUTION_ALL_PARTS } from '../../data/constitutionData';

export const StatsSection: React.FC = () => {
  const statuteCount = Object.keys(STATUTE_KNOWLEDGE_BASE).length;
  const partsCount = CONSTITUTION_ALL_PARTS.length;

  const stats = [
    {
      value: `${partsCount} Parts`,
      label: 'Constitution of India Index',
      subtext: 'Preamble, Part III Rights & Art. 39A',
      icon: Users
    },
    {
      value: `${statuteCount} Provisions`,
      label: 'BNS, BNSS, BSA & Special Acts',
      subtext: 'Verified IPC / CrPC / IEA cross-index',
      icon: Scale
    },
    {
      value: '12 Languages',
      label: 'Regional Indic Support',
      subtext: 'Web Speech STT + Bhashini AI ready',
      icon: FileCheck
    },
    {
      value: '< 2 Sec',
      label: 'Client-Side Triage Speed',
      subtext: 'Zero-knowledge in-browser PII scrubbing',
      icon: ShieldAlert
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-white text-[#141413] border-y border-[#e6dfd8]">
      <div className="container mx-auto px-4 sm:px-6 max-w-[1440px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="flex flex-col items-center text-center p-6 rounded-3xl bg-[#faf9f5] border border-[#e6dfd8] hover:border-[#b88214]/50 transition-all shadow-sm hover:shadow-glass group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#0f1c3f] mb-3.5 border border-[#e6dfd8] shadow-sm group-hover:scale-105 transition-transform">
                <stat.icon className="w-5 h-5 text-[#a6720a]" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-[#0f1c3f] font-mono tabular-nums tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-[#141413] mt-1.5">
                {stat.label}
              </div>
              <div className="text-xs text-[#6c6a64] mt-1 leading-relaxed">
                {stat.subtext}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default StatsSection;
