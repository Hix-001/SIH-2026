import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ArrowRight, PhoneCall, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const CTASection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#faf9f5] text-[#141413] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-[1440px] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-white via-[#fdfaf2] to-[#f3ead6] p-8 sm:p-14 text-[#141413] shadow-glass border border-[#e6c97a]"
        >
          {/* Subtle Decorative Scales Watermark */}
          <div className="absolute right-6 -bottom-10 opacity-[0.07] pointer-events-none hidden md:block">
            <Scale className="w-80 h-80 text-[#8a5a00]" />
          </div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#8a5a00] font-mono text-[11px] font-bold uppercase tracking-wider border border-[#e6c97a] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#c28b19]" />
              <span>Empowering 1.4 Billion Citizens</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141413] leading-tight font-sans tracking-[-0.02em]">
              Facing an Unresolved Legal Dispute? Get Instant Clarity.
            </h2>

            <p className="text-base text-[#3d3d3a] leading-relaxed max-w-2xl font-normal">
              Don’t let legal jargon or fear of expenses stop you from claiming what is rightfully yours. Experience instant AI legal triage under Bharatiya Nyaya Sanhita (BNS 2023).
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Link to="/triage">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 rounded-full bg-[#0f1c3f] hover:bg-[#1a2c5e] text-white font-semibold text-sm sm:text-base shadow-blue-glow flex items-center gap-2.5 transition-all"
                >
                  <Scale className="w-5 h-5 text-[#f5d76e]" />
                  <span>Start Legal Triage Now</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>

              <a
                href="tel:15100"
                className="px-6 py-4 rounded-full bg-white hover:bg-[#f5f0e8] text-[#141413] font-semibold text-sm border border-[#d4cbc0] shadow-sm transition-all flex items-center gap-2.5"
              >
                <PhoneCall className="w-4 h-4 text-emerald-700" />
                <span>Call NALSA Free Legal Aid (15100)</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default CTASection;
