import React, { useState } from 'react';
import { PhoneCall, X } from 'lucide-react';
import { OFFICIAL_HELPLINES } from '../../utils/constants';

export const EmergencyBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-[#fdf3f2] text-[#141413] text-xs py-2 px-4 relative z-50 border-b border-red-200/80">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
          </span>
          <span className="font-mono font-bold tracking-wider uppercase text-[11px] text-red-700">
            Emergency Legal Helplines
          </span>
          <span className="hidden md:inline text-[#3d3d3a]">
            • Report active financial fraud immediately to freeze suspect accounts.
          </span>
        </div>

        <div className="flex items-center flex-wrap gap-3 sm:gap-5 font-semibold tabular-nums">
          <a
            href={`tel:${OFFICIAL_HELPLINES.CYBER_FRAUD.number}`}
            className="flex items-center gap-1.5 text-red-700 hover:text-red-800 transition-colors underline-offset-2 hover:underline"
            title={OFFICIAL_HELPLINES.CYBER_FRAUD.title}
          >
            <PhoneCall className="w-3.5 h-3.5 text-red-600" />
            <span>Cyber Fraud: {OFFICIAL_HELPLINES.CYBER_FRAUD.number}</span>
          </a>

          <a
            href={`tel:${OFFICIAL_HELPLINES.CONSUMER.number}`}
            className="flex items-center gap-1.5 text-[#8a5a00] hover:text-[#6e4700] transition-colors underline-offset-2 hover:underline"
            title={OFFICIAL_HELPLINES.CONSUMER.title}
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#b88214]" />
            <span>Consumer: {OFFICIAL_HELPLINES.CONSUMER.number}</span>
          </a>

          <a
            href={`tel:${OFFICIAL_HELPLINES.LEGAL_AID.number}`}
            className="hidden lg:flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 transition-colors underline-offset-2 hover:underline"
            title={OFFICIAL_HELPLINES.LEGAL_AID.title}
          >
            <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
            <span>Free Legal Aid: {OFFICIAL_HELPLINES.LEGAL_AID.number}</span>
          </a>

          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-red-100 rounded-full transition-colors ml-1 text-[#6c6a64] hover:text-[#141413]"
            aria-label="Dismiss Emergency Banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
export default EmergencyBanner;
