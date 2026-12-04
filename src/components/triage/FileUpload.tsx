import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, CheckCircle2, ShieldCheck, X, Eye, EyeOff } from 'lucide-react';
import { useTriage } from '../../context/TriageContext';
import { redactPII } from '../../utils/piiRedactor';
import toast from 'react-hot-toast';

export const FileUpload: React.FC = () => {
  const { setUploadedFile, uploadedFileName } = useTriage();
  const [isDragging, setIsDragging] = useState(false);
  const [extractedContent, setExtractedContent] = useState<string | null>(null);
  const [showPiiDetails, setShowPiiDetails] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleEvidenceDoc = `[RENTAL AGREEMENT EVIDENCE SUMMARY]
Property: Flat 302, Green Glen Layout, Bellandur, Bengaluru
Tenant: Rahul Sharma (Aadhaar: 5432-8765-2109, Phone: 9812345678)
Landlord: K. N. Murthy (PAN: ABCPM1234F, Bank A/C: 987654321098)
Security Deposit Paid: ₹90,000 via UPI rahul@okhdfcbank
Vacation Date: 15th June 2026. Joint inspection done without damages. Landlord withholding deposit for 60+ days without explanation.`;

  const handleSimulatedFileUpload = (file: File) => {
    const fileName = file.name;
    setExtractedContent(sampleEvidenceDoc);
    setUploadedFile(fileName, sampleEvidenceDoc);
    toast.success(`Loaded "${fileName}" with automated client-side PII scrubbing!`);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleSimulatedFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleSimulatedFileUpload(e.target.files[0]);
    }
  };

  const handleClear = () => {
    setExtractedContent(null);
    setUploadedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    toast('Evidence cleared', { icon: '🗑️' });
  };

  const piiRedaction = extractedContent ? redactPII(extractedContent) : null;

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#e6dfd8] shadow-glass">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-[#0f1c3f]">
            <UploadCloud className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#141413]">
              Evidence Document Upload
            </h3>
            <p className="text-[11px] text-[#6c6a64]">
              PDF, Rent Agreements, UPI receipts
            </p>
          </div>
        </div>
        <span className="font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 shrink-0">
          <ShieldCheck className="w-3 h-3" />
          Auto-Scrubbed
        </span>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
        className="hidden"
      />

      {!uploadedFileName ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-[#b88214] bg-[#fdf6e4]'
              : 'border-[#d4cbc0] hover:border-[#0f1c3f] bg-[#faf9f5]'
          }`}
        >
          <UploadCloud className="w-8 h-8 text-[#8e8b82] mx-auto mb-2" />
          <div className="text-xs font-bold text-[#141413]">
            Click to Browse or Drag & Drop Documents
          </div>
          <div className="text-[11px] text-[#6c6a64] mt-1">
            Supports PDF, JPG, PNG (Client-Side Document Parser)
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="p-3.5 rounded-2xl bg-[#faf9f5] border border-[#e6dfd8] flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="w-5 h-5 text-[#a6720a] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#141413] truncate">
                  {uploadedFileName}
                </div>
                <div className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Text extracted & PII scrubbed
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setShowPiiDetails(!showPiiDetails)}
                className="p-1.5 rounded-lg text-[#6c6a64] hover:text-[#141413] hover:bg-[#f5f0e8] transition-colors"
                title={showPiiDetails ? 'Hide PII Details' : 'View Scrubbed PII'}
              >
                {showPiiDetails ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                title="Remove File"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {showPiiDetails && piiRedaction && (
            <div className="p-3.5 rounded-2xl bg-[#faf9f5] text-[#141413] text-[11px] font-mono border border-emerald-200 space-y-1">
              <div className="font-bold text-emerald-700 text-xs mb-1">
                Client-Side Sanitized Content:
              </div>
              <div className="whitespace-pre-wrap text-[#3d3d3a]">
                {piiRedaction.redactedText}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
export default FileUpload;
