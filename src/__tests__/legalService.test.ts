import { describe, it, expect } from 'vitest';
import { LegalTriageService } from '../services/legal.service';
import { STATUTE_KNOWLEDGE_BASE } from '../utils/constants';
import {
  CONSTITUTION_PREAMBLE,
  CONSTITUTIONAL_RIGHTS_CATALOG,
  CONSTITUTION_ALL_PARTS
} from '../data/constitutionData';

describe('Constitution & Statutory Knowledge Base', () => {
  it('contains the full Preamble, Fundamental Rights entries, and 26 Constitutional Parts/sub-parts', () => {
    expect(CONSTITUTION_PREAMBLE.text).toContain('SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC');
    expect(CONSTITUTIONAL_RIGHTS_CATALOG.length).toBeGreaterThanOrEqual(15);
    expect(CONSTITUTION_ALL_PARTS.length).toBe(26);
    expect(CONSTITUTION_ALL_PARTS[0].part).toBe('Part I');
    expect(CONSTITUTION_ALL_PARTS[CONSTITUTION_ALL_PARTS.length - 1].part).toBe('Part XXII');
  });

  it('keeps BNS Sections 303 (Theft), 316 (Breach of Trust), and 318 (Cheating) distinct', () => {
    expect(STATUTE_KNOWLEDGE_BASE.BNS_303_THEFT.section).toBe('Section 303');
    expect(STATUTE_KNOWLEDGE_BASE.BNS_316_BREACH_OF_TRUST.section).toBe('Section 316 (1)–(5)');
    expect(STATUTE_KNOWLEDGE_BASE.BNS_318_CHEATING.section).toBe('Section 318 (1)–(4)');
  });
});

describe('LegalTriageService', () => {
  it('maps landlord deposit dispute to BNS Section 316 and interpolates form metadata in notice', async () => {
    const res = await LegalTriageService.analyzeDispute({
      query: 'My landlord refused to return my ₹80,000 security deposit after I vacated.',
      disputeAmount: '₹80,000',
      stateOrCity: 'Bengaluru, Karnataka',
      incidentDate: '2026-07-01',
      language: 'en'
    });

    expect(res.category).toBe('property_landlord_dispute');
    expect(res.legalSections.some((s) => s.section.startsWith('Section 316'))).toBe(true);
    expect(res.noticeTemplate.subject).toContain('BNS SECTION 316');
    expect(res.noticeTemplate.subject).toContain('BENGALURU, KARNATAKA');
    expect(res.noticeTemplate.demands[0]).toContain('₹80,000');
  });

  it('handles all remaining dispute categories without missing sections or steps', async () => {
    const queries = [
      'Someone sent a fake electricity APK and ₹45,000 was debited via UPI fraud.',
      'Flipkart delivered a defective smartphone under warranty and refused replacement.',
      'Fake Instagram profile stalking me and morphing photos to demand money.',
      'Client issued a ₹1,20,000 cheque that bounced for insufficient funds.',
      'My employer withheld 2 months salary and full and final settlement.',
      'My motor accident MACT claim and health insurance reimbursement got rejected.',
      'Government office denied my RTI request beyond 30 days.'
    ];

    for (const q of queries) {
      const out = await LegalTriageService.analyzeDispute({ query: q, language: 'en' });
      expect(out.legalSections.length).toBeGreaterThan(0);
      expect(out.actionSteps.length).toBeGreaterThan(0);
      expect(out.authorities.length).toBeGreaterThan(0);
    }
  });
});
