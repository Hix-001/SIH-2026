import React from 'react';
import { Landmark, PhoneCall, BookOpen, Scale, ArrowUpRight } from 'lucide-react';
import { LegalAuthorityContact, PrecedentSummary } from '../../types/legal.types';

interface ResourcesProps {
  authorities: LegalAuthorityContact[];
  precedents: PrecedentSummary[];
}

export const Resources: React.FC<ResourcesProps> = ({ authorities, precedents }) => {
  return (
    <div className="space-y-8">
      {/* 1. Official Nodal Authorities */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-[#141413] flex items-center gap-2">
            <Landmark className="w-5 h-5 text-[#a6720a]" />
            <span>Competent Authorities & Redressal Portals</span>
          </h2>
          <p className="text-xs text-[#6c6a64] mt-0.5">
            Official government bodies having statutory jurisdiction over this dispute
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {authorities.map((auth, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 border border-[#e6dfd8] shadow-glass flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#fdf6e4] text-[#8a5a00] border border-[#e6c97a] uppercase">
                    {auth.type.replace('_', ' ')}
                  </span>
                  {auth.phone && (
                    <a
                      href={`tel:${auth.phone}`}
                      className="font-mono text-xs font-bold text-red-700 flex items-center gap-1 hover:underline"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{auth.phone}</span>
                    </a>
                  )}
                </div>

                <h3 className="text-sm font-bold text-[#141413]">
                  {auth.name}
                </h3>
                <p className="text-xs text-[#6c6a64] mt-1">
                  {auth.description}
                </p>

                <div className="mt-3 p-3 rounded-xl bg-[#faf9f5] border border-[#e6dfd8] text-xs text-[#3d3d3a]">
                  <span className="font-semibold text-[#0f1c3f]">Filing Protocol: </span>
                  {auth.procedure}
                </div>
              </div>

              {auth.portalUrl && (
                <div className="pt-2 border-t border-[#ebe6df]">
                  <a
                    href={auth.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#0f1c3f] hover:text-[#8a5a00] flex items-center justify-between group hover:underline"
                  >
                    <span>Visit Official Grievance Portal</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Key Judicial Precedents */}
      {precedents && precedents.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-[#e6dfd8]">
          <div>
            <h2 className="text-xl font-bold text-[#141413] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#a6720a]" />
              <span>Judicial Precedents & Supreme / High Court Case Laws</span>
            </h2>
            <p className="text-xs text-[#6c6a64] mt-0.5">
              Binding legal principles (Ratio Decidendi) supporting your legal standing
            </p>
          </div>

          <div className="space-y-3">
            {precedents.map((prec, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-[#e6dfd8] shadow-glass space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#141413]">
                    {prec.caseTitle}
                  </h3>
                  <span className="text-xs font-mono font-bold text-[#0f1c3f] px-2.5 py-0.5 rounded-full bg-[#fdf6e4] border border-[#e6c97a]">
                    {prec.citation} ({prec.year})
                  </span>
                </div>

                <div className="text-xs font-semibold text-[#6c6a64]">
                  Bench: {prec.court}
                </div>

                <p className="text-xs sm:text-sm text-[#252523] leading-relaxed font-serif pt-1">
                  <strong>Key Holding:</strong> "{prec.keyTakeaway}"
                </p>

                <div className="p-3 rounded-xl bg-[#faf9f5] border border-[#e6dfd8] text-xs text-[#3d3d3a] italic">
                  <strong>Legal Principle:</strong> {prec.ratioDecidendi}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Constitutional Free Legal Aid Banner (Light Champagne) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#fef9ec] to-[#f5f0e8] border border-[#e6c97a] text-[#141413] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-glass">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#8a5a00] uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5 text-[#c28b19]" />
            <span>Article 39A Constitution of India</span>
          </div>
          <h3 className="text-lg font-bold text-[#141413]">
            Need an Empanelled Advocate for Court Representation?
          </h3>
          <p className="text-xs sm:text-sm text-[#3d3d3a] max-w-xl leading-relaxed">
            Eligible citizens (Women, SC/ST, low-income groups, and senior citizens) are entitled to 100% free legal defense counsel via the National Legal Services Authority (NALSA).
          </p>
        </div>

        <a
          href="https://nalsa.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full bg-[#0f1c3f] hover:bg-[#1a2c5e] text-white font-semibold text-xs flex items-center gap-2 shadow-sm transition-all flex-shrink-0"
        >
          <span>Apply on NALSA Portal</span>
          <ArrowUpRight className="w-4 h-4 text-[#f5d76e]" />
        </a>
      </div>
    </div>
  );
};
export default Resources;
