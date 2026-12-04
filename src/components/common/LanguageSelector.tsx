import React, { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLanguage, LanguageCode } from '../../context/LanguageContext';

export const LanguageSelector: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { currentLanguage, setLanguage, supportedLanguages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedLang = supportedLanguages.find(l => l.code === currentLanguage) || supportedLanguages[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`h-10 flex items-center gap-2 px-3.5 rounded-full border text-xs sm:text-sm font-medium transition-all shadow-sm ${
          isOpen
            ? 'bg-[#f5f0e8] text-[#0f1c3f] border-[#b88214]'
            : 'bg-white border-[#e6dfd8] text-[#252523] hover:border-[#0f1c3f]/30 hover:bg-[#faf9f5]'
        }`}
        aria-expanded={isOpen}
      >
        <Globe className="w-4 h-4 text-[#a6720a] shrink-0" />
        <span className="font-semibold text-[#141413]">{selectedLang.nativeName}</span>
        {!compact && (
          <span className="hidden xl:inline text-xs text-[#6c6a64] font-normal">({selectedLang.name})</span>
        )}
        <ChevronDown className={`w-3.5 h-3.5 text-[#6c6a64] transition-transform ${isOpen ? 'rotate-180 text-[#0f1c3f]' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-[#e6dfd8] shadow-[0_16px_40px_-8px_rgba(20,20,19,0.16)] z-50 overflow-hidden py-1 max-h-80 overflow-y-auto">
          <div className="px-4 py-2.5 bg-[#faf9f5] border-b border-[#e6dfd8] font-mono text-[10px] font-bold text-[#8a5a00] uppercase tracking-wider">
            Select Language (Bhashini AI)
          </div>
          {supportedLanguages.map((lang) => {
            const isSelected = lang.code === currentLanguage;
            return (
              <button
                type="button"
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code as LanguageCode);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between transition-colors ${
                  isSelected
                    ? 'bg-[#f5f0e8] text-[#0f1c3f] font-semibold'
                    : 'text-[#3d3d3a] hover:bg-[#faf9f5] hover:text-[#141413]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium">{lang.nativeName}</span>
                  <span className="text-xs text-[#6c6a64]">({lang.name})</span>
                </div>
                {isSelected && <Check className="w-4 h-4 text-[#a6720a]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default LanguageSelector;
