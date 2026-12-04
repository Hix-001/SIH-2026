import React, { useState } from 'react';
import { Scale, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { LegalSectionItem } from '../../types/legal.types';

interface LegalSectionsProps {
  sections: LegalSectionItem[];
}

export const LegalSections: React.FC<LegalSectionsProps> = ({ sections }) => {
  const [expandedId, setExpandedId] = useState<string | null>(sections[0]?.id || null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-[#141413] flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#a6720a]" />
            <span>Applicable Sections & Legal Provisions</span>
          </h2>
          <p className="text-xs text-[#6c6a64] mt-0.5">
            Cross-referenced with Bharatiya Nyaya Sanhita (BNS 2023) and Special Enactments
          </p>
        </div>
        <span className="font-mono text-xs font-bold text-[#0f1c3f] px-3 py-1 rounded-full bg-[#fdf6e4] border border-[#e6c97a]">
          {sections.length} Relevant Statutes Found
        </span>
      </div>

      <div className="space-y-4">
        {sections.map((sec) => {
          const isExpanded = expandedId === sec.id;
          const matchPercent = Math.round(sec.relevanceScore * 100);

          return (
            <div
              key={sec.id}
              className={`bg-white rounded-2xl border transition-all overflow-hidden shadow-glass ${
                isExpanded
                  ? 'border-[#b88214]'
                  : 'border-[#e6dfd8] hover:border-[#d4cbc0]'
              }`}
            >
              {/* Header Row */}
              <div
                onClick={() => toggleExpand(sec.id)}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#0f1c3f] text-white">
                      {sec.act}
                    </span>

                    {sec.oldIpcSection && (
                      <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
                        {sec.oldIpcSection}
                      </span>
                    )}

                    <span className="font-mono tabular-nums text-xs font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {matchPercent}% Match
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#141413]">
                    {sec.section}: {sec.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                      sec.cognizable
                        ? 'bg-red-50 text-red-700 border-red-200'
                        : 'bg-blue-50 text-blue-700 border-blue-200'
                    }`}>
                      {sec.cognizable ? 'Cognizable (Police Arrest)' : 'Non-Cognizable'}
                    </span>

                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                      sec.bailable
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-purple-50 text-purple-700 border-purple-200'
                    }`}>
                      {sec.bailable ? 'Bailable' : 'Non-Bailable'}
                    </span>
                  </div>

                  <div className="p-1.5 rounded-lg text-[#6c6a64] hover:bg-[#f5f0e8]">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {/* Expanded Body */}
              {isExpanded && (
                <div className="px-5 pb-6 pt-4 border-t border-[#ebe6df] space-y-4 bg-[#faf9f5]">
                  <div>
                    <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6c6a64] mb-1">
                      Statutory Definition & Provision
                    </h4>
                    <p className="text-sm text-[#252523] leading-relaxed font-sans">
                      {sec.description}
                    </p>
                  </div>

                  {sec.keyElements && sec.keyElements.length > 0 && (
                    <div>
                      <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0f1c3f] mb-2">
                        Essential Ingredients to Establish in Court / Notice
                      </h4>
                      <ul className="space-y-1.5 text-xs text-[#3d3d3a]">
                        {sec.keyElements.map((el, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#b88214] mt-1.5 flex-shrink-0"></span>
                            <span>{el}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="p-3.5 rounded-2xl bg-[#fdf6e4] border border-[#e6c97a] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#6e4700]">
                      Prescribed Statutory Punishment:
                    </span>
                    <span className="font-bold text-[#141413]">
                      {sec.punishment}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default LegalSections;
