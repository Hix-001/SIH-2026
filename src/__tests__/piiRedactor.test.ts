import { describe, it, expect } from 'vitest';
import { redactPII, redactTriageFormData } from '../utils/piiRedactor';

describe('redactPII', () => {
  it('masks Aadhaar, PAN, IFSC, mobile numbers, emails, UPI handles, cards, and bank accounts', () => {
    const sample =
      'Tenant Aadhaar 5432-8765-2109 PAN ABCPM1234F phone +91 9876543210 secondary 6789012345 ' +
      'email rahul.sharma@example.com upi rahul@okhdfcbank IFSC HDFC0001234 ' +
      'card 4111-2222-3333-4444 A/C: 987654321098';

    const result = redactPII(sample);

    expect(result.piiCount).toBe(9);
    expect(result.redactedText).toContain('[AADHAAR_REDACTED: XXXX-XXXX-2109]');
    expect(result.redactedText).toContain('[PAN_REDACTED: ABC****F]');
    expect(result.redactedText).toContain('[PHONE_REDACTED: +91 ******3210]');
    expect(result.redactedText).toContain('[PHONE_REDACTED: +91 ******2345]');
    expect(result.redactedText).toContain('[UPI_REDACTED: ra***@okhdfcbank]');
    expect(result.redactedText).toContain('[EMAIL_REDACTED: r***a@example.com]');
    expect(result.redactedText).toContain('[IFSC_REDACTED: HDFC0******]');
    expect(result.redactedText).toContain('[CARD_REDACTED: XXXX-XXXX-XXXX-4444]');
    expect(result.redactedText).toContain('[BANK_ACCOUNT_REDACTED: A/C ******1098]');

    expect(result.redactedText).not.toContain('5432-8765-2109');
    expect(result.redactedText).not.toContain('ABCPM1234F');
    expect(result.redactedText).not.toContain('9876543210');
    expect(result.redactedText).not.toContain('4111-2222-3333-4444');
  });

  it('scrubs metadata fields inside redactTriageFormData before remote transmission', () => {
    const clean = redactTriageFormData({
      query: 'Call me at 9876543210 regarding UPI rahul@ybl',
      disputeAmount: '₹80,000 via rahul@okhdfcbank',
      stateOrCity: 'Bengaluru (contact 9876543210)',
      uploadedEvidenceName: 'agreement_ABCPM1234F.pdf',
      language: 'en'
    });

    expect(clean.query).not.toContain('9876543210');
    expect(clean.query).not.toContain('rahul@ybl');
    expect(clean.disputeAmount).toContain('[UPI_REDACTED: ra***@okhdfcbank]');
    expect(clean.stateOrCity).toContain('[PHONE_REDACTED: +91 ******3210]');
    expect(clean.uploadedEvidenceName).toContain('[PAN_REDACTED: ABC****F]');
  });
});
