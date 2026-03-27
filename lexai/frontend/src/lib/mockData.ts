// ── LexAI Full Mock Dataset for all 5 cases ─────────────────────────────────

export interface Clause {
  title: string;
  risk: number;
  color: string;
  text: string;
  aiNote: string;
}

export interface TimelineEvent {
  title: string;
  desc: string;
  date: string;
  color: string;
  type: "past" | "current" | "future";
}

export interface Document {
  name: string;
  pages: number;
  meta: string;
  badge: string;
  label: string;
}

export interface Precedent {
  title: string;
  court: string;
  year: string;
  rel: string;
  snippet: string;
}

export interface SimAgent {
  plaintiff: string;
  defence: string;
  judge: string;
  plaintiff_score: number;
  defence_score: number;
  verdict: string;
  brief: string;
  mermaid: string;
}

export interface Deadline {
  date: string;
  label: string;
  color: string;
}

export interface TeamMember {
  init: string;
  name: string;
  role: string;
  bg: string;
  color: string;
}

export interface RadarDim {
  label: string;
  value: number;
  max: number;
}

export interface CaseData {
  id: string;
  title: string;
  shortTitle: string;
  court: string;
  caseNumber: string;
  type: string;
  strengthScore: number;
  strengthColor: string;
  riskLevel: "High Risk" | "Medium Risk" | "Low Risk";
  documents: number;
  daysToHearing: number;
  hearingDate: string;
  judge: string;
  amount?: string;
  summary: string;
  clauses: Clause[];
  timeline: TimelineEvent[];
  docs: Document[];
  precedents: Precedent[];
  simulation: SimAgent;
  deadlines: Deadline[];
  team: TeamMember[];
  radar: RadarDim[];
  heatmap: number[][];        // 6x5 risk grid
  heatmapRowLabels: string[];
  heatmapColLabels: string[];
  activity: { text: string; time: string }[];
}

const RED   = "var(--red)";
const AMBER = "var(--amber)";
const GREEN = "var(--green)";
const BLUE  = "var(--blue)";

// ── Case 1: Mehta v. TechCorp ──────────────────────────────────────────────
const MEHTA: CaseData = {
  id: "mehta_001",
  title: "Mehta Industries Pvt. Ltd. v. TechCorp Ltd.",
  shortTitle: "Mehta v. TechCorp Ltd.",
  court: "High Court of Delhi",
  caseNumber: "CS(COMM) 441/2024",
  type: "Contract Dispute",
  strengthScore: 72,
  strengthColor: AMBER,
  riskLevel: "High Risk",
  documents: 23,
  daysToHearing: 14,
  hearingDate: "April 2, 2026 · 10:30 AM",
  judge: "Hon. Justice Priya Mehrotra",
  amount: "₹2.4 Crore",
  summary: "Plaintiff entered a SaaS agreement for ERP delivery at ₹2.4 crore. TechCorp failed to deliver Phase 2 milestones by May 31, 2024. Clause 14.3(b) creates unlimited liability exposure for consequential damages. Clause 22 indemnification broadly extends to third-party claims.\n\nRecommendation: File for specific performance + damages. Lead with Clause 8.2 breach. Cite Infosys v. Rolta for milestone conditions precedent.",
  clauses: [
    { title: "Liability Clauses",    risk: 82, color: RED,   text: "Clause 14.3(b) — unlimited consequential damage liability", aiNote: "Strike as commercially unreasonable per SAIL v. Gupta Bros (2018)" },
    { title: "Payment Terms",        risk: 60, color: AMBER, text: "Clause 8.2 — milestone-conditional payment schedule",        aiNote: "Favourable for plaintiff; conditions precedent confirmed by Infosys v. Rolta" },
    { title: "IP Ownership",         risk: 74, color: AMBER, text: "Clause 19 — IP vests in TechCorp upon payment",              aiNote: "Dispute: partial delivery means Mehta has unpaid IP rights" },
    { title: "Termination Rights",   risk: 35, color: GREEN, text: "Clause 27 — 15-day cure period before termination",          aiNote: "Standard clause; risks are manageable" },
    { title: "Indemnification",      risk: 88, color: RED,   text: "Clause 22 — sweeping third-party claim indemnity",           aiNote: "Void to extent it covers TechCorp own negligence per Section 23 ICA" },
    { title: "Force Majeure",        risk: 45, color: AMBER, text: "Clause 31 — includes 'third-party vendor failure'",          aiNote: "Attack: software delays ≠ force majeure per TCS v. Piramal" },
  ],
  timeline: [
    { title: "Contract Signed",   desc: "SaaS Agreement — TechCorp", date: "Jan 15, 2024", color: GREEN, type: "past" },
    { title: "Milestone 1 Delivered", desc: "Phase 1 ERP module — on time", date: "Mar 30, 2024", color: GREEN, type: "past" },
    { title: "Breach Noticed",    desc: "Non-delivery of Phase 2",   date: "Jun 3, 2024",  color: AMBER, type: "past" },
    { title: "Legal Notice Sent", desc: "Mehta issued 30-day notice", date: "Jul 5, 2024", color: AMBER, type: "past" },
    { title: "Suit Filed",        desc: "HC Delhi, CS(COMM) 441/2024", date: "Sep 20, 2024", color: RED, type: "past" },
    { title: "Ex-Parte Ad Interim Relief", desc: "Granted by HC", date: "Oct 10, 2024", color: BLUE, type: "past" },
    { title: "Next Hearing",      desc: "Arguments on interim relief", date: "Apr 2, 2026", color: BLUE, type: "future" },
  ],
  docs: [
    { name: "SaaS_Agreement_TechCorp_2024.pdf", pages: 47, meta: "Analyzed · ⚠ 3 high-risk clauses", badge: "badge-red", label: "High Risk" },
    { name: "Milestone_Schedule_Exhibit_A.pdf", pages: 8,  meta: "Analyzed · 2 discrepancies",       badge: "badge-amber", label: "Review" },
    { name: "Email_Chain_Jun_2024.pdf",          pages: 12, meta: "OCR processed · 14 key events",   badge: "badge-green", label: "Processed" },
    { name: "Plaint_CS_COMM_441_2024.pdf",       pages: 23, meta: "Court filing",                    badge: "badge-blue",  label: "Filed" },
    { name: "TechCorp_Written_Statement.pdf",    pages: 31, meta: "Pending analysis",                badge: "badge-red",   label: "Pending" },
  ],
  precedents: [
    { title: "Infosys BPO Ltd. v. Rolta India Ltd.", court: "Bombay HC", year: "2019", rel: "96% relevant", snippet: "Milestone-based payment clauses constitute conditions precedent. Non-delivery entitles plaintiff to full contract value plus consequential damages." },
    { title: "TCS v. Piramal Enterprises", court: "Delhi HC", year: "2021", rel: "81% relevant", snippet: "Force majeure clauses must be narrowly interpreted. Software delays from project mismanagement do not qualify." },
    { title: "Wipro Ltd. v. HDFC Bank", court: "Supreme Court", year: "2020", rel: "74% relevant", snippet: "Limitation of liability caps struck down as unconscionable when there is fundamental breach." },
    { title: "Accenture India v. Micromax", court: "Delhi HC", year: "2022", rel: "68% relevant", snippet: "Payment of fees does not constitute acceptance of defective work. Damages of ₹3.1cr awarded." },
  ],
  simulation: {
    plaintiff: "1. TechCorp breached milestone obligations under Clause 8.2 — non-delivery of Phase 2 beyond the contractual deadline.\n2. Unlimited liability clause under Clause 14.3(b) exposes TechCorp to full consequential damages.\n3. Indemnification under Clause 22 is void as it covers TechCorp's own negligence (Section 23 ICA).",
    defence:   "1. Force majeure applies — third-party API provider went offline causing 22-day delay.\n2. Clause 14 is standard commercial boilerplate accepted by both parties.\n3. Mehta failed to cooperate during UAT phase, contributing to delay.",
    judge:     "The Court finds Plaintiff's arguments substantially stronger. Force majeure plea under Clause 31 is rejected; software project delays do not satisfy the threshold. Clause 22 indemnity overreach is flagged for severance.",
    plaintiff_score: 74, defence_score: 51,
    verdict: "Interim relief sustained. Full trial ordered on damages quantum.",
    brief: "Lead with Clause 8.2 milestone breach. Cite Infosys v. Rolta. Attack force majeure with TCS v. Piramal. Seek severance of Clause 22 indemnity.",
    mermaid: `sequenceDiagram
    participant P as Plaintiff (Mehta)
    participant J as Judge
    participant D as Defence (TechCorp)
    P->>J: Files for specific performance + damages
    J->>D: Issues ad interim relief order
    D->>J: Invokes force majeure (Clause 31)
    J->>P: Seeks reply on force majeure
    P->>J: Force majeure inapplicable per TCS v Piramal
    J->>J: Deliberates on Clause 22 severance
    J->>P: Interim relief sustained
    J->>D: Orders full reply on damage quantum`,
  },
  deadlines: [
    { date: "Mar 28", label: "Written submissions — Mehta", color: RED },
    { date: "Apr 2",  label: "Hearing — HC Delhi",          color: AMBER },
    { date: "Apr 10", label: "Reply to written statement",  color: "var(--text2)" },
    { date: "Apr 15", label: "NovaTech — discovery docs",  color: "var(--text2)" },
  ],
  team: [
    { init: "RS", name: "Ranjit Sharma",  role: "Lead Counsel", bg: "var(--blue-bg)",  color: BLUE },
    { init: "PA", name: "Priya Agarwal",  role: "Associate",    bg: "var(--green-bg)", color: GREEN },
    { init: "VK", name: "Vikram Kumar",   role: "Paralegal",    bg: "var(--amber-bg)", color: AMBER },
  ],
  radar: [
    { label: "Evidence",    value: 78, max: 100 },
    { label: "Precedent",   value: 86, max: 100 },
    { label: "Clause Risk", value: 62, max: 100 },
    { label: "Procedure",   value: 70, max: 100 },
    { label: "Finance",     value: 55, max: 100 },
  ],
  heatmap: [
    [88, 60, 74, 35, 82, 45],
    [72, 55, 66, 40, 70, 50],
    [65, 48, 58, 30, 62, 38],
    [80, 63, 71, 42, 85, 48],
    [76, 52, 68, 36, 78, 44],
  ],
  heatmapRowLabels: ["Liability", "Payment", "IP", "Termination", "Indemn."],
  heatmapColLabels: ["Cl.14", "Cl.8", "Cl.19", "Cl.27", "Cl.22", "Cl.31"],
  activity: [
    { text: "AI found 6 precedents for Mehta v. TechCorp", time: "2 min ago · Gemini 2.0 Flash" },
    { text: "TechCorp_Written_Statement.pdf uploaded",      time: "1 hr ago · Priya Agarwal" },
    { text: "Risk analysis updated — new high-risk clause", time: "3 hr ago · AI" },
    { text: "Hearing reminder set for Apr 2",              time: "Yesterday · Voice Agent" },
  ],
};

// ── Case 2: State v. Arun Patel ────────────────────────────────────────────
const ARUN_PATEL: CaseData = {
  id: "arun_001",
  title: "State of Maharashtra v. Arun Patel",
  shortTitle: "State v. Arun Patel",
  court: "Sessions Court, Mumbai",
  caseNumber: "SC/CR/188/2024",
  type: "Criminal · IPC 420",
  strengthScore: 58,
  strengthColor: AMBER,
  riskLevel: "Medium Risk",
  documents: 17,
  daysToHearing: 28,
  hearingDate: "April 17, 2026 · 11:00 AM",
  judge: "Hon. Sessions Judge A.K. Nair",
  summary: "Accused Arun Patel charged under IPC §420 (cheating) and §406 (criminal breach of trust) in a ₹80 lakh investment fraud scheme. Prosecution has 3 witnesses and documentary evidence of fund transfers. Defence argues civil dispute, not criminal. Bail granted on ₹5L surety.\n\nRecommendation: Strengthen chain of custody for bank statements. File for framing of charges under §420+406. Pre-charge evidence disclosure critical.",
  clauses: [
    { title: "IPC § 420 (Cheating)",       risk: 70, color: AMBER, text: "Dishonest inducement to deliver property", aiNote: "Prosecution must prove mens rea — bank trail supports intent" },
    { title: "IPC § 406 (Breach of Trust)",risk: 65, color: AMBER, text: "Criminal misappropriation of property",   aiNote: "Defence plea: 'civil contract dispute' — rebuttable" },
    { title: "Bail Conditions",             risk: 25, color: GREEN, text: "Patel on ₹5L surety bail, not to leave state", aiNote: "Compliant so far; travel history clean" },
    { title: "Witness Credibility",         risk: 72, color: AMBER, text: "3 prosecution witnesses — cross-exam risk",    aiNote: "Witness 2 (Rakesh Mehta) may be hostile; brief carefully" },
    { title: "Digital Evidence",            risk: 55, color: AMBER, text: "WhatsApp chats, email threads, bank SWIFT",    aiNote: "Certificate under §65B IEA required for admissibility" },
  ],
  timeline: [
    { title: "FIR Lodged",          desc: "Complainant Sharma files FIR",       date: "Mar 5, 2024",  color: RED,   type: "past" },
    { title: "Arrest",              desc: "Arun Patel arrested — Andheri",      date: "Mar 12, 2024", color: RED,   type: "past" },
    { title: "Bail Granted",        desc: "Sessions Court, ₹5L surety",         date: "Apr 2, 2024",  color: AMBER, type: "past" },
    { title: "Chargesheet Filed",   desc: "Police chargesheet submitted",        date: "Aug 20, 2024", color: BLUE,  type: "past" },
    { title: "Cognizance Taken",    desc: "Court takes cognizance of charges",   date: "Sep 10, 2024", color: BLUE,  type: "past" },
    { title: "Charge Framing",      desc: "Hearing on framing of charges",       date: "Apr 17, 2026", color: BLUE,  type: "future" },
  ],
  docs: [
    { name: "FIR_SC-CR-188-2024.pdf",         pages: 6,  meta: "Original FIR · Verified",              badge: "badge-blue",  label: "Filed" },
    { name: "Bank_Statements_Patel_2022-24.pdf", pages: 34, meta: "Analyzed · Fund trail mapped",        badge: "badge-red",   label: "Key Evidence" },
    { name: "WhatsApp_Exports_65B.pdf",        pages: 18, meta: "§65B Certificate pending",              badge: "badge-amber", label: "Pending" },
    { name: "Chargesheet_Police.pdf",          pages: 42, meta: "Analyzed · 3 witnesses listed",         badge: "badge-green", label: "Processed" },
    { name: "Bail_Order_Apr2024.pdf",          pages: 4,  meta: "Bail conditions documented",            badge: "badge-green", label: "Processed" },
  ],
  precedents: [
    { title: "Vesa Learning v. State of UP", court: "Supreme Court", year: "2021", rel: "88% relevant", snippet: "WhatsApp messages admissible under §65B IEA only with proper certificate. Prosecution must file certificate before trial commences." },
    { title: "State of Gujarat v. Mohanlal Jitamalji Porwal", court: "Gujarat HC", year: "2019", rel: "79% relevant", snippet: "Civil-criminal overlap: mere existence of a civil remedy does not bar criminal prosecution under §420 IPC when fraud is established." },
    { title: "R. Venkatkrishnan v. CBI", court: "Supreme Court", year: "2009", rel: "71% relevant", snippet: "Mens rea in §420 cases — circumstantial evidence of fund diversion sufficient to establish dishonest intent." },
  ],
  simulation: {
    plaintiff: "1. Bank statements show systematic fund diversion to personal accounts — clear §420 intent.\n2. WhatsApp evidence (once §65B complied) confirms prior knowledge of non-delivery.\n3. Defence's 'civil dispute' plea fails — Patel never intended to perform.",
    defence:   "1. Transaction was a bona fide investment — business failed due to market conditions, not fraud.\n2. §65B certificate not filed — digital evidence inadmissible.\n3. Prosecution witnesses have contradictory statements on fund utilisation.",
    judge:     "Charges under §420 IPC appear prima facie made out based on fund diversion pattern. §65B compliance required before trial. Witness 2 credibility to be assessed during examination.",
    plaintiff_score: 62, defence_score: 58,
    verdict: "Charges framed under §420 and §406 IPC. Trial to proceed. §65B compliance ordered within 4 weeks.",
    brief: "Secure §65B certificate urgently. Brief Witness 2 carefully. Focus on systematic fund diversion pattern in closing arguments.",
    mermaid: `sequenceDiagram
    participant P as Prosecution
    participant J as Sessions Judge
    participant D as Defence (Patel)
    P->>J: Files chargesheet §420+§406
    D->>J: Moves for discharge — civil dispute plea
    J->>P: Seeks evidence on mens rea
    P->>J: Bank trail + WhatsApp exports presented
    D->>J: Challenges §65B certificate
    J->>P: Orders §65B compliance in 4 weeks
    J->>J: Reviews prima facie case
    J->>D: Discharge plea rejected
    J->>P: Charges framed — trial ordered`,
  },
  deadlines: [
    { date: "Apr 3",  label: "§65B Certificate filing",      color: RED },
    { date: "Apr 17", label: "Charge framing — Sessions Ct", color: AMBER },
    { date: "May 10", label: "Witness 2 briefing",           color: "var(--text2)" },
  ],
  team: [
    { init: "RS", name: "Ranjit Sharma",  role: "Lead Counsel",    bg: "var(--blue-bg)",  color: BLUE },
    { init: "MD", name: "Meera Desai",    role: "Criminal Assoc.", bg: "var(--purple-bg, var(--navy4))", color: "var(--purple, #8b6fd4)" },
  ],
  radar: [
    { label: "Evidence",      value: 66, max: 100 },
    { label: "Precedent",     value: 74, max: 100 },
    { label: "Witness Risk",  value: 50, max: 100 },
    { label: "Procedure",     value: 80, max: 100 },
    { label: "Intent Proof",  value: 62, max: 100 },
  ],
  heatmap: [
    [70, 65, 25, 72, 55, 40],
    [60, 55, 20, 65, 48, 35],
    [75, 68, 28, 78, 58, 42],
    [55, 50, 18, 60, 44, 30],
    [68, 62, 24, 70, 52, 38],
  ],
  heatmapRowLabels: ["§420", "§406", "Bail", "Witness", "Digital"],
  heatmapColLabels: ["Chargesheet", "Bank", "WhatsApp", "FIR", "Bail", "Court"],
  activity: [
    { text: "§65B certificate filing reminder triggered",    time: "30 min ago · AI" },
    { text: "Bank statement analysis complete — 4 red flags", time: "2 hr ago · Gemini 2.0 Flash" },
    { text: "Witness 2 contact details updated",             time: "Yesterday · Meera Desai" },
  ],
};

// ── Case 3: Reliance Realty Dispute ────────────────────────────────────────
const RELIANCE: CaseData = {
  id: "reliance_001",
  title: "Reliance Realty Corp. v. DLF Township Pvt. Ltd.",
  shortTitle: "Reliance Realty Dispute",
  court: "Supreme Court of India",
  caseNumber: "SLP(Civil) 22041/2024",
  type: "Property · SLP",
  strengthScore: 85,
  strengthColor: GREEN,
  riskLevel: "Low Risk",
  documents: 31,
  daysToHearing: 42,
  hearingDate: "May 4, 2026 · 10:00 AM",
  judge: "Hon. Chief Justice D.Y. Chandrachud Bench",
  amount: "₹340 Crore",
  summary: "Reliance Realty successfully obtained a decree from the Delhi HC for return of ₹340 crore deposit paid to DLF under a flawed joint development agreement. DLF has filed an SLP before the Supreme Court challenging the HC's findings on agreement validity.\n\nRecommendation: Strong position — HC decree is well-reasoned. File counter to SLP. Rely on Transfer of Property Act §54 and the RERA registration defect.",
  clauses: [
    { title: "JDA Validity",         risk: 30, color: GREEN, text: "HC found JDA void for want of RERA registration", aiNote: "Strong anchor — RERA §3 mandatory registration" },
    { title: "Deposit Refund",       risk: 25, color: GREEN, text: "₹340Cr deposit ordered returned with 12% interest", aiNote: "HC decree robust; SLP delay tactic likely" },
    { title: "Force Majeure (DLF)",  risk: 42, color: AMBER, text: "DLF claims COVID delayed construction milestones", aiNote: "FM plea weak — RERA extension already given" },
    { title: "Liquidated Damages",   risk: 38, color: AMBER, text: "DLF counterclaims ₹40Cr LD for early termination",  aiNote: "Appears to be penalty, not genuine LD — SC may sever" },
    { title: "SC Jurisdiction",      risk: 20, color: GREEN, text: "SLP maintainability on HC concurrent findings",     aiNote: "SC unlikely to interfere on well-reasoned HC finding" },
  ],
  timeline: [
    { title: "JDA Executed",       desc: "Joint Development Agreement signed",       date: "Jan 2020",    color: GREEN, type: "past" },
    { title: "RERA Lapse",         desc: "Agreement not reg. under RERA within 90d", date: "Apr 2020",    color: AMBER, type: "past" },
    { title: "Deposit Paid",       desc: "₹340Cr deposited per JDA schedule",        date: "Jun 2020",    color: GREEN, type: "past" },
    { title: "Suit Filed (HC)",    desc: "Reliance files for void + refund",          date: "Mar 2022",    color: BLUE,  type: "past" },
    { title: "HC Decree",          desc: "JDA void, refund ordered with 12% interest", date: "Aug 2024",  color: GREEN, type: "past" },
    { title: "DLF SLP Filed",      desc: "DLF files SLP before Supreme Court",       date: "Oct 2024",    color: RED,   type: "past" },
    { title: "SC Hearing",         desc: "SLP admission hearing",                    date: "May 4, 2026", color: BLUE,  type: "future" },
  ],
  docs: [
    { name: "JDA_DLF_Reliance_2020.pdf",       pages: 68, meta: "Analyzed · RERA defect confirmed", badge: "badge-red",   label: "Key Evidence" },
    { name: "HC_Decree_Aug2024.pdf",            pages: 24, meta: "Final decree · Appeal basis",      badge: "badge-green", label: "Favorable" },
    { name: "DLF_SLP_Oct2024.pdf",              pages: 35, meta: "Analyzed · 4 grounds of challenge", badge: "badge-amber", label: "Review" },
    { name: "RERA_Registration_Records.pdf",    pages: 8,  meta: "No registration found",             badge: "badge-red",   label: "Key Evidence" },
    { name: "Counter_to_SLP_Draft.pdf",         pages: 19, meta: "Draft — review pending",            badge: "badge-amber", label: "Draft" },
  ],
  precedents: [
    { title: "RERA Authority v. GLA Infracon", court: "Supreme Court", year: "2023", rel: "92% relevant", snippet: "JDAs without RERA registration are void ab initio under Section 3. Developer cannot retain deposits on void agreements." },
    { title: "Emaar Properties v. Shrinath Estates", court: "Delhi HC", year: "2022", rel: "85% relevant", snippet: "Liquidated damages clause functions as penalty when actual loss is not proven — courts sever such clauses." },
    { title: "Pioneer Urban Land v. Union of India", court: "Supreme Court", year: "2019", rel: "78% relevant", snippet: "RERA is a beneficial legislation; its provisions must be liberally construed in favour of homebuyers and legitimate investors." },
  ],
  simulation: {
    plaintiff: "1. JDA void ab initio for non-registration under RERA §3 — HC correctly applied.\n2. ₹340Cr deposit must be returned; DLF cannot retain funds on a void contract.\n3. DLF's force majeure plea was already adjudicated and rejected by HC.",
    defence:   "1. HC erred in voiding JDA — RERA registration was pending, not absent.\n2. Reliance caused delay by withholding title documents.\n3. Counterclaim of ₹40Cr LD is legitimate as per Clause 18.",
    judge:     "SLP grounds do not disclose substantial questions of law. HC's application of RERA §3 appears correct. Notice issued to Reliance. Interim stay of refund order considered.",
    plaintiff_score: 80, defence_score: 42,
    verdict: "SLP entertained but interim stay of refund declined. Hearing on merits scheduled.",
    brief: "File counter affidavit. Oppose any interim stay. Rely on Pioneer Urban Land precedent. Distinguish DLF's title document argument.",
    mermaid: `sequenceDiagram
    participant R as Reliance (Respondent)
    participant SC as Supreme Court
    participant D as DLF (SLP Petitioner)
    D->>SC: Files SLP challenging HC Decree
    SC->>R: Issues notice to Reliance
    R->>SC: Counter affidavit filed
    D->>SC: Seeks interim stay of ₹340Cr refund
    R->>SC: Opposes stay — HC decree well-reasoned
    SC->>SC: Reviews RERA §3 applicability
    SC->>D: Interim stay of refund declined
    SC->>D: SLP listed for hearing on merits`,
  },
  deadlines: [
    { date: "Apr 20", label: "Counter affidavit — SC registry", color: RED },
    { date: "May 4",  label: "SLP Admission Hearing — SC",      color: AMBER },
    { date: "Jun 1",  label: "Written submissions deadline",    color: "var(--text2)" },
  ],
  team: [
    { init: "RS", name: "Ranjit Sharma",  role: "Lead Counsel (SC)",  bg: "var(--blue-bg)",  color: BLUE },
    { init: "NA", name: "Nandita Arora",  role: "SC Advocate",        bg: "var(--green-bg)", color: GREEN },
    { init: "VK", name: "Vikram Kumar",   role: "Research",           bg: "var(--amber-bg)", color: AMBER },
  ],
  radar: [
    { label: "Evidence",     value: 88, max: 100 },
    { label: "Precedent",    value: 90, max: 100 },
    { label: "Clause Risk",  value: 32, max: 100 },
    { label: "Procedure",    value: 75, max: 100 },
    { label: "Finance",      value: 82, max: 100 },
  ],
  heatmap: [
    [30, 25, 42, 38, 20, 28],
    [22, 18, 35, 32, 15, 24],
    [38, 30, 48, 42, 25, 34],
    [26, 22, 38, 35, 18, 28],
    [34, 26, 44, 40, 22, 32],
  ],
  heatmapRowLabels: ["JDA", "Deposit", "FM", "LD", "SC Juris."],
  heatmapColLabels: ["RERA", "HC", "SLP", "Deposit", "FM", "LD"],
  activity: [
    { text: "Counter affidavit draft ready for review",       time: "1 hr ago · Nandita Arora" },
    { text: "SC hearing date confirmed: May 4",               time: "3 hr ago · Court Registry" },
    { text: "RERA non-registration confirmed in records",     time: "Yesterday · AI" },
  ],
};

// ── Case 4: IP Infringement — NovaTech ─────────────────────────────────────
const NOVATECH: CaseData = {
  id: "novatech_001",
  title: "NovaTech AI Solutions v. Infinity Systems Ltd.",
  shortTitle: "IP Infringement — NovaTech",
  court: "High Court of Bombay",
  caseNumber: "IP/COMM/312/2024",
  type: "IPR · Patent + Copyright",
  strengthScore: 67,
  strengthColor: AMBER,
  riskLevel: "Medium Risk",
  documents: 28,
  daysToHearing: 35,
  hearingDate: "April 27, 2026 · 2:30 PM",
  judge: "Hon. Justice S.K. Shinde",
  summary: "NovaTech alleges Infinity Systems reverse-engineered their ML pipeline software and filed parallel patent applications covering the same innovations. Two Indian patents granted to NovaTech are at risk. Injunction sought.\n\nRecommendation: File for interim injunction. Seek discovery of Infinity's source code. Build prior art timeline. Expert witness engagement critical.",
  clauses: [
    { title: "Patent Validity (IN/2021/063)",   risk: 55, color: AMBER, text: "Infinity contests novelty — prior art search needed", aiNote: "Conduct thorough prior art search; file rebuttal" },
    { title: "Copyright Infringement",           risk: 72, color: AMBER, text: "Alleged literal code copying in 3 modules",            aiNote: "Sub-code similarity >80% in diff analysis" },
    { title: "Trade Secret Misappropriation",    risk: 68, color: AMBER, text: "Ex-employee joined Infinity — NDAs in place",          aiNote: "NDA enforceability is key; gather access logs" },
    { title: "Injunction Eligibility",           risk: 45, color: AMBER, text: "Balance of convenience test applicable",               aiNote: "NovaTech showing irreparable harm from competitor" },
    { title: "Counterclaim Risk",                risk: 80, color: RED,   text: "Infinity counterclaims tortious interference",          aiNote: "High risk — could neutralise injunction" },
  ],
  timeline: [
    { title: "Patent Granted",      desc: "2 patents to NovaTech — IN/2021/063",     date: "Feb 2021",    color: GREEN, type: "past" },
    { title: "Employee Defection",  desc: "Lead engineer joins Infinity Systems",     date: "Apr 2022",    color: AMBER, type: "past" },
    { title: "Infinity Patent App", desc: "Infinity files overlapping patent apps",   date: "Aug 2022",    color: RED,   type: "past" },
    { title: "Code Audit",          desc: "NovaTech discovers code similarities",     date: "Jan 2024",    color: RED,   type: "past" },
    { title: "Suit Filed",          desc: "IP/COMM/312/2024 — Bombay HC",            date: "Jun 2024",    color: BLUE,  type: "past" },
    { title: "Injunction Hearing",  desc: "Interim injunction application",           date: "Apr 27, 2026", color: BLUE, type: "future" },
  ],
  docs: [
    { name: "Patent_IN_2021_063_NovaTech.pdf",      pages: 22, meta: "Granted patent · Full claims", badge: "badge-green", label: "Key IP" },
    { name: "Code_Diff_Analysis_Report.pdf",         pages: 15, meta: "83% similarity in Module 3",   badge: "badge-red",   label: "High Risk" },
    { name: "Ex_Employee_NDA_2019.pdf",              pages: 5,  meta: "NDA valid · Access logs pending", badge: "badge-amber", label: "Review" },
    { name: "Infinity_Patent_Application_2022.pdf",  pages: 38, meta: "Overlapping claims identified", badge: "badge-red",   label: "Threat" },
    { name: "Expert_Witness_Brief_Draft.pdf",        pages: 11, meta: "Draft — expert review pending",  badge: "badge-amber", label: "Draft" },
  ],
  precedents: [
    { title: "Ferid Allani v. Union of India", court: "Delhi HC", year: "2019", rel: "85% relevant", snippet: "Software with technical effect is patentable in India. Process patents covering ML pipelines satisfy §3(k) exceptions." },
    { title: "Microsoft Corp v. Rajendra Kumar", court: "Delhi HC", year: "2008", rel: "78% relevant", snippet: "Literal code copying constitutes copyright infringement even where patent rights are separately contested." },
    { title: "Daimler Benz v. Hybo Hindustan", court: "Delhi HC", year: "1994", rel: "70% relevant", snippet: "For interim injunction in IP cases: prima facie case + irreparable harm + balance of convenience must all be established." },
  ],
  simulation: {
    plaintiff: "1. Code similarity of 83% in Module 3 is direct evidence of copying — copyright infringement established.\n2. Ex-employee NDA breach enabled trade secret misappropriation.\n3. Infinity's patent application post-dates NovaTech grants — malafide.",
    defence:   "1. Independent development — hire date of ex-employee predates alleged code.\n2. NovaTech patents are invalid — prior art from MIT open-source project exists.\n3. Tortious interference counterclaim — NovaTech's filing is anti-competitive.",
    judge:     "Prima facie case for copyright infringement established based on code similarity analysis. Patent validity contest requires full trial. Counterclaim noted for full hearing.",
    plaintiff_score: 68, defence_score: 62,
    verdict: "Interim injunction granted on copyright grounds pending full trial. Discovery of Infinity source code ordered.",
    brief: "Interim injunction won on copyright. Patent validity fight is the main battle — prepare prior art rebuttal urgently.",
    mermaid: `sequenceDiagram
    participant N as NovaTech (Plaintiff)
    participant J as Justice Shinde
    participant I as Infinity (Defendant)
    N->>J: Files IP suit + interim injunction
    I->>J: Files vakalatnama + seeks time
    N->>J: Presents code diff — 83% similarity
    I->>J: Prior art (MIT project) challenge
    J->>N: Expert witness on patent validity ordered
    I->>J: Counterclaim — tortious interference
    J->>J: Balances convenience of parties
    J->>N: Interim injunction on copyright
    J->>I: Discovery of source code ordered`,
  },
  deadlines: [
    { date: "Apr 10", label: "Expert witness brief finalised",      color: RED },
    { date: "Apr 20", label: "Prior art rebuttal — patent office",  color: AMBER },
    { date: "Apr 27", label: "Injunction hearing — HC Bombay",      color: AMBER },
  ],
  team: [
    { init: "RS", name: "Ranjit Sharma", role: "Lead Counsel",   bg: "var(--blue-bg)",  color: BLUE },
    { init: "AJ", name: "Amit Joshi",   role: "IP Specialist",   bg: "var(--red-bg)",   color: RED },
    { init: "PA", name: "Priya Agarwal", role: "Associate",      bg: "var(--green-bg)", color: GREEN },
  ],
  radar: [
    { label: "Evidence",      value: 72, max: 100 },
    { label: "Precedent",     value: 80, max: 100 },
    { label: "IP Validity",   value: 58, max: 100 },
    { label: "Procedure",     value: 65, max: 100 },
    { label: "Counterclaim",  value: 40, max: 100 },
  ],
  heatmap: [
    [55, 72, 68, 45, 80, 60],
    [48, 65, 60, 38, 72, 52],
    [62, 78, 74, 50, 86, 66],
    [42, 58, 56, 32, 68, 46],
    [52, 70, 64, 44, 76, 56],
  ],
  heatmapRowLabels: ["Patent", "Copyright", "Trade Secret", "Injunction", "Counterclaim"],
  heatmapColLabels: ["Validity", "Copy", "NDA", "Injn", "Counter", "Expert"],
  activity: [
    { text: "Code diff analysis flagged 83% similarity",     time: "4 hr ago · AI" },
    { text: "Expert witness Kapoor confirmed availability",  time: "Yesterday · Amit Joshi" },
    { text: "Infinity filed vakalatnama",                    time: "2 days ago · Court" },
  ],
};

// ── Case 5: Gupta Family Trust ─────────────────────────────────────────────
const GUPTA: CaseData = {
  id: "gupta_001",
  title: "In re: Gupta Family Trust — Succession Dispute",
  shortTitle: "Gupta Family Trust",
  court: "District Court, Ludhiana",
  caseNumber: "CS/FAM/089/2024",
  type: "Family · Succession",
  strengthScore: 79,
  strengthColor: GREEN,
  riskLevel: "Low Risk",
  documents: 14,
  daysToHearing: 55,
  hearingDate: "May 15, 2026 · 3:00 PM",
  judge: "Hon. District Judge S. Malhotra",
  amount: "₹4.2 Crore estate",
  summary: "Succession dispute over a trust estate worth ₹4.2 crore. Trustee Rajiv Gupta has excluded two daughters from inheritance citing an unregistered amendment to the trust deed. The amendment is likely void for non-registration under the Registration Act, 1908.\n\nRecommendation: Challenge unregistered deed amendment. File for partition. Rely on Hindu Succession Act §14 women's inheritance rights.",
  clauses: [
    { title: "Trust Deed Amendment",    risk: 28, color: GREEN, text: "Unregistered amendment excluding daughters", aiNote: "Void per Registration Act §17 — challenge immediately" },
    { title: "HSA § 14 Women's Rights", risk: 20, color: GREEN, text: "Daughters entitled under Hindu Succession Act", aiNote: "Absolute rights — trustee cannot exclude" },
    { title: "Trustee Conflicts",        risk: 62, color: AMBER, text: "Rajiv acting as trustee + beneficiary",        aiNote: "Conflict of interest — seek appointment of independent trustee" },
    { title: "Property Valuation",      risk: 45, color: AMBER, text: "3 properties not independently valued",        aiNote: "Order independent valuation before partition" },
    { title: "Adjacent Land Dispute",   risk: 35, color: GREEN, text: "2 acres in Ludhiana — title contested by 3rd party", aiNote: "Separate suit may be required" },
  ],
  timeline: [
    { title: "Trust Deed Executed",    desc: "Original Gupta Family Trust",               date: "Jan 2000",    color: GREEN, type: "past" },
    { title: "Patriarch Passed",       desc: "Mohan Gupta — estate triggers succession",   date: "Dec 2023",    color: AMBER, type: "past" },
    { title: "Amendment Produced",     desc: "Rajiv presents unregistered deed amendment", date: "Jan 2024",    color: RED,   type: "past" },
    { title: "Daughters File Suit",    desc: "CS/FAM/089/2024 — District Court",          date: "Mar 2024",    color: BLUE,  type: "past" },
    { title: "Status Quo Order",       desc: "Court freezes estate transfers",             date: "Apr 2024",    color: GREEN, type: "past" },
    { title: "Partition Suit Hearing", desc: "Arguments on deed validity",                 date: "May 15, 2026", color: BLUE, type: "future" },
  ],
  docs: [
    { name: "Original_Trust_Deed_2000.pdf",      pages: 12, meta: "Registered deed · Valid",            badge: "badge-green", label: "Favorable" },
    { name: "Amendment_2023_Unregistered.pdf",   pages: 3,  meta: "Unregistered · Void ab initio",      badge: "badge-red",   label: "Challenged" },
    { name: "Property_Title_Deeds.pdf",          pages: 21, meta: "3 properties — title verified",      badge: "badge-green", label: "Verified" },
    { name: "Status_Quo_Order_Apr2024.pdf",      pages: 4,  meta: "Court order — estate frozen",        badge: "badge-blue",  label: "Filed" },
    { name: "Valuation_Report_Draft.pdf",        pages: 8,  meta: "Independent valuation pending",      badge: "badge-amber", label: "Pending" },
  ],
  precedents: [
    { title: "Vineeta Sharma v. Rakesh Sharma", court: "Supreme Court", year: "2020", rel: "94% relevant", snippet: "Under Hindu Succession (Amendment) Act, 2005, daughters have equal coparcenary rights by birth. Trustee cannot exclude." },
    { title: "Surjit Lal Chhabada v. CIT", court: "Supreme Court", year: "1975", rel: "82% relevant", snippet: "Unregistered trust deed amendments transferring immovable property interests are void under Registration Act §17." },
    { title: "Ram Baran Prasad v. Ram Mohit Hazra", court: "Supreme Court", year: "1967", rel: "73% relevant", snippet: "Trustee-beneficiary conflict of interest warrants court-appointed independent trustee for estate management." },
  ],
  simulation: {
    plaintiff: "1. Unregistered deed amendment is void per Registration Act §17 — daughters inherit under original trust deed.\n2. Hindu Succession Act §14 grants absolute rights to female heirs — Rajiv's exclusion is ultra vires.\n3. Trustee-beneficiary conflict warrants appointment of independent trustee.",
    defence:   "1. Amendment is an expression of the patriarch's testamentary intent — equity should enforce it.\n2. Daughters received substantial gifts inter vivos — exhausted their share.\n3. Trust deed confers discretion on trustee for distribution.",
    judge:     "Registration Act §17 prima facie renders unregistered amendment void. HSA §14 rights cannot be contracted away. Independent trustee appointment under consideration.",
    plaintiff_score: 78, defence_score: 38,
    verdict: "Unregistered amendment declared void. Status quo maintained. Independent trustee appointed pending partition.",
    brief: "Victory likely on void amendment. Focus on HSA §14 absolute rights and Vineeta Sharma precedent. Secure independent valuation before partition hearing.",
    mermaid: `sequenceDiagram
    participant D as Daughters (Plaintiffs)
    participant J as Dist. Judge Malhotra
    participant R as Rajiv Gupta (Defendant)
    D->>J: Challenge unregistered deed amendment
    R->>J: Defends testamentary intent argument
    J->>D: Seeks Registration Act §17 argument
    D->>J: Amendment void — no registration under §17
    R->>J: Inter vivos gifts rebuts daughters' claim
    D->>J: HSA §14 absolute rights cannot be waived
    J->>J: Reviews Vineeta Sharma (2020 SC)
    J->>R: Amendment declared void
    J->>J: Appoints independent trustee`,
  },
  deadlines: [
    { date: "Apr 25", label: "Independent valuation order",         color: AMBER },
    { date: "May 1",  label: "Written arguments on deed validity",  color: AMBER },
    { date: "May 15", label: "Partition hearing — District Court",  color: "var(--text2)" },
  ],
  team: [
    { init: "RS", name: "Ranjit Sharma", role: "Lead Counsel",   bg: "var(--blue-bg)",  color: BLUE },
    { init: "SK", name: "Sunita Khanna", role: "Family Law Sp.", bg: "var(--green-bg)", color: GREEN },
  ],
  radar: [
    { label: "Evidence",     value: 82, max: 100 },
    { label: "Precedent",    value: 92, max: 100 },
    { label: "Clause Risk",  value: 28, max: 100 },
    { label: "Procedure",    value: 70, max: 100 },
    { label: "Counter Risk", value: 35, max: 100 },
  ],
  heatmap: [
    [28, 20, 62, 45, 35, 30],
    [22, 15, 55, 40, 28, 24],
    [35, 24, 68, 50, 40, 36],
    [24, 18, 58, 42, 32, 26],
    [30, 22, 64, 46, 36, 32],
  ],
  heatmapRowLabels: ["Deed Amendm.", "HSA Rights", "Conflict", "Valuation", "Land Title"],
  heatmapColLabels: ["Deed", "HSA", "Trustee", "Valuation", "Land", "Court"],
  activity: [
    { text: "Status quo order extended by 3 months",     time: "2 days ago · Court" },
    { text: "Independent valuation expert shortlisted",   time: "3 days ago · Sunita Khanna" },
    { text: "Vineeta Sharma precedent analysis complete", time: "1 week ago · AI" },
  ],
};

export const ALL_CASES: CaseData[] = [MEHTA, ARUN_PATEL, RELIANCE, NOVATECH, GUPTA];
