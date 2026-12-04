import React from 'react';
import { Shield, AlertTriangle, Scale, PhoneCall, Globe2, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LegalTicker: React.FC = () => {
  const tickerItems = [
    {
      icon: Scale,
      text: 'BNS Section 318 (Cheating) & 316 (Breach of Trust) replace erstwhile IPC 420 & 406 with modernized fraud rules',
      link: '/legal',
      badge: 'BNS 2023',
      badgeColor: 'bg-amber-50 text-amber-800 border-amber-200'
    },
    {
      icon: PhoneCall,
      text: 'National Cybercrime Helpline 1930: File transaction freeze within Golden Hour for maximum recovery',
      link: '/triage',
      badge: 'SOS 1930',
      badgeColor: 'bg-red-50 text-red-700 border-red-200'
    },
    {
      icon: Shield,
      text: 'Zero-Knowledge Client-Side PII Redaction Active: Aadhaar, PAN & bank data sanitized before inference',
      link: '/privacy',
      badge: 'DPDP 2023',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    {
      icon: FileText,
      text: 'Section 138 NI Act & Tenancy: 15-Day Statutory Notice required before civil/consumer court filing',
      link: '/triage',
      badge: 'Legal Notice',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200'
    },
    {
      icon: Globe2,
      text: 'Multilingual Rights Access: Voice Triage supported across 22 Scheduled Indian Languages',
      link: '/triage?mode=voice',
      badge: 'Indic AI',
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200'
    },
    {
      icon: AlertTriangle,
      text: 'Consumer Protection Act 2019: e-Daakhil allows 100% online complaint filing without advocate fees',
      link: '/legal',
      badge: 'Consumer Rights',
      badgeColor: 'bg-[#fdf6e4] text-[#8a5a00] border-[#e6c97a]'
    }
  ];

  return (
    <div className="relative w-full bg-[#f5f0e8] text-[#252523] border-b border-[#e6dfd8] py-2 overflow-hidden select-none z-30">
      {/* Live Badge Prefix */}
      <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center gap-1.5 px-3 bg-[#faf9f5] border-r border-[#e6dfd8] shadow-[4px_0_12px_rgba(20,20,19,0.04)]">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
        </span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0f1c3f] flex items-center gap-1">
          Live Feed
        </span>
      </div>

      {/* Marquee Content */}
      <div className="flex overflow-hidden group">
        <div className="flex shrink-0 animate-marquee items-center gap-8 pl-28 group-hover:[animation-play-state:paused]">
          {tickerItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={`t1-${index}`}
                to={item.link}
                className="flex items-center gap-2 text-xs text-[#3d3d3a] hover:text-[#0f1c3f] transition-colors whitespace-nowrap"
              >
                <span className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full border uppercase tracking-wider ${item.badgeColor}`}>
                  {item.badge}
                </span>
                <Icon className="w-3.5 h-3.5 text-[#a6720a] shrink-0" />
                <span className="font-medium">{item.text}</span>
                <span className="text-[#d4cbc0] ml-4">•</span>
              </Link>
            );
          })}
        </div>

        <div className="flex shrink-0 animate-marquee items-center gap-8 pl-8 group-hover:[animation-play-state:paused]" aria-hidden="true">
          {tickerItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={`t2-${index}`}
                to={item.link}
                className="flex items-center gap-2 text-xs text-[#3d3d3a] hover:text-[#0f1c3f] transition-colors whitespace-nowrap"
              >
                <span className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full border uppercase tracking-wider ${item.badgeColor}`}>
                  {item.badge}
                </span>
                <Icon className="w-3.5 h-3.5 text-[#a6720a] shrink-0" />
                <span className="font-medium">{item.text}</span>
                <span className="text-[#d4cbc0] ml-4">•</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default LegalTicker;
