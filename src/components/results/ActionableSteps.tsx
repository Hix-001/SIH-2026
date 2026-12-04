import React, { useState } from 'react';
import { CheckCircle2, Circle, Clock, ArrowUpRight, FileCheck } from 'lucide-react';
import { ActionStep } from '../../types/legal.types';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';

interface ActionableStepsProps {
  steps: ActionStep[];
}

export const ActionableSteps: React.FC<ActionableStepsProps> = ({ steps }) => {
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  const toggleComplete = (stepId: string) => {
    setCompletedSteps(prev => {
      const isNowCompleted = !prev[stepId];
      const updated = { ...prev, [stepId]: isNowCompleted };

      if (isNowCompleted) {
        toast.success('Step marked as completed!');
        const total = steps.length;
        const count = Object.values(updated).filter(Boolean).length;
        if (count === total) {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
          toast.success('All recommended legal action steps completed!');
        }
      }
      return updated;
    });
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case 'immediate':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200">Immediate Action</span>;
      case 'within_24h':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">Within 24 Hours</span>;
      case 'within_7_days':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">Within 7 Days</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#f5f0e8] text-[#3d3d3a] border border-[#e6dfd8]">Standard Timeline</span>;
    }
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#141413] flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-[#a6720a]" />
            <span>Step-by-Step Citizen Action Plan</span>
          </h2>
          <p className="text-xs text-[#6c6a64] mt-0.5">
            Procedural sequence to preserve rights and satisfy statutory prerequisites
          </p>
        </div>

        {/* Progress Pill */}
        <div className="flex items-center gap-3 bg-white p-2.5 px-4 rounded-full border border-[#e6dfd8] shadow-sm">
          <div className="font-mono tabular-nums text-xs font-bold text-[#0f1c3f]">
            {completedCount}/{steps.length} Done ({progressPercent}%)
          </div>
          <div className="w-24 h-2 bg-[#f5f0e8] rounded-full overflow-hidden border border-[#e6dfd8]">
            <div
              className="h-full bg-gradient-to-r from-[#0f1c3f] to-[#b88214] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {steps.map((step) => {
          const isDone = !!completedSteps[step.id];

          return (
            <div
              key={step.id}
              className={`rounded-3xl p-6 border transition-all shadow-glass ${
                isDone
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-[#e6dfd8] bg-white hover:border-[#d4cbc0]'
              }`}
            >
              <div className="flex items-start gap-4">
                <button
                  onClick={() => toggleComplete(step.id)}
                  className="mt-1 flex-shrink-0 text-[#8e8b82] hover:text-emerald-600 transition-colors"
                  aria-label={isDone ? 'Mark uncompleted' : 'Mark completed'}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  ) : (
                    <Circle className="w-6 h-6" />
                  )}
                </button>

                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#0f1c3f] text-white font-mono">
                        Step {step.stepNumber}
                      </span>
                      {getUrgencyBadge(step.urgency)}
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#6c6a64] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {step.timeline}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold ${isDone ? 'line-through text-[#8e8b82]' : 'text-[#141413]'}`}>
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#3d3d3a] leading-relaxed">
                    {step.description}
                  </p>

                  {step.evidenceRequired && step.evidenceRequired.length > 0 && (
                    <div className="p-3.5 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8] text-xs">
                      <span className="font-bold text-[#0f1c3f] block mb-1.5">
                        Evidence / Documents to Keep Ready:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {step.evidenceRequired.map((ev, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 rounded-full bg-white border border-[#e6dfd8] text-[#3d3d3a] text-[11px]"
                          >
                            ✓ {ev}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#ebe6df] text-xs">
                    <div className="text-[#6c6a64]">
                      Authority: <strong className="text-[#141413]">{step.authorityName}</strong>
                    </div>

                    {step.authorityUrl && (
                      <a
                        href={step.authorityUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0f1c3f] hover:text-[#8a5a00] font-bold flex items-center gap-1 hover:underline"
                      >
                        <span>Official Portal</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default ActionableSteps;
