import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ShieldCheck, Lock, ServerOff, FileCheck } from 'lucide-react';
import LegalDisclaimer from '../components/common/LegalDisclaimer';

export const PrivacyPage: React.FC = () => {
  const privacyPillars = [
    {
      title: 'Zero-Knowledge Client-Side Scrubbing',
      description: 'Your dispute text is processed locally inside your web browser. Sensitive identifiers such as Aadhaar (12-digit numbers), PAN cards, mobile phone numbers, UPI handles, and bank account numbers are scrubbed prior to any network transmission.',
      icon: ShieldCheck
    },
    {
      title: 'Client Session Ephemerality',
      description: 'NyayaSetu avoids collecting unmasked citizen identities in application forms. In-browser PII redaction replaces sensitive strings before any external Gemini LLM or backend API dispatch.',
      icon: ServerOff
    },
    {
      title: 'Digital Personal Data Protection (DPDP) Act, 2023 Alignment',
      description: 'Designed around Indian digital data minimization principles under the DPDP Act 2023, sanitizing identity markers client-side while delivering statutory rights guidance.',
      icon: Lock
    }
  ];

  return (
    <>
      <Helmet>
        <title>Privacy Guarantee & PII Policy | NyayaSetu</title>
        <meta
          name="description"
          content="NyayaSetu Zero-Knowledge PII Redaction and data privacy guarantees for Indian citizens."
        />
      </Helmet>

      <div className="min-h-screen py-12 bg-[#faf9f5] text-[#141413]">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[11px] font-bold uppercase tracking-wider border border-emerald-200">
              <ShieldCheck className="w-4 h-4" />
              <span>Privacy-First Architecture</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#141413] tracking-[-0.02em]">
              Citizen Privacy & PII Protection Guarantee
            </h1>
            <p className="text-sm sm:text-base text-[#6c6a64]">
              How NyayaSetu protects sensitive personal identifiers when delivering automated legal triage.
            </p>
          </div>

          <div className="space-y-5">
            {privacyPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e6dfd8] shadow-glass space-y-3"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#141413]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm text-[#3d3d3a] leading-relaxed sm:pl-14">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Redacted Patterns Table */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e6dfd8] shadow-glass space-y-4">
            <h3 className="text-base font-bold text-[#141413] flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-[#a6720a]" />
              <span>Standard PII Entity Redaction Rules</span>
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-[#e6dfd8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f5f0e8]">
                  <tr className="border-b border-[#e6dfd8] text-[#6c6a64] font-mono font-bold uppercase">
                    <th className="py-3 px-4">Identifier Type</th>
                    <th className="py-3 px-4">Example Input</th>
                    <th className="py-3 px-4">Scrubbed Output</th>
                    <th className="py-3 px-4">Protection Method</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebe6df] text-[#3d3d3a] font-mono bg-white">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#141413]">Aadhaar Card</td>
                    <td className="py-3 px-4 text-red-700">4532 9876 1234</td>
                    <td className="py-3 px-4 text-emerald-700 font-bold">[AADHAAR_REDACTED: XXXX-XXXX-1234]</td>
                    <td className="py-3 px-4 font-sans">Client-Side Masking</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#141413]">PAN Number</td>
                    <td className="py-3 px-4 text-red-700">ABCDE1234F</td>
                    <td className="py-3 px-4 text-emerald-700 font-bold">[PAN_REDACTED: ABC****F]</td>
                    <td className="py-3 px-4 font-sans">Client-Side Masking</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#141413]">Mobile Phone</td>
                    <td className="py-3 px-4 text-red-700">+91 9876543210</td>
                    <td className="py-3 px-4 text-emerald-700 font-bold">[PHONE_REDACTED: +91 98****3210]</td>
                    <td className="py-3 px-4 font-sans">Client-Side Masking</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#141413]">UPI Virtual Handle</td>
                    <td className="py-3 px-4 text-red-700">rahul@okhdfcbank</td>
                    <td className="py-3 px-4 text-emerald-700 font-bold">[UPI_REDACTED: ra***@okhdfcbank]</td>
                    <td className="py-3 px-4 font-sans">Client-Side Masking</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <LegalDisclaimer />
        </div>
      </div>
    </>
  );
};
export default PrivacyPage;
