import axios from 'axios';
import { LegalAnalysisRequest, LegalAnalysisResponse } from '../types/api.types';
import { TriageResult } from '../types/legal.types';
import { LegalTriageService } from './legal.service';
import { redactPII, redactTriageFormData } from '../utils/piiRedactor';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export class ApiService {
  /**
   * Submit legal triage query:
   * 1. Redact all PII client-side prior to any network call.
   * 2. Dispatch scrubbed payload to secure FastAPI backend proxy (which invokes Gemini if configured on server).
   * 3. Fallback deterministically to built-in Client Statutory Inference Engine if offline or backend unavailable.
   */
  public static async analyzeLegalIssue(request: LegalAnalysisRequest): Promise<TriageResult> {
    const piiRedaction = redactPII(request.query);
    const scrubbedRequest = redactTriageFormData(request);

    // 1. Remote Backend Proxy (receives only PII-redacted text & metadata)
    if (import.meta.env.VITE_USE_MOCK_ENGINE !== 'true') {
      try {
        const response = await axios.post<LegalAnalysisResponse>(
          `${API_BASE_URL}/legal/analyze`,
          scrubbedRequest,
          { timeout: 12000 }
        );
        if (response.data && response.data.data) {
          return {
            ...response.data.data,
            originalQuery: request.query,
            redactedQuery: piiRedaction.redactedText,
            piiItemsFound: piiRedaction.entities.map((e) => ({
              type: e.type === 'upi' ? 'bank_account' : e.type,
              originalMasked: e.masked
            }))
          };
        }
      } catch (backendError) {
        console.warn('Backend proxy unavailable, using local statutory inference engine:', backendError);
      }
    }

    // 2. Deterministic offline Client-Side Statutory Inference Engine
    await new Promise((resolve) => setTimeout(resolve, 600));
    return LegalTriageService.analyzeDispute(request);
  }

  /**
   * Check backend health status
   */
  public static async checkHealth(): Promise<boolean> {
    try {
      const response = await axios.get(`${API_BASE_URL}/health`, { timeout: 2500 });
      return response.status === 200;
    } catch {
      return false;
    }
  }
}
