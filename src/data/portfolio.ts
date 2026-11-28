// Single source of truth for portfolio content (resume, Oct 2026).

export const profile = {
  name: 'Atharva Gaikwad',
  role: 'GenAI Engineer',
  location: 'Pune, India',
  email: 'atharvaagaikwad04@gmail.com',
  github: 'https://github.com/Atharva1399',
  linkedin: 'https://www.linkedin.com/in/atharva-gaikwad-72ba25295/',
  // Set this to the Medium profile URL to show the Medium link.
  medium: 'https://medium.com/@athguy.dev',
  // Source repo, used for the docs' "Edit on GitHub" links.
  repo: 'https://github.com/Atharva1399/portfolios-code',
};

export type Metric = { value: string; label: string };
export type CaseLink = { label: string; href: string };

/** Case studies: narrative fields are Atharva's to write; metrics are real. */
export type CaseStudy = {
  id: string;
  tab: string;
  title: string;
  kind: string;
  stack: string[];
  problem: string;
  built: string;
  /** Leave empty to hide the My role block. */
  role: string;
  metrics: Metric[];
  /** Pipeline sketch, drawn as labelled steps. */
  flow?: string[];
  /** An empty href renders as an [ADD] slot until the link exists. */
  links: CaseLink[];
};

// Case-study facts come from each project's repo and Atharva's own project sessions (Nov 2026).
// Metric labels carry their test conditions.
export const caseStudies: CaseStudy[] = [
  {
    id: 'roomtone',
    tab: 'Roomtone',
    title: 'Roomtone',
    kind: 'Computer vision + local LLM · real paint palettes from one room photo · team of four',
    stack: ['Python', 'FastAPI', 'PyTorch', 'SegFormer-B4', 'SAM', 'Ollama · Gemma 3', 'React', 'TypeScript'],
    problem:
      'Problem statement PS 39, an AI interior colour palette suggester: from one room photo, suggest wall-paint palettes with previews, explain each choice and let the user refine them. It is for people choosing paint for their own room without design training, judged by a hackathon jury whose two questions were how a palette is derived and how believable the previews are.',
    built:
      'V1 used off-the-shelf models (SegFormer, SAM, a local LLM) behind a FastAPI backend and a React studio. For V2 the team trained two models of its own: Roomtone-Surface, a SegFormer-B4 fine-tuned on 9,263 indoor ADE20K rooms, and Roomtone-Palette, a 56k-parameter ranker trained on 10,193 measured rooms. Every suggestion snaps to one of 9,707 real paints and is previewed on the photo’s own walls and light, fully offline.',
    role: 'System architecture, backend integration (API, room cache, the V1/V2 switch) and training both V2 models.',
    metrics: [
      { value: '9,707', label: 'real paint colours from four brands, matched by CIEDE2000' },
      { value: '74.47%', label: 'mIoU for our fine-tuned SegFormer-B4 vs 74.01%, 933 unseen rooms' },
      { value: '11%', label: 'less paint leaking onto furniture (6.68% → 5.94%)' },
      { value: '0.15 s', label: 'per colour preview, fully offline on a 4 GB GPU' },
      { value: '7.4 → 2.6 px', label: 'edge smear on 300 hand-labelled rooms' },
      { value: '0.401', label: 'palette-ranker MRR vs 0.170 before, 932 test rooms' },
    ],
    flow: ['Room photo', 'Segment', 'Measure (CIELAB)', 'Harmonise', 'Rank', 'Snap to paint', 'Preview'],
    links: [{ label: 'GitHub', href: 'https://github.com/Atharva1399/Roomtone' }],
  },
  {
    id: 'vakya',
    tab: 'Vakya',
    title: 'Vakya',
    kind: 'Voice AI phone front desk · Gnani Great Indian AI Internship Challenge',
    stack: ['Gnani Prisma · Timbre', 'Gemini', 'Vobiz', 'Google Calendar', 'WhatsApp', 'Next.js'],
    // From the Vakya README (github.com/ayushcody/vakya), Nov 2026
    problem:
      'Clinics miss calls because the front desk is busy with the person in front of them. Vakya answers the phone in Hindi, Marathi or English, books a free slot and sends the confirmation on WhatsApp.',
    built:
      'A phone front desk that picks up real calls on an Indian mobile number and says it is an AI. It understands Hindi, Marathi, English and mixed speech through Gnani Prisma and speaks through Gnani Timbre. It checks the schedule, offers a free time, reads the day, time and phone number back (re-reading any corrected digit) and books only after the caller says yes; bookings can be moved or cancelled the same way. Each booking creates, moves or deletes a Google Calendar event and sends a WhatsApp confirmation in English, Hindi or Marathi. It remembers callers by phone number and keeps a signed receipt of every booking. The owner gets a desk to watch calls live, take one over, edit schedules and see every booking with its proof, including a phone-sized desk and a browser call mode that needs no phone.',
    role: '',
    metrics: [
      { value: '96%', label: 'of names, days and times heard at 0 dB noise; 100% down to 5 dB (synthetic calls)' },
      { value: '0.8 s', label: 'median speech-recognition time per clip' },
      { value: '41 / 41', label: 'booking fields right across 9 scripted Caller Theatre scenarios' },
      { value: '3,784', label: 'automated tests passing (3,152 backend, 632 frontend)' },
    ],
    links: [],
  },
  {
    id: 'auralis',
    tab: 'Auralis',
    title: 'Auralis',
    kind: 'Open-source voice AI studio · voice cloning with spoken consent · team project',
    stack: ['FastAPI', 'Next.js', 'PyTorch · CUDA', 'Qwen3-TTS', 'Kokoro', 'Whisper', 'BGE-M3', 'Ollama · Llama 3.2'],
    problem:
      'Good voice AI is mostly cloud-only and English-first, and voice cloning is easy to misuse. Auralis set out to give creators and developers an open studio that runs on their own GPU, speaks 22 Indian languages, clones a voice only with the speaker’s spoken consent, and powers voice agents that answer from their own documents.',
    built:
      'An open-source voice studio: voice cloning with spoken consent, checked by speaker verification, and voice agents that answer from your documents, across 22 Indian languages.',
    role: 'Fixed a CUDA crash where float16 turned sampling probabilities into NaN (switched to bfloat16), fixed Windows warm-up, the webpack setup and voice-picker names: 4 merged commits. Co-authored the IEEE-format paper on the consent safeguard.',
    metrics: [
      { value: '22', label: 'Indian languages' },
      { value: '2.06 s', label: 'median time to first audio on an RTX 3050 Ti (4 GB); 93% under 3 s' },
      { value: '0.08%', label: 'consent-check EER on 2,080 synthetic-voice trials' },
      { value: '5 of 6', label: 'cloned-voice clips accepted: the safeguard can be bypassed' },
      { value: '4', label: 'merged commits' },
    ],
    links: [{ label: 'Research paper', href: '/writing#research' }],
  },
  {
    id: 'hybrid-search',
    tab: 'Hybrid Search',
    title: 'LLM-Assisted Hybrid Search',
    kind: 'Retrieval pipeline · hybrid search with LLM checks',
    stack: ['BM25', 'Dense embeddings', 'Vector database', 'Cross-encoder reranking', 'LLM query parsing'],
    problem:
      'Keyword search alone misses documents described in different words, and pure semantic search ignores hard constraints like dates and categories. The goal was one pipeline that respects both.',
    built:
      'A filter-first hybrid retrieval pipeline. An LLM turns each query into structured filters; BM25 and dense vector retrieval find candidates inside those filters; a reranker orders them; and a lightweight LLM relevance check drops results that don’t answer the query.',
    role: 'Designed and built the whole pipeline.',
    flow: ['Query', 'LLM filters', 'BM25 + dense', 'Rerank', 'LLM check', 'Results'],
    metrics: [
      { value: '46%', label: 'lower median latency (5.4 s → 2.9 s)' },
      { value: '36 / 36', label: 'query filters read correctly' },
    ],
    links: [],
  },
  {
    id: 'email-to-report',
    tab: 'Email-to-Report',
    title: 'Email-to-Report Generator',
    kind: 'LLM document automation',
    stack: ['Python', 'React', 'LLM APIs'],
    problem:
      'Turning long email threads into reports means reading every message, pulling out the facts, and retyping them into documents, spreadsheets and slides by hand.',
    built:
      'An email-to-report generator. A parser reads the email content and extracts its structure: senders, dates, key points, figures and action items. Prompt-engineered LLM steps turn that into clean sections, and the app writes them out as a Word report, an Excel sheet and a PowerPoint deck, all from a React front end.',
    role: 'Solo project: I designed and built all of it.',
    metrics: [
      { value: '3 formats', label: 'Word, Excel and PowerPoint generated from one email' },
      { value: 'End to end', label: 'parsing, structuring and formatting run without manual copying' },
    ],
    flow: ['Inbox', 'Parser', 'LLM', '.docx · .xlsx · .pptx'],
    links: [],
  },
  {
    id: 'support-desk',
    tab: 'Support Desk',
    title: 'AI Support Desk',
    kind: 'Multi-agent RAG system',
    stack: ['Python', 'React', 'Express', 'Firebase'],
    // Drafted from the resume description (Nov 2026); there are no measured results yet.
    problem:
      'Support teams lose hours sorting incoming queries and answering the same questions by hand. The aim was to route every query to the right category automatically and answer it from the company’s own documentation, so people only step in when a query really needs them.',
    built:
      'A multi-agent support desk. A classifier agent sorts each incoming query into its category; a retriever pulls the most relevant passages for that category from the knowledge base; a resolver agent writes a context-aware reply grounded in those passages (RAG). The agents and retrieval run in Python, an Express API connects them to a React front end, and Firebase stores the data.',
    role: 'Designed the multi-agent architecture and the RAG pipelines.',
    metrics: [],
    flow: ['Query', 'Classifier agent', 'Retriever', 'Resolver agent', 'Reply'],
    links: [],
  },
];

export type MoreProject = { title: string; kind: string; note: string; href?: string };

/** Earlier builds, listed compactly under the case studies. */
export const moreProjects: MoreProject[] = [
  {
    title: 'Brain Tumor Detection',
    kind: 'Computer vision · YOLOv8',
    note: 'YOLOv8 models trained on MRI datasets to detect tumors.',
    href: 'https://github.com/Atharva1399/brain-tumor-detector',
  },
  {
    title: 'DaClean',
    kind: 'Python package',
    note: 'Automates data-cleaning workflows with repeatable steps.',
    href: 'https://github.com/Atharva1399/DaClean',
  },
  {
    title: 'AutoViron',
    kind: 'Python package',
    note: "Detects a project's dependencies and creates its virtual environment.",
    href: 'https://github.com/Atharva1399/autoviron',
  },
  {
    title: 'EkMat',
    kind: 'Web3 · ZK voting',
    note: 'Privacy-preserving e-voting on Ethereum with ZK-SNARKs.',
  },
  {
    title: 'Fundora',
    kind: 'Web3 · invoice DeFi',
    note: 'Tokenises unpaid SME invoices as NFTs for liquidity on Base.',
    href: 'https://github.com/FundoraInvoice/Fundora-Invoices',
  },
  { title: 'VestaFi', kind: 'Web3 · DeFi staking', note: 'A DeFi staking platform.' },
  {
    title: 'Herb Traceability',
    kind: 'Web3 · Polygon + IPFS',
    note: 'Traces Ayurvedic herbs from farm to shelf on Polygon.',
  },
];

export type SkillGroup = { name: string; spine: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    name: 'AI / ML',
    spine: 'AI · ML',
    items: [
      'Generative AI',
      'LLMs',
      'RAG pipelines',
      'Prompt engineering',
      'Multi-agent systems',
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'YOLOv8',
    ],
  },
  {
    name: 'Languages',
    spine: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'C#', 'Solidity'],
  },
  {
    name: 'Full-stack',
    spine: 'Full-stack',
    items: ['React', 'Next.js', 'Node.js', 'Express', 'REST APIs', 'Tailwind CSS'],
  },
  {
    name: 'Data & tools',
    spine: 'Data · Tools',
    items: ['ChromaDB', 'MongoDB', 'Firebase', 'Docker', 'Git', 'Postman', 'Power BI'],
  },
  {
    name: 'Web3',
    spine: 'Web3',
    items: ['Solidity', 'Hardhat', 'Ethers.js', 'IPFS', 'Polygon', 'ZK-SNARKs (Circom, SnarkJS)'],
  },
];

export type JourneyEntry = {
  when: string;
  title: string;
  org: string;
  points: string[];
  /** DevRel roles: the writing this role produced. */
  writing?: string;
  /** Key into src/assets/logos. */
  logo?: string;
};

// Roles and bullets follow Atharva's resume (Nov 2026).
export const journey: JourneyEntry[] = [
  {
    when: 'Oct 2026 – Present',
    title: 'AI Agent Intern',
    org: 'Quensulting AI',
    logo: 'quensulting',
    points: [
      'Building LLM agents and retrieval pipelines for production AI features, from query understanding to ranking.',
      'Evaluating agent and search quality with LLM-as-judge evals and latency benchmarks before rollout.',
    ],
  },
  {
    when: 'May – Jun 2025',
    title: 'GenAI Intern',
    org: 'Tata Communications',
    logo: 'tata',
    points: [
      'Built LLM-based intent classification for free-text data, mapping incoming text to predefined intent categories to replace manual tagging.',
      'Automated end-to-end processing and categorization workflows for large-scale text data, removing manual triage steps.',
      'Evaluated and refined GenAI approaches with cross-functional engineering teams ahead of rollout.',
    ],
  },
  {
    when: 'Mar – Nov 2025',
    title: 'Co-founder & DevRel',
    org: 'WeConn',
    logo: 'weconn',
    points: [
      'Co-founded a developer community and ran hands-on workshops on GenAI and Web3, connecting students with industry practitioners.',
    ],
  },
  {
    when: '2023 – 2027',
    title: 'B.Tech, Computer Science',
    org: 'MIT ADT University · CGPA 8.13',
    logo: 'mitadt',
    points: ['Data structures & algorithms, DBMS, operating systems, computer networks and machine learning.'],
  },
];

export const wins = [
  { event: 'VOIS 2026 Innovation Hackathon', result: 'Top 50 grand finalist' },
  { event: 'Smart India Hackathon', result: 'Led teams to Round 2, twice' },
];

export type Certification = { name: string; issuer: string; issued: string; credentialId?: string; logo: string };

// From LinkedIn > Licenses & certifications (28 Nov 2026), newest first.
export const certificationsUrl = 'https://www.linkedin.com/in/atharva-gaikwad-72ba25295/details/certifications/';

export const certifications: Certification[] = [
  {
    name: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM',
    issued: 'Sep 2026',
    credentialId: 'BAX3W756810B',
    logo: 'ibm',
  },
  {
    name: 'Data Visualization with R',
    issuer: 'Cognitive Class',
    issued: 'May 2026',
    credentialId: '1632c301dc514f4dad66ab2350eebf62',
    logo: 'cognitiveclass',
  },
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', issued: 'Apr 2026', logo: 'cisco' },
  {
    name: 'AWS Academy Graduate: Cloud Foundations',
    issuer: 'Amazon Web Services (AWS)',
    issued: 'Apr 2026',
    logo: 'aws',
  },
  {
    name: 'Introduction Course to Autoencoders, VAEs, and GANs',
    issuer: 'Simplilearn',
    issued: 'Apr 2026',
    credentialId: 'FL6CDESU6L59',
    logo: 'simplilearn',
  },
  {
    name: 'Data Modeling in Power BI',
    issuer: 'Microsoft',
    issued: 'Apr 2026',
    credentialId: 'BHNZ3ESRBGFR',
    logo: 'microsoft',
  },
  {
    name: 'Introduction to Tableau',
    issuer: 'Tableau',
    issued: 'Oct 2025',
    credentialId: 'WSPLAV2V0G5Q',
    logo: 'tableau',
  },
  { name: 'Operating Systems Basics', issuer: 'Cisco Networking Academy', issued: 'Feb 2025', logo: 'cisco' },
  { name: 'Networking Basics', issuer: 'Cisco Networking Academy', issued: 'Feb 2025', logo: 'cisco' },
  { name: 'Programming in Python', issuer: 'Meta', issued: 'Feb 2025', credentialId: 'JVRTCFDGY8I6', logo: 'meta' },
];

export const clubs = ['Mirage AR/VR Club, technical team', 'AWS Cloud Club, member'];
