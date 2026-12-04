import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, Award, ArrowUpRight } from 'lucide-react';
import { OFFICIAL_HELPLINES } from '../../utils/constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f5f0e8] text-[#3d3d3a] pt-16 pb-12 border-t border-[#e6dfd8]">
      <div className="container mx-auto px-4 sm:px-6 max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand & Theme */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white border border-[#e6dfd8] flex items-center justify-center shadow-sm">
                <img src="/logo.png" alt="NyayaSetu Emblem" className="w-8 h-8 object-contain" />
              </div>
              <span className="text-2xl font-bold font-serif text-[#0f1c3f]">
                Nyaya <span className="text-[#a6720a]">Setu</span>
              </span>
            </div>
            <p className="text-xs text-[#6c6a64] leading-relaxed">
              <strong className="text-[#141413] font-semibold">Justice Bridge</strong> • AI-Powered Citizen Legal Triage & Automated Rights Navigator. Transforming statutory complexity into clear, actionable guidance for 1.4 Billion citizens.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#e6dfd8] text-xs font-medium text-[#8a5a00]">
              <Award className="w-4 h-4 text-[#b88214]" />
              <span>Smart Automation • SIH 2026 Prototype</span>
            </div>
          </div>

          {/* Col 2: Legal Statutes Covered */}
          <div>
            <h4 className="font-mono text-xs font-bold text-[#0f1c3f] uppercase tracking-wider mb-4 border-b border-[#e6dfd8] pb-2">
              Statutory Frameworks
            </h4>
            <ul className="space-y-2.5 text-xs text-[#3d3d3a]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#b88214]"></span>
                <span>Constitution of India (Parts I–XXII & Rights)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#b88214]"></span>
                <span>BNS, BNSS & BSA Criminal Reforms, 2023</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#b88214]"></span>
                <span>IT Act 2000 & DPDP Data Protection Act 2023</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#b88214]"></span>
                <span>Consumer Protection 2019 & Sec 138 NI Act</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#b88214]"></span>
                <span>RERA 2016, Code on Wages, POSH & RTI Act</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Portals */}
          <div>
            <h4 className="font-mono text-xs font-bold text-[#0f1c3f] uppercase tracking-wider mb-4 border-b border-[#e6dfd8] pb-2">
              Official Portals
            </h4>
            <ul className="space-y-2.5 text-xs text-[#3d3d3a]">
              <li>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-[#0f1c3f] font-medium transition-colors group"
                >
                  <span>National Cyber Crime Portal</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8e8b82] group-hover:text-[#0f1c3f]" />
                </a>
              </li>
              <li>
                <a
                  href="https://edaakhil.nic.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-[#0f1c3f] font-medium transition-colors group"
                >
                  <span>e-Daakhil Consumer Court</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8e8b82] group-hover:text-[#0f1c3f]" />
                </a>
              </li>
              <li>
                <a
                  href="https://nalsa.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-[#0f1c3f] font-medium transition-colors group"
                >
                  <span>NALSA Free Legal Aid Portal</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8e8b82] group-hover:text-[#0f1c3f]" />
                </a>
              </li>
              <li>
                <a
                  href="https://services.ecourts.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-[#0f1c3f] font-medium transition-colors group"
                >
                  <span>e-Courts Services Case Search</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8e8b82] group-hover:text-[#0f1c3f]" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Emergency Contacts */}
          <div>
            <h4 className="font-mono text-xs font-bold text-[#0f1c3f] uppercase tracking-wider mb-4 border-b border-[#e6dfd8] pb-2">
              Emergency Hotlines
            </h4>
            <div className="space-y-2.5 text-xs tabular-nums">
              <a
                href={`tel:${OFFICIAL_HELPLINES.CYBER_FRAUD.number}`}
                className="block p-3 rounded-2xl bg-white border border-[#e6dfd8] hover:border-red-300 transition-colors shadow-sm"
              >
                <div className="text-[#6c6a64]">Cyber Crime Helpline</div>
                <div className="text-sm font-bold text-red-700 mt-0.5 flex items-center gap-1.5 font-mono">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{OFFICIAL_HELPLINES.CYBER_FRAUD.number} (Toll-Free 24x7)</span>
                </div>
              </a>

              <a
                href={`tel:${OFFICIAL_HELPLINES.CONSUMER.number}`}
                className="block p-3 rounded-2xl bg-white border border-[#e6dfd8] hover:border-[#b88214]/50 transition-colors shadow-sm"
              >
                <div className="text-[#6c6a64]">National Consumer Helpline</div>
                <div className="text-sm font-bold text-[#8a5a00] mt-0.5 flex items-center gap-1.5 font-mono">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{OFFICIAL_HELPLINES.CONSUMER.number}</span>
                </div>
              </a>

              <a
                href={`tel:${OFFICIAL_HELPLINES.LEGAL_AID.number}`}
                className="block p-3 rounded-2xl bg-white border border-[#e6dfd8] hover:border-emerald-300 transition-colors shadow-sm"
              >
                <div className="text-[#6c6a64]">NALSA Legal Aid Tele-Law</div>
                <div className="text-sm font-bold text-emerald-700 mt-0.5 flex items-center gap-1.5 font-mono">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{OFFICIAL_HELPLINES.LEGAL_AID.number}</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#e6dfd8] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6c6a64]">
          <div>
            © 2026 NyayaSetu. Built for Smart India Hackathon (SIH 2026).
          </div>
          <div className="flex items-center gap-6 font-medium">
            <Link to="/privacy" className="hover:text-[#0f1c3f] transition-colors">Privacy Guarantee</Link>
            <Link to="/legal" className="hover:text-[#0f1c3f] transition-colors">Constitution & Laws</Link>
            <Link to="/about" className="hover:text-[#0f1c3f] transition-colors">System Architecture</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
