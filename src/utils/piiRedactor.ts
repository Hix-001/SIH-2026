import { TriageFormData } from '../types/legal.types';

export interface PIIRedactionResult {
  originalText: string;
  redactedText: string;
  piiCount: number;
  entities: {
    type: 'phone' | 'aadhaar' | 'pan' | 'email' | 'bank_account' | 'upi' | 'name';
    label: string;
    original: string;
    masked: string;
  }[];
}

export function redactPII(text: string): PIIRedactionResult {
  if (!text) {
    return { originalText: '', redactedText: '', piiCount: 0, entities: [] };
  }

  let scrubbed = text;
  const entities: PIIRedactionResult['entities'] = [];

  // 1. 16-digit Debit / Credit Card Numbers (before Aadhaar & A/C so 16-digit cards aren't partial-matched)
  const cardRegex = /(?<!\d)(?:\d{4}[\s-]?){3}\d{4}(?!\d)/g;
  scrubbed = scrubbed.replace(cardRegex, (match) => {
    const cleanDigits = match.replace(/[\s-]/g, '');
    const masked = `XXXX-XXXX-XXXX-${cleanDigits.slice(-4)}`;
    entities.push({
      type: 'bank_account',
      label: 'Payment Card',
      original: match,
      masked
    });
    return `[CARD_REDACTED: ${masked}]`;
  });

  // 2. Bank Account Numbers explicitly prefixed by A/C / Account (must run before unprefixed Aadhaar)
  const bankAccRegex = /(?:(?:a\/c|account)(?:\s*(?:no\.?|number))?[:\s-]+)(\d{9,18})/gi;
  scrubbed = scrubbed.replace(bankAccRegex, (_match, accNum: string) => {
    const masked = `A/C ******${accNum.slice(-4)}`;
    entities.push({
      type: 'bank_account',
      label: 'Bank Account No.',
      original: accNum,
      masked
    });
    return `[BANK_ACCOUNT_REDACTED: ${masked}]`;
  });

  // 3. Aadhaar Card Pattern (12 digits with optional hyphens/spaces)
  const aadhaarRegex = /(?<!\d)[2-9]{1}[0-9]{3}[\s-]?[0-9]{4}[\s-]?[0-9]{4}(?!\d)/g;
  scrubbed = scrubbed.replace(aadhaarRegex, (match) => {
    const cleanDigits = match.replace(/[\s-]/g, '');
    const masked = `XXXX-XXXX-${cleanDigits.slice(-4)}`;
    entities.push({
      type: 'aadhaar',
      label: 'Aadhaar ID',
      original: match,
      masked
    });
    return `[AADHAAR_REDACTED: ${masked}]`;
  });

  // 4. PAN Card Pattern (alphanumeric boundaries so underscored filenames are also scrubbed)
  const panRegex = /(?<![A-Za-z0-9])[A-Z]{5}[0-9]{4}[A-Z]{1}(?![A-Za-z0-9])/g;
  scrubbed = scrubbed.replace(panRegex, (match) => {
    const masked = `${match.slice(0, 3)}****${match.slice(-1)}`;
    entities.push({
      type: 'pan',
      label: 'PAN Card',
      original: match,
      masked
    });
    return `[PAN_REDACTED: ${masked}]`;
  });

  // 5. Bank IFSC Code (4 uppercase letters + '0' + 6 alphanumeric characters)
  const ifscRegex = /(?<![A-Za-z0-9])[A-Z]{4}0[A-Z0-9]{6}(?![A-Za-z0-9])/g;
  scrubbed = scrubbed.replace(ifscRegex, (match) => {
    const masked = `${match.slice(0, 4)}0******`;
    entities.push({
      type: 'bank_account',
      label: 'Bank IFSC Code',
      original: match,
      masked
    });
    return `[IFSC_REDACTED: ${masked}]`;
  });

  // 6. Indian Mobile Phone Number (10 digits starting with 6-9, optional +91)
  const phoneRegex = /(?<!\d)(?:\+?91[\s-]?)?[6-9]\d{9}(?!\d)/g;
  scrubbed = scrubbed.replace(phoneRegex, (match) => {
    const digitsOnly = match.replace(/\D/g, '');
    const last4 = digitsOnly.slice(-4);
    const masked = `+91 ******${last4}`;
    entities.push({
      type: 'phone',
      label: 'Phone Number',
      original: match,
      masked
    });
    return `[PHONE_REDACTED: ${masked}]`;
  });

  // 7. UPI Virtual Payment Address (before generic email so UPI handles aren't treated as email)
  const upiRegex =
    /(?<![A-Za-z0-9])[a-zA-Z0-9.\-_]{2,}@(okhdfcbank|okaxis|oksbi|okicici|paytm|ybl|ibl|axl|upi|apl|waaxis|wahdfcbank|wasbi|sbi|hdfcbank|icici|kotak|federal|indus|aubank|barodampay)\b/gi;
  scrubbed = scrubbed.replace(upiRegex, (match) => {
    const [handle, provider] = match.split('@');
    const prefix = handle.length >= 2 ? handle.slice(0, 2) : handle[0] || '*';
    const masked = `${prefix}***@${provider}`;
    entities.push({
      type: 'upi',
      label: 'UPI Virtual Handle',
      original: match,
      masked
    });
    return `[UPI_REDACTED: ${masked}]`;
  });

  // 8. Email Address
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b/g;
  scrubbed = scrubbed.replace(emailRegex, (match) => {
    const [userPart, domainPart] = match.split('@');
    const maskedUser = userPart.length > 2 ? `${userPart[0]}***${userPart.slice(-1)}` : '***';
    const masked = `${maskedUser}@${domainPart}`;
    entities.push({
      type: 'email',
      label: 'Email Address',
      original: match,
      masked
    });
    return `[EMAIL_REDACTED: ${masked}]`;
  });

  return {
    originalText: text,
    redactedText: scrubbed,
    piiCount: entities.length,
    entities
  };
}

/**
 * Scrubs all free-text fields in TriageFormData before any remote transmission.
 */
export function redactTriageFormData(data: TriageFormData): TriageFormData {
  return {
    ...data,
    query: redactPII(data.query).redactedText,
    disputeAmount: data.disputeAmount ? redactPII(data.disputeAmount).redactedText : undefined,
    stateOrCity: data.stateOrCity ? redactPII(data.stateOrCity).redactedText : undefined,
    uploadedEvidenceName: data.uploadedEvidenceName
      ? redactPII(data.uploadedEvidenceName).redactedText
      : undefined
  };
}
