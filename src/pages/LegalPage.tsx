import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { BookOpen, Search } from 'lucide-react';
import { STATUTE_KNOWLEDGE_BASE } from '../utils/constants';

export const LegalPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const statutes = Object.values(STATUTE_KNOWLEDGE_BASE);

  const filtered = statutes.filter(item => {
    const matchesSearch =
      item.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.oldIpcSection && item.oldIpcSection.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    if (selectedCategory === 'all') return matchesSearch;
    if (selectedCategory === 'bns') return matchesSearch && item.act.includes('BNS');
    if (selectedCategory === 'it') return matchesSearch && item.act.includes('Information Technology');
    if (selectedCategory === 'consumer') return matchesSearch && item.act.includes('Consumer');
    if (selectedCategory === 'ni') return matchesSearch && item.act.includes('Negotiable');
    return matchesSearch;
  });

  return (
    <>
      <Helmet>
        <title>BNS 2023 Acts Directory & IPC Mapping | NyayaSetu</title>
        <meta
          name="description"
          content="Explore codified sections under Bharatiya Nyaya Sanhita (BNS 2023), IT Act 2000, and Consumer Protection Act 2019 with IPC cross-references."
        />
      </Helmet>

      <div className="min-h-screen py-12 bg-[#faf9f5] text-[#141413]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#8a5a00] font-mono text-[11px] font-bold uppercase tracking-wider border border-[#e6c97a] shadow-sm">
              <BookOpen className="w-4 h-4 text-[#c28b19]" />
              <span>Statutory Knowledge Repository</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#141413] tracking-[-0.02em]">
              Bharatiya Nyaya Sanhita (BNS 2023) Directory
            </h1>
            <p className="text-sm sm:text-base text-[#6c6a64]">
              Indexed provisions mapping new enactments (BNS 2023, IT Act, CPA 2019, NI Act) to legacy Indian Penal Code (IPC) equivalents.
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-white border border-[#e6dfd8] shadow-glass">
            <div className="w-full md:w-80 relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Section, IPC 420, Cheating..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#d4cbc0] bg-[#faf9f5] focus:bg-white text-xs sm:text-sm text-[#141413] placeholder-[#8e8b82] focus:outline-none focus:border-[#0f1c3f] transition-all"
              />
              <Search className="w-4 h-4 text-[#8e8b82] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto justify-center md:justify-end">
              {[
                { id: 'all', label: 'All Statutes' },
                { id: 'bns', label: 'BNS 2023' },
                { id: 'it', label: 'IT Act 2000' },
                { id: 'consumer', label: 'Consumer Law' },
                { id: 'ni', label: 'NI Act 138' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-[#0f1c3f] text-white shadow-sm'
                      : 'bg-[#faf9f5] text-[#3d3d3a] hover:bg-[#f5f0e8] border border-[#e6dfd8]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Statutes Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((sec) => (
                <div
                  key={sec.id}
                  className="bg-white rounded-3xl p-6 border border-[#e6dfd8] space-y-4 shadow-glass hover:shadow-glass-hover transition-all"
                >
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
                      <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 flex-shrink-0">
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
                        Legal Ingredients:
                      </span>
                      {sec.keyElements.map((el, i) => (
                        <div key={i} className="text-[#3d3d3a]">
                          • {el}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-3 border-t border-[#ebe6df] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="text-[#6c6a64]">
                      Punishment: <strong className="text-[#141413]">{sec.punishment}</strong>
                    </div>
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
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 border border-[#e6dfd8] text-center space-y-3 shadow-glass">
              <p className="text-base font-bold text-[#141413]">No Matching Statutes Found</p>
              <p className="text-sm text-[#6c6a64]">
                Try clearing filters or searching keywords like "Cheating", "420", "Consumer", "138", or "66D".
              </p>
              <button
                onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
                className="px-5 py-2 rounded-full bg-[#0f1c3f] text-white text-xs font-semibold"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
export default LegalPage;
