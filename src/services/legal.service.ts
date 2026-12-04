import {
  TriageFormData,
  TriageResult,
  LegalCategory,
  RiskLevel,
  LegalNoticeData,
  LegalAuthorityContact,
  PrecedentSummary,
  LegalSectionItem,
  ActionStep
} from '../types/legal.types';
import { STATUTE_KNOWLEDGE_BASE, OFFICIAL_HELPLINES, CATEGORY_METADATA } from '../utils/constants';
import { redactPII } from '../utils/piiRedactor';
import { generateRandomId } from '../utils/helpers';

export class LegalTriageService {
  /**
   * Analyze legal dispute text and metadata, returning structured triage assessment
   * aligned with the Constitution of India, BNS/BNSS/BSA 2023, and citizen special acts.
   */
  public static async analyzeDispute(data: TriageFormData): Promise<TriageResult> {
    const piiRedaction = redactPII(data.query);
    const queryLower = data.query.toLowerCase();

    // 1. Identify Category (prioritize strong query signals, falling back to categoryHint)
    let category: LegalCategory = data.categoryHint || 'general_civil_criminal';

    if (
      queryLower.includes('rent') ||
      queryLower.includes('landlord') ||
      queryLower.includes('tenant') ||
      queryLower.includes('deposit') ||
      queryLower.includes('evict') ||
      queryLower.includes('lease') ||
      queryLower.includes('rera') ||
      queryLower.includes('builder')
    ) {
      category = 'property_landlord_dispute';
    } else if (
      queryLower.includes('upi') ||
      queryLower.includes('fraud') ||
      queryLower.includes('qr code') ||
      queryLower.includes('debited') ||
      queryLower.includes('otp') ||
      queryLower.includes('electricity') ||
      queryLower.includes('scam') ||
      queryLower.includes('phishing') ||
      queryLower.includes('anydesk') ||
      queryLower.includes('apk') ||
      queryLower.includes('cyber')
    ) {
      category = 'online_financial_fraud';
    } else if (
      queryLower.includes('accident') ||
      queryLower.includes('mact') ||
      queryLower.includes('hit and run') ||
      queryLower.includes('insurance') ||
      queryLower.includes('claim rejected') ||
      queryLower.includes('repudiat') ||
      queryLower.includes('vehicle damage')
    ) {
      category = 'motor_accident_insurance';
    } else if (
      queryLower.includes('laptop') ||
      queryLower.includes('phone') ||
      queryLower.includes('product') ||
      queryLower.includes('flipkart') ||
      queryLower.includes('amazon') ||
      queryLower.includes('replacement') ||
      queryLower.includes('defective') ||
      queryLower.includes('consumer') ||
      queryLower.includes('warranty')
    ) {
      category = 'consumer_deficiency';
    } else if (
      queryLower.includes('stalk') ||
      queryLower.includes('instagram') ||
      queryLower.includes('whatsapp') ||
      queryLower.includes('photos') ||
      queryLower.includes('morph') ||
      queryLower.includes('doxx') ||
      queryLower.includes('intimate')
    ) {
      category = 'cyber_stalking_harassment';
    } else if (
      queryLower.includes('cheque') ||
      queryLower.includes('bounced') ||
      queryLower.includes('dishonour') ||
      queryLower.includes('insufficient funds') ||
      queryLower.includes('unpaid invoice') ||
      queryLower.includes('138')
    ) {
      category = 'cheque_bounce_financial';
    } else if (
      queryLower.includes('salary') ||
      queryLower.includes('employer') ||
      queryLower.includes('wages') ||
      queryLower.includes('notice period') ||
      queryLower.includes('full and final') ||
      queryLower.includes('posh') ||
      queryLower.includes('termination') ||
      queryLower.includes('provident fund')
    ) {
      category = 'employment_workplace';
    } else if (
      queryLower.includes('harass') &&
      !queryLower.includes('boss') &&
      !queryLower.includes('office')
    ) {
      category = 'cyber_stalking_harassment';
    }

    // 2. Determine Risk Level & Urgency Reason
    let riskLevel: RiskLevel = 'moderate';
    let riskReason = 'Standard civil/statutory dispute requiring formal notice within the prescribed limitation window.';

    if (category === 'online_financial_fraud') {
      riskLevel = 'critical';
      riskReason =
        'Financial siphoning requires immediate Golden Hour reporting on 1930 Helpline and cybercrime.gov.in to freeze suspect accounts.';
    } else if (category === 'cyber_stalking_harassment') {
      riskLevel = 'high';
      riskReason =
        'Ongoing digital harassment carries personal safety and privacy risks; file immediate cyber complaint under BNS Section 78 and IT Act Sections 66E/67.';
    } else if (category === 'cheque_bounce_financial') {
      riskLevel = 'high';
      riskReason =
        'Strict 30-day statutory limitation clock runs from Bank Return Memo receipt for issuing a Section 138(b) NI Act demand notice.';
    } else if (category === 'motor_accident_insurance') {
      riskLevel = 'high';
      riskReason =
        'Prompt FIR / Zero FIR (BNSS Section 173), medico-legal documentation, and insurer intimation preserve MACT compensation and claim rights.';
    } else if (
      category === 'employment_workplace' &&
      (queryLower.includes('posh') || queryLower.includes('sexual') || queryLower.includes('harass'))
    ) {
      riskLevel = 'high';
      riskReason =
        'Section 9 of the POSH Act, 2013 sets a 3-month window to file a written complaint before the Internal/Local Complaints Committee.';
    } else if (
      queryLower.includes('extort') ||
      queryLower.includes('blackmail') ||
      queryLower.includes('threat') ||
      queryLower.includes('arrest')
    ) {
      riskLevel = 'high';
      riskReason =
        'Coercion, criminal intimidation, or liberty deprivation triggers immediate police protection (BNSS 173 Zero FIR) and Constitutional Article 21/22 safeguards.';
    }

    // 3. Assemble Structured Guidance
    const legalSections = this.getSectionsForCategory(category, queryLower);
    const actionSteps = this.getStepsForCategory(category, queryLower);
    const authorities = this.getAuthoritiesForCategory(category);
    const precedents = this.getPrecedentsForCategory(category);
    const noticeTemplate = this.generateNoticeDraft(category, data);
    const meta = CATEGORY_METADATA[category];

    return {
      queryId: generateRandomId('triage'),
      originalQuery: data.query,
      redactedQuery: piiRedaction.redactedText,
      category,
      categoryDisplayName: meta.title,
      summary: this.generateExecutiveSummary(category, queryLower),
      intent: category,
      riskLevel,
      riskReason,
      limitationPeriod: this.getLimitationPeriod(category),
      statutoryTimeframeNotice: this.getStatutoryNoticeTimeframe(category),
      legalSections,
      actionSteps,
      authorities,
      precedents,
      noticeTemplate,
      piiItemsFound: piiRedaction.entities.map((e) => ({
        type: e.type === 'upi' ? 'bank_account' : e.type,
        originalMasked: e.masked
      })),
      generatedAt: new Date().toISOString()
    };
  }

  private static getSectionsForCategory(category: LegalCategory, query: string): LegalSectionItem[] {
    switch (category) {
      case 'property_landlord_dispute':
        if (query.includes('rera') || query.includes('builder')) {
          return [
            STATUTE_KNOWLEDGE_BASE.RERA_2016_18_31,
            STATUTE_KNOWLEDGE_BASE.BNS_316_BREACH_OF_TRUST,
            STATUTE_KNOWLEDGE_BASE.BNS_318_CHEATING,
            STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
          ];
        }
        if (query.includes('trespass') || query.includes('evict') || query.includes('lock')) {
          return [
            STATUTE_KNOWLEDGE_BASE.BNS_316_BREACH_OF_TRUST,
            STATUTE_KNOWLEDGE_BASE.BNS_329_TRESPASS,
            STATUTE_KNOWLEDGE_BASE.BNS_351_INTIMIDATION,
            STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
          ];
        }
        return [
          STATUTE_KNOWLEDGE_BASE.BNS_316_BREACH_OF_TRUST,
          STATUTE_KNOWLEDGE_BASE.BNS_318_CHEATING,
          STATUTE_KNOWLEDGE_BASE.BNS_351_INTIMIDATION,
          STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
        ];

      case 'online_financial_fraud':
        return [
          STATUTE_KNOWLEDGE_BASE.IT_ACT_66D,
          STATUTE_KNOWLEDGE_BASE.BNS_318_CHEATING,
          STATUTE_KNOWLEDGE_BASE.IT_ACT_66C,
          STATUTE_KNOWLEDGE_BASE.BNSS_173_ZERO_FIR,
          STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
        ];

      case 'consumer_deficiency':
        return [
          STATUTE_KNOWLEDGE_BASE.CPA_2019_DEFICIENCY,
          STATUTE_KNOWLEDGE_BASE.BNS_318_CHEATING,
          STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
        ];

      case 'cyber_stalking_harassment':
        return [
          STATUTE_KNOWLEDGE_BASE.BNS_78_STALKING,
          STATUTE_KNOWLEDGE_BASE.IT_ACT_66E_67,
          STATUTE_KNOWLEDGE_BASE.BNS_351_INTIMIDATION,
          STATUTE_KNOWLEDGE_BASE.BNSS_173_ZERO_FIR,
          STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
        ];

      case 'cheque_bounce_financial':
        return [
          STATUTE_KNOWLEDGE_BASE.NI_ACT_138,
          STATUTE_KNOWLEDGE_BASE.BNS_318_CHEATING,
          STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
        ];

      case 'employment_workplace':
        if (query.includes('posh') || query.includes('sexual') || query.includes('harass')) {
          return [
            STATUTE_KNOWLEDGE_BASE.POSH_ACT_2013,
            STATUTE_KNOWLEDGE_BASE.BNS_79_INSULT_MODESTY,
            STATUTE_KNOWLEDGE_BASE.BNS_351_INTIMIDATION,
            STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
          ];
        }
        return [
          STATUTE_KNOWLEDGE_BASE.CODE_ON_WAGES_15_17,
          STATUTE_KNOWLEDGE_BASE.BNS_316_BREACH_OF_TRUST,
          STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
        ];

      case 'motor_accident_insurance':
        return [
          STATUTE_KNOWLEDGE_BASE.MV_ACT_166_161,
          STATUTE_KNOWLEDGE_BASE.BNS_106_281_ROAD_NEGLIGENCE,
          STATUTE_KNOWLEDGE_BASE.CPA_2019_DEFICIENCY,
          STATUTE_KNOWLEDGE_BASE.BNSS_173_ZERO_FIR
        ];

      default:
        if (query.includes('rti') || query.includes('information') || query.includes('government office')) {
          return [
            STATUTE_KNOWLEDGE_BASE.RTI_ACT_2005,
            STATUTE_KNOWLEDGE_BASE.DPDP_ACT_2023
          ];
        }
        if (query.includes('data') || query.includes('privacy') || query.includes('dpdp')) {
          return [
            STATUTE_KNOWLEDGE_BASE.DPDP_ACT_2023,
            STATUTE_KNOWLEDGE_BASE.IT_ACT_66C,
            STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
          ];
        }
        if (query.includes('extort') || query.includes('blackmail')) {
          return [
            STATUTE_KNOWLEDGE_BASE.BNS_308_EXTORTION,
            STATUTE_KNOWLEDGE_BASE.BNS_351_INTIMIDATION,
            STATUTE_KNOWLEDGE_BASE.BNSS_173_ZERO_FIR,
            STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
          ];
        }
        if (query.includes('defam') || query.includes('reputation')) {
          return [
            STATUTE_KNOWLEDGE_BASE.BNS_356_DEFAMATION,
            STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
          ];
        }
        if (query.includes('arrest') || query.includes('police') || query.includes('fir')) {
          return [
            STATUTE_KNOWLEDGE_BASE.BNSS_173_ZERO_FIR,
            STATUTE_KNOWLEDGE_BASE.BNSS_35_36_ARREST_RIGHTS,
            STATUTE_KNOWLEDGE_BASE.BNSS_176_FORENSICS
          ];
        }
        if (query.includes('theft') || query.includes('stolen')) {
          return [
            STATUTE_KNOWLEDGE_BASE.BNS_303_THEFT,
            STATUTE_KNOWLEDGE_BASE.BNSS_173_ZERO_FIR
          ];
        }
        if (query.includes('damage') || query.includes('mischief') || query.includes('vandal')) {
          return [
            STATUTE_KNOWLEDGE_BASE.BNS_324_MISCHIEF,
            STATUTE_KNOWLEDGE_BASE.BNS_329_TRESPASS
          ];
        }
        return [
          STATUTE_KNOWLEDGE_BASE.BNS_318_CHEATING,
          STATUTE_KNOWLEDGE_BASE.BNS_351_INTIMIDATION,
          STATUTE_KNOWLEDGE_BASE.BNSS_173_ZERO_FIR,
          STATUTE_KNOWLEDGE_BASE.BSA_63_ELECTRONIC_EVIDENCE
        ];
    }
  }

  private static getStepsForCategory(category: LegalCategory, query: string): ActionStep[] {
    switch (category) {
      case 'online_financial_fraud':
        return [
          {
            id: 'step_1',
            stepNumber: 1,
            title: 'Call 1930 Golden Hour National Cyber Fraud Helpline',
            description:
              'Dial 1930 immediately with your transaction UTR number, bank account, and time of debit. The National Cybercrime Portal dispatches an emergency lien instruction to freeze funds at the beneficiary bank/wallet.',
            timeline: 'Immediately (Within 2 - 4 hours)',
            urgency: 'immediate',
            authorityName: 'Citizen Financial Cyber Fraud Reporting System (MHA)',
            authorityUrl: 'https://cybercrime.gov.in',
            evidenceRequired: [
              'Bank Debit SMS',
              'UPI UTR Number',
              'Scammer Phone Number / UPI ID',
              'Call Recording / Screenshot'
            ],
            tips: [
              'Do not delete any chat, SMS, or APK link evidence (preserve under BSA Section 63).',
              'Note down the National Cybercrime acknowledgement number.'
            ]
          },
          {
            id: 'step_2',
            stepNumber: 2,
            title: 'File Formal Dispute with Your Home Bank & Block Cards/UPI',
            description:
              'Visit your home bank branch or submit an unauthorized electronic transaction grievance. As per RBI Master Circular on Limited Liability of Customers (2017), zero customer liability applies if reported within 3 days.',
            timeline: 'Within 24 Hours',
            urgency: 'within_24h',
            authorityName: 'Bank Nodal Grievance Officer / Banking Ombudsman',
            authorityUrl: 'https://cms.rbi.org.in',
            evidenceRequired: ['Written Dispute Form', 'Cyber Complaint Copy', 'Bank Statement showing debit'],
            tips: ['Obtain a formal acknowledgement receipt with inward seal from the branch manager.']
          },
          {
            id: 'step_3',
            stepNumber: 3,
            title: 'Register Formal e-FIR / Zero FIR on NCRP or Police Station',
            description:
              'Log on to cybercrime.gov.in or file a Zero FIR / e-FIR under BNSS Section 173 at any police station regardless of jurisdiction, attaching electronic records with BSA Section 63 certificate.',
            timeline: 'Within 48 Hours',
            urgency: 'within_7_days',
            authorityName: 'District Cyber Crime Police Station',
            authorityUrl: 'https://cybercrime.gov.in',
            evidenceRequired: ['Cyber Complaint PDF', 'Aadhaar / Identity Proof', 'Account Statement'],
            tips: ['Keep copies of the generated NCRP Incident ID and FIR for bank chargeback and lien release.']
          }
        ];

      case 'property_landlord_dispute':
        return [
          {
            id: 'step_1',
            stepNumber: 1,
            title: 'Collate Handover Proof & Exit Inspection Documentation',
            description:
              'Gather your signed lease agreement, proof of security deposit transfer (bank statement/UPI receipt), rent receipts, handover photos/videos, and vacation notice email/messages.',
            timeline: 'Day 1 - 2',
            urgency: 'within_7_days',
            authorityName: 'Documentation Preparation',
            evidenceRequired: [
              'Rental Agreement',
              'Bank statement showing deposit transfer',
              'Handover WhatsApp chats / emails',
              'Vacation photos with timestamps'
            ],
            tips: ['Ensure digital photos and chats retain timestamps and metadata under BSA Section 63.']
          },
          {
            id: 'step_2',
            stepNumber: 2,
            title: 'Issue Formal Statutory Demand Legal Notice',
            description:
              'Send a formal Legal Demand Notice via Registered Post with Acknowledgment Due (RPAD) and email, demanding refund of the deposit within 15 days, citing criminal breach of trust under BNS Section 316 and cheating under BNS Section 318.',
            timeline: 'Day 3 - 7',
            urgency: 'within_7_days',
            authorityName: 'Legal Notice to Landlord / Promoter',
            evidenceRequired: ['Legal Notice Draft', 'Postal RPAD Receipt', 'Delivery Tracking Report'],
            tips: ['Keep the postal tracking printout showing "Item Delivered" as conclusive legal service proof.']
          },
          {
            id: 'step_3',
            stepNumber: 3,
            title: 'File Petition before Rent Authority / RERA or Consumer Forum',
            description:
              'If the counterparty fails to comply within the 15-day notice window, file a petition before the State Rent Authority, State RERA (for builder delays under Sec 18/31), or District Consumer Commission.',
            timeline: 'After 15 Days of Notice',
            urgency: 'within_30_days',
            authorityName: 'Rent Court / State RERA / District Consumer Commission',
            authorityUrl: 'https://edaakhil.nic.in',
            evidenceRequired: ['Served Legal Notice', 'Postal Delivery Confirmation', 'Agreement & Payment Proof'],
            tips: ['Claim 12% to 18% p.a. interest for unauthorized withholding along with litigation costs.']
          }
        ];

      case 'consumer_deficiency':
        return [
          {
            id: 'step_1',
            stepNumber: 1,
            title: 'Escalate to National Consumer Helpline (NCH) 1915',
            description:
              'Register a grievance on the NCH portal (consumerhelpline.gov.in) or call 1915. Major e-commerce platforms and brand OEMs are converged partners with structured resolution windows.',
            timeline: 'Day 1 - 3',
            urgency: 'within_7_days',
            authorityName: 'National Consumer Helpline (DoCA)',
            authorityUrl: 'https://consumerhelpline.gov.in',
            evidenceRequired: ['Order Invoice', 'Unboxing Video / Defect Photos', 'Customer Care Chat Transcripts', 'Packaging Labels'],
            tips: ['Mention your NCH Docket ID in all written communications with the brand.']
          },
          {
            id: 'step_2',
            stepNumber: 2,
            title: 'Serve Formal Pre-Litigation Legal Notice',
            description:
              'Issue a 15-day statutory pre-litigation notice to the registered office of the company and marketplace intermediary, demanding replacement or full refund plus compensation for deficiency of service under CPA 2019.',
            timeline: 'Day 7 - 14',
            urgency: 'within_7_days',
            authorityName: 'Company Grievance Officer & Marketplace Legal Cell',
            evidenceRequired: ['Notice Draft', 'Proof of delivery via Email / RPAD'],
            tips: ['Address both the seller and the e-commerce intermediary under CPA (E-Commerce) Rules, 2020.']
          },
          {
            id: 'step_3',
            stepNumber: 3,
            title: 'File e-Daakhil Consumer Complaint Online',
            description:
              'File an online complaint via e-Daakhil / e-Jagriti (edaakhil.nic.in) before the District Consumer Disputes Redressal Commission having jurisdiction over your current residence.',
            timeline: 'Within 2 Years from cause of action',
            urgency: 'within_30_days',
            authorityName: 'District Consumer Commission (via e-Daakhil)',
            authorityUrl: 'https://edaakhil.nic.in',
            evidenceRequired: ['e-Daakhil Petition', 'Tax Invoice', 'Defect Proof & BSA Sec 63 Certificate', 'Legal Notice & postal proof'],
            tips: ['Under CPA 2019 Section 34, you can file from your own city of residence without traveling to the seller city.']
          }
        ];

      case 'cyber_stalking_harassment':
        return [
          {
            id: 'step_1',
            stepNumber: 1,
            title: 'Preserve Profile URLs, Screenshots & Headers Under BSA Section 63',
            description:
              'Do not block or delete conversations before capturing full-screen recordings, profile URLs, phone numbers, and message timestamps. Export chats and generate a SHA-256 hash where possible.',
            timeline: 'Immediately (Within 2 hours)',
            urgency: 'immediate',
            authorityName: 'Digital Evidence Preservation',
            evidenceRequired: ['Screen recordings of fake profiles', 'Suspect URLs & Phone numbers', 'Payment/extortion demands if any'],
            tips: ['Report the abusive handle inside the platform Grievance Officer flow immediately alongside saving the URL.']
          },
          {
            id: 'step_2',
            stepNumber: 2,
            title: 'Report on National Cybercrime Portal / 1930 / Women Helpline 181',
            description:
              'File a "Women/Children Related" or "Cyber Bullying / Stalking" complaint on cybercrime.gov.in citing BNS Section 78 and IT Act Sections 66E & 67. Use anonymous reporting if preferred.',
            timeline: 'Within 24 Hours',
            urgency: 'within_24h',
            authorityName: 'National Cyber Crime Reporting Portal / State Women Cell',
            authorityUrl: 'https://cybercrime.gov.in',
            evidenceRequired: ['Screenshots & URLs', 'Government ID (optional for anonymous NCII tip)', 'Complaint summary'],
            tips: ['Also use StopNCII.org if intimate images are threatened to block hashing/re-uploads across platforms.']
          },
          {
            id: 'step_3',
            stepNumber: 3,
            title: 'Register Zero FIR under BNSS Section 173 & Seek Takedown Order',
            description:
              'Approach any police station or Cyber Cell under BNSS Section 173 to register a Zero FIR (mandatory for cognizable offences; police cannot decline on territorial grounds) and request intermediary takedown under IT Rules 2021.',
            timeline: 'Within 48 - 72 Hours',
            urgency: 'within_7_days',
            authorityName: 'District Cyber Police Station / Women Police Station',
            authorityUrl: 'https://cybercrime.gov.in',
            evidenceRequired: ['NCRP Acknowledgement', 'BSA Sec 63 Digital Certificate', 'Printed URL log'],
            tips: ['Women victims are constitutionally and statutorily entitled to record statements before a woman officer in privacy.']
          }
        ];

      case 'cheque_bounce_financial':
        return [
          {
            id: 'step_1',
            stepNumber: 1,
            title: 'Obtain Original Bank Return Memo with Insufficiency Reason',
            description:
              'Collect the original dishonored cheque along with the official Bank Cheque Return Memo stating "Funds Insufficient" or "Account Closed". The statutory 30-day notice clock begins on the date you receive this memo.',
            timeline: 'Within 3 days of bounce',
            urgency: 'immediate',
            authorityName: 'Your Presenting Bank Branch',
            evidenceRequired: ['Original Cheque', 'Bank Return Memo', 'Invoice / Agreement proving legally enforceable debt'],
            tips: ['Do not overwrite, staple over barcodes, or mark anything on the original return memo.']
          },
          {
            id: 'step_2',
            stepNumber: 2,
            title: 'Send Mandatory 15-Day Statutory Legal Demand Notice',
            description:
              'Issue a formal demand notice under Section 138(b) of the Negotiable Instruments Act strictly within 30 days of receiving the memo, giving the drawer 15 clear days from delivery to pay.',
            timeline: 'Strictly Within 30 Days of Return Memo',
            urgency: 'within_7_days',
            authorityName: 'Drawer / Defaulter via Speed Post / RPAD',
            evidenceRequired: ['Section 138 Notice', 'Speed Post / RPAD Receipt', 'Consignment Delivery Tracking Report'],
            tips: ['If payment is not made within 15 days of notice delivery, the criminal cause of action arises on the 16th day.']
          },
          {
            id: 'step_3',
            stepNumber: 3,
            title: 'File Criminal Complaint before Judicial Magistrate (Within 30 Days)',
            description:
              'File a private criminal complaint under Section 138 NI Act before the Judicial Magistrate First Class / Metropolitan Magistrate court having jurisdiction where your collecting bank branch is situated.',
            timeline: 'Within 30 days of expiry of 15-day notice window',
            urgency: 'within_30_days',
            authorityName: 'Judicial Magistrate First Class (JMFC) Court',
            authorityUrl: 'https://services.ecourts.gov.in',
            evidenceRequired: ['Court Complaint', 'Affidavit of Evidence', 'Original Cheque & Memo', 'Served Notice & Tracking'],
            tips: ['Under Section 143A NI Act, apply for interim compensation of up to 20% of the cheque amount during trial.']
          }
        ];

      case 'employment_workplace':
        if (query.includes('posh') || query.includes('sexual') || query.includes('harass')) {
          return [
            {
              id: 'step_1',
              stepNumber: 1,
              title: 'Document Incidents & Preserve Workplace Messages',
              description:
                'Compile dates, locations, witness names, emails, and chat screenshots proving hostile work environment or quid pro quo harassment under the POSH Act, 2013.',
              timeline: 'Day 1 - 3',
              urgency: 'immediate',
              authorityName: 'Digital & Documentary Record',
              evidenceRequired: ['Dated incident log', 'Emails / Teams / WhatsApp chats', 'Witness details'],
              tips: ['Write down the chronological timeline while details are fresh.']
            },
            {
              id: 'step_2',
              stepNumber: 2,
              title: 'Submit Written Complaint to Internal Committee (IC) / Local Committee (LC)',
              description:
                'File 6 copies of your written complaint with supporting documents before your employer Internal Committee (or District Local Committee if organization has <10 staff or complaint is against employer) within 3 months of the last incident.',
              timeline: 'Within 3 Months of Last Incident',
              urgency: 'within_7_days',
              authorityName: 'Internal Complaints Committee (IC) / SHe-Box Portal',
              authorityUrl: 'https://shebox.wcd.gov.in',
              evidenceRequired: ['Signed POSH Complaint', 'Supporting exhibits', 'Witness list'],
              tips: ['You may request interim transfer or paid leave protection during the 90-day inquiry under Section 12.']
            },
            {
              id: 'step_3',
              stepNumber: 3,
              title: 'Escalate via SHe-Box Portal or Police Under BNS Section 79',
              description:
                'Log the grievance on WCD SHe-Box for centralized monitoring, and if assault/stalking occurred, file a cognizable complaint under BNS Sections 78/79 and BNSS Section 173.',
              timeline: 'Within 90-Day Inquiry / Immediate if Unsafe',
              urgency: 'within_30_days',
              authorityName: 'Ministry of WCD SHe-Box / District Police',
              authorityUrl: 'https://shebox.wcd.gov.in',
              evidenceRequired: ['IC Receipt Acknowledgement', 'SHe-Box Ticket', 'Medical/Police record if applicable'],
              tips: ['Employer failure to constitute an IC attracts a fine up to ₹50,000 and license cancellation risks.']
            }
          ];
        }
        return [
          {
            id: 'step_1',
            stepNumber: 1,
            title: 'Compile Employment Contract, Payslips & Relieving Records',
            description:
              'Gather offer letter, salary slips, bank statements showing past credits, attendance logs, resignation acceptance email, and HR chats acknowledging pending dues.',
            timeline: 'Day 1 - 3',
            urgency: 'within_7_days',
            authorityName: 'HR & Payroll Evidence File',
            evidenceRequired: ['Appointment Letter', 'Last 6 months Payslips & Bank Statement', 'Resignation & Notice Confirmation'],
            tips: ['Export official work emails before IT access is revoked, keeping personal copies only of your own HR/salary terms.']
          },
          {
            id: 'step_2',
            stepNumber: 2,
            title: 'Serve Formal 15-Day Demand Notice for Full & Final Settlement',
            description:
              'Send a formal Legal Notice via RPAD and official HR email demanding unpaid salary, gratuity/leave encashment, and experience certificate under the Code on Wages, 2019 (Secs 15 & 17).',
            timeline: 'Day 4 - 10',
            urgency: 'within_7_days',
            authorityName: 'Employer Legal / HR Director',
            evidenceRequired: ['Legal Demand Notice', 'RPAD Tracking Proof', 'Pending Dues Calculation Sheet'],
            tips: ['Cite EPFO UAN passbook if employer deducted PF without depositing it (criminal breach of trust under BNS Sec 316).']
          },
          {
            id: 'step_3',
            stepNumber: 3,
            title: 'File Claim on Samadhan Portal (Labour Commissioner) or Civil Court',
            description:
              'Register an online wage recovery / industrial dispute claim via the Ministry of Labour Samadhan portal or approach the Regional Labour Commissioner / Civil Summary Suit.',
            timeline: 'After 15 Days of Notice',
            urgency: 'within_30_days',
            authorityName: 'Labour Commissioner (Samadhan Portal) / Labour Court',
            authorityUrl: 'https://samadhan.labour.gov.in',
            evidenceRequired: ['Served Demand Notice', 'Appointment Letter', 'Bank Statement'],
            tips: ['Under Code on Wages, timely payment on exit is mandatory; arbitrary deductions are unlawful.']
          }
        ];

      case 'motor_accident_insurance':
        return [
          {
            id: 'step_1',
            stepNumber: 1,
            title: 'Secure Zero FIR / GD Entry, Medico-Legal Case (MLC) & Scene Photos',
            description:
              'Ensure immediate hospital MLC documentation and register FIR / Zero FIR under BNSS Section 173 & BNS Sections 106/281 at the nearest police station. Photograph vehicle registration plates and damage.',
            timeline: 'Immediately (Within 24 Hours)',
            urgency: 'immediate',
            authorityName: 'Nearest Police Station & Emergency Hospital',
            authorityUrl: 'https://parivahan.gov.in',
            evidenceRequired: ['FIR / Zero FIR Copy', 'Hospital MLC & Discharge Summary', 'Policy Copy & RC/DL'],
            tips: ['Request the Investigating Officer to submit the Detailed Accident Report (DAR) promptly to MACT.']
          },
          {
            id: 'step_2',
            stepNumber: 2,
            title: 'Intimate Insurer Written Claim / Bima Bharosa Portal Within 30 Days',
            description:
              'If an insurer repudiated a health or motor policy claim, submit a formal representation to the Insurer Grievance Redressal Officer (GRO) with hospital bills and treating doctor certificate.',
            timeline: 'Within 7 - 15 Days',
            urgency: 'within_7_days',
            authorityName: 'Insurer GRO / IRDAI Bima Bharosa Portal',
            authorityUrl: 'https://bimabharosa.irdai.gov.in',
            evidenceRequired: ['Policy Document', 'Repudiation Letter', 'Medical Bills & Doctor Certificate'],
            tips: ['IRDAI mandates GRO response within 15 days; unresolved disputes qualify directly for Insurance Ombudsman.']
          },
          {
            id: 'step_3',
            stepNumber: 3,
            title: 'File MACT Compensation Claim (Sec 166) or Insurance Ombudsman Petition',
            description:
              'File a compensation petition before the Motor Accidents Claims Tribunal (Sec 166 MV Act, within 6 months) or District Consumer Commission / Insurance Ombudsman (for claim rejection).',
            timeline: 'Within 6 Months (MACT) / 1 Year (Ombudsman)',
            urgency: 'within_30_days',
            authorityName: 'Motor Accidents Claims Tribunal (MACT) / Council for Insurance Ombudsman',
            authorityUrl: 'https://www.cioins.co.in',
            evidenceRequired: ['FIR & Charge Sheet', 'Medical Vouchers & Disability Certificate', 'Income Proof'],
            tips: ['For untraceable Hit-and-Run vehicles, apply for statutory Solatium Fund relief via the District Claims Enquiry Officer under MV Act Sec 161.']
          }
        ];

      default:
        return [
          {
            id: 'step_1',
            stepNumber: 1,
            title: 'Preserve Chronological Records & Digital Metadata (BSA Sec 63)',
            description:
              'Create a factual timeline preserving all agreements, receipts, postal acknowledgements, photos, and unedited electronic communications.',
            timeline: 'Immediate',
            urgency: 'within_7_days',
            authorityName: 'Evidence Organization',
            evidenceRequired: ['Written contracts/receipts', 'Timestamped screenshots', 'Payment trail'],
            tips: ['Back up digital evidence without cropping metadata or timestamps for BSA Section 63 admissibility.']
          },
          {
            id: 'step_2',
            stepNumber: 2,
            title: 'Issue Formal 15-Day Statutory Notice / RTI / Grievance Escalation',
            description:
              'Serve a formal demand notice via RPAD giving 15 days for amicable redressal, or file an RTI (Sec 6 RTI Act) / Data Principal grievance (DPDP Sec 11-13) if dealing with an authority or platform.',
            timeline: 'Within 7 - 10 Days',
            urgency: 'within_7_days',
            authorityName: 'Opposite Party / Public Information Officer',
            evidenceRequired: ['Legal Notice Draft / RTI Form', 'RPAD Postal Receipt'],
            tips: ['Clearly cite exact statutory provisions and attach copies of supporting receipts.']
          },
          {
            id: 'step_3',
            stepNumber: 3,
            title: 'File Zero FIR (BNSS 173), Civil Suit, or Invoke NALSA Free Legal Aid',
            description:
              'If cognizable offence occurred, file a Zero FIR at any police station under BNSS Section 173. Otherwise approach the competent civil court, High Court (Art. 226 writ), or NALSA 15100 for free advocate representation.',
            timeline: 'Within Limitation Period',
            urgency: 'within_30_days',
            authorityName: 'District Court / NALSA Tele-Law (15100)',
            authorityUrl: 'https://nalsa.gov.in',
            evidenceRequired: ['Petition / FIR Draft', 'Served Notice Proof', 'Evidence Dossier'],
            tips: ['Women, SC/ST citizens, seniors, and eligible income groups receive free state-funded counsel under Constitutional Article 39A.']
          }
        ];
    }
  }

  private static getAuthoritiesForCategory(category: LegalCategory): LegalAuthorityContact[] {
    switch (category) {
      case 'online_financial_fraud':
        return [
          {
            name: 'National Cyber Crime Reporting Portal (MHA)',
            type: 'cyber_cell',
            phone: OFFICIAL_HELPLINES.CYBER_FRAUD.number,
            portalUrl: OFFICIAL_HELPLINES.CYBER_FRAUD.portal,
            description: 'Nodal authority for financial cyber frauds, real-time account freeze, and investigation.',
            procedure: 'Dial 1930 within Golden Hour or log in via OTP on cybercrime.gov.in with full UTR transaction trail.'
          },
          {
            name: 'RBI Integrated Ombudsman Scheme',
            type: 'consumer_forum',
            phone: '14448',
            portalUrl: 'https://cms.rbi.org.in',
            description: 'Statutory ombudsman for deficiency in banking/UPI services and zero-liability reimbursements.',
            procedure: 'File online complaint with bank grievance ticket number after 30 days or unsatisfactory reply.'
          }
        ];

      case 'property_landlord_dispute':
        return [
          {
            name: 'State Real Estate Regulatory Authority (RERA) / Rent Authority',
            type: 'rera',
            portalUrl: 'https://mohua.gov.in',
            description: 'Statutory authority adjudicating tenancy deposits, illegal eviction, and builder possession delays.',
            procedure: 'File online RERA Sec 31 complaint or Rent Authority application with agreement and payment proofs.'
          },
          {
            name: 'District Consumer Disputes Redressal Commission',
            type: 'consumer_forum',
            portalUrl: 'https://edaakhil.nic.in',
            description: 'Jurisdiction over housing/real-estate service deficiencies and unfair trade practices.',
            procedure: 'Register online on e-Daakhil with served RPAD legal notice delivery confirmation.'
          }
        ];

      case 'consumer_deficiency':
        return [
          {
            name: 'National Consumer Helpline (NCH - DoCA)',
            type: 'consumer_forum',
            phone: OFFICIAL_HELPLINES.CONSUMER.number,
            portalUrl: 'https://consumerhelpline.gov.in',
            description: 'Government conciliation portal for pre-litigation dispute resolution with brands and marketplaces.',
            procedure: 'Call 1915 or register on consumerhelpline.gov.in with tax invoice and support ticket IDs.'
          },
          {
            name: 'e-Daakhil / e-Jagriti Consumer Court Portal',
            type: 'consumer_forum',
            portalUrl: OFFICIAL_HELPLINES.CONSUMER.portal,
            description: 'Online platform for filing formal complaints in District, State, and National commissions.',
            procedure: 'Verify identity, upload indexed petition PDF, and file within your residential jurisdiction (CPA Sec 34).'
          }
        ];

      case 'cyber_stalking_harassment':
        return [
          {
            name: 'National Cyber Crime Reporting Portal (Women & Cyber Safety)',
            type: 'cyber_cell',
            phone: OFFICIAL_HELPLINES.CYBER_FRAUD.number,
            portalUrl: OFFICIAL_HELPLINES.CYBER_FRAUD.portal,
            description: 'Dedicated MHA portal for cyberstalking, morphing, non-consensual sharing, and online extortion.',
            procedure: 'Submit handle URLs, timestamps, and screenshots on cybercrime.gov.in or visit Cyber Police Station.'
          },
          {
            name: 'Women Helpline & National Commission for Women (NCW)',
            type: 'police',
            phone: OFFICIAL_HELPLINES.WOMEN_SAFETY.number,
            portalUrl: 'https://ncwapps.nic.in',
            description: '24x7 emergency dispatch and statutory intervention for harassment and digital abuse.',
            procedure: 'Call 181 (or 112 for immediate dispatch) and register detailed complaint on NCW portal.'
          }
        ];

      case 'cheque_bounce_financial':
        return [
          {
            name: 'e-Courts Judicial Magistrate First Class (JMFC) Portal',
            type: 'legal_aid',
            portalUrl: 'https://services.ecourts.gov.in',
            description: 'Competent criminal court under Section 142 NI Act where the payee collects the cheque.',
            procedure: 'File private complaint under Sec 138 NI Act within 30 days after expiry of the 15-day notice period.'
          },
          {
            name: 'National Legal Services Authority (NALSA / Lok Adalat)',
            type: 'legal_aid',
            phone: OFFICIAL_HELPLINES.LEGAL_AID.number,
            portalUrl: OFFICIAL_HELPLINES.LEGAL_AID.portal,
            description: 'Pre-litigation Lok Adalat mediation and free legal representation for eligible citizens.',
            procedure: 'Call 15100 or apply via nalsa.gov.in for free pre-litigation conciliation or court counsel.'
          }
        ];

      case 'employment_workplace':
        return [
          {
            name: 'Samadhan Portal — Ministry of Labour & Employment',
            type: 'legal_aid',
            portalUrl: 'https://samadhan.labour.gov.in',
            description: 'Official conciliation and wage dispute resolution portal before the Labour Commissioner.',
            procedure: 'Log in via UMANG/e-Shram credentials to submit unpaid wage, F&F settlement, or termination disputes.'
          },
          {
            name: 'SHe-Box Portal (Sexual Harassment Electronic Box - WCD)',
            type: 'police',
            phone: OFFICIAL_HELPLINES.WOMEN_SAFETY.number,
            portalUrl: 'https://shebox.wcd.gov.in',
            description: 'Centralized repository and escalation portal for POSH Act, 2013 complaints.',
            procedure: 'Submit complaint online for automatic routing to Internal or District Local Complaints Committee.'
          }
        ];

      case 'motor_accident_insurance':
        return [
          {
            name: 'IRDAI Bima Bharosa & Insurance Ombudsman',
            type: 'consumer_forum',
            phone: '155255',
            portalUrl: 'https://bimabharosa.irdai.gov.in',
            description: 'Statutory regulator and Ombudsman for unjustified health, life, or motor insurance claim rejections.',
            procedure: 'Escalate to insurer GRO first; if unresolved after 15-30 days, file with Insurance Ombudsman at cioins.co.in.'
          },
          {
            name: 'District Police / Motor Accidents Claims Tribunal (MACT)',
            type: 'police',
            phone: OFFICIAL_HELPLINES.EMERGENCY.number,
            portalUrl: 'https://services.ecourts.gov.in',
            description: 'Emergency Zero FIR registration and MACT statutory compensation adjudication.',
            procedure: 'Register Zero FIR under BNSS Sec 173 immediately and file MACT claim petition under Sec 166 MV Act.'
          }
        ];

      default:
        return [
          {
            name: 'National Legal Services Authority (NALSA)',
            type: 'legal_aid',
            phone: OFFICIAL_HELPLINES.LEGAL_AID.number,
            portalUrl: OFFICIAL_HELPLINES.LEGAL_AID.portal,
            description: 'Constitutional free legal aid body under Article 39A offering empanelled advocates.',
            procedure: 'Call 15100 or visit the District Legal Services Authority (DLSA) at your District Court complex.'
          },
          {
            name: 'National Emergency Police & Zero FIR Helpline',
            type: 'police',
            phone: OFFICIAL_HELPLINES.EMERGENCY.number,
            portalUrl: OFFICIAL_HELPLINES.EMERGENCY.portal,
            description: 'Immediate police intervention and BNSS Section 173 Zero FIR registration.',
            procedure: 'Dial 112 in emergencies or submit an electronic e-FIR signed within 3 days under BNSS 173(1)(ii).'
          }
        ];
    }
  }

  private static getPrecedentsForCategory(category: LegalCategory): PrecedentSummary[] {
    switch (category) {
      case 'property_landlord_dispute':
        return [
          {
            caseTitle: 'Suresh Kumar v. State of Karnataka & Anr.',
            citation: '2022 SCC OnLine Kar 1420',
            court: 'High Court of Karnataka',
            year: 2022,
            keyTakeaway:
              'Arbitrary withholding of security deposit after tenant delivers vacant possession constitutes criminal breach of trust under law.',
            ratioDecidendi:
              'Security deposit is held in fiduciary capacity solely to indemnify proven physical damage; landlord cannot withhold without itemized assessment.'
          },
          {
            caseTitle: 'R. K. Sharma v. Modern Properties Ltd.',
            citation: '(2019) CPJ 284 (NC)',
            court: 'National Consumer Disputes Redressal Commission',
            year: 2019,
            keyTakeaway:
              'Landlord/builder ordered to refund withheld deposit with interest and compensation for deficiency of service.',
            ratioDecidendi:
              'Failure to refund deposit or handover possession within agreed contract window invites compensatory interest.'
          }
        ];

      case 'online_financial_fraud':
        return [
          {
            caseTitle: 'Punjab National Bank v. Leader Valves Ltd.',
            citation: '2020 SCC OnLine NCDRC 188',
            court: 'National Consumer Commission',
            year: 2020,
            keyTakeaway:
              'Bank is liable to reimburse unauthorized electronic transfers when the customer reports promptly under RBI Zero Liability guidelines.',
            ratioDecidendi:
              'Banks owe strict systemic security duty in electronic transfers; prompt 1930/bank intimation protects the account holder.'
          },
          {
            caseTitle: 'Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal',
            citation: '(2020) 7 SCC 1',
            court: 'Supreme Court of India',
            year: 2020,
            keyTakeaway:
              'Electronic records (UPI logs, SMS, call records) require a valid statutory digital certificate (now BSA Section 63) for trial admissibility.',
            ratioDecidendi:
              'Secondary digital evidence is admissible only when certified by the device custodian or forensic expert.'
          }
        ];

      case 'consumer_deficiency':
        return [
          {
            caseTitle: 'Amazon Seller Services Pvt. Ltd. v. Gopal Sharma',
            citation: '2021 SCC OnLine NCDRC 45',
            court: 'National Consumer Disputes Redressal Commission',
            year: 2021,
            keyTakeaway:
              'E-commerce marketplace cannot evade consumer liability where defective products delivered through its platform are not refunded.',
            ratioDecidendi:
              'Intermediaries facilitating financial checkout and fulfillment share consumer accountability for deficient delivery.'
          }
        ];

      case 'cyber_stalking_harassment':
        return [
          {
            caseTitle: 'Justice K.S. Puttaswamy (Retd.) v. Union of India',
            citation: '(2017) 10 SCC 1',
            court: 'Supreme Court of India (9-Judge Constitution Bench)',
            year: 2017,
            keyTakeaway:
              'Right to Privacy and bodily/informational autonomy are inalienable parts of Fundamental Right to Life under Article 21.',
            ratioDecidendi:
              'Unauthorized capture, publication, or surveillance violating personal dignity triggers strict constitutional and statutory protection.'
          },
          {
            caseTitle: 'Lalita Kumari v. Government of Uttar Pradesh',
            citation: '(2014) 2 SCC 1',
            court: 'Supreme Court of India (Constitution Bench)',
            year: 2014,
            keyTakeaway:
              'Registration of FIR is mandatory if information discloses commission of a cognizable offence — police cannot refuse Zero FIR.',
            ratioDecidendi:
              'Codified in BNSS Section 173, station officers must record cognizable offences promptly without preliminary evasion.'
          }
        ];

      case 'cheque_bounce_financial':
        return [
          {
            caseTitle: 'Kishan Rao v. Shankargouda',
            citation: '(2018) 8 SCC 165',
            court: 'Supreme Court of India',
            year: 2018,
            keyTakeaway:
              'Statutory presumption under Section 139 NI Act operates mandatorily in favour of the holder of a dishonored cheque.',
            ratioDecidendi:
              'Once the drawer signature is admitted, the evidentiary burden shifts onto the accused to disprove a legally enforceable debt.'
          }
        ];

      case 'employment_workplace':
        return [
          {
            caseTitle: 'Vishaka & Ors. v. State of Rajasthan',
            citation: '(1997) 6 SCC 241',
            court: 'Supreme Court of India',
            year: 1997,
            keyTakeaway:
              'Safe, harassment-free workplace is part of Fundamental Rights under Articles 14, 15, 19(1)(g) and 21, codified into the POSH Act, 2013.',
            ratioDecidendi:
              'Every employer is legally bound to constitute redressal mechanisms and ensure dignified working conditions and timely wages.'
          }
        ];

      case 'motor_accident_insurance':
        return [
          {
            caseTitle: 'National Insurance Co. Ltd. v. Pranay Sethi',
            citation: '(2017) 16 SCC 680',
            court: 'Supreme Court of India (Constitution Bench)',
            year: 2017,
            keyTakeaway:
              'Standardized MACT compensation multipliers including loss of future prospects, medical costs, and consortium.',
            ratioDecidendi:
              'MACT tribunals must compute "just compensation" uniformly under MV Act Section 166 factoring future earning growth.'
          }
        ];

      default:
        return [
          {
            caseTitle: 'Hussainara Khatoon v. Home Secretary, State of Bihar',
            citation: '(1980) 1 SCC 81',
            court: 'Supreme Court of India',
            year: 1980,
            keyTakeaway:
              'Speedy trial and free legal aid are inalienable fundamental rights under Article 21 and Article 39A of the Constitution.',
            ratioDecidendi:
              'The State holds a constitutional mandate to ensure equal, affordable, and timely access to justice for every citizen.'
          }
        ];
    }
  }

  private static getLimitationPeriod(category: LegalCategory): string {
    switch (category) {
      case 'cheque_bounce_financial':
        return 'Strictly 30 days from Bank Return Memo for Notice; 30 days post 15-day notice expiry for JMFC Complaint.';
      case 'online_financial_fraud':
        return 'Immediate Golden Hour (1930 Freeze) & within 3 working days for RBI Zero Customer Liability protection.';
      case 'consumer_deficiency':
        return '2 Years from date of cause of action under Section 69 of the Consumer Protection Act, 2019.';
      case 'cyber_stalking_harassment':
        return 'Immediate Zero FIR (BNSS 173); no limitation bar blocks urgent cognizable cyber protection complaints.';
      case 'employment_workplace':
        return 'POSH IC complaint within 3 months of incident (extendable by 3 months); Wage claims typically 3 years.';
      case 'motor_accident_insurance':
        return 'MACT petition under Section 166(3) MV Act within 6 months of accident; Insurance Ombudsman within 1 year of GRO rejection.';
      case 'property_landlord_dispute':
        return '3 Years under Limitation Act, 1963 for recovery (serve 15-day formal demand notice immediately).';
      default:
        return '3 Years for civil recovery under Limitation Act, 1963; prompt Zero FIR under BNSS 173 for cognizable wrongs.';
    }
  }

  private static getStatutoryNoticeTimeframe(category: LegalCategory): string {
    switch (category) {
      case 'cheque_bounce_financial':
        return '15 Clear Days Statutory Demand Notice under Section 138(b) Negotiable Instruments Act.';
      case 'property_landlord_dispute':
        return '15 Days Final Demand Notice under BNS Sections 316/318, RERA & State Tenancy Laws.';
      case 'consumer_deficiency':
        return '15 Days Pre-Litigation Notice under Section 35 of Consumer Protection Act, 2019.';
      case 'cyber_stalking_harassment':
        return 'Immediate Cybercrime 1930 / BNSS 173 Zero FIR + 24–72 Hr Intermediary Takedown under IT Rules.';
      case 'employment_workplace':
        return '15 Days Full & Final Dues Notice (Code on Wages) / 90-Day Inquiry under POSH Act.';
      case 'motor_accident_insurance':
        return 'Immediate Zero FIR / Insurer Intimation + 15-Day GRO Representation Window (IRDAI).';
      default:
        return '15 Days Formal Statutory Demand Notice prior to initiating legal proceedings.';
    }
  }

  private static generateExecutiveSummary(category: LegalCategory, queryLower: string): string {
    switch (category) {
      case 'property_landlord_dispute':
        return queryLower.includes('rera') || queryLower.includes('builder')
          ? 'Real-estate promoter delay / flat possession dispute. Prima facie actionable under RERA Act, 2016 Sections 18 & 31 and BNS Sections 316 & 318 for 100% refund or delay interest.'
          : 'Landlord-tenant dispute involving unlawful withholding of tenancy security deposit or illegal interference. Actionable under BNS 2023 Section 316 (Criminal Breach of Trust), Section 318 (Cheating), and State Tenancy / Consumer laws.';
      case 'online_financial_fraud':
        return 'Unauthorized electronic fund siphoning / cyber impersonation fraud. Actionable under Section 66D of the IT Act, 2000 and Section 318(4) of BNS 2023. Immediate 1930 Golden Hour lien report & BNSS 173 Zero FIR advised.';
      case 'consumer_deficiency':
        return 'Consumer dispute regarding defective goods, false return rejection, or warranty denial. Actionable under Sections 2(11), 34 & 35 of the Consumer Protection Act, 2019 via NCH 1915 and e-Daakhil.';
      case 'cyber_stalking_harassment':
        return 'Online stalking, intimidation, or non-consensual image misuse. Actionable under BNS 2023 Section 78, IT Act Sections 66E & 67, and BNSS Section 173 Zero FIR with Article 21 privacy protections.';
      case 'cheque_bounce_financial':
        return 'Dishonor of negotiable instrument for insufficiency of funds. Strictly governed by Section 138 of Negotiable Instruments Act, 1881 requiring 30-day statutory demand notice and 15-day cure window.';
      case 'employment_workplace':
        return queryLower.includes('posh') || queryLower.includes('harass')
          ? 'Workplace harassment grievance governed by the POSH Act, 2013 (Sections 9 & 11) requiring Internal/Local Complaints Committee inquiry within 90 days alongside BNS Section 79.'
          : 'Unpaid wages / Full & Final settlement or arbitrary termination dispute. Actionable under the Code on Wages, 2019 (Sections 15 & 17), BNS Section 316 (trust breach for deducted dues), and Samadhan Labour portal.';
      case 'motor_accident_insurance':
        return 'Motor accident compensation or arbitrary insurance claim repudiation. Actionable under Motor Vehicles Act Sections 166/161 (MACT), BNS Sections 106/281, and IRDAI Bima Bharosa / Insurance Ombudsman rules.';
      default:
        return 'Citizen legal grievance analyzed against Constitutional Fundamental Rights, Bharatiya Nyaya Sanhita (BNS 2023), BNSS 2023 procedural rights, BSA 2023 digital evidence rules, and relevant special acts.';
    }
  }

  public static generateNoticeDraft(category: LegalCategory, data: TriageFormData): LegalNoticeData {
    const today = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const amountText = data.disputeAmount?.trim()
      ? data.disputeAmount.trim()
      : 'the claimed sum';
    const cityText = data.stateOrCity?.trim() || '[City / State]';
    const incidentDateText = data.incidentDate?.trim() || 'the relevant date(s)';
    const evidenceNote = data.uploadedEvidenceName?.trim()
      ? `supported by attached documentary/digital record ("${data.uploadedEvidenceName.trim()}") certifiable under Section 63 of the Bharatiya Sakshya Adhiniyam (BSA), 2023.`
      : 'supported by contemporaneous transaction logs, messages, and records certifiable under Section 63 of the Bharatiya Sakshya Adhiniyam (BSA), 2023.';

    let subject = `FORMAL LEGAL DEMAND NOTICE FOR RESOLUTION OF DISPUTE (${cityText.toUpperCase()})`;
    let facts = [
      `That the Complainant (residing/operating in ${cityText}) and the Addressee entered into a lawful transaction/engagement on or prior to ${incidentDateText}.`,
      `That despite complete performance on the Complainant's part, on ${incidentDateText} the Addressee acted unlawfully as summarized: "${data.query.slice(0, 180)}..."`,
      `That the Complainant holds verifiable proof of the breach and financial exposure of ${amountText}, ${evidenceNote}`
    ];
    let demands = [
      `Resolve the grievance and remit/compensate ${amountText} within 15 (fifteen) clear days from receipt of this Notice.`,
      'Cease all unlawful withholding, threats, or unfair practices forthwith, failing which appropriate civil/criminal proceedings shall be initiated at your sole risk and cost.'
    ];

    if (category === 'property_landlord_dispute') {
      subject = `FINAL LEGAL NOTICE: DEMAND FOR REFUND OF ${amountText.toUpperCase()} & TENANCY / RERA RELIEF UNDER BNS SECTION 316 (${cityText.toUpperCase()})`;
      facts = [
        `That my client lawfully occupied/contracted regarding the scheduled premises in ${cityText} and strictly fulfilled all financial and handover obligations.`,
        `That on ${incidentDateText}, vacant possession was duly delivered without arrears, or contracted handover fell overdue without lawful justification.`,
        `That despite repeated follow-ups, you have dishonestly withheld ${amountText}, constituting Criminal Breach of Trust under Section 316 of BNS 2023 (read with Section 318 BNS / RERA Sec 18), ${evidenceNote}`
      ];
      demands = [
        `Immediately refund the full withheld sum of ${amountText} along with statutory/penal interest @ 18% per annum from ${incidentDateText}.`,
        'Pay ₹25,000 towards mental agony, harassment, and legal notice expenses incurred by my client.',
        'Take notice that failure to comply within 15 days will compel filing of criminal proceedings under BNS Sections 316 & 318 alongside Rent Authority / RERA / Consumer Commission petitions.'
      ];
    } else if (category === 'consumer_deficiency') {
      subject = `STATUTORY PRE-LITIGATION NOTICE UNDER SECTION 35 OF CONSUMER PROTECTION ACT, 2019 FOR DEFICIENCY OF SERVICE (${cityText.toUpperCase()})`;
      facts = [
        `That on ${incidentDateText}, the Complainant in ${cityText} purchased the product/service valued at ${amountText} relying upon express quality and warranty representations.`,
        'That the product/service proved defective and was escalated well within the prescribed return/grievance window.',
        `That arbitrary refusal of replacement or refund amounts to "Deficiency" under Section 2(11) and "Unfair Trade Practice" under CPA 2019, ${evidenceNote}`
      ];
      demands = [
        `Provide immediate replacement with a defect-free unit OR refund the full sum of ${amountText} within 15 days.`,
        'Pay ₹15,000 towards harassment, mental agony, and e-Daakhil pre-litigation costs.'
      ];
    } else if (category === 'cheque_bounce_financial') {
      subject = `STATUTORY DEMAND NOTICE UNDER SECTION 138(b) OF NEGOTIABLE INSTRUMENTS ACT, 1881 FOR DISHONORED CHEQUE (${amountText.toUpperCase()})`;
      facts = [
        `That towards discharge of legally enforceable debt/liability in ${cityText}, you issued a cheque amounting to ${amountText}.`,
        `That on presentation within validity, the cheque returned unpaid with Bank Return Memo dated ${incidentDateText} stating "Funds Insufficient" / dishonor.`,
        `That this statutory demand notice is strictly issued within 30 days of receiving the Bank Return Memo under Section 138(b) of the NI Act, ${evidenceNote}`
      ];
      demands = [
        `Pay the full dishonored cheque amount of ${amountText} within 15 (fifteen) clear days from receipt of this Notice.`,
        'Take notice that upon default after day 15, criminal prosecution under Sections 138, 141 & 143A NI Act (20% interim compensation + up to 2 years imprisonment/double fine) shall be instituted before the Judicial Magistrate.'
      ];
    } else if (category === 'employment_workplace') {
      subject = `LEGAL DEMAND NOTICE FOR UNPAID WAGES / FULL & FINAL DUES (${amountText.toUpperCase()}) UNDER CODE ON WAGES, 2019 (${cityText.toUpperCase()})`;
      facts = [
        `That the Complainant rendered bona fide services at your ${cityText} establishment and completed formal separation/duties on ${incidentDateText}.`,
        `That despite fulfilling notice obligations, salary/Full & Final settlement of ${amountText} and statutory relieving records remain unlawfully withheld.`,
        `That arbitrary non-payment violates Sections 15 & 17 of the Code on Wages, 2019 and amounts to breach of trust under BNS Section 316, ${evidenceNote}`
      ];
      demands = [
        `Release the full pending salary / settlement dues of ${amountText} with statutory EPF/TDS statements and Relieving Letter within 15 days.`,
        'Failing compliance, claims will be lodged on the Ministry of Labour Samadhan Portal and before the Labour Commissioner / Civil Court at your cost.'
      ];
    } else if (category === 'motor_accident_insurance') {
      subject = `GRIEVANCE & LEGAL DEMAND NOTICE FOR INSURANCE CLAIM / MACT LIABILITY (${amountText.toUpperCase()}) — ${cityText.toUpperCase()}`;
      facts = [
        `That on ${incidentDateText} in ${cityText}, the insured/victim suffered covered loss/injury leading to claim exposure of ${amountText}.`,
        'That all medical/accident records and FIR / policy particulars were duly furnished in good faith.',
        `That arbitrary repudiation or delay is contrary to IRDAI Policyholders' Protection norms and Section 166 of the Motor Vehicles Act, 1988, ${evidenceNote}`
      ];
      demands = [
        `Reconsider and disburse the legitimate claim/compensation of ${amountText} with applicable interest within 15 days.`,
        'Failing redressal, formal proceedings shall be initiated via IRDAI Bima Bharosa, the Insurance Ombudsman, Consumer Commission, and MACT.'
      ];
    } else if (category === 'cyber_stalking_harassment' || category === 'online_financial_fraud') {
      subject = `URGENT STATUTORY CEASE & DESIST / INTERMEDIARY PRESERVATION NOTICE (${cityText.toUpperCase()}) — BNS 2023 & IT ACT, 2000`;
      facts = [
        `That on or around ${incidentDateText} affecting the Complainant in ${cityText}, unlawful cyber fraud / digital harassment occurred causing loss/harm (${amountText}).`,
        'That the act discloses cognizable offences under BNS Sections 78/318(4) and IT Act Sections 66C, 66D, 66E & 67.',
        `That details have been logged for Cybercrime 1930 / BNSS Section 173 Zero FIR action, ${evidenceNote}`
      ];
      demands = [
        'Immediately cease all unauthorized communications, impersonation, or withholding of funds/content and preserve all server/device logs.',
        `Restitute ${amountText} and remove infringing/harassing material within 48 hours – 15 days, failing full criminal prosecution before the Cyber Crime Police Station.`
      ];
    }

    return {
      senderName: '[Your Full Name / Complainant]',
      senderAddress: `[Your Residential Address, ${cityText}]`,
      senderPhone: '[Your Phone / Email]',
      receiverName: '[Opposite Party / Landlord / Employer / Company Name]',
      receiverAddress: `[Opposite Party Registered Office / Address, ${cityText}]`,
      subject,
      facts,
      demands,
      statutoryNoticeDays: 15,
      draftedDate: today
    };
  }
}
