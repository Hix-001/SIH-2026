import React from 'react';
import { Scale } from 'lucide-react';
import { motion } from 'framer-motion';

export const LegalDisclaimer: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-[#fdf6e4]/90 border border-[#e6c97a] rounded-2xl p-6 shadow-sm my-6"
    >
      <div className="flex flex-col sm:flex-row items-start gap-4">
        <div className="p-3 bg-white border border-[#e6c97a] rounded-xl text-[#8a5a00] flex-shrink-0 shadow-sm">
          <Scale className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <h4 className="text-base font-bold text-[#141413]">
              Official Statutory & AI Legal Advisory Notice
            </h4>
            <span className="font-mono text-[10px] px-2.5 py-0.5 bg-white text-[#8a5a00] border border-[#e6c97a] font-semibold rounded-full uppercase">
              SIH 2026 Smart Automation
            </span>
          </div>
          <div className="text-xs sm:text-sm text-[#3d3d3a] space-y-1.5 leading-relaxed">
            <p>
              • <strong className="text-[#141413]">Informational & Triage Guidance:</strong> This platform provides preliminary rights triage, statutory clause mapping (Bharatiya Nyaya Sanhita 2023, IT Act 2000, CPA 2019), and procedural checklists.
            </p>
            <p>
              • <strong className="text-[#141413]">Not a Substitute for Enrolled Legal Counsel:</strong> This AI navigator does not create an advocate-client relationship. For formal court representation, consult an enrolled advocate or contact <strong className="text-[#0f1c3f]">NALSA Free Legal Aid at 15100</strong>.
            </p>
            <p>
              • <strong className="text-[#141413]">Zero-Log PII Redaction:</strong> Sensitive identity markers (Aadhaar, PAN, mobile numbers, UPI IDs) are scrubbed client-side prior to automated processing.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
export default LegalDisclaimer;
