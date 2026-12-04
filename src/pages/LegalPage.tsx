import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Search,
  Landmark,
  Scale,
  ShieldCheck,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ScrollText
} from 'lucide-react';
import { STATUTE_KNOWLEDGE_BASE } from '../utils/constants';
import {
  CONSTITUTION_PREAMBLE,
  CONSTITUTIONAL_RIGHTS_CATALOG,
  CONSTITUTION_ALL_PARTS,
  ConstitutionalArticle
} from '../data/constitutionData';

export const LegalPage: React.FC = () => {
  const [activeHubTab, setActiveHubTab] = useState<'constitution' | 'criminal_codes' | 'special_acts'>('constitution');
  const [searchTerm, setSearchTerm] = useState('');
  const [constitutionFilter, setConstitutionFilter] = useState<string>('all');
  const [codeFilter, setCodeFilter] = useState<string>('all');
  const [specialFilter, setSpecialFilter] = useState<string>('all');
  const [showAllPartsTable, setShowAllPartsTable] = useState(false);

  const q = searchTerm.trim().toLowerCase();

  const filteredArticles = CONSTITUTIONAL_RIGHTS_CATALOG.filter((art: ConstitutionalArticle) => {
    const matchesQuery =
      !q ||
      art.articleNumber.toLowerCase().includes(q) ||
      art.title.toLowerCase().includes(q) ||
      art.summary.toLowerCase().includes(q) ||
      art.part.toLowerCase().includes(q) ||
      art.citizenRights.some(r => r.toLowerCase().includes(q));
    const matchesCat = constitutionFilter === 'all' || art.category === constitutionFilter;
    return matchesQuery && matchesCat;
  });

  const filteredParts = CONSTITUTION_ALL_PARTS.filter(
    p =>
      !q ||
      p.part.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      p.articles.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q)
  );

  const allStatutes = Object.values(STATUTE_KNOWLEDGE_BASE);

  const newCriminalCodes = allStatutes.filter(item => {
    const isNewCode =
      item.act.includes('BNS') || item.act.includes('BNSS') || item.act.includes('BSA');
    if (!isNewCode) return false;
    const matchesQuery =
      !q ||
      item.section.toLowerCase().includes(q) ||
      (item.oldIpcSection && item.oldIpcSection.toLowerCase().includes(q)) ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    if (!matchesQuery) return false;
    if (codeFilter === 'bns') return item.act.includes('BNS');
    if (codeFilter === 'bnss') return item.act.includes('BNSS');
    if (codeFilter === 'bsa') return item.act.includes('BSA');
    return true;
  });

  const specialStatutes = allStatutes.filter(item => {
    const isSpecial =
      !item.act.includes('BNS') && !item.act.includes('BNSS') && !item.act.includes('BSA');
    if (!isSpecial) return false;
    const matchesQuery =
      !q ||
      item.section.toLowerCase().includes(q) ||
      item.act.toLowerCase().includes(q) ||
      (item.oldIpcSection && item.oldIpcSection.toLowerCase().includes(q)) ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    if (!matchesQuery) return false;
    if (specialFilter === 'cyber') return item.act.includes('Information Technology') || item.act.includes('Data Protection');
    if (specialFilter === 'consumer') return item.act.includes('Consumer') || item.act.includes('Real Estate');
    if (specialFilter === 'workplace') return item.act.includes('Wages') || item.act.includes('POSH');
    if (specialFilter === 'financial') return item.act.includes('Negotiable') || item.act.includes('Motor Vehicles');
    if (specialFilter === 'rti') return item.act.includes('Right to Information');
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Constitution of India, Fundamental Rights & Statutes | NyayaSetu</title>
        <meta
          name="description"
          content="Explore the Constitution of India (Preamble, Part III Fundamental Rights, Writs, Art 39A, Duties), BNS/BNSS/BSA 2023, and citizen protection acts."
        />
      </Helmet>

      <div className="min-h-screen py-12 bg-[#faf9f5] text-[#141413]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#8a5a00] font-mono text-[11px] font-bold uppercase tracking-wider border border-[#e6c97a] shadow-sm">
              <BookOpen className="w-4 h-4 text-[#c28b19]" />
              <span>Indian Constitutional & Statutory Hub</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141413] tracking-[-0.02em]">
              Constitution, Citizen Rights & Acts
            </h1>
            <p className="text-sm sm:text-base text-[#6c6a64]">
              Complete citizen-ready guide to Fundamental Rights (Articles 12–35), all 22 Parts of the Constitution, BNS/BNSS/BSA 2023 criminal reforms, and Special Acts.
            </p>
          </div>

          {/* Hub Primary Switcher + Search */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#e6dfd8] shadow-glass space-y-4">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              {/* Main Hub Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#f5f0e8] rounded-full border border-[#e6dfd8]">
                <button
                  onClick={() => setActiveHubTab('constitution')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    activeHubTab === 'constitution'
                      ? 'bg-[#0f1c3f] text-white shadow-sm'
                      : 'text-[#6c6a64] hover:text-[#141413]'
                  }`}
                >
                  <Landmark className="w-4 h-4" />
                  <span>Constitution & Rights</span>
                </button>

                <button
                  onClick={() => setActiveHubTab('criminal_codes')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    activeHubTab === 'criminal_codes'
                      ? 'bg-[#0f1c3f] text-white shadow-sm'
                      : 'text-[#6c6a64] hover:text-[#141413]'
                  }`}
                >
                  <Scale className="w-4 h-4" />
                  <span>BNS • BNSS • BSA 2023</span>
                </button>

                <button
                  onClick={() => setActiveHubTab('special_acts')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    activeHubTab === 'special_acts'
                      ? 'bg-[#0f1c3f] text-white shadow-sm'
                      : 'text-[#6c6a64] hover:text-[#141413]'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Citizen Special Acts</span>
                </button>
              </div>

              {/* Search Input */}
              <div className="w-full lg:w-80 relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search Article 21, Zero FIR, 420, RTI..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#d4cbc0] bg-[#faf9f5] focus:bg-white text-xs sm:text-sm text-[#141413] placeholder-[#8e8b82] focus:outline-none focus:border-[#0f1c3f] transition-all"
                />
                <Search className="w-4 h-4 text-[#8e8b82] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Secondary Filter Pills per Tab */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#ebe6df]">
              {activeHubTab === 'constitution' &&
                [
                  'all',
                  'Equality',
                  'Freedom & Liberty',
                  'Exploitation',
                  'Religion',
                  'Cultural & Educational',
                  'Constitutional Remedies',
                  'Directive Principles',
                  'Fundamental Duties'
                ].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setConstitutionFilter(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                      constitutionFilter === cat
                        ? 'bg-[#fdf6e4] text-[#8a5a00] border border-[#e6c97a]'
                        : 'bg-[#faf9f5] text-[#6c6a64] hover:text-[#141413] border border-[#e6dfd8]'
                    }`}
                  >
                    {cat === 'all' ? 'All Rights & Duties' : cat}
                  </button>
                ))}

              {activeHubTab === 'criminal_codes' &&
                [
                  { id: 'all', label: 'All 3 New Codes' },
                  { id: 'bns', label: 'BNS 2023 (Replaces IPC)' },
                  { id: 'bnss', label: 'BNSS 2023 (Replaces CrPC)' },
                  { id: 'bsa', label: 'BSA 2023 (Replaces IEA)' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setCodeFilter(cat.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                      codeFilter === cat.id
                        ? 'bg-[#fdf6e4] text-[#8a5a00] border border-[#e6c97a]'
                        : 'bg-[#faf9f5] text-[#6c6a64] hover:text-[#141413] border border-[#e6dfd8]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}

              {activeHubTab === 'special_acts' &&
                [
                  { id: 'all', label: 'All Special Statutes' },
                  { id: 'cyber', label: 'IT Act & DPDP Privacy' },
                  { id: 'consumer', label: 'Consumer & RERA' },
                  { id: 'workplace', label: 'Wages & POSH' },
                  { id: 'financial', label: 'Cheque 138 & Motor MACT' },
                  { id: 'rti', label: 'RTI Transparency' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSpecialFilter(cat.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                      specialFilter === cat.id
                        ? 'bg-[#fdf6e4] text-[#8a5a00] border border-[#e6c97a]'
                        : 'bg-[#faf9f5] text-[#6c6a64] hover:text-[#141413] border border-[#e6dfd8]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
            </div>
          </div>

          {/* TAB 1: CONSTITUTION OF INDIA */}
          {activeHubTab === 'constitution' && (
            <div className="space-y-8">
              {/* Preamble Card */}
              {!q && constitutionFilter === 'all' && (
                <div className="bg-gradient-to-br from-white via-[#fdfaf2] to-[#f5f0e8] rounded-3xl p-6 sm:p-8 border border-[#e6c97a] shadow-glass space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#8a5a00] uppercase tracking-wider">
                      <ScrollText className="w-4 h-4 text-[#c28b19]" />
                      <span>{CONSTITUTION_PREAMBLE.title}</span>
                    </div>
                    <span className="font-mono text-[11px] text-[#6c6a64] bg-white px-3 py-1 rounded-full border border-[#e6dfd8]">
                      {CONSTITUTION_PREAMBLE.adoptedDate}
                    </span>
                  </div>
                  <p className="font-serif text-base sm:text-lg text-[#141413] leading-relaxed italic border-l-4 border-[#c28b19] pl-4">
                    "{CONSTITUTION_PREAMBLE.text}"
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {CONSTITUTION_PREAMBLE.corePillars.map(pillar => (
                      <span
                        key={pillar}
                        className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#e6dfd8] text-[#0f1c3f]"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Fundamental Rights & Key Articles Grid */}
              {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredArticles.map(art => (
                    <div
                      key={art.id}
                      className="bg-white rounded-3xl p-6 border border-[#e6dfd8] shadow-glass hover:shadow-glass-hover transition-all flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#0f1c3f] text-white">
                            {art.articleNumber}
                          </span>
                          <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#fdf6e4] text-[#8a5a00] border border-[#e6c97a]">
                            {art.part}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-[#141413] leading-snug">
                          {art.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#3d3d3a] leading-relaxed">
                          {art.summary}
                        </p>

                        <div className="p-3.5 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8] text-xs space-y-1.5">
                          <span className="font-bold text-[#0f1c3f] block">
                            Key Citizen Safeguards:
                          </span>
                          {art.citizenRights.map((right, i) => (
                            <div key={i} className="text-[#3d3d3a]">
                              • {right}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#ebe6df] text-xs text-[#6c6a64]">
                        <strong className="text-[#8a5a00]">Practical Example: </strong>
                        {art.practicalExample}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-10 border border-[#e6dfd8] text-center space-y-2 shadow-glass">
                  <p className="font-bold text-[#141413]">No Constitutional Article Matched "{searchTerm}"</p>
                  <button
                    onClick={() => { setSearchTerm(''); setConstitutionFilter('all'); }}
                    className="px-4 py-2 rounded-full bg-[#0f1c3f] text-white text-xs font-semibold"
                  >
                    Show All Articles
                  </button>
                </div>
              )}

              {/* Complete 22 Parts Structural Reference */}
              <div className="bg-white rounded-3xl p-6 border border-[#e6dfd8] shadow-glass space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-[#141413]">
                      Complete Structure of the Constitution of India (Parts I – XXII • Art. 1–395)
                    </h2>
                    <p className="text-xs text-[#6c6a64] mt-0.5">
                      Structural index of every Part in the Constitution aligned with the Ministry of Law & Justice (India Code).
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAllPartsTable(!showAllPartsTable)}
                    className="px-4 py-2 rounded-full bg-[#faf9f5] hover:bg-[#f5f0e8] border border-[#d4cbc0] text-xs font-bold text-[#0f1c3f] flex items-center gap-1.5"
                  >
                    <span>{showAllPartsTable ? 'Collapse Full 22 Parts' : 'View All 22 Parts Index'}</span>
                    {showAllPartsTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {(showAllPartsTable || q.length > 0) && (
                  <div className="overflow-x-auto rounded-2xl border border-[#e6dfd8]">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#f5f0e8] text-[#6c6a64] font-mono uppercase border-b border-[#e6dfd8]">
                        <tr>
                          <th className="py-3 px-4 font-bold">Part</th>
                          <th className="py-3 px-4 font-bold">Articles</th>
                          <th className="py-3 px-4 font-bold">Title</th>
                          <th className="py-3 px-4 font-bold">Scope & Summary</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ebe6df] bg-white">
                        {filteredParts.map(row => (
                          <tr key={row.part} className="hover:bg-[#faf9f5]">
                            <td className="py-3 px-4 font-mono font-bold text-[#0f1c3f] whitespace-nowrap">{row.part}</td>
                            <td className="py-3 px-4 font-mono text-[#8a5a00] whitespace-nowrap">{row.articles}</td>
                            <td className="py-3 px-4 font-semibold text-[#141413]">{row.title}</td>
                            <td className="py-3 px-4 text-[#3d3d3a] leading-relaxed">{row.summary}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#ebe6df] text-xs text-[#6c6a64]">
                  <span>Need the unabridged official Gazette PDF text?</span>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://legislative.gov.in/constitution-of-india/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#0f1c3f] hover:underline"
                    >
                      <span>Legislative Dept (Constitution PDF)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://www.indiacode.nic.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#0f1c3f] hover:underline"
                    >
                      <span>India Code Official Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2 & TAB 3: STATUTES GRID */}
          {(activeHubTab === 'criminal_codes' || activeHubTab === 'special_acts') && (() => {
            const list = activeHubTab === 'criminal_codes' ? newCriminalCodes : specialStatutes;
            return list.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {list.map((sec) => (
                  <div
                    key={sec.id}
                    className="bg-white rounded-3xl p-6 border border-[#e6dfd8] space-y-4 shadow-glass hover:shadow-glass-hover transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#fdf6e4] text-[#8a5a00] border border-[#e6c97a]">
                            {sec.act}
                          </span>
                          <h3 className="text-lg font-bold text-[#141413] mt-2">
                            {sec.section}: {sec.title}
                          </h3>
                        </div>

                        {sec.oldIpcSection && (
                          <span className="font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 flex-shrink-0 max-w-[160px] truncate" title={sec.oldIpcSection}>
                            {sec.oldIpcSection.split('(')[0].trim()}
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-[#3d3d3a] leading-relaxed font-sans">
                        {sec.description}
                      </p>

                      {sec.keyElements && (
                        <div className="p-3.5 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8] text-xs space-y-1">
                          <span className="font-bold text-[#0f1c3f] block">
                            Key Legal Ingredients & Citizen Rights:
                          </span>
                          {sec.keyElements.map((el, i) => (
                            <div key={i} className="text-[#3d3d3a]">
                              • {el}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[#ebe6df] text-xs">
                      <div className="text-[#6c6a64]">
                        Provision / Penalty: <strong className="text-[#141413]">{sec.punishment}</strong>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            sec.cognizable ? 'bg-red-50 text-red-700 border-red-200' : 'bg-blue-50 text-blue-700 border-blue-200'
                          }`}>
                            {sec.cognizable ? 'Cognizable' : 'Non-Cognizable'}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            sec.bailable ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-purple-50 text-purple-700 border-purple-200'
                          }`}>
                            {sec.bailable ? 'Bailable' : 'Non-Bailable'}
                          </span>
                        </div>

                        <Link
                          to="/triage"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0f1c3f] hover:text-[#8a5a00] transition-colors"
                        >
                          <span>Run Triage</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 border border-[#e6dfd8] text-center space-y-3 shadow-glass">
                <p className="text-base font-bold text-[#141413]">No Matching Statutes Found</p>
                <p className="text-sm text-[#6c6a64]">
                  Try clearing filters or searching keywords like "Cheating", "Zero FIR", "63", "Consumer", "Wages", or "RTI".
                </p>
                <button
                  onClick={() => { setSearchTerm(''); setCodeFilter('all'); setSpecialFilter('all'); }}
                  className="px-5 py-2 rounded-full bg-[#0f1c3f] text-white text-xs font-semibold"
                >
                  Reset Search Filters
                </button>
              </div>
            );
          })()}
        </div>
      </div>
    </>
  );
};
export default LegalPage;
