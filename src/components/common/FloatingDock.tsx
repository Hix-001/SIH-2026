import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Mic,
  Scale,
  FileText,
  PhoneCall,
  X,
  ShieldAlert
} from 'lucide-react';
import { OFFICIAL_HELPLINES } from '../../utils/constants';

export const FloatingDock: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showSosModal, setShowSosModal] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const dockSections = [
    {
      type: 'item',
      id: 'voice',
      label: 'Voice Triage',
      icon: Mic,
      action: () => navigate('/triage?mode=voice'),
      isActive: location.pathname === '/triage' && location.search.includes('voice')
    },
    {
      type: 'item',
      id: 'bns',
      label: 'Constitution & Laws',
      icon: Scale,
      action: () => navigate('/legal'),
      isActive: location.pathname === '/legal' || location.pathname === '/constitution' || location.pathname === '/rights'
    },
    {
      type: 'item',
      id: 'notice',
      label: 'Notice Drafter',
      icon: FileText,
      action: () => navigate('/triage'),
      isActive: location.pathname === '/triage' && !location.search.includes('voice')
    },
    {
      type: 'divider'
    },
    {
      type: 'item',
      id: 'sos',
      label: 'Emergency SOS (1930)',
      icon: PhoneCall,
      action: () => setShowSosModal(true),
      pulse: true
    }
  ];

  return (
    <>
      {/* Centered Translucent Frosted Light Floating Dock */}
      <div className="fixed bottom-4 sm:bottom-6 inset-x-0 z-40 flex justify-center pointer-events-none px-4 no-print">
        <motion.nav
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 24, stiffness: 280 }}
          className="pointer-events-auto flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2 rounded-full bg-white/88 backdrop-blur-2xl border border-[#e6dfd8] shadow-[0_12px_36px_-6px_rgba(20,20,19,0.14),0_0_0_1px_rgba(20,20,19,0.03)] transition-all"
        >
          {dockSections.map((sec, idx) => {
            if (sec.type === 'divider') {
              return (
                <div
                  key={`div-${idx}`}
                  className="w-[1px] h-5 sm:h-6 bg-[#e6dfd8] mx-0.5 sm:mx-1 shrink-0"
                />
              );
            }

            const item = sec;
            const Icon = item.icon!;
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={item.id}
                className="relative flex items-center justify-center"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Centered Spring Tooltip */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 0, x: '-50%', scale: 0.85 }}
                      animate={{ opacity: 1, y: -50, x: '-50%', scale: 1 }}
                      exit={{ opacity: 0, y: -40, x: '-50%', scale: 0.85 }}
                      transition={{ type: 'spring', damping: 20, stiffness: 380 }}
                      className="hidden sm:flex absolute left-1/2 top-0 px-3 py-1 rounded-full bg-[#0f1c3f] text-white text-[11px] sm:text-[12px] font-semibold shadow-lg whitespace-nowrap pointer-events-none z-50 items-center justify-center"
                    >
                      <span>{item.label}</span>
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#0f1c3f] rotate-45" />
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.16, y: -3 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', damping: 18, stiffness: 320 }}
                  onClick={item.action}
                  className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0f1c3f]/25 ${
                    item.isActive
                      ? 'bg-[#0f1c3f] text-white border border-[#0f1c3f] shadow-sm'
                      : item.pulse
                      ? 'bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200'
                      : 'bg-[#faf9f5] hover:bg-[#0f1c3f] text-[#0f1c3f] hover:text-white border border-[#e6dfd8]'
                  }`}
                  aria-label={item.label}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  
                  {item.pulse && (
                    <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600 border border-white"></span>
                    </span>
                  )}
                </motion.button>
              </div>
            );
          })}
        </motion.nav>
      </div>

      {/* Light-Mode SOS Emergency Helplines Modal */}
      <AnimatePresence>
        {showSosModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#141413]/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-lg rounded-3xl p-5 sm:p-7 border border-[#e6dfd8] shadow-2xl bg-white text-[#141413] relative max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#e6dfd8] mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center border border-red-200">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#141413] leading-tight">
                      Statutory Emergency Helplines
                    </h3>
                    <p className="text-xs text-[#6c6a64]">
                      Immediate Indian Government Response Portals
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSosModal(false)}
                  className="w-8 h-8 rounded-full bg-[#faf9f5] hover:bg-[#f5f0e8] border border-[#e6dfd8] text-[#6c6a64] hover:text-[#141413] flex items-center justify-center transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 mb-6">
                {Object.values(OFFICIAL_HELPLINES).map((helpline) => (
                  <div
                    key={helpline.number}
                    className="p-4 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8] hover:border-[#0f1c3f]/30 transition-all flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-extrabold text-[#0f1c3f] font-mono tabular-nums">
                          {helpline.number}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-[#141413] mt-1">
                        {helpline.title}
                      </h4>
                      <p className="text-[11px] text-[#6c6a64] mt-0.5 leading-relaxed">
                        {helpline.description}
                      </p>
                    </div>

                    <a
                      href={`tel:${helpline.number.replace(/\D/g, '')}`}
                      className="px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold text-xs flex items-center gap-1.5 shrink-0 shadow-sm transition-all active:scale-95"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Call</span>
                    </a>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-2xl bg-[#fdf6e4] border border-[#e6c97a] text-xs text-[#6e4700] mb-6 leading-relaxed">
                <strong>Golden Hour Warning:</strong> For online UPI, net-banking, or credit card fraud, dial <strong className="font-mono">1930</strong> within 2 hours to initiate a payment gateway lien before funds leave the banking trail.
              </div>

              <button
                onClick={() => setShowSosModal(false)}
                className="w-full py-3 rounded-full bg-[#f5f0e8] hover:bg-[#efe9de] text-[#141413] font-semibold text-xs border border-[#e6dfd8] transition-colors"
              >
                Close Emergency SOS
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
export default FloatingDock;
