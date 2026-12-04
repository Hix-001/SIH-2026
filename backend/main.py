from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import datetime
import re

app = FastAPI(
    title="NyayaSetu - Citizen Legal Triage API",
    description="Backend AI API for Citizen Legal Triage, Constitution of India, BNS/BNSS/BSA 2023 Statutory Mapping, and PII Scrubbing - SIH 2026",
    version="1.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------- Request / Response Models -----------------

class TriageRequest(BaseModel):
    query: str = Field(..., min_length=10, description="Dispute facts in citizen's words")
    categoryHint: Optional[str] = None
    incidentDate: Optional[str] = None
    disputeAmount: Optional[str] = None
    stateOrCity: Optional[str] = None
    uploadedEvidenceName: Optional[str] = None
    isUrgent: Optional[bool] = False
    language: Optional[str] = "en"

class PIIRedactRequest(BaseModel):
    text: str

class BhashiniTranslateRequest(BaseModel):
    text: str
    sourceLang: str = "en"
    targetLang: str = "hi"

# ----------------- Helper Logic -----------------

def scrub_pii(text: str) -> str:
    # Aadhaar (12 digits)
    text = re.sub(r'\b[2-9]{1}[0-9]{3}[\s-]?[0-9]{4}[\s-]?[0-9]{4}\b', '[AADHAAR: XXXX-XXXX-1234]', text)
    # PAN Card
    text = re.sub(r'\b[A-Z]{5}[0-9]{4}[A-Z]{1}\b', '[PAN: ABC****F]', text)
    # Phone (10 digits)
    text = re.sub(r'(?:\+?91[\s-]?)?[6-9]\d{9}\b', '[PHONE: +91 98****3210]', text)
    # Email
    text = re.sub(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b', '[EMAIL: u***@domain.com]', text)
    # UPI
    text = re.sub(r'\b[a-zA-Z0-9.\-_]{3,}@(okhdfcbank|okaxis|oksbi|okicici|paytm|ybl|ibl|axl|upi)\b', '[UPI: u***@upi]', text)
    return text

# ----------------- API Endpoints -----------------

@app.get("/")
@app.get("/health")
@app.get("/api/v1/health")
def health_check():
    return {
        "status": "healthy",
        "service": "NyayaSetu Legal Triage Engine",
        "bns_codified_version": "2023.1",
        "timestamp": datetime.datetime.utcnow().isoformat()
    }

@app.post("/api/v1/pii/redact")
def redact_pii_endpoint(req: PIIRedactRequest):
    scrubbed = scrub_pii(req.text)
    return {
        "success": True,
        "originalLength": len(req.text),
        "redactedText": scrubbed
    }

@app.post("/api/v1/legal/analyze")
def analyze_dispute_endpoint(req: TriageRequest):
    query_lower = req.query.lower()
    scrubbed_query = scrub_pii(req.query)

    # Classification
    amount_text = req.disputeAmount.strip() if req.disputeAmount and req.disputeAmount.strip() else "the claimed amount"
    city_text = req.stateOrCity.strip() if req.stateOrCity and req.stateOrCity.strip() else "[City / State]"
    date_text = req.incidentDate.strip() if req.incidentDate and req.incidentDate.strip() else "the relevant date(s)"

    authorities = [
        {
            "name": "National Legal Services Authority (NALSA)",
            "type": "legal_aid",
            "phone": "15100",
            "portalUrl": "https://nalsa.gov.in",
            "description": "Free Constitutional Legal Aid under Article 39A",
            "procedure": "Apply via nalsa.gov.in or DLSA at your District Court."
        }
    ]
    risk_level = "moderate"
    risk_reason = "Statutory timelines apply; serve formal notice or file complaint promptly."

    if any(k in query_lower for k in ["rent", "landlord", "tenant", "deposit", "evict", "lease", "rera", "builder"]):
        category = "property_landlord_dispute"
        category_name = "Landlord, Tenancy & RERA Disputes"
        sections = [
            {
                "id": "bns_316",
                "act": "Bharatiya Nyaya Sanhita (BNS), 2023",
                "section": "Section 316",
                "oldIpcSection": "IPC Sections 405 – 409 (Criminal Breach of Trust)",
                "title": "Criminal Breach of Trust",
                "description": "Dishonest misappropriation or withholding of entrusted property/security deposit under lease contract.",
                "relevanceScore": 0.94,
                "punishment": "Imprisonment up to 5 years, or fine, or both",
                "cognizable": True,
                "bailable": False
            },
            {
                "id": "rera_2016",
                "act": "Real Estate (Regulation & Development) Act, 2016",
                "section": "Sections 18 & 31",
                "oldIpcSection": "Homebuyer Protection & Builder Delay Remedy",
                "title": "Builder Delay Refund & Monthly Interest",
                "description": "Right to withdraw and seek 100% refund with interest when promoter fails to deliver possession on time.",
                "relevanceScore": 0.90,
                "punishment": "100% refund with MCLR + 2% interest & penalty",
                "cognizable": False,
                "bailable": True
            }
        ]
        limitation = "3 Years under Limitation Act 1963; 15-day demand notice recommended."
        steps = [
            {
                "id": "step_1",
                "stepNumber": 1,
                "title": "Collate Tenancy Agreement & Handover Inspection",
                "timeline": "Day 1 - 2",
                "urgency": "within_7_days",
                "authorityName": "Evidence Dossier (BSA Sec 63)",
                "description": "Gather signed lease, deposit UPI/bank receipts, and timestamped exit photos."
            },
            {
                "id": "step_2",
                "stepNumber": 2,
                "title": "Serve Formal 15-Day Statutory Legal Demand Notice",
                "timeline": "Day 3 - 7",
                "urgency": "within_7_days",
                "authorityName": "Opposite Party via RPAD Speed Post",
                "description": "Issue notice under BNS Section 316 (and RERA Sec 18 if builder delay) demanding refund with 18% p.a. interest."
            }
        ]
        authorities = [
            {
                "name": "State Real Estate Regulatory Authority (RERA) / Rent Authority",
                "type": "rera",
                "portalUrl": "https://mohua.gov.in",
                "description": "Adjudicates tenancy deposit & builder possession claims",
                "procedure": "File Rent Authority or RERA Sec 31 petition with payment receipts."
            }
        ]
    elif any(k in query_lower for k in ["upi", "fraud", "scam", "otp", "debited", "electricity", "phishing", "anydesk", "apk"]):
        category = "online_financial_fraud"
        category_name = "Online UPI & Cyber Fraud"
        risk_level = "critical"
        risk_reason = "Golden Hour freeze via Helpline 1930 required within hours to lien-mark siphoned funds."
        sections = [
            {
                "id": "it_66d",
                "act": "Information Technology Act, 2000",
                "section": "Section 66D",
                "oldIpcSection": "Read with BNS Section 318(4) (Cyber Personation Cheating)",
                "title": "Cheating by Personation Using Computer Resource",
                "description": "Deceptive impersonation over digital channels leading to unauthorized financial transfer.",
                "relevanceScore": 0.98,
                "punishment": "Imprisonment up to 3 years and fine up to ₹1,00,000",
                "cognizable": True,
                "bailable": False
            },
            {
                "id": "bns_318",
                "act": "Bharatiya Nyaya Sanhita (BNS), 2023",
                "section": "Section 318",
                "oldIpcSection": "IPC Sections 415 – 420 (Cheating)",
                "title": "Cheating & Dishonest Inducement to Deliver Property",
                "description": "Deceiving victim to induce transfer of money via QR code, APK, or fake bill link.",
                "relevanceScore": 0.96,
                "punishment": "Up to 3–7 years imprisonment and fine (Sec 318(4))",
                "cognizable": True,
                "bailable": False
            }
        ]
        limitation = "Golden Hour (within 24h) on 1930 Helpline; 3 days for RBI customer liability relief."
        steps = [
            {
                "id": "step_1",
                "stepNumber": 1,
                "title": "Call 1930 Cyber Fraud Helpline Immediately",
                "timeline": "Immediate (Golden Hour)",
                "urgency": "immediate",
                "authorityName": "National Cybercrime Reporting Portal (MHA)",
                "description": "Report UTR transaction number to freeze suspect bank accounts."
            },
            {
                "id": "step_2",
                "stepNumber": 2,
                "title": "File Zero FIR / e-FIR Under BNSS Section 173",
                "timeline": "Within 24 - 48 Hours",
                "urgency": "within_24h",
                "authorityName": "Cyber Crime Police Station",
                "description": "Register e-FIR at any station with BSA Sec 63 certified SMS/bank logs."
            }
        ]
        authorities = [
            {
                "name": "National Cybercrime Reporting Portal (MHA)",
                "type": "cyber_cell",
                "phone": "1930",
                "portalUrl": "https://cybercrime.gov.in",
                "description": "24x7 Government Nodal Portal for Financial Cyber Fraud",
                "procedure": "Dial 1930 or file online ticket with transaction UTR."
            }
        ]
    elif any(k in query_lower for k in ["stalk", "instagram", "whatsapp", "morph", "harass", "intimate"]):
        category = "cyber_stalking_harassment"
        category_name = "Cyberstalking & Digital Harassment"
        risk_level = "high"
        risk_reason = "Safety & privacy harm; preserve BSA Sec 63 digital proof and report immediately."
        sections = [
            {
                "id": "bns_78",
                "act": "Bharatiya Nyaya Sanhita (BNS), 2023",
                "section": "Section 78",
                "oldIpcSection": "IPC Section 354D (Stalking)",
                "title": "Cyber Stalking & Monitoring Digital Communication",
                "description": "Following, contacting, or monitoring a woman via internet, email, or messaging despite disinterest.",
                "relevanceScore": 0.96,
                "punishment": "Up to 3 years imprisonment + fine (first conviction); 5 years (repeat)",
                "cognizable": True,
                "bailable": True
            },
            {
                "id": "it_66e_67",
                "act": "Information Technology Act, 2000",
                "section": "Sections 66E & 67",
                "oldIpcSection": "Privacy Violation & Non-Consensual Digital Sharing",
                "title": "Violation of Privacy & Obscene Electronic Publication",
                "description": "Non-consensual capture, morphing, or sharing of private images.",
                "relevanceScore": 0.95,
                "punishment": "Up to 3–5 years imprisonment and fine up to ₹2–10L",
                "cognizable": True,
                "bailable": False
            }
        ]
        limitation = "Immediate Zero FIR under BNSS Section 173; urgent takedown under IT Rules."
        steps = [
            {
                "id": "step_1",
                "stepNumber": 1,
                "title": "Capture Screen Recordings & URLs Under BSA Section 63",
                "timeline": "Immediate",
                "urgency": "immediate",
                "authorityName": "Digital Evidence Log",
                "description": "Record handle URLs, timestamps, and threat messages before blocking."
            },
            {
                "id": "step_2",
                "stepNumber": 2,
                "title": "Report on cybercrime.gov.in / Women Helpline 181",
                "timeline": "Within 24 Hours",
                "urgency": "within_24h",
                "authorityName": "District Cyber Cell / NCW",
                "description": "Submit complaint under BNS Sec 78, IT Act 66E/67 & BNSS Sec 173 Zero FIR."
            }
        ]
        authorities = [
            {
                "name": "National Cybercrime & Women Helpline",
                "type": "police",
                "phone": "181",
                "portalUrl": "https://cybercrime.gov.in",
                "description": "24x7 Cyber & Women Safety Portal",
                "procedure": "File online under Women/Children or Cyber Stalking category."
            }
        ]
    elif any(k in query_lower for k in ["cheque", "bounced", "dishonour", "insufficient funds", "unpaid invoice", "138"]):
        category = "cheque_bounce_financial"
        category_name = "Cheque Bounce & Debt Recovery"
        risk_level = "high"
        risk_reason = "Strict 30-day statutory clock from Bank Return Memo receipt for Sec 138(b) Notice."
        sections = [
            {
                "id": "ni_138",
                "act": "Negotiable Instruments Act, 1881",
                "section": "Section 138",
                "oldIpcSection": "Statutory Dishonor of Cheque Offence",
                "title": "Dishonor of Cheque for Insufficiency of Funds",
                "description": "Criminal liability when cheque bounces due to insufficient funds or stop payment.",
                "relevanceScore": 0.99,
                "punishment": "Imprisonment up to 2 years, or fine up to twice cheque amount, or both",
                "cognizable": False,
                "bailable": True
            }
        ]
        limitation = "30 days from Return Memo for Notice; 30 days after 15-day notice expiry for JMFC complaint."
        steps = [
            {
                "id": "step_1",
                "stepNumber": 1,
                "title": "Send Mandatory 15-Day Demand Notice Under Sec 138(b)",
                "timeline": "Strictly Within 30 Days of Bank Return Memo",
                "urgency": "immediate",
                "authorityName": "Drawer via Speed Post / RPAD",
                "description": "Demand full cheque payment within 15 clear days of delivery."
            }
        ]
    elif any(k in query_lower for k in ["salary", "employer", "wages", "notice period", "posh", "full and final", "termination"]):
        category = "employment_workplace"
        category_name = "Workplace & Salary Issues"
        sections = [
            {
                "id": "wages_2019",
                "act": "Code on Wages, 2019",
                "section": "Sections 15 & 17",
                "oldIpcSection": "Payment of Wages Act, 1936",
                "title": "Timely Payment of Wages & No Unauthorized Deductions",
                "description": "Mandates full and timely disbursement of wages and exit settlement dues.",
                "relevanceScore": 0.95,
                "punishment": "Full arrears + compensation & statutory fine",
                "cognizable": False,
                "bailable": True
            },
            {
                "id": "posh_2013",
                "act": "Sexual Harassment of Women at Workplace (POSH) Act, 2013",
                "section": "Sections 9 & 11",
                "oldIpcSection": "Vishaka Supreme Court Guidelines",
                "title": "Internal Complaints Committee Redressal",
                "description": "Mandatory IC/LC inquiry within 90 days for workplace sexual harassment.",
                "relevanceScore": 0.94,
                "punishment": "Termination/salary deduction of respondent + employer penalty",
                "cognizable": False,
                "bailable": True
            }
        ]
        limitation = "POSH IC complaint within 3 months of incident; Wage claims up to 3 years."
        steps = [
            {
                "id": "step_1",
                "stepNumber": 1,
                "title": "Serve Dues Notice / File on Samadhan Portal or SHe-Box",
                "timeline": "Within 7 Days",
                "urgency": "within_7_days",
                "authorityName": "Ministry of Labour Samadhan / WCD SHe-Box",
                "description": "Log unpaid F&F dues before Labour Commissioner or POSH IC complaint."
            }
        ]
    elif any(k in query_lower for k in ["accident", "mact", "insurance", "hit and run", "claim rejected"]):
        category = "motor_accident_insurance"
        category_name = "Motor Accident & Insurance Claims"
        risk_level = "high"
        risk_reason = "Immediate Zero FIR / MLC documentation and IRDAI GRO / MACT timelines apply."
        sections = [
            {
                "id": "mv_166_161",
                "act": "Motor Vehicles Act, 1988 (Amended 2019)",
                "section": "Sections 166 & 161",
                "oldIpcSection": "MACT Claim & Hit-and-Run Solatium Fund",
                "title": "Motor Accident Tribunal & Hit-and-Run Compensation",
                "description": "Compensation before MACT for injury/death or statutory Solatium Fund relief.",
                "relevanceScore": 0.94,
                "punishment": "Full insurer compensation + interest or statutory Hit & Run relief",
                "cognizable": False,
                "bailable": True
            }
        ]
        limitation = "6 months for MACT petition (Sec 166(3)); 1 year after GRO reply for Insurance Ombudsman."
        steps = [
            {
                "id": "step_1",
                "stepNumber": 1,
                "title": "Secure FIR / MLC & Escalate to Bima Bharosa / MACT",
                "timeline": "Immediate - 7 Days",
                "urgency": "immediate",
                "authorityName": "MACT / IRDAI Bima Bharosa",
                "description": "Submit accident records / hospital bills for MACT or Insurance Ombudsman review."
            }
        ]
    elif any(k in query_lower for k in ["laptop", "phone", "product", "flipkart", "amazon", "defective", "warranty", "consumer"]):
        category = "consumer_deficiency"
        category_name = "Consumer Protection & E-Commerce"
        sections = [
            {
                "id": "cpa_35",
                "act": "Consumer Protection Act, 2019",
                "section": "Sections 2(11), 34 & 35",
                "oldIpcSection": "Consumer Protection Act, 1986",
                "title": "Deficiency in Goods / Service & Home-City Consumer Filing",
                "description": "Failure of manufacturer/e-commerce seller to replace or refund defective product.",
                "relevanceScore": 0.94,
                "punishment": "Full refund + replacement + compensation for harassment",
                "cognizable": False,
                "bailable": True
            }
        ]
        limitation = "2 Years from date of cause of action under Section 69 of CPA 2019."
        steps = [
            {
                "id": "step_1",
                "stepNumber": 1,
                "title": "Register Grievance on National Consumer Helpline 1915",
                "timeline": "Within 3 Days",
                "urgency": "within_7_days",
                "authorityName": "National Consumer Helpline (DoCA)",
                "description": "Log ticket with tax invoice and defect photos, then escalate on edaakhil.nic.in."
            }
        ]
        authorities = [
            {
                "name": "National Consumer Helpline / e-Daakhil",
                "type": "consumer_forum",
                "phone": "1915",
                "portalUrl": "https://edaakhil.nic.in",
                "description": "Consumer Conciliation & District Commission Filing",
                "procedure": "Call 1915 then file e-Daakhil petition from home jurisdiction."
            }
        ]
    else:
        category = "general_civil_criminal"
        category_name = "General Civil / Criminal & Citizen Rights"
        sections = [
            {
                "id": "bns_318",
                "act": "Bharatiya Nyaya Sanhita (BNS), 2023",
                "section": "Section 318",
                "oldIpcSection": "IPC Sections 415 – 420 (Cheating)",
                "title": "Cheating & Dishonest Inducement",
                "description": "Deceiving any person fraudulently or dishonestly causing wrongful loss.",
                "relevanceScore": 0.92,
                "punishment": "Imprisonment up to 3–7 years and fine",
                "cognizable": True,
                "bailable": False
            },
            {
                "id": "bnss_173",
                "act": "Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023",
                "section": "Section 173",
                "oldIpcSection": "CrPC Section 154 (Zero FIR & e-FIR)",
                "title": "Statutory Right to Zero FIR & e-FIR",
                "description": "Every police station must register a cognizable offence irrespective of territory.",
                "relevanceScore": 0.95,
                "punishment": "Binding police duty with copy furnished free of cost",
                "cognizable": True,
                "bailable": True
            }
        ]
        limitation = "3 Years under Limitation Act 1963 for civil recovery; immediate Zero FIR for cognizable offences."
        steps = [
            {
                "id": "step_1",
                "stepNumber": 1,
                "title": "Preserve Evidence (BSA Sec 63) & Issue 15-Day Demand Notice",
                "timeline": "Within 7 Days",
                "urgency": "within_7_days",
                "authorityName": "District Legal Services / Competent Forum",
                "description": "Serve formal RPAD demand notice or invoke RTI Sec 6 / DPDP Sec 11-13 / Zero FIR."
            }
        ]

    return {
        "success": True,
        "data": {
            "queryId": f"bns_{datetime.datetime.utcnow().strftime('%Y%m%d%H%M%S')}",
            "originalQuery": req.query,
            "redactedQuery": scrubbed_query,
            "category": category,
            "categoryDisplayName": category_name,
            "summary": f"Dispute prima facie classified under {category_name}. Actionable under {sections[0]['act']} {sections[0]['section']}.",
            "intent": category,
            "riskLevel": risk_level,
            "riskReason": risk_reason,
            "limitationPeriod": limitation,
            "statutoryTimeframeNotice": "15 Days Formal Demand Notice",
            "legalSections": sections,
            "actionSteps": steps,
            "authorities": authorities,
            "precedents": [],
            "noticeTemplate": {
                "senderName": "[Complainant Name]",
                "senderAddress": f"[Complainant Address, {city_text}]",
                "senderPhone": "[Phone / Email]",
                "receiverName": "[Opposite Party / Landlord / Company]",
                "receiverAddress": f"[Opposite Party Address, {city_text}]",
                "subject": f"FORMAL LEGAL DEMAND NOTICE: {category_name.upper()} ({amount_text.upper()})",
                "facts": [
                    f"That the Complainant in {city_text} suffered breach/loss on {date_text} amounting to {amount_text}.",
                    f"That the grievance is actionable under {sections[0]['act']} ({sections[0]['section']})."
                ],
                "demands": [f"Resolve and restitute {amount_text} within 15 days of receipt of this notice."],
                "statutoryNoticeDays": 15,
                "draftedDate": datetime.date.today().strftime("%d %B %Y")
            },
            "piiItemsFound": [],
            "generatedAt": datetime.datetime.utcnow().isoformat()
        },
        "timestamp": datetime.datetime.utcnow().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
