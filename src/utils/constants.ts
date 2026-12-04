import { LegalCategory, LegalSectionItem } from '../types/legal.types';

export const OFFICIAL_HELPLINES = {
  CYBER_FRAUD: {
    number: '1930',
    title: 'National Cyber Crime Helpline (Citizen Financial Fraud)',
    portal: 'https://cybercrime.gov.in',
    description: 'Golden hour reporting for freeze of siphoned funds in bank accounts & UPI.'
  },
  CONSUMER: {
    number: '1915',
    title: 'National Consumer Helpline (NCH)',
    portal: 'https://edaakhil.nic.in',
    description: 'For consumer deficiency, e-commerce refunds, warranty refusal.'
  },
  LEGAL_AID: {
    number: '15100',
    title: 'NALSA Tele-Law & Free Legal Services Authority',
    portal: 'https://nalsa.gov.in',
    description: 'Constitutional free legal aid under Article 39A for eligible citizens.'
  },
  EMERGENCY: {
    number: '112',
    title: 'National Emergency Response Support System (ERSS)',
    portal: 'https://112.gov.in',
    description: 'Immediate police, fire, or ambulance dispatch.'
  },
  WOMEN_SAFETY: {
    number: '181',
    title: 'Women in Distress Helpline',
    portal: 'https://wcd.nic.in',
    description: '24x7 support for harassment, stalking, and domestic safety.'
  }
};

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', region: 'Pan-India' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', region: 'North/Central India' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', region: 'Tamil Nadu' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', region: 'West Bengal' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', region: 'Andhra Pradesh & Telangana' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', region: 'Maharashtra' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', region: 'Gujarat' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', region: 'Karnataka' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', region: 'Kerala' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', region: 'Punjab' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', region: 'Odisha' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', region: 'Assam' }
] as const;

export const CATEGORY_METADATA: Record<LegalCategory, {
  title: string;
  iconName: string;
  badgeColor: string;
  bgLight: string;
  description: string;
  samplePrompt: string;
}> = {
  property_landlord_dispute: {
    title: 'Landlord & Tenant Disputes',
    iconName: 'Building',
    badgeColor: 'text-amber-800 bg-amber-50 border-amber-200',
    bgLight: 'bg-amber-50',
    description: 'Security deposit withholding, illegal eviction, arbitrary rent hikes, RERA delays.',
    samplePrompt: 'My landlord in Bengaluru is refusing to refund my security deposit of ₹75,000 even after I vacated 45 days ago with zero damages.'
  },
  online_financial_fraud: {
    title: 'Online UPI & Cyber Fraud',
    iconName: 'ShieldAlert',
    badgeColor: 'text-red-700 bg-red-50 border-red-200',
    bgLight: 'bg-red-50',
    description: 'QR code scam, fake customer care, unauthorized debit, phishing, APK fraud.',
    samplePrompt: 'I received a call pretending to be electricity board staff. They made me scan a QR code to avoid power disconnection, and ₹35,000 was debited from my SBI account via UPI.'
  },
  consumer_deficiency: {
    title: 'Consumer & E-Commerce Disputes',
    iconName: 'ShoppingBag',
    badgeColor: 'text-blue-700 bg-blue-50 border-blue-200',
    bgLight: 'bg-blue-50',
    description: 'Defective electronics, refund rejection, flight cancellation denial, deceptive ads.',
    samplePrompt: 'Ordered a laptop worth ₹62,000 from an online platform. Received a duplicate box with a broken screen. The customer support refused replacement stating 7 days passed.'
  },
  cyber_stalking_harassment: {
    title: 'Cyberstalking & Digital Harassment',
    iconName: 'EyeOff',
    badgeColor: 'text-purple-700 bg-purple-50 border-purple-200',
    bgLight: 'bg-purple-50',
    description: 'Morphing photos, unsolicited messages, doxxing, non-consensual image sharing.',
    samplePrompt: 'An unknown person created fake Instagram and WhatsApp profiles using my contact number and pictures, sending threatening messages and demanding money.'
  },
  cheque_bounce_financial: {
    title: 'Cheque Bounce & Debt Recovery',
    iconName: 'CreditCard',
    badgeColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    bgLight: 'bg-emerald-50',
    description: 'Section 138 NI Act dishonor of cheque, unpaid freelance invoices, promissory note default.',
    samplePrompt: 'Client issued a cheque of ₹1,20,000 against completed freelance design work. The cheque bounced with remark "Funds Insufficient". Notice period is about to lapse.'
  },
  employment_workplace: {
    title: 'Workplace & Salary Issues',
    iconName: 'Briefcase',
    badgeColor: 'text-indigo-700 bg-indigo-50 border-indigo-200',
    bgLight: 'bg-indigo-50',
    description: 'Unpaid wages, full & final settlement delay, abrupt termination, POSH harassment, PF withholding.',
    samplePrompt: 'My previous employer has withheld 2 months of pending salary (₹90,000) and experience certificate after I served my full 30 days notice period.'
  },
  motor_accident_insurance: {
    title: 'Motor Accident & Insurance Claims',
    iconName: 'Car',
    badgeColor: 'text-cyan-700 bg-cyan-50 border-cyan-200',
    bgLight: 'bg-cyan-50',
    description: 'MACT claims, vehicle damage/health claim repudiation by insurer, hit and run compensation.',
    samplePrompt: 'My health insurance claim of ₹1,40,000 for emergency surgery was rejected citing non-disclosure of existing minor allergy, which is completely unjustified.'
  },
  general_civil_criminal: {
    title: 'General Civil / Criminal Infringement',
    iconName: 'Scale',
    badgeColor: 'text-gray-700 bg-gray-100 border-gray-300',
    bgLight: 'bg-gray-50',
    description: 'Criminal intimidation, extortion, trespass, mischief, defamation, RTI / citizen rights.',
    samplePrompt: 'Neighbor has built a temporary construction blocking my legal driveway access and verbally abused my family with threats of violence when questioned.'
  }
};

export const STATUTE_KNOWLEDGE_BASE: Record<string, LegalSectionItem> = {
  // ---------------- BNS 2023 (Substantive Criminal Law) ----------------
  BNS_318_CHEATING: {
    id: 'bns_318',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Section 318 (1)–(4)',
    oldIpcSection: 'IPC Sections 415, 417, 418 & 420 (Cheating)',
    title: 'Cheating & Dishonestly Inducing Delivery of Property',
    description: 'Consolidates cheating offences: dishonestly deceiving any person to deliver property/money or execute valuable securities, with enhanced punishment up to 7 years under Section 318(4) when cheating causes wrongful loss via deception.',
    keyElements: [
      'Fraudulent or dishonest deception at the very inception of the transaction',
      'Inducing the victim to deliver money, goods, or digital transfer',
      'Resulting wrongful gain to deceiver or wrongful loss to victim'
    ],
    relevanceScore: 0.97,
    punishment: 'Imprisonment up to 3–7 years and fine (Sec 318(4): up to 7 yrs + fine)',
    cognizable: true,
    bailable: false,
    compoundable: true
  },
  BNS_316_BREACH_OF_TRUST: {
    id: 'bns_316',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Section 316 (1)–(5)',
    oldIpcSection: 'IPC Sections 405, 406, 407, 408 & 409 (Criminal Breach of Trust)',
    title: 'Criminal Breach of Trust',
    description: 'Dishonest misappropriation, conversion, or retention of property/money entrusted to someone (such as tenancy security deposits, escrow amounts, or client funds) in violation of a legal contract.',
    keyElements: [
      'Lawful entrustment or dominion over property/security deposit',
      'Dishonest misappropriation or conversion to own use',
      'Refusal to return property despite fulfillment of contractual terms'
    ],
    relevanceScore: 0.95,
    punishment: 'Imprisonment up to 5 years, or fine, or both (Sec 316(2))',
    cognizable: true,
    bailable: false,
    compoundable: true
  },
  BNS_303_THEFT: {
    id: 'bns_303',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Section 303',
    oldIpcSection: 'IPC Sections 378 & 379 (Theft)',
    title: 'Theft of Movable Property',
    description: 'Dishonestly intending to take any movable property out of the possession of any person without their consent (first-time theft under ₹5,000 introduces community service as a punishment option).',
    keyElements: [
      'Dishonest intention to take movable property',
      'Movement of property out of lawful possession without consent'
    ],
    relevanceScore: 0.92,
    punishment: 'Imprisonment up to 3 years, or fine, or both (Community service option for minor first offence)',
    cognizable: true,
    bailable: false,
    compoundable: true
  },
  BNS_308_EXTORTION: {
    id: 'bns_308',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Section 308',
    oldIpcSection: 'IPC Sections 383 – 389 (Extortion)',
    title: 'Extortion & Digital Blackmail',
    description: 'Intentionally putting any person in fear of any injury to that person or another (including reputation/morphed photos) and dishonestly inducing them to deliver money or property.',
    keyElements: [
      'Putting victim in fear of physical, financial, or reputational injury',
      'Dishonest inducement to pay ransom, money, or sign valuable security'
    ],
    relevanceScore: 0.94,
    punishment: 'Imprisonment up to 7 years, or fine, or both',
    cognizable: true,
    bailable: false,
    compoundable: false
  },
  BNS_324_MISCHIEF: {
    id: 'bns_324',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Section 324',
    oldIpcSection: 'IPC Sections 425, 426 & 427 (Mischief)',
    title: 'Mischief & Wrongful Property Damage',
    description: 'With intent to cause wrongful loss or damage to the public or any person, causing destruction or diminution in value of any property (including electronic records or vehicles).',
    keyElements: [
      'Intent or knowledge of causing wrongful loss or damage',
      'Destruction or alteration reducing utility or value of property'
    ],
    relevanceScore: 0.87,
    punishment: 'Imprisonment up to 6 months to 5 years depending on damage value (> ₹20,000 / ₹1,00,000)',
    cognizable: false,
    bailable: true,
    compoundable: true
  },
  BNS_329_TRESPASS: {
    id: 'bns_329',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Section 329',
    oldIpcSection: 'IPC Sections 441, 447 & 448 (Criminal & House Trespass)',
    title: 'Criminal Trespass & House-Trespass',
    description: 'Entering into or unlawfully remaining upon property in the possession of another with intent to commit an offence, intimidate, insult, or annoy the occupant (covers illegal forcible eviction/entry).',
    keyElements: [
      'Unlawful entry or unlawful continuation inside another’s property/driveway',
      'Intent to intimidate, insult, annoy, or commit an offence'
    ],
    relevanceScore: 0.90,
    punishment: 'Up to 3 months / ₹5,000 fine (Criminal Trespass); up to 1 year (House-Trespass)',
    cognizable: true,
    bailable: true,
    compoundable: true
  },
  BNS_351_INTIMIDATION: {
    id: 'bns_351',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Section 351 (1)–(4)',
    oldIpcSection: 'IPC Sections 503, 506 & 507 (Criminal Intimidation)',
    title: 'Criminal Intimidation & Threats',
    description: 'Threatening another person with injury to their person, reputation, or property with intent to cause alarm or compel an unlawful act/omission (covers recovery agent threats and neighbor coercion).',
    keyElements: [
      'Explicit threat of injury to body, reputation, or property',
      'Intent to cause alarm or coerce unlawful compliance'
    ],
    relevanceScore: 0.91,
    punishment: 'Imprisonment up to 2 years, or fine, or both (Up to 7 years for threat of death/grievous hurt)',
    cognizable: false,
    bailable: true,
    compoundable: true
  },
  BNS_356_DEFAMATION: {
    id: 'bns_356',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Section 356',
    oldIpcSection: 'IPC Sections 499, 500, 501 & 502 (Defamation)',
    title: 'Defamation (Written, Spoken, or Digital)',
    description: 'Making or publishing any imputation concerning any person intending to harm, or knowing/having reason to believe it will harm, the reputation of such person (also introduces community service option).',
    keyElements: [
      'False imputation made or published in words, signs, or digital posts',
      'Intent or knowledge that it lowers moral/intellectual/professional character'
    ],
    relevanceScore: 0.86,
    punishment: 'Simple imprisonment up to 2 years, or fine, or both, or community service',
    cognizable: false,
    bailable: true,
    compoundable: true
  },
  BNS_78_STALKING: {
    id: 'bns_78',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Section 78',
    oldIpcSection: 'IPC Section 354D (Stalking & Cyberstalking)',
    title: 'Stalking & Electronic Surveillance',
    description: 'Following a woman repeatedly or monitoring a woman’s use of the internet, email, or any electronic communication despite clear indication of disinterest.',
    keyElements: [
      'Repeatedly contacting, following, or tracking internet/social activity',
      'Clear indication of disinterest ignored by perpetrator'
    ],
    relevanceScore: 0.96,
    punishment: '1st Offence: up to 3 years + fine; 2nd Offence: up to 5 years + fine',
    cognizable: true,
    bailable: true,
    compoundable: false
  },
  BNS_79_INSULT_MODESTY: {
    id: 'bns_79',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Section 79',
    oldIpcSection: 'IPC Section 509 (Word, gesture or act intended to insult modesty)',
    title: 'Insulting the Modesty of a Woman (Online / Offline)',
    description: 'Uttering any word, making any sound or gesture, exhibiting any object, or intruding upon privacy intending that such word/sound/gesture/object shall be heard or seen by a woman to insult her modesty.',
    keyElements: [
      'Abusive/lewd messages, calls, gestures, or privacy intrusion',
      'Intent to insult modesty or intrude upon privacy'
    ],
    relevanceScore: 0.92,
    punishment: 'Simple imprisonment up to 3 years and fine',
    cognizable: true,
    bailable: true,
    compoundable: true
  },
  BNS_85_CRUELTY: {
    id: 'bns_85',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Sections 85 & 86',
    oldIpcSection: 'IPC Section 498A (Cruelty by Husband or Relatives)',
    title: 'Cruelty by Husband or Relatives of Husband',
    description: 'Section 85 punishes a husband or his relative who subjects a woman to physical or mental cruelty or unlawful dowry harassment; Section 86 separately codifies the definition of "cruelty".',
    keyElements: [
      'Willful conduct likely to drive the woman to suicide or cause grave mental/physical injury',
      'Harassment aimed at coercing unlawful property or dowry demands'
    ],
    relevanceScore: 0.93,
    punishment: 'Imprisonment up to 3 years and fine',
    cognizable: true,
    bailable: false,
    compoundable: false
  },
  BNS_106_281_ROAD_NEGLIGENCE: {
    id: 'bns_106_281',
    act: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    section: 'Sections 281 & 106',
    oldIpcSection: 'IPC Sections 279 & 304A (Rash Driving & Negligence)',
    title: 'Rash Driving & Causing Death by Negligence (Accident / Hit & Run)',
    description: 'Section 281 criminalizes rash or negligent driving on a public way endangering human life; Section 106 covers causing death by rash/negligent act not amounting to culpable homicide.',
    keyElements: [
      'Rash or negligent driving on a public road',
      'Injury, endangerment of personal safety, or fatal accident caused by negligence'
    ],
    relevanceScore: 0.92,
    punishment: 'Sec 281: up to 6 months / ₹1,000 fine; Sec 106(1): up to 5 years + fine (Sec 106(2): up to 10 yrs for fleeing without reporting)',
    cognizable: true,
    bailable: true,
    compoundable: false
  },

  // ---------------- BNSS 2023 (Procedural Safeguards & FIR) ----------------
  BNSS_173_ZERO_FIR: {
    id: 'bnss_173',
    act: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023',
    section: 'Section 173 (1)–(4)',
    oldIpcSection: 'CrPC Section 154 (FIR, Zero FIR & e-FIR)',
    title: 'Statutory Zero FIR, Electronic e-FIR & Free Copy Right',
    description: 'Mandates police to record cognizable offence info regardless of where the crime occurred (Zero FIR) and supports e-FIR submission (must be signed within 3 days). Guarantees a free copy of the FIR to the victim/informant immediately.',
    keyElements: [
      'Police cannot refuse registration citing territorial jurisdiction (Zero FIR)',
      'e-FIR accepted electronically if signed within 3 days of filing',
      'Right to escalate to SP and Judicial Magistrate under Sec 173(4) & 175 if police refuse FIR'
    ],
    relevanceScore: 0.96,
    punishment: 'Mandatory police duty; Judicial Magistrate may order FIR investigation on refusal',
    cognizable: true,
    bailable: true,
    compoundable: false
  },
  BNSS_35_36_ARREST_RIGHTS: {
    id: 'bnss_35_36',
    act: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023',
    section: 'Sections 35, 36 & 47',
    oldIpcSection: 'CrPC Sections 41, 41A, 41C & 50 (Arrest Safeguards)',
    title: 'Arrest Safeguards, Notice of Appearance & Right to Inform Relative',
    description: 'Restricts unnecessary arrests for offences punishable below 7 years (mandatory Notice of Appearance), requires DSP permission to arrest infirm/elderly (60+) in <3 yr offences, and mandates digital display of arrested persons at Police Control Rooms.',
    keyElements: [
      'Right to receive written Notice of Appearance instead of automatic arrest (<7 yr offences)',
      'Right to be informed of grounds of arrest & bail rights (Sec 47 BNSS)',
      'Mandatory intimation to nominated friend/relative and Control Room display (Sec 36)'
    ],
    relevanceScore: 0.94,
    punishment: 'Procedural shield enforceable via Bail / Article 226 Habeas Corpus',
    cognizable: false,
    bailable: true,
    compoundable: false
  },
  BNSS_176_FORENSICS: {
    id: 'bnss_176',
    act: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023',
    section: 'Sections 105 & 176(3)',
    oldIpcSection: 'New Digital Transparency Mandate (Replacing CrPC 176)',
    title: 'Audio-Video Recording of Search/Seizure & Mandatory Forensics',
    description: 'Requires audio-video recording of searches and seizures (Sec 105) and mandatory forensic expert visit and crime-scene videography for all offences punishable with 7 years or more (Sec 176(3)).',
    keyElements: [
      'Audio-video recording of property seizure protects citizens from planted evidence',
      'Mandatory forensic team inspection in serious crimes (7+ year sentence)'
    ],
    relevanceScore: 0.89,
    punishment: 'Statutory procedural accountability binding investigating officers',
    cognizable: true,
    bailable: true,
    compoundable: false
  },

  // ---------------- BSA 2023 (Digital Evidence) ----------------
  BSA_63_ELECTRONIC_EVIDENCE: {
    id: 'bsa_63',
    act: 'Bharatiya Sakshya Adhiniyam (BSA), 2023',
    section: 'Sections 61 & 63',
    oldIpcSection: 'Indian Evidence Act Section 65B (Digital Evidence)',
    title: 'Admissibility of Electronic Records, Chats, Emails & UPI Logs',
    description: 'Section 61 gives electronic records equal legal status to paper documents. Section 63 expands coverage to "any communication device" (smartphones, servers) and requires a two-part certificate (Part A by custodian + Part B by expert) including cryptographic SHA-256 hash value.',
    keyElements: [
      'Covers WhatsApp chats, call recordings, CCTV footage, bank/UPI statements & emails',
      'Mandatory Schedule Certificate specifying device details & SHA-256 hash fingerprint'
    ],
    relevanceScore: 0.95,
    punishment: 'Governs legal admissibility of digital proof in criminal and civil trials',
    cognizable: false,
    bailable: true,
    compoundable: false
  },

  // ---------------- IT ACT 2000 & DPDP ACT 2023 ----------------
  IT_ACT_66D: {
    id: 'it_act_66d',
    act: 'Information Technology Act, 2000',
    section: 'Section 66D',
    oldIpcSection: 'Read with BNS Section 318(4) (Cyber Impersonation Cheating)',
    title: 'Cheating by Personation Using Computer Resource',
    description: 'Whoever, by means of any communication device or computer resource, cheats by impersonating a bank officer, government staff, or legitimate brand to siphon funds.',
    keyElements: [
      'Use of smartphone, UPI gateway, phishing site, or APK screen-share app',
      'Impersonation of bank/utility/government personnel leading to financial loss'
    ],
    relevanceScore: 0.98,
    punishment: 'Imprisonment up to 3 years and fine up to ₹1,00,000',
    cognizable: true,
    bailable: false,
    compoundable: false
  },
  IT_ACT_66C: {
    id: 'it_act_66c',
    act: 'Information Technology Act, 2000',
    section: 'Section 66C',
    oldIpcSection: 'Identity Theft & OTP / Password Misuse',
    title: 'Identity Theft & Fraudulent Use of Electronic Password / Signature',
    description: 'Fraudulently or dishonestly making use of the electronic signature, OTP, password, Aadhaar biometric, or unique identification feature of any other person.',
    keyElements: [
      'Unauthorized acquisition or misuse of OTP, UPI PIN, PAN, or login credentials',
      'Dishonest access into financial wallet or social profile'
    ],
    relevanceScore: 0.93,
    punishment: 'Imprisonment up to 3 years and fine up to ₹1,00,000',
    cognizable: true,
    bailable: true,
    compoundable: false
  },
  IT_ACT_66E_67: {
    id: 'it_act_66e_67',
    act: 'Information Technology Act, 2000',
    section: 'Sections 66E & 67',
    oldIpcSection: 'Privacy Violation & Non-Consensual Digital Sharing',
    title: 'Violation of Bodily Privacy & Publishing Obscene Material Online',
    description: 'Section 66E punishes capturing, publishing, or transmitting images of private areas without consent; Section 67 punishes publishing/transmitting obscene or morphed material electronically.',
    keyElements: [
      'Non-consensual capture, morphing, or sharing of private/intimate images',
      'Electronic publication via social media, messaging apps, or websites'
    ],
    relevanceScore: 0.97,
    punishment: 'Sec 66E: up to 3 yrs / ₹2L fine; Sec 67: up to 3–5 yrs + fine up to ₹5–10L',
    cognizable: true,
    bailable: false,
    compoundable: false
  },
  DPDP_ACT_2023: {
    id: 'dpdp_2023',
    act: 'Digital Personal Data Protection Act, 2023',
    section: 'Sections 11 – 14',
    oldIpcSection: 'Statutory Right to Data Privacy (Post-Puttaswamy Framework)',
    title: 'Rights of Data Principal: Access, Correction, Erasure & Grievance',
    description: 'Empowers every citizen (Data Principal) to demand a summary of their processed personal data (Sec 11), seek correction or deletion of unnecessary data (Sec 12), escalate grievances to the Data Protection Board of India (Sec 13), and nominate a representative (Sec 14).',
    keyElements: [
      'Right to know which processors/third parties received your personal data',
      'Right to withdraw consent and demand erasure of non-essential personal records',
      'Right to escalate unresolved breaches to Data Protection Board of India'
    ],
    relevanceScore: 0.90,
    punishment: 'Data Protection Board penalties up to ₹250 Crore on non-compliant Data Fiduciaries',
    cognizable: false,
    bailable: true,
    compoundable: true
  },

  // ---------------- SPECIAL CITIZEN STATUTES ----------------
  CPA_2019_DEFICIENCY: {
    id: 'cpa_2019_deficiency',
    act: 'Consumer Protection Act, 2019',
    section: 'Sections 2(11), 35 & 69',
    oldIpcSection: 'Replaces Consumer Protection Act 1986 (Sec 12)',
    title: 'Deficiency of Service & District Commission Redressal (e-Daakhil)',
    description: 'Protects consumers against defective goods, service shortcomings, hidden charges, or refusal of return/refund by e-commerce platforms, insurers, or builders. Section 34 allows filing from your own city of residence; Section 69 sets a 2-year limitation.',
    keyElements: [
      'Consumer status proven via invoice, receipt, or digital payment confirmation',
      'Defect in goods or unfair refusal of replacement/warranty/refund',
      'Can file online via edaakhil.nic.in without mandatory advocate fees'
    ],
    relevanceScore: 0.95,
    punishment: 'Full refund + penal interest + compensation for harassment + litigation costs',
    cognizable: false,
    bailable: true,
    compoundable: true
  },
  NI_ACT_138: {
    id: 'ni_act_138',
    act: 'Negotiable Instruments Act, 1881',
    section: 'Sections 138 & 143A',
    oldIpcSection: 'Statutory Criminal Remedy for Dishonored Cheques',
    title: 'Dishonor of Cheque for Insufficiency of Funds',
    description: 'Criminalizes dishonor of a cheque issued for legally enforceable debt due to insufficient funds or "payment stopped". Section 143A allows courts to award up to 20% interim compensation during trial.',
    keyElements: [
      'Cheque presented within 3 months of date of issue',
      'Formal 15-day demand notice sent within strictly 30 days of Bank Return Memo',
      'Complaint filed before Magistrate within 30 days after 15-day notice expiry'
    ],
    relevanceScore: 0.97,
    punishment: 'Imprisonment up to 2 years, or fine up to twice the cheque amount, or both',
    cognizable: false,
    bailable: true,
    compoundable: true
  },
  CODE_ON_WAGES_15_17: {
    id: 'code_wages_2019',
    act: 'Code on Wages, 2019 (Labour Reform)',
    section: 'Sections 15, 17 & Chapter VI',
    oldIpcSection: 'Payment of Wages Act, 1936 (Sec 15 Claims)',
    title: 'Timely Salary Disbursement & 2-Day Full & Final Settlement',
    description: 'Mandates electronic/bank wage payment (Sec 15) before the 7th of the succeeding month and requires employers to clear full and final wage settlements within 2 working days of resignation, dismissal, or retrenchment (Sec 17).',
    keyElements: [
      'Salary cannot be arbitrarily forfeited for serving agreed notice period',
      'Final settlement dues mandatory within 2 working days of separation',
      'Claims recoverable via Labour Commissioner / designated Authority'
    ],
    relevanceScore: 0.94,
    punishment: 'Recovery of unpaid wages + compensation up to 10x deducted amount + employer fines',
    cognizable: false,
    bailable: true,
    compoundable: true
  },
  POSH_ACT_2013: {
    id: 'posh_2013',
    act: 'POSH Act, 2013 (Workplace Safety)',
    section: 'Sections 9 & 11',
    oldIpcSection: 'Codifies Supreme Court Vishaka Guidelines (1997)',
    title: 'Protection Against Workplace Sexual Harassment (Internal Committee)',
    description: 'Protects women across organized/unorganized workplaces. Complaints must be filed with the Internal Committee (IC) or Local Committee within 3 months (extendable by 3 months); inquiry must conclude within 90 days and employer must act within 60 days.',
    keyElements: [
      'Mandatory Internal Committee (IC) in every establishment with 10+ employees',
      'Strict 90-day inquiry timeline and strict confidentiality safeguards',
      'Right to interim relief (transfer or paid leave during pendency)'
    ],
    relevanceScore: 0.95,
    punishment: 'Disciplinary termination, compensation deducted from respondent’s salary, ₹50,000+ employer fine',
    cognizable: false,
    bailable: true,
    compoundable: false
  },
  MV_ACT_166_161: {
    id: 'mv_act_166_161',
    act: 'Motor Vehicles Act, 1988 (Amended 2019)',
    section: 'Sections 166 & 161',
    oldIpcSection: 'MACT Accident Claims & Hit-and-Run Compensation',
    title: 'Motor Accident Compensation (MACT) & Hit-and-Run Relief',
    description: 'Section 166 enables injured victims or families of deceased victims to claim compensation before the Motor Accidents Claims Tribunal (6-month limitation window). Section 161 grants fixed Hit-and-Run compensation (₹2,00,000 for death; ₹50,000 for grievous hurt) when the offending vehicle is untraceable.',
    keyElements: [
      'Can file at MACT where victim resides, accident occurred, or insurer operates',
      'Covers medical bills, loss of income, future prospects & pain/suffering',
      'Hit & Run statutory fund relief via Claims Enquiry Officer even if driver fled'
    ],
    relevanceScore: 0.94,
    punishment: 'Full insurer compensation + interest (MACT) or statutory Solatium Fund payout (Sec 161)',
    cognizable: false,
    bailable: true,
    compoundable: false
  },
  RERA_2016_18_31: {
    id: 'rera_2016',
    act: 'Real Estate (Regulation & Development) Act, 2016',
    section: 'Sections 18 & 31',
    oldIpcSection: 'Homebuyer Protection & Builder Delay Remedy',
    title: 'Builder Delay Refund, Monthly Interest & RERA Complaints',
    description: 'Section 18 gives homebuyers an absolute statutory right to withdraw and receive 100% refund with prescribed interest (typically SBI MCLR + 2%) + compensation if the promoter fails to deliver possession on time, or claim monthly delay interest while staying.',
    keyElements: [
      'Applies when builder misses promised handover date in Agreement for Sale',
      'Online complaint filing under Sec 31 before State RERA Authority or Adjudicating Officer'
    ],
    relevanceScore: 0.93,
    punishment: '100% refund with MCLR + 2% compound interest and project registration penalties',
    cognizable: false,
    bailable: true,
    compoundable: true
  },
  RTI_ACT_2005: {
    id: 'rti_2005',
    act: 'Right to Information Act, 2005',
    section: 'Sections 6 & 7(1)',
    oldIpcSection: 'Fundamental Right under Article 19(1)(a)',
    title: 'Right to Seek Government Records (30-Day & 48-Hr Life/Liberty Rule)',
    description: 'Empowers every citizen to request records from public authorities without stating a reason (Sec 6). Information must be furnished within 30 days, or strictly within 48 hours if it concerns the life or liberty of a person (Sec 7(1)).',
    keyElements: [
      'Standard ₹10 application fee (waived for BPL citizens); no reason required',
      'Mandatory 5-day transfer if filed with wrong department (Sec 6(3))',
      'Information supplied free of cost if delayed beyond statutory limit (Sec 7(6))'
    ],
    relevanceScore: 0.92,
    punishment: 'Information Commission penalty of ₹250/day (up to ₹25,000) on erring PIO',
    cognizable: false,
    bailable: true,
    compoundable: false
  }
};

export const SAMPLE_SCENARIOS = [
  {
    id: 'landlord_deposit',
    category: 'property_landlord_dispute' as LegalCategory,
    title: 'Bengaluru Landlord Refusing Security Deposit Refund',
    preview: '₹80,000 withheld for 60 days without justification or inspection report',
    tag: 'Property & Tenancy',
    query: 'I vacated my rented flat in Indiranagar, Bengaluru on 1st July after giving 1 month advance notice as per the rental agreement. The landlord inspected the house and found no damage. However, he is now not picking up my calls and refusing to return my security deposit of ₹80,000 for over 60 days. What legal steps can I take?'
  },
  {
    id: 'upi_electricity_scam',
    category: 'online_financial_fraud' as LegalCategory,
    title: 'Fake Electricity Bill Update UPI Fraud',
    preview: '₹45,000 siphoned via deceptive APK / QR code payment',
    tag: 'Cybercrime 1930',
    query: 'I received an SMS claiming my electricity power will be disconnected at 9:30 PM due to unpaid bill. The caller asked me to make a test payment of ₹10 using AnyDesk / APK link. When I authorized, ₹45,000 was debited in three transactions to a suspicious UPI ID. The transaction happened 2 hours ago.'
  },
  {
    id: 'defective_smartphone',
    category: 'consumer_deficiency' as LegalCategory,
    title: 'E-Commerce Refusal to Replace Defective Phone',
    preview: 'Delivered defective unit, seller rejected replacement within 7 days',
    tag: 'Consumer Protection',
    query: 'I bought a premium smartphone for ₹54,999 on a major e-commerce marketplace. Upon opening the box, the screen had dead pixels and the battery drain was extreme. I raised a replacement request on day 2 itself, but the customer support closed my ticket claiming physical damage by customer, which is completely false.'
  },
  {
    id: 'freelance_unpaid',
    category: 'cheque_bounce_financial' as LegalCategory,
    title: 'Bounced Cheque & Unpaid Web Development Invoice',
    preview: 'Client issued ₹1,50,000 cheque that dishonored due to insufficient funds',
    tag: 'Section 138 NI Act',
    query: 'A private marketing agency hired me for full-stack software development. Upon delivery, they gave me a cheque of ₹1,50,000 dated August 10th. The bank returned the cheque with memo stating "Insufficient Funds". The agency director is now threatening to block me if I ask again.'
  }
];
