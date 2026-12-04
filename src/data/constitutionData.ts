export interface ConstitutionalArticle {
  id: string;
  articleNumber: string;
  part: string;
  category:
    | 'Equality'
    | 'Freedom & Liberty'
    | 'Exploitation'
    | 'Religion'
    | 'Cultural & Educational'
    | 'Constitutional Remedies'
    | 'Directive Principles'
    | 'Fundamental Duties';
  title: string;
  summary: string;
  citizenRights: string[];
  practicalExample: string;
}

export interface ConstitutionPartSummary {
  part: string;
  title: string;
  articles: string;
  summary: string;
}

export const CONSTITUTION_PREAMBLE = {
  title: 'Preamble to the Constitution of India',
  adoptedDate: '26 November 1949 (Effective: 26 January 1950)',
  text: 'WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens: JUSTICE, social, economic and political; LIBERTY of thought, expression, belief, faith and worship; EQUALITY of status and of opportunity; and to promote among them all FRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation.',
  corePillars: ['Justice (Social, Economic & Political)', 'Liberty (Thought, Expression & Faith)', 'Equality (Status & Opportunity)', 'Fraternity & Human Dignity']
};

export const CONSTITUTIONAL_RIGHTS_CATALOG: ConstitutionalArticle[] = [
  {
    id: 'art_12_13',
    articleNumber: 'Articles 12 & 13',
    part: 'Part III (General)',
    category: 'Equality',
    title: 'Definition of State & Judicial Review of Laws',
    summary: 'Defines "The State" (Union/State Governments, Parliament, Legislatures, and local/statutory authorities) and declares any law inconsistent with Fundamental Rights void to the extent of inconsistency.',
    citizenRights: [
      'Fundamental Rights are directly enforceable against Government bodies, PSUs, and statutory authorities',
      'Courts hold power of Judicial Review to strike down unconstitutional laws or executive orders'
    ],
    practicalExample: 'Challenging an arbitrary municipal circular or university rule that violates citizen equality.'
  },
  {
    id: 'art_14',
    articleNumber: 'Article 14',
    part: 'Part III (Right to Equality)',
    category: 'Equality',
    title: 'Equality Before Law & Equal Protection of Laws',
    summary: 'The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.',
    citizenRights: [
      'Applies to all persons (both Indian citizens and foreign nationals on Indian soil)',
      'Prohibits arbitrary, discriminatory, or unreasonable State action (Rule of Law)',
      'Mandates equal treatment in similar legal circumstances'
    ],
    practicalExample: 'Challenging unfair government tender disqualification or arbitrary selective penalties.'
  },
  {
    id: 'art_15',
    articleNumber: 'Article 15',
    part: 'Part III (Right to Equality)',
    category: 'Equality',
    title: 'Prohibition of Discrimination on Grounds of Religion, Race, Caste, Sex or Place of Birth',
    summary: 'Prohibits the State from discriminating against any citizen solely on grounds of religion, race, caste, sex, or place of birth, and guarantees equal access to public places.',
    citizenRights: [
      'Equal access to shops, public restaurants, hotels, parks, and public roads',
      'Enables affirmative special provisions for women, children, SC/ST, and SEBC/EWS citizens'
    ],
    practicalExample: 'Seeking legal redress if denied entry into a public establishment or discriminated against in public services.'
  },
  {
    id: 'art_16',
    articleNumber: 'Article 16',
    part: 'Part III (Right to Equality)',
    category: 'Equality',
    title: 'Equality of Opportunity in Public Employment',
    summary: 'Guarantees equality of opportunity for all citizens in matters relating to employment or appointment to any office under the State.',
    citizenRights: [
      'No citizen may be held ineligible for public employment based on religion, race, caste, sex, descent, or residence',
      'Protects fair recruitment, promotion norms, and transparency in government exams'
    ],
    practicalExample: 'Filing a writ petition against arbitrary cancellation or biased criteria in public sector recruitment.'
  },
  {
    id: 'art_17_18',
    articleNumber: 'Articles 17 & 18',
    part: 'Part III (Right to Equality)',
    category: 'Equality',
    title: 'Abolition of Untouchability & Abolition of Titles',
    summary: 'Article 17 abolishes "Untouchability" and makes its practice in any form a punishable offence. Article 18 prohibits the State from conferring titles other than military or academic distinctions.',
    citizenRights: [
      'Enforceable against both State and private individuals (SC/ST Prevention of Atrocities Act)',
      'Zero tolerance for social boycott or caste-based exclusion'
    ],
    practicalExample: 'Registering an immediate cognizable police complaint against caste-based exclusion or humiliation.'
  },
  {
    id: 'art_19',
    articleNumber: 'Article 19',
    part: 'Part III (Right to Freedom)',
    category: 'Freedom & Liberty',
    title: 'Six Fundamental Freedoms (Speech, Assembly, Association, Movement, Residence, Profession)',
    summary: 'Guarantees every Indian citizen freedom of speech and expression, peaceful assembly without arms, forming associations/unions, free movement across India, residence anywhere in India, and practicing any lawful profession or trade (subject to reasonable restrictions).',
    citizenRights: [
      'Art. 19(1)(a): Freedom of speech, press, digital expression & Right to Information (RTI)',
      'Art. 19(1)(b)-(c): Peaceful protest without arms and forming unions/cooperatives',
      'Art. 19(1)(d)-(g): Travelling, residing, and running businesses across any Indian State'
    ],
    practicalExample: 'Protecting lawful consumer reviews online or peaceful community associations from arbitrary bans.'
  },
  {
    id: 'art_20',
    articleNumber: 'Article 20',
    part: 'Part III (Right to Freedom)',
    category: 'Freedom & Liberty',
    title: 'Protection in Respect of Conviction for Offences',
    summary: 'Protects individuals against retrospective criminal laws (ex-post facto), double jeopardy (being punished twice for the same offence), and self-incrimination (being forced to be a witness against oneself).',
    citizenRights: [
      'Cannot be convicted under a law passed after the alleged act was committed',
      'Cannot be prosecuted and punished twice for the exact same criminal offence',
      'Right to remain silent; forced confessions to police are inadmissible'
    ],
    practicalExample: 'Refusing coerced interrogation statements; protection even during a National Emergency (non-suspendable).'
  },
  {
    id: 'art_21',
    articleNumber: 'Article 21 & 21A',
    part: 'Part III (Right to Freedom)',
    category: 'Freedom & Liberty',
    title: 'Protection of Life, Personal Liberty, Privacy & Right to Education',
    summary: 'Article 21 declares no person shall be deprived of life or personal liberty except according to fair, just, and reasonable procedure established by law. Article 21A guarantees free and compulsory education for children aged 6 to 14.',
    citizenRights: [
      'Right to Privacy (K.S. Puttaswamy judgment) & informational autonomy',
      'Right to Speedy Trial, Clean Environment, Livelihood, Emergency Medical Aid & Legal Aid',
      'Right to Free & Compulsory Education for all children aged 6–14 years (Art. 21A)'
    ],
    practicalExample: 'Challenging unlawful police detention, digital privacy intrusion, or denial of emergency hospital care.'
  },
  {
    id: 'art_22',
    articleNumber: 'Article 22',
    part: 'Part III (Right to Freedom)',
    category: 'Freedom & Liberty',
    title: 'Protection Against Arbitrary Arrest & Detention',
    summary: 'Guarantees that any arrested person must be informed of the grounds of arrest immediately, has the right to consult and be defended by an advocate, and must be produced before a Magistrate within 24 hours.',
    citizenRights: [
      'Right to know exact grounds of arrest & charges immediately (read with Sec 35/36/47 BNSS)',
      'Right to consult a legal practitioner of your choice',
      'Mandatory production before nearest Magistrate within 24 hours (excluding travel time)'
    ],
    practicalExample: 'Demanding an arrest memo and advocate access during any police detention.'
  },
  {
    id: 'art_23_24',
    articleNumber: 'Articles 23 & 24',
    part: 'Part III (Against Exploitation)',
    category: 'Exploitation',
    title: 'Prohibition of Human Trafficking, Forced Labour & Child Labour',
    summary: 'Article 23 bans traffic in human beings, begar (unpaid forced labour), and similar forms of forced labour. Article 24 prohibits employing children below 14 years in factories, mines, or hazardous employment.',
    citizenRights: [
      'Unpaid forced work or withholding minimum statutory wages violates Article 23',
      'Strict criminal prohibition on child labour under age 14 in hazardous establishments'
    ],
    practicalExample: 'Rescuing bonded/unpaid workers or reporting illegal withholding of earned wages and passports.'
  },
  {
    id: 'art_25_28',
    articleNumber: 'Articles 25 – 28',
    part: 'Part III (Freedom of Religion)',
    category: 'Religion',
    title: 'Freedom of Conscience, Religion & Secular Institutions',
    summary: 'Guarantees freedom of conscience and the right freely to profess, practice, and propagate religion subject to public order, morality, and health, along with freedom to manage religious affairs and immunity from religious taxation.',
    citizenRights: [
      'Every individual has equal freedom of conscience and religious belief',
      'No person can be compelled to pay taxes for promoting a specific religion (Art. 27)',
      'No compulsory religious instruction in wholly State-funded institutions (Art. 28)'
    ],
    practicalExample: 'Protecting citizens against forced religious coercion or discriminatory restriction of peaceful worship.'
  },
  {
    id: 'art_29_30',
    articleNumber: 'Articles 29 & 30',
    part: 'Part III (Cultural & Educational)',
    category: 'Cultural & Educational',
    title: 'Protection of Minorities’ Language, Script & Educational Institutions',
    summary: 'Article 29 protects the distinct language, script, and culture of any section of citizens and forbids denial of admission into State-aided institutions on religion/race/caste/language grounds. Article 30 protects minority-run educational institutions.',
    citizenRights: [
      'Preservation of regional languages, scripts, and cultural heritage',
      'Right to equal admission into State-funded schools and colleges without discrimination'
    ],
    practicalExample: 'Ensuring no student is denied public university admission on linguistic or religious grounds.'
  },
  {
    id: 'art_32_226',
    articleNumber: 'Article 32 (& Art. 226)',
    part: 'Part III & Part VI (Remedies)',
    category: 'Constitutional Remedies',
    title: 'Right to Constitutional Remedies — Five Constitutional Writs',
    summary: 'Dr. B.R. Ambedkar called Article 32 the "Heart and Soul of the Constitution." It empowers citizens to move the Supreme Court directly (Art. 32) or High Courts (Art. 226) for enforcement of rights via 5 Writs.',
    citizenRights: [
      'Habeas Corpus ("Produce the Body"): Immediate release from illegal detention',
      'Mandamus ("We Command"): Directing a public official/authority to perform a legal duty',
      'Certiorari & Prohibition: Quashing or stopping unlawful orders of lower courts/tribunals',
      'Quo Warranto: Challenging unauthorized occupation of a public office'
    ],
    practicalExample: 'Filing a Habeas Corpus writ in High Court if someone is unlawfully detained without Magistrate production.'
  },
  {
    id: 'art_39a',
    articleNumber: 'Article 39A',
    part: 'Part IV (Directive Principles)',
    category: 'Directive Principles',
    title: 'Equal Justice & Free Legal Aid (NALSA Mandate)',
    summary: 'Inserted by the 42nd Constitutional Amendment (1976), Article 39A mandates that the State provide free legal aid so opportunities for securing justice are never denied to any citizen due to economic or other disabilities.',
    citizenRights: [
      'Statutory foundation for Legal Services Authorities Act, 1987 & NALSA (15100)',
      '100% free advocate defense & court-fee waiver for eligible citizens (women, children, SC/ST, industrial workmen, victims of trafficking, low-income applicants)'
    ],
    practicalExample: 'Calling 15100 or applying via nalsa.gov.in / District Legal Services Authority for a free lawyer.'
  },
  {
    id: 'art_51a',
    articleNumber: 'Article 51A',
    part: 'Part IV-A (Fundamental Duties)',
    category: 'Fundamental Duties',
    title: '11 Fundamental Duties of Indian Citizens',
    summary: 'Added via the 42nd Amendment (and 86th Amendment for education), Article 51A outlines 11 civic and constitutional duties of every Indian citizen.',
    citizenRights: [
      'Abide by the Constitution, National Flag & National Anthem; defend sovereignty & integrity',
      'Promote harmony & brotherhood; renounce practices derogatory to dignity of women',
      'Protect forests, rivers, wildlife & public property; cultivate scientific temper',
      'Parents/guardians to provide education opportunities for children aged 6–14 years'
    ],
    practicalExample: 'Constitutional civic benchmarks cited by courts in environmental, heritage, and public order petitions.'
  }
];

export const CONSTITUTION_ALL_PARTS: ConstitutionPartSummary[] = [
  { part: 'Part I', title: 'The Union and its Territory', articles: 'Art. 1 – 4', summary: 'Defines India ("India, that is Bharat"), Union territory, admission and formation of States.' },
  { part: 'Part II', title: 'Citizenship', articles: 'Art. 5 – 11', summary: 'Citizenship rights at commencement and Parliament’s regulatory authority.' },
  { part: 'Part III', title: 'Fundamental Rights', articles: 'Art. 12 – 35', summary: 'Justiciable civil liberties enforceable via Supreme Court (Art. 32) and High Courts (Art. 226).' },
  { part: 'Part IV', title: 'Directive Principles of State Policy (DPSP)', articles: 'Art. 36 – 51', summary: 'Social/economic governance principles including Art. 39A Free Legal Aid and Art. 44 UCC.' },
  { part: 'Part IV-A', title: 'Fundamental Duties', articles: 'Art. 51A', summary: 'Eleven civic duties of every citizen of India.' },
  { part: 'Part V', title: 'The Union', articles: 'Art. 52 – 151', summary: 'President, Prime Minister, Union Council, Parliament, Supreme Court of India & CAG.' },
  { part: 'Part VI', title: 'The States', articles: 'Art. 152 – 237', summary: 'Governor, Chief Minister, State Legislatures, High Courts & Subordinate Judiciary.' },
  { part: 'Part VII', title: 'States in Part B (Repealed)', articles: 'Art. 238', summary: 'Repealed by the 7th Constitutional Amendment Act, 1956.' },
  { part: 'Part VIII', title: 'The Union Territories', articles: 'Art. 239 – 242', summary: 'Administration and legislatures of Union Territories including Delhi and Puducherry.' },
  { part: 'Part IX', title: 'The Panchayats', articles: 'Art. 243 – 243O', summary: 'Three-tier Panchayati Raj rural local self-government (73rd Amendment).' },
  { part: 'Part IX-A', title: 'The Municipalities', articles: 'Art. 243P – 243ZG', summary: 'Urban local bodies and municipal governance (74th Amendment).' },
  { part: 'Part IX-B', title: 'Co-operative Societies', articles: 'Art. 243ZH – 243ZT', summary: 'Democratic governance of cooperative societies (97th Amendment).' },
  { part: 'Part X', title: 'Scheduled and Tribal Areas', articles: 'Art. 244 – 244A', summary: 'Special administrative governance under 5th and 6th Schedules.' },
  { part: 'Part XI', title: 'Relations between Union and States', articles: 'Art. 245 – 263', summary: 'Legislative & administrative distribution (Union, State, and Concurrent Lists).' },
  { part: 'Part XII', title: 'Finance, Property, Contracts and Suits', articles: 'Art. 264 – 300A', summary: 'Consolidated Funds, Finance Commission, GST, and Constitutional Right to Property (Art. 300A).' },
  { part: 'Part XIII', title: 'Trade, Commerce and Intercourse within India', articles: 'Art. 301 – 307', summary: 'Freedom of inter-state trade and commerce.' },
  { part: 'Part XIV', title: 'Services under the Union and States', articles: 'Art. 308 – 323', summary: 'Civil service protections (Art. 311) and UPSC / State Public Service Commissions.' },
  { part: 'Part XIV-A', title: 'Tribunals', articles: 'Art. 323A – 323B', summary: 'Administrative and specialized statutory tribunals.' },
  { part: 'Part XV', title: 'Elections', articles: 'Art. 324 – 329A', summary: 'Election Commission of India and universal adult suffrage (Art. 326).' },
  { part: 'Part XVI', title: 'Special Provisions for Certain Classes', articles: 'Art. 330 – 342A', summary: 'SC/ST/OBC safeguards, commissions, and representation.' },
  { part: 'Part XVII', title: 'Official Language', articles: 'Art. 343 – 351', summary: 'Official language of the Union, regional Scheduled Languages, and court language rules.' },
  { part: 'Part XVIII', title: 'Emergency Provisions', articles: 'Art. 352 – 360', summary: 'National Emergency, President’s Rule & Financial Emergency; Art. 20 & 21 remain non-suspendable.' },
  { part: 'Part XIX', title: 'Miscellaneous', articles: 'Art. 361 – 367', summary: 'Constitutional immunities and interpretation rules.' },
  { part: 'Part XX', title: 'Amendment of the Constitution', articles: 'Art. 368', summary: 'Procedure for Parliamentary constitutional amendments (Basic Structure Doctrine applies).' },
  { part: 'Part XXI', title: 'Temporary, Transitional & Special Provisions', articles: 'Art. 369 – 392', summary: 'Special state-level governance provisions (e.g., Art. 371 series).' },
  { part: 'Part XXII', title: 'Short Title, Commencement & Repeals', articles: 'Art. 393 – 395', summary: 'Short title ("Constitution of India"), Hindi authoritative text, and formal repeals.' }
];
