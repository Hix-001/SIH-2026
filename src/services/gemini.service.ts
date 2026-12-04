import { TriageFormData, TriageResult } from '../types/legal.types';

/**
 * Frontend direct-to-Gemini calls with VITE_GEMINI_API_KEY are intentionally disabled
 * so API credentials are never embedded in client JavaScript bundles.
 * Remote LLM inference runs securely on the backend proxy at /api/v1/legal/analyze.
 */
export class GeminiLegalService {
  public static async analyzeWithGemini(_data: TriageFormData): Promise<TriageResult> {
    throw new Error(
      'Direct client-side Gemini requests are disabled for security. Configure GEMINI_API_KEY on the backend server (/api/v1/legal/analyze).'
    );
  }
}
