import React, { useState } from 'react';
import { FileText, Download, Copy, Printer, Check, Edit3, Plus, Trash2 } from 'lucide-react';
import { LegalNoticeData } from '../../types/legal.types';
import { PDFGeneratorService } from '../../services/pdfGenerator';
import { copyToClipboard } from '../../utils/helpers';
import toast from 'react-hot-toast';

interface LegalNoticeGeneratorProps {
  initialNotice: LegalNoticeData;
}

export const LegalNoticeGenerator: React.FC<LegalNoticeGeneratorProps> = ({ initialNotice }) => {
  const [notice, setNotice] = useState<LegalNoticeData>(initialNotice);
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleFieldChange = (field: keyof LegalNoticeData, value: any) => {
    setNotice(prev => ({ ...prev, [field]: value }));
  };

  const handleFactChange = (index: number, val: string) => {
    const updated = [...notice.facts];
    updated[index] = val;
    setNotice(prev => ({ ...prev, facts: updated }));
  };

  const handleAddFact = () => {
    setNotice(prev => ({ ...prev, facts: [...prev.facts, ''] }));
  };

  const handleRemoveFact = (index: number) => {
    setNotice(prev => ({ ...prev, facts: prev.facts.filter((_, i) => i !== index) }));
  };

  const handleDemandChange = (index: number, val: string) => {
    const updated = [...notice.demands];
    updated[index] = val;
    setNotice(prev => ({ ...prev, demands: updated }));
  };

  const handleAddDemand = () => {
    setNotice(prev => ({ ...prev, demands: [...prev.demands, ''] }));
  };

  const handleRemoveDemand = (index: number) => {
    setNotice(prev => ({ ...prev, demands: prev.demands.filter((_, i) => i !== index) }));
  };

  const handleCopyNoticeText = async () => {
    const textRepresentation = `FORMAL LEGAL DEMAND NOTICE
(UNDER REGISTERED POST WITH ACKNOWLEDGEMENT DUE / SPEED POST)

Date: ${notice.draftedDate}

FROM / SENDER:
${notice.senderName}
${notice.senderAddress}
Contact: ${notice.senderPhone}

TO / ADDRESSEE:
${notice.receiverName}
${notice.receiverAddress}

SUBJECT: ${notice.subject}

Sir / Madam,

Under instructions from and on behalf of my client / the Complainant named above, this formal legal notice is hereby served upon you stating as follows:

1. STATEMENT OF FACTS:
${notice.facts.map((f, i) => `1.${i + 1}. ${f}`).join('\n')}

2. STATUTORY DEMANDS:
${notice.demands.map((d, i) => `2.${i + 1}. ${d}`).join('\n')}

TAKE NOTICE that you are hereby called upon to comply with the above demands within strictly ${notice.statutoryNoticeDays} (fifteen) days from the receipt of this notice, failing which my client shall be constrained to initiate appropriate civil, criminal, and statutory proceedings in the competent Courts of Law solely at your risk, cost, and consequence.

Yours faithfully,
[${notice.senderName}]
Complainant / Aggrieved Citizen`;

    const ok = await copyToClipboard(textRepresentation);
    if (ok) {
      setCopied(true);
      toast.success('Legal notice text copied to clipboard!');
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleDownloadPDF = () => {
    PDFGeneratorService.downloadLegalNoticePDF(notice);
    toast.success('Downloaded official Legal Notice PDF!');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-xl font-bold text-[#141413] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#a6720a]" />
            <span>Automated Formal Legal Demand Notice</span>
          </h2>
          <p className="text-xs text-[#6c6a64] mt-0.5">
            Court-compliant draft ready for registered speed post service under Indian statutory requirements
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 border transition-all ${
              isEditing
                ? 'bg-[#fdf6e4] text-[#8a5a00] border-[#e6c97a] shadow-sm'
                : 'bg-white border-[#d4cbc0] text-[#141413] hover:bg-[#f5f0e8]'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Preview Document' : 'Customize Draft'}</span>
          </button>

          <button
            onClick={handleCopyNoticeText}
            className="px-4 py-2 rounded-full text-xs font-bold bg-white border border-[#d4cbc0] text-[#141413] hover:bg-[#f5f0e8] transition-colors flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Text'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-full text-xs font-bold bg-white border border-[#d4cbc0] text-[#141413] hover:bg-[#f5f0e8] transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-5 py-2 rounded-full text-xs font-bold bg-[#0f1c3f] hover:bg-[#1a2c5e] text-white flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Download className="w-3.5 h-3.5 text-[#f5d76e]" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Notice Bond Paper / Editor */}
      <div className="bg-white rounded-3xl p-6 sm:p-12 border-2 border-[#e6dfd8] shadow-glass space-y-8 font-serif leading-relaxed text-[#141413] relative">
        {/* Letterhead Banner */}
        <div className="text-center pb-6 border-b-2 border-[#0f1c3f] space-y-1">
          <div className="text-lg sm:text-xl font-bold tracking-wider text-[#0f1c3f] uppercase font-sans">
            FORMAL LEGAL DEMAND NOTICE
          </div>
          <div className="text-xs text-[#6c6a64] italic">
            (ISSUED UNDER REGISTERED POST WITH ACKNOWLEDGEMENT DUE / SPEED POST & EMAIL)
          </div>
          <div className="text-xs font-mono font-semibold text-[#3d3d3a] pt-2">
            Date of Service: {notice.draftedDate}
          </div>
        </div>

        {/* Sender & Receiver Coordinates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm font-sans">
          <div className="p-4 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8] space-y-2">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0f1c3f]">
              From / Sender (Aggrieved Party)
            </div>
            {isEditing ? (
              <div className="space-y-2 text-xs">
                <input
                  type="text"
                  value={notice.senderName}
                  onChange={(e) => handleFieldChange('senderName', e.target.value)}
                  placeholder="Your Full Legal Name"
                  className="w-full p-2.5 rounded-xl border border-[#d4cbc0] bg-white focus:outline-none focus:border-[#0f1c3f]"
                />
                <textarea
                  value={notice.senderAddress}
                  onChange={(e) => handleFieldChange('senderAddress', e.target.value)}
                  placeholder="Your Residential Address"
                  rows={2}
                  className="w-full p-2.5 rounded-xl border border-[#d4cbc0] bg-white focus:outline-none focus:border-[#0f1c3f]"
                />
                <input
                  type="text"
                  value={notice.senderPhone}
                  onChange={(e) => handleFieldChange('senderPhone', e.target.value)}
                  placeholder="Phone & Email"
                  className="w-full p-2.5 rounded-xl border border-[#d4cbc0] bg-white focus:outline-none focus:border-[#0f1c3f]"
                />
              </div>
            ) : (
              <div className="text-xs space-y-0.5 text-[#3d3d3a] font-sans">
                <div className="font-bold text-sm text-[#141413]">{notice.senderName}</div>
                <div>{notice.senderAddress}</div>
                <div>Contact: {notice.senderPhone}</div>
              </div>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8] space-y-2">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-red-700">
              To / Addressee (Opposite Party)
            </div>
            {isEditing ? (
              <div className="space-y-2 text-xs">
                <input
                  type="text"
                  value={notice.receiverName}
                  onChange={(e) => handleFieldChange('receiverName', e.target.value)}
                  placeholder="Opposite Party / Landlord / Company"
                  className="w-full p-2.5 rounded-xl border border-[#d4cbc0] bg-white focus:outline-none focus:border-[#0f1c3f]"
                />
                <textarea
                  value={notice.receiverAddress}
                  onChange={(e) => handleFieldChange('receiverAddress', e.target.value)}
                  placeholder="Registered Address of Opposite Party"
                  rows={2}
                  className="w-full p-2.5 rounded-xl border border-[#d4cbc0] bg-white focus:outline-none focus:border-[#0f1c3f]"
                />
              </div>
            ) : (
              <div className="text-xs space-y-0.5 text-[#3d3d3a] font-sans">
                <div className="font-bold text-sm text-[#141413]">{notice.receiverName}</div>
                <div>{notice.receiverAddress}</div>
              </div>
            )}
          </div>
        </div>

        {/* Subject Header */}
        <div className="py-3 border-y border-[#e6dfd8]">
          <div className="font-mono text-[11px] font-bold text-[#6c6a64] uppercase tracking-wider mb-1">
            Subject of Notice
          </div>
          {isEditing ? (
            <input
              type="text"
              value={notice.subject}
              onChange={(e) => handleFieldChange('subject', e.target.value)}
              className="w-full p-2.5 rounded-xl font-bold text-sm border border-[#d4cbc0] bg-[#faf9f5] font-sans text-[#0f1c3f] focus:outline-none focus:border-[#0f1c3f]"
            />
          ) : (
            <div className="font-bold text-sm sm:text-base text-[#0f1c3f] font-sans leading-snug">
              SUBJECT: {notice.subject}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="space-y-4 text-sm sm:text-base leading-relaxed">
          <p>
            <strong>Sir / Madam,</strong>
          </p>
          <p>
            Under instructions from and on behalf of the Sender named herein, this formal legal notice is served upon you setting forth the facts and statutory demands hereunder:
          </p>

          {/* Facts Section */}
          <div className="space-y-3 pt-2">
            <div className="font-bold uppercase tracking-wide text-xs sm:text-sm text-[#0f1c3f] font-sans">
              1. STATEMENT OF FACTS:
            </div>
            {notice.facts.map((fact, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="font-bold font-mono text-xs mt-1 text-[#6c6a64]">1.{idx + 1}.</span>
                {isEditing ? (
                  <div className="flex-1 flex gap-2">
                    <textarea
                      value={fact}
                      onChange={(e) => handleFactChange(idx, e.target.value)}
                      rows={2}
                      className="w-full p-2.5 rounded-xl text-xs border border-[#d4cbc0] bg-[#faf9f5] font-serif focus:outline-none focus:border-[#0f1c3f]"
                    />
                    <button
                      onClick={() => handleRemoveFact(idx)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg self-start"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <p className="flex-1 text-sm text-[#252523]">{fact}</p>
                )}
              </div>
            ))}
            {isEditing && (
              <button
                onClick={handleAddFact}
                className="text-xs font-bold text-[#0f1c3f] hover:text-[#8a5a00] flex items-center gap-1 font-sans mt-2"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Additional Fact Paragraph</span>
              </button>
            )}
          </div>

          {/* Demands Section */}
          <div className="space-y-3 pt-4">
            <div className="font-bold uppercase tracking-wide text-xs sm:text-sm text-[#0f1c3f] font-sans">
              2. STATUTORY DEMANDS & RECTIFICATION REQUIRED:
            </div>
            {notice.demands.map((demand, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="font-bold font-mono text-xs mt-1 text-[#6c6a64]">2.{idx + 1}.</span>
                {isEditing ? (
                  <div className="flex-1 flex gap-2">
                    <textarea
                      value={demand}
                      onChange={(e) => handleDemandChange(idx, e.target.value)}
                      rows={2}
                      className="w-full p-2.5 rounded-xl text-xs border border-[#d4cbc0] bg-[#faf9f5] font-serif focus:outline-none focus:border-[#0f1c3f]"
                    />
                    <button
                      onClick={() => handleRemoveDemand(idx)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg self-start"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <p className="flex-1 text-sm text-[#252523]">{demand}</p>
                )}
              </div>
            ))}
            {isEditing && (
              <button
                onClick={handleAddDemand}
                className="text-xs font-bold text-[#0f1c3f] hover:text-[#8a5a00] flex items-center gap-1 font-sans mt-2"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Demand Clause</span>
              </button>
            )}
          </div>

          {/* Warning Clause */}
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs sm:text-sm font-sans font-semibold text-red-900 leading-relaxed mt-6">
            TAKE NOTICE that you are hereby called upon to comply with the above demands within strictly {notice.statutoryNoticeDays} (fifteen) days from the date of receipt of this notice, failing which my client shall be constrained to initiate appropriate civil, criminal, and statutory proceedings in the competent Courts of Law solely at your risk, cost, and consequence.
          </div>

          {/* Signatory & Official Stamp */}
          <div className="pt-8 font-sans flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-[#e6dfd8] mt-8">
            <div className="space-y-1 text-xs">
              <div className="text-[#6c6a64]">Yours faithfully,</div>
              <div className="font-bold text-base text-[#141413] pt-4">[{notice.senderName}]</div>
              <div className="text-[#6c6a64] italic">Complainant / Aggrieved Citizen</div>
              <div className="font-mono text-[11px] text-[#8e8b82] pt-1">
                Drafted on: {notice.draftedDate}
              </div>
            </div>

            <div className="relative group self-center sm:self-auto select-none">
              <div className="relative w-36 h-36 rounded-full border-4 border-dashed border-red-600/80 flex flex-col items-center justify-center p-2 text-center transform -rotate-12 hover:rotate-0 hover:scale-105 transition-all duration-300 shadow-sm bg-red-50/70">
                <div className="absolute inset-1 rounded-full border-2 border-red-600/50" />
                <span className="text-[8px] font-extrabold uppercase tracking-widest text-red-700">
                  ★ NYAYASETU ★
                </span>
                <span className="text-xs font-black uppercase text-red-700 my-0.5 tracking-tight">
                  FORMAL DRAFT
                </span>
                <div className="w-16 h-0.5 bg-red-600/50 my-0.5" />
                <span className="text-[8px] font-bold text-red-800">
                  BNS 2023 • SEC 138 NI
                </span>
                <span className="text-[7px] text-red-700 mt-0.5 font-mono">
                  15-DAY NOTICE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LegalNoticeGenerator;
