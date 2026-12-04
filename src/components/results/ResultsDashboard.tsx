import React, { useState } from 'react';
import { Scale, ShieldAlert, Clock, Calendar, Volume2, VolumeX, Download, CheckCircle2, FileText } from 'lucide-react';
import { TriageResult } from '../../types/legal.types';
import { TTSService } from '../../services/tts.service';
import { PDFGeneratorService } from '../../services/pdfGenerator';
import { getRiskColorClass, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

interface ResultsDashboardProps {
  result: TriageResult;
  onNavigateToTab: (tabId: string) => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, onNavigateToTab }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const riskClass = getRiskColorClass(result.riskLevel);

  const handleToggleTTS = () => {
    if (isPlayingAudio) {
      TTSService.stop();
      setIsPlayingAudio(false);
      toast('Audio readout stopped', { icon: '🔇' });
    } else {
      const speechSummary = `Legal Triage Assessment for ${result.categoryDisplayName}. ${result.summary}. Risk level is evaluated as ${result.riskLevel}. Primary statutory section applies under ${result.legalSections[0]?.act} ${result.legalSections[0]?.section}.`;
      setIsPlayingAudio(true);
      TTSService.speak(speechSummary, 'en-IN', () => {
        setIsPlayingAudio(false);
      });
      toast('Playing AI voice summary...', { icon: '🔊' });
    }
  };

  const handleDownloadFullReport = () => {
    PDFGeneratorService.downloadTriageReportPDF(result);
    toast.success('Downloaded complete legal triage report!');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e6dfd8] shadow-glass relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#fdf6e4] text-[#8a5a00] border border-[#e6c97a] flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-[#c28b19]" />
                {result.categoryDisplayName}
              </span>

              <span className={`font-mono text-[11px] font-bold px-3 py-1 rounded-full border ${riskClass.bg} ${riskClass.text} ${riskClass.border}`}>
                {riskClass.label}
              </span>

              <span className="font-mono text-xs text-[#6c6a64]">
                Generated {formatDate(result.generatedAt)}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#141413] font-sans tracking-tight">
              Legal Rights Triage Assessment
            </h1>

            <p className="text-sm sm:text-base text-[#3d3d3a] leading-relaxed">
              {result.summary}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-col items-stretch gap-2.5 w-full sm:w-52 flex-shrink-0">
            <button
              onClick={handleToggleTTS}
              className={`py-2.5 px-4 rounded-full text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                isPlayingAudio
                  ? 'bg-red-600 text-white border-red-600'
                  : 'bg-[#faf9f5] border-[#d4cbc0] text-[#141413] hover:bg-[#f5f0e8]'
              }`}
            >
              {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#a6720a]" />}
              <span>{isPlayingAudio ? 'Stop Readout' : 'Listen Summary'}</span>
            </button>

            <button
              onClick={handleDownloadFullReport}
              className="py-2.5 px-4 rounded-full text-xs font-bold bg-[#0f1c3f] hover:bg-[#1a2c5e] text-white flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Download className="w-4 h-4 text-[#f5d76e]" />
              <span>Download PDF Report</span>
            </button>

            <button
              onClick={() => onNavigateToTab('notice')}
              className="py-2 px-4 rounded-full text-xs font-semibold bg-[#fdf6e4] hover:bg-[#f7eccd] text-[#8a5a00] border border-[#e6c97a] flex items-center justify-center gap-1.5 transition-all"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Open Notice Drafter</span>
            </button>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[#e6dfd8]">
          <div className="p-4 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8]">
            <div className="font-mono text-[10px] font-bold text-[#6c6a64] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-[#a6720a]" />
              Primary Statute
            </div>
            <div className="text-base font-bold text-[#0f1c3f]">
              {result.legalSections[0]?.section || 'BNS 2023'}
            </div>
            <div className="text-xs text-[#6c6a64] mt-0.5 truncate">
              {result.legalSections[0]?.act || 'Bharatiya Nyaya Sanhita'}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8]">
            <div className="font-mono text-[10px] font-bold text-[#6c6a64] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-red-600" />
              Limitation Period
            </div>
            <div className="text-sm font-bold text-[#141413] line-clamp-2">
              {result.limitationPeriod}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8]">
            <div className="font-mono text-[10px] font-bold text-[#6c6a64] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#a6720a]" />
              Notice Window
            </div>
            <div className="text-sm font-bold text-[#141413]">
              {result.statutoryTimeframeNotice}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8]">
            <div className="font-mono text-[10px] font-bold text-[#6c6a64] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-emerald-700" />
              Zero-Knowledge PII
            </div>
            <div className="text-sm font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Sanitized Client-Side</span>
            </div>
            <div className="font-mono text-[11px] text-[#6c6a64] mt-0.5 tabular-nums">
              {result.piiItemsFound.length} Identifiers Scrubbed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ResultsDashboard;
