import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Scale, ArrowRight, ShieldCheck, AlertCircle, Sparkles, MapPin, IndianRupee, Calendar } from 'lucide-react';
import { useTriage } from '../../context/TriageContext';
import { useLanguage } from '../../context/LanguageContext';
import { CATEGORY_METADATA } from '../../utils/constants';
import { LegalCategory, TriageFormData } from '../../types/legal.types';
import { redactPII } from '../../utils/piiRedactor';

export const TriageForm: React.FC = () => {
  const navigate = useNavigate();
  const { currentForm, updateFormField, runAnalysis, isAnalyzing } = useTriage();
  const { currentLanguage, t } = useLanguage();

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<TriageFormData>({
    defaultValues: currentForm
  });

  const queryWatch = watch('query', currentForm.query);
  const piiRedaction = redactPII(queryWatch || '');

  const categories = Object.entries(CATEGORY_METADATA) as [LegalCategory, typeof CATEGORY_METADATA[LegalCategory]][];

  const onSubmit = async (data: TriageFormData) => {
    if (!data.query || data.query.trim().length < 15) {
      toast.error('Please describe your dispute with at least 15 characters for accurate analysis.');
      return;
    }

    try {
      await runAnalysis({ ...data, language: currentLanguage });
      toast.success('Legal triage and statutory analysis complete!');
      navigate('/results');
    } catch {
      toast.error('Failed to complete analysis. Please try again.');
    }
  };

  const handleCategorySelect = (catKey: LegalCategory) => {
    setValue('categoryHint', catKey);
    updateFormField('categoryHint', catKey);
    if (!queryWatch || queryWatch.trim().length === 0) {
      const sample = CATEGORY_METADATA[catKey].samplePrompt;
      setValue('query', sample);
      updateFormField('query', sample);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e6dfd8] shadow-glass">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Category Quick Chips */}
        <div>
          <label className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0f1c3f] mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#c28b19]" />
            <span>Select Dispute Category (Optional Pre-Filter)</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map(([key, meta]) => {
              const isSelected = watch('categoryHint') === key;
              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => handleCategorySelect(key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    isSelected
                      ? 'bg-[#0f1c3f] text-white border-[#0f1c3f] shadow-sm font-semibold'
                      : 'bg-[#faf9f5] border-[#e6dfd8] text-[#3d3d3a] hover:border-[#0f1c3f]/40 hover:bg-[#f5f0e8]'
                  }`}
                >
                  {meta.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Textarea */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#141413]">
              {t('Describe Your Legal Issue in Detail')} <span className="text-red-600">*</span>
            </label>
            {piiRedaction.piiCount > 0 && (
              <span className="font-mono tabular-nums text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {piiRedaction.piiCount} PII entities detected & masked
              </span>
            )}
          </div>

          <textarea
            {...register('query', {
              required: 'Please describe the dispute facts',
              minLength: { value: 15, message: 'Minimum 15 characters required' }
            })}
            onChange={(e) => {
              setValue('query', e.target.value);
              updateFormField('query', e.target.value);
            }}
            rows={6}
            placeholder="e.g., My landlord in Bengaluru has refused to return my security deposit of ₹75,000 even after vacating 45 days ago without any damages..."
            className="w-full p-4 rounded-2xl border border-[#d4cbc0] bg-[#faf9f5] focus:bg-white text-[#141413] placeholder-[#8e8b82] text-sm focus:outline-none focus:border-[#0f1c3f] focus:ring-2 focus:ring-[#0f1c3f]/10 transition-all leading-relaxed"
          />
          {errors.query && (
            <p className="text-xs text-red-600 font-semibold mt-1.5 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.query.message}
            </p>
          )}
        </div>

        {/* Extra Dispute Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <div>
            <label className="text-xs font-semibold text-[#3d3d3a] mb-1.5 flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-[#a6720a]" />
              <span>Disputed Amount (INR)</span>
            </label>
            <input
              type="text"
              {...register('disputeAmount')}
              onChange={(e) => {
                setValue('disputeAmount', e.target.value);
                updateFormField('disputeAmount', e.target.value);
              }}
              placeholder="e.g. ₹75,000"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#d4cbc0] bg-[#faf9f5] focus:bg-white text-xs sm:text-sm text-[#141413] placeholder-[#8e8b82] focus:outline-none focus:border-[#0f1c3f] font-mono tabular-nums transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#3d3d3a] mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#a6720a]" />
              <span>Incident / Notice Date</span>
            </label>
            <input
              type="date"
              {...register('incidentDate')}
              onChange={(e) => {
                setValue('incidentDate', e.target.value);
                updateFormField('incidentDate', e.target.value);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#d4cbc0] bg-[#faf9f5] focus:bg-white text-xs sm:text-sm text-[#141413] focus:outline-none focus:border-[#0f1c3f] transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#3d3d3a] mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#a6720a]" />
              <span>City & State (Jurisdiction)</span>
            </label>
            <input
              type="text"
              {...register('stateOrCity')}
              onChange={(e) => {
                setValue('stateOrCity', e.target.value);
                updateFormField('stateOrCity', e.target.value);
              }}
              placeholder="e.g. Bengaluru, Karnataka"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#d4cbc0] bg-[#faf9f5] focus:bg-white text-xs sm:text-sm text-[#141413] placeholder-[#8e8b82] focus:outline-none focus:border-[#0f1c3f] transition-all"
            />
          </div>
        </div>

        {/* Submit CTA */}
        <div className="pt-5 border-t border-[#e6dfd8] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="text-xs text-[#6c6a64] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>100% Confidential • Zero-Knowledge PII Scrubbing</span>
          </div>

          <motion.button
            type="submit"
            disabled={isAnalyzing}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-7 py-3.5 rounded-full bg-[#0f1c3f] hover:bg-[#1a2c5e] text-white font-semibold text-sm shadow-blue-glow flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
          >
            <Scale className="w-4 h-4 text-[#f5d76e]" />
            <span>{t('Run Legal Triage Analysis')}</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </form>
    </div>
  );
};
export default TriageForm;
