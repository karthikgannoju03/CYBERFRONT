export const TICKER_ITEMS = [
  'VAPT',
  'SOC Operations',
  'API Security Testing',
  'Cloud Security Review',
  'Red Teaming',
  'Mobile App Security',
  'Source Code Review',
  'Incident Response',
  'Threat Intelligence',
  'Security Consulting',
];

export const TRUST_ITEMS = [
  { icon: '🚀', title: 'Product Launches', sub: 'Ship with confidence' },
  { icon: '💼', title: 'Investor Due Diligence', sub: 'Security-ready for Series A+' },
  { icon: '📋', title: 'Compliance Audits', sub: 'SOC 2, ISO 27001, GDPR' },
  { icon: '🏢', title: 'Enterprise Sales Reviews', sub: 'Pass security questionnaires' },
];

export const WHY_POINTS = [
  {
    strong: 'CEH-led engagements',
    text: ' — every assessment led by a certified professional with real-world attacker thinking and 6+ years in the field.',
  },
  {
    strong: 'Startup-friendly',
    text: ' — fast delivery (5–7 days), clear remediation steps, re-test after fixes, and pricing that makes sense early-stage.',
  },
  {
    strong: '60,000+ community',
    text: ' — our methodology is battle-tested publicly, which means it evolves with real threats.',
  },
  {
    strong: 'Full coverage, zero fluff',
    text: ' — every report is written for decision-makers, not just technical teams. NDA-ready from day one.',
  },
];

export const METRICS = [
  { num: '6+', label: 'Years of experience studying and defending against real-world attacks' },
  { num: '100%', label: 'Client confidentiality guaranteed — NDA signed before engagement begins' },
  { num: '5–7', label: 'Day turnaround for most startup assessments, retesting included' },
  { num: '24/7', label: 'SOC monitoring with zero gap in threat coverage' },
];

export const VAPT_CARDS = [
  {
    icon: '🌐',
    name: 'Web Application VAPT',
    desc: 'Full OWASP Top 10 coverage with deep manual testing on business logic, authentication flows, and data handling.',
    bullets: ['Auth bypass & session management', 'IDOR, XSS, SSRF, SQLi', 'Business logic flaws', 'File upload & access control'],
  },
  {
    icon: '⚙️',
    name: 'API Security Testing',
    desc: 'REST, GraphQL, and gRPC APIs tested against abuse, privilege escalation, and data leakage vectors.',
    bullets: ['JWT & OAuth flaws', 'Rate limit & auth abuse', 'Data leakage & BOLA', 'Privilege escalation'],
  },
  {
    icon: '☁️',
    name: 'Cloud Security Review',
    desc: 'AWS, Azure, and GCP misconfiguration review covering IAM, storage exposure, and workload vulnerabilities.',
    bullets: ['IAM policy analysis', 'S3/Blob/GCS exposure', 'Network & VPC review', 'Secrets & key management'],
  },
  {
    icon: '📱',
    name: 'Mobile App Security',
    desc: 'Android and iOS tested for local storage issues, token leaks, insecure communications, and API abuse.',
    bullets: ['Hardcoded secrets & keys', 'Insecure data storage', 'Token leaks & API abuse', 'Root/Jailbreak bypass'],
  },
  {
    icon: '💻',
    name: 'Source Code Review',
    desc: 'Manual and assisted static analysis to find secrets, insecure logic, and injection risks before production.',
    bullets: ['Secrets in codebase', 'Injection risk patterns', 'Insecure dependencies', 'Logic vulnerability mapping'],
  },
  {
    icon: '🔴',
    name: 'Red Team Operations',
    desc: 'Adversary simulation across people, process, and technology — testing your full defensive posture under realistic attack conditions.',
    bullets: ['Social engineering', 'Phishing simulations', 'Multi-vector attack chains', 'Detection & response audit'],
  },
];

export const PROCESS_STEPS = [
  { num: '01', name: 'Scope Call', desc: 'We understand your app, APIs, cloud environment, and what matters most to your business before touching anything.' },
  { num: '02', name: 'Testing', desc: 'Deep manual + automated exploitation-focused testing using real attacker tools, tactics, and techniques.' },
  { num: '03', name: 'Risk Report', desc: 'Executive summary for founders + technical findings for your dev team. Clear severity, clear steps.' },
  { num: '04', name: 'Fix Support', desc: 'We stay with your dev team through remediation — answering questions, reviewing fixes, and guiding patches.' },
  { num: '05', name: 'Retesting', desc: 'Every critical and high finding is verified closed. You get a certificate of remediation. Ship with confidence.' },
];

export const FAQ_ITEMS = [
  {
    q: 'How long does a VAPT engagement take?',
    a: "Most startup assessments are completed in 5–7 business days depending on scope. We'll give you a clear timeline after the initial scope call — before any commitment.",
  },
  {
    q: 'Do you sign an NDA before starting?',
    a: 'Yes, always. An NDA is signed before any scoping discussion begins. Your codebase, credentials, and findings are 100% confidential. We have never disclosed client information and never will.',
  },
  {
    q: 'Is retesting included in the price?',
    a: 'Yes. Every plan includes at least one retest cycle. After your team fixes the findings, we verify that vulnerabilities are fully closed and issue an updated report confirming remediation.',
  },
  {
    q: 'Do early-stage startups really need VAPT?',
    a: 'Yes — and the earlier the better. Vulnerabilities are far cheaper to fix before you scale. Investors increasingly ask for security assessments during due diligence, and a breach at launch can be fatal for an early-stage company. The cost of testing is a fraction of the cost of a breach.',
  },
  {
    q: 'Do you test APIs specifically?',
    a: 'Yes. API security is one of our core specialisations. We test REST, GraphQL, and gRPC APIs for JWT/OAuth flaws, rate limit abuse, BOLA/IDOR, privilege escalation, and data leakage — beyond what automated scanners detect.',
  },
  {
    q: 'What does the report look like?',
    a: 'Every report includes an executive summary for founders/investors (plain English, business impact), and a full technical findings section for your dev team (proof-of-concept, CVSS severity, step-by-step remediation). Contact us to request a sample report.',
  },
  {
    q: 'Do you help with fixing the vulnerabilities?',
    a: "Yes. We provide detailed remediation guidance in the report and stay available to support your dev team through the fix process — answering questions, reviewing patches, and advising on implementation. We don't just hand over a report and disappear.",
  },
];

export const HERO_MICRO = ['Confidential NDA', 'Detailed Report', 'Fast Turnaround', 'Retesting Included'];

export const HERO_STATS = [
  { num: '6+', label: 'Years Exp.' },
  { num: '60K+', label: 'Community' },
  { num: 'CEH', label: 'Certified' },
];
