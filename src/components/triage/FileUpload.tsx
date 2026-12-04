import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, CheckCircle2, ShieldCheck, X, Eye, EyeOff, Sparkles } from 'lucide-react';
import { useTriage } from '../../context/TriageContext';
import { redactPII } from '../../utils/piiRedactor';
import toast from 'react-hot-toast';

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_EXTENSIONS = new Set(['.txt', '.csv', '.md', '.json', '.pdf', '.png', '.jpg', '.jpeg']);

const SAMPLE_EVIDENCE_DOC = `[RENTAL AGREEMENT EVIDENCE SUMMARY]
Property: Flat 302, Green Glen Layout, Bellandur, Bengaluru
Tenant: Rahul Sharma (Aadhaar: 5432-8765-2109, Phone: 9812345678)
Landlord: K. N. Murthy (PAN: ABCPM1234F, Bank A/C: 987654321098)
Security Deposit Paid: ₹90,000 via UPI rahul@okhdfcbank
Vacation Date: 15th June 2026. Joint inspection done without damages. Landlord withholding deposit for 60+ days without explanation.`;

/**
 * Extracts printable text segments from uncompressed PDF literal strings or plain UTF-8 bytes.
 * Scanned/FlateDecode PDFs yield an empty string so users can paste text excerpts manually.
 */
function extractReadablePdfText(buffer: ArrayBuffer): string {
  const raw = new TextDecoder('latin1').decode(buffer);
  const literalMatches: string[] = [];
  const tjRegex = /\(([^()\\]{3,160})\)\s*(?:Tj|')/g;
  let match: RegExpExecArray | null;
  while ((match = tjRegex.exec(raw)) !== null && literalMatches.length < 300) {
    const cleaned = match[1].replace(/[^\x20-\x7E\n\r]/g, ' ').trim();
    if (cleaned.length >= 3 && /[A-Za-z0-9]/.test(cleaned)) {
      literalMatches.push(cleaned);
    }
  }
  return literalMatches.join(' ').replace(/\s+/g, ' ').trim();
}

export const FileUpload: React.FC = () => {
  const { setUploadedFile, updateFormField, uploadedFileName } = useTriage();
  const [isDragging, setIsDragging] = useState(false);
  const [extractedContent, setExtractedContent] = useState<string>('');
  const [showPiiDetails, setShowPiiDetails] = useState(false);
  const [needsManualText, setNeedsManualText] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processRealFile = async (file: File) => {
    const fileName = file.name;
    const extIdx = fileName.lastIndexOf('.');
    const ext = extIdx >= 0 ? fileName.slice(extIdx).toLowerCase() : '';

    if (!ALLOWED_EXTENSIONS.has(ext)) {
      toast.error('Unsupported file type. Upload TXT, CSV, MD, PDF, PNG, or JPG.');
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      toast.error('File exceeds 10 MB size limit.');
      return;
    }

    try {
      let text = '';
      if (ext === '.txt' || ext === '.csv' || ext === '.md' || ext === '.json') {
        text = (await file.text()).slice(0, 8000).trim();
      } else if (ext === '.pdf') {
        const buffer = await file.arrayBuffer();
        text = extractReadablePdfText(buffer).slice(0, 8000);
      }

      if (text) {
        setNeedsManualText(false);
        setExtractedContent(text);
        setShowPiiDetails(true);
        setUploadedFile(fileName, text);
        toast.success(`Parsed "${fileName}" locally with client-side PII redaction.`);
      } else {
        setNeedsManualText(true);
        setExtractedContent('');
        setShowPiiDetails(true);
        setUploadedFile(fileName);
        toast(
          `Attached "${fileName}". Scanned/compressed PDFs or images cannot be OCR-decoded offline — paste key text excerpts below if needed.`,
          { icon: '📄' }
        );
      }
    } catch {
      toast.error('Could not read file locally. Please verify file permissions.');
    }
  };

  const handleLoadSample = () => {
    setNeedsManualText(false);
    setExtractedContent(SAMPLE_EVIDENCE_DOC);
    setShowPiiDetails(true);
    setUploadedFile('sample_rental_evidence.txt', SAMPLE_EVIDENCE_DOC);
    toast.success('Loaded sample rental evidence with automated PII redaction.');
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
      void processRealFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      void processRealFile(e.target.files[0]);
    }
  };

  const handleManualTextChange = (text: string) => {
    setExtractedContent(text);
    updateFormField('query', text);
  };

  const handleClear = () => {
    setExtractedContent('');
    setNeedsManualText(false);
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
              TXT, CSV, PDF, PNG/JPG (Max 10 MB)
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
        accept=".txt,.csv,.md,.json,.pdf,.png,.jpg,.jpeg"
        className="hidden"
      />

      {!uploadedFileName ? (
        <div className="space-y-3">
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
              Parsed completely inside your browser — zero raw file upload
            </div>
          </div>

          <button
            type="button"
            onClick={handleLoadSample}
            className="w-full py-2 px-3 rounded-xl text-xs font-semibold text-[#8a5a00] bg-[#fdf6e4] hover:bg-[#faf0d3] border border-[#e6c97a] flex items-center justify-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Sample Rental Evidence (Demo)</span>
          </button>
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
                  {needsManualText
                    ? 'Attached — paste image/PDF excerpt below if needed'
                    : 'Parsed locally & PII scrubbed'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setShowPiiDetails(!showPiiDetails)}
                className="p-1.5 rounded-lg text-[#6c6a64] hover:text-[#141413] hover:bg-[#f5f0e8] transition-colors"
                title={showPiiDetails ? 'Hide Details' : 'View Scrubbed Content'}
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

          {showPiiDetails && (
            <div className="p-3.5 rounded-2xl bg-[#faf9f5] text-[#141413] text-[11px] font-mono border border-emerald-200 space-y-2">
              {needsManualText && (
                <div>
                  <label className="block font-sans text-xs font-semibold text-[#3d3d3a] mb-1">
                    Optional Evidence Excerpt (automatically scrubbed for PII):
                  </label>
                  <textarea
                    value={extractedContent}
                    onChange={(e) => handleManualTextChange(e.target.value)}
                    rows={3}
                    placeholder="Paste text clauses, UTR receipts, or SMS notice content from your image/PDF..."
                    className="w-full p-2.5 rounded-xl bg-white border border-[#d4cbc0] text-xs font-sans text-[#141413] focus:outline-none focus:border-[#0f1c3f]"
                  />
                </div>
              )}

              {piiRedaction && (
                <>
                  <div className="font-bold text-emerald-700 text-xs">
                    Client-Side Sanitized Content ({piiRedaction.piiCount} PII masked):
                  </div>
                  <div className="whitespace-pre-wrap text-[#3d3d3a]">
                    {piiRedaction.redactedText}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
export default FileUpload;
