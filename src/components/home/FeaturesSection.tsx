import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scale, ShieldCheck, Languages, Search, CheckCircle2, Lock, Sparkles, BookOpen, ChevronRight, ArrowUpRight } from 'lucide-react';
import { STATUTE_KNOWLEDGE_BASE } from '../../utils/constants';
import { redactPII } from '../../utils/piiRedactor';

export const FeaturesSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sandboxText, setSandboxText] = useState(
    'My landlord Ramesh (Phone: 9876543210, Aadhaar: 4321-5678-9012) refuses to refund my security deposit of ₹60,000 sent via UPI ramesh@okhdfcbank.'
  );

  const sandboxRedaction = redactPII(sandboxText);

  const bnsItems = Object.values(STATUTE_KNOWLEDGE_BASE);
  const filteredBns = bnsItems.filter(item =>
    item.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.oldIpcSection && item.oldIpcSection.toLowerCase().includes(searchTerm.toLowerCase())) ||
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.act.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-20 sm:py-24 bg-white text-[#141413] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-[1440px] relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fdf6e4] border border-[#e6c97a] text-[#8a5a00] font-mono text-[11px] font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#c28b19]" />
            <span>Core Innovation & Technical Highlights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141413] font-sans tracking-[-0.02em]">
            Intelligent Legal Rights Architecture
          </h2>
          <p className="text-base text-[#6c6a64] mt-4 leading-relaxed">
            Built from first principles for Indian citizens navigating new legal frameworks, digital evidence, and multilingual accessibility.
          </p>
        </motion.div>

        {/* 3 Major Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20">
          {/* Pillar 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.05 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="p-8 rounded-3xl bg-[#faf9f5] border border-[#e6dfd8] hover:border-[#b88214]/60 shadow-glass hover:shadow-glass-hover transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#fdf6e4] border border-[#e6c97a] flex items-center justify-center text-[#8a5a00] mb-6 group-hover:scale-105 transition-transform">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#141413] mb-3 group-hover:text-[#0f1c3f] transition-colors">
                Constitution, BNS & BNSS Mapping
              </h3>
              <p className="text-sm text-[#3d3d3a] leading-relaxed">
                Auto-maps plain English or regional queries to Fundamental Rights, Bharatiya Nyaya Sanhita (BNS 2023), BNSS FIR procedures, and legacy IPC sections.
              </p>
            </div>
            <Link
              to="/legal"
              className="pt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#0f1c3f] hover:text-[#8a5a00] group-hover:translate-x-1 transition-all"
            >
              <span>Explore Constitution & Laws</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.12 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="p-8 rounded-3xl bg-[#faf9f5] border border-[#e6dfd8] hover:border-emerald-300 shadow-glass hover:shadow-glass-hover transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-6 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#141413] mb-3 group-hover:text-[#0f1c3f] transition-colors">
                Zero-Knowledge PII Redaction
              </h3>
              <p className="text-sm text-[#3d3d3a] leading-relaxed">
                Client-side scrubbing for Indian identifiers (Aadhaar 12-digit, PAN, mobile numbers, UPI handles, and bank accounts) before transmission for DPDP Act privacy compliance.
              </p>
            </div>
            <Link
              to="/privacy"
              className="pt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#0f1c3f] hover:text-emerald-700 group-hover:translate-x-1 transition-all"
            >
              <span>Review privacy architecture</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="p-8 rounded-3xl bg-[#faf9f5] border border-[#e6dfd8] hover:border-[#0f1c3f]/35 shadow-glass hover:shadow-glass-hover transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-[#0f1c3f] mb-6 group-hover:scale-105 transition-transform">
                <Languages className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#141413] mb-3 group-hover:text-[#0f1c3f] transition-colors">
                Multilingual Voice via Bhashini
              </h3>
              <p className="text-sm text-[#3d3d3a] leading-relaxed">
                Break language barriers with voice-to-text and automated legal translation across Hindi, Tamil, Telugu, Bengali, Marathi, and Gujarati with native legal terminology preservation.
              </p>
            </div>
            <Link
              to="/triage?mode=voice"
              className="pt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#0f1c3f] hover:text-[#8a5a00] group-hover:translate-x-1 transition-all"
            >
              <span>Try voice triage</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Interactive Feature 1: Live BNS vs IPC Converter Tool */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#faf9f5] rounded-3xl p-6 sm:p-10 border border-[#e6dfd8] shadow-glass mb-16"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 border-b border-[#e6dfd8] pb-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-[#8a5a00] uppercase tracking-wider mb-2">
                <BookOpen className="w-4 h-4 text-[#c28b19]" />
                <span>Interactive Legal Directory</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
                New Laws (BNS / BNSS / BSA) & Statutes Matrix
              </h3>
              <p className="text-xs sm:text-sm text-[#6c6a64] mt-1">
                Search any legacy IPC/CrPC/IEA section (e.g. 420, 406, 154 Zero FIR, 65B, RTI) or offence to discover its codified equivalent and penalties.
              </p>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8e8b82]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search IPC 420, BNS 318, Zero FIR, RTI..."
                className="w-full pl-11 pr-4 py-3 bg-white rounded-2xl border border-[#d4cbc0] focus:border-[#0f1c3f] focus:ring-2 focus:ring-[#0f1c3f]/10 focus:outline-none text-sm text-[#141413] placeholder-[#8e8b82] shadow-sm transition-all"
              />
            </div>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl border border-[#e6dfd8]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#f5f0e8] text-[#6c6a64] font-mono text-[11px] uppercase tracking-wider border-b border-[#e6dfd8]">
                <tr>
                  <th className="py-3.5 px-4 font-bold">New Statute / Section</th>
                  <th className="py-3.5 px-4 font-bold">Legacy IPC / Reference</th>
                  <th className="py-3.5 px-4 font-bold">Legal Offence</th>
                  <th className="py-3.5 px-4 font-bold">Punishment & Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebe6df]">
                {filteredBns.length > 0 ? (
                  filteredBns.slice(0, 4).map((item) => (
                    <tr key={item.section} className="hover:bg-[#faf9f5] transition-colors">
                      <td className="py-4 px-4 font-mono font-bold text-[#0f1c3f] whitespace-nowrap">
                        {item.section}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-[#6c6a64]">
                        {item.oldIpcSection || 'Special Act'}
                      </td>
                      <td className="py-4 px-4 font-semibold text-[#141413]">
                        {item.title}
                      </td>
                      <td className="py-4 px-4 text-xs text-[#3d3d3a] leading-relaxed max-w-xs">
                        {item.punishment}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-8 px-4 text-center text-sm text-[#6c6a64]">
                      No matching statutory entry found for "{searchTerm}". Try searching <strong>420</strong>, <strong>Cheating</strong>, <strong>Consumer</strong>, or <strong>66D</strong>.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-end">
            <Link
              to="/legal"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f1c3f] hover:text-[#8a5a00] transition-colors"
            >
              <span>View complete statutory directory ({bnsItems.length} provisions)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* Interactive Feature 2: Live Client-Side PII Redactor Sandbox */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#f5f0e8]/80 rounded-3xl p-6 sm:p-10 border border-[#e6dfd8] shadow-glass"
        >
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-red-700 uppercase tracking-wider mb-2">
              <Lock className="w-4 h-4" />
              <span>Real-Time Privacy Verification</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
              Live Client-Side PII Redactor Sandbox
            </h3>
            <p className="text-xs sm:text-sm text-[#6c6a64] mt-1">
              Edit real-world Indian identifiers below (Aadhaar, PAN, Mobile, UPI) to verify how data is masked locally before AI inference.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block font-mono text-[11px] font-bold text-[#6c6a64] uppercase tracking-wider mb-2">
                Raw Citizen Input (Simulated)
              </label>
              <textarea
                value={sandboxText}
                onChange={(e) => setSandboxText(e.target.value)}
                rows={4}
                className="w-full p-4 bg-white rounded-2xl border border-[#d4cbc0] focus:border-[#0f1c3f] focus:ring-2 focus:ring-[#0f1c3f]/10 focus:outline-none text-xs sm:text-sm text-[#141413] font-mono leading-relaxed resize-none shadow-sm transition-all"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label className="font-mono text-[11px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Scrubbed Output (Safe for Inference)</span>
                </label>
                <span className="font-mono tabular-nums text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {sandboxRedaction.entities.length} PII Entities Masked
                </span>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-emerald-300 text-xs sm:text-sm text-[#141413] font-mono leading-relaxed min-h-[118px] break-words shadow-sm">
                {sandboxRedaction.redactedText || 'Start typing above to test redaction...'}
              </div>
              {sandboxRedaction.entities.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {sandboxRedaction.entities.map((ent, i) => (
                    <span
                      key={i}
                      className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-[#e6dfd8] text-[#3d3d3a]"
                    >
                      ✓ {ent.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default FeaturesSection;
