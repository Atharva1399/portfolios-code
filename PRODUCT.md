# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, confirmed Nov 2026. **Hiring teams for technical-writing and content-engineering roles** (for example a product-docs team working on GenAI tooling) screen for a writing sample plus a coding or GenAI project, and value clear, concise, fact-based English, topic-based docs, Markdown and docs-as-code, RAG and semantic search, and awareness of AI failure modes such as hallucination. The second audience is the developer community: engineers, builders and the DevRel audience who find Atharva through GitHub, LinkedIn, talks or posts. They arrive curious, often from a link, and want to know quickly what Atharva builds, whether it's real, and where to follow or reach them. Recruiters and potential clients may also visit, but the site is not optimised for them.

## Product Purpose

A personal portfolio for Atharva Gaikwad. It exists to establish credibility with fellow developers: show real work, make the code inspectable, and make it easy to connect (GitHub, LinkedIn, email, contact form). Success means a visiting developer leaves understanding what Atharva works on, having opened at least one repo or social link.

## Positioning

**An engineer who writes about and builds GenAI systems** (Nov 2026). Writing proof (articles, research, documentation samples) now sits beside the builds: "a strong writer who understands technology", not a coder who happens to write. Generative AI, LLMs, RAG and multi-agent systems remain the subject matter. Full-stack, DevRel and **Web3 are clearly secondary range** (confirmed Oct 2026: Web3 projects and skills appear, but never as a co-headline).

## Operating Context

- Single-page site, visited mostly from links shared in developer spaces; often on mobile.
- Visitors verify claims by clicking through to GitHub repositories.
- Contact happens via email, LinkedIn, GitHub, or the on-site form (EmailJS).

## Capabilities and Constraints

- Stack: Vite + React 18 + TypeScript + Tailwind + shadcn/ui, with framer-motion. Scaffolded with Lovable. Dev server on port 8080.
- Routes: `/` (Intro with portrait, then compact sections: writing, projects, github, experience, research & docs, stack, recognition, contact), `/writing` (Articles, Research, Documentation samples), `/projects` (four case studies plus More projects), `/docs/:slug`.
- Content: `src/data/portfolio.ts` (profile, case studies, experience), `src/data/writing.ts` (articles, research), `src/data/seo.ts` (page titles and descriptions), and Markdown docs in `/docs` (docs-as-code; "Edit on GitHub" links point at `main`).
- **Atharva writes all narrative copy.** Articles, guides, case-study text and intros stay as `[WRITE: …]` / `[ADD: …]` slots until Atharva fills them; never write them on Atharva's behalf. `npm run build` reports how many remain.
- `npm run build` also writes per-route HTML with each page's title, description and Open Graph tags (build/route-meta.ts). Set `SITE_URL` in src/data/seo.ts to add og:url and canonical links.
- Contact form sends through EmailJS (service, template and public key are hard-coded in `src/components/Contact.tsx`).
- The Services/freelance section was dropped (Oct 2026).
- Public contact (confirmed Oct 2026): email, GitHub, LinkedIn, and Medium (https://medium.com/@athguy.dev). The phone number stays off the site.
- Articles come from the Medium RSS feed (https://medium.com/feed/@athguy.dev), **tech posts only** (confirmed Nov 2026): political pieces stay on Medium and are not listed. Titles, dates, reading time and links are copied from the feed into `src/data/writing.ts`; one-line summaries stay `[WRITE]` slots for Atharva.
- **Open:** production site URL; research PDF/preprint link; GitHub and demo links for the four case studies; ActualOne dates; one-line summaries for the seven articles.

## Brand Commitments

- Name: Atharva Gaikwad, with the "AG" monogram in the header. The "Atharva.dev" wordmark was removed at Atharva's request (Oct 2026); do not reintroduce it.
- Hero voice: "Hey, I'm Atharva, your friendly neighborhood tech guy." Friendly, informal and first-person.

## Evidence on Hand

- Source of truth: Atharva's resume (Oct 2026), which supersedes the older site timeline.
- Education: B.Tech CSE, MIT ADT University, Pune (Aug 2023 – Jul 2027), CGPA 8.13.
- Experience (site follows the resume, Nov 2026): AI Agent Intern, Quensulting AI (Oct 2026 – present); GenAI Intern, Tata Communications (May – Jun 2025); Co-founder & DevRel, WeConn (Mar – Nov 2025). ActualOne is not listed (not on the resume).
- Resume: `public/Atharva_Gaikwad_Resume.pdf`, previewed in-site at `/resume` with pdf.js (some browsers download PDFs instead of showing them).
- Research paper title: "Consent-Bound Voice Cloning with Revocable Signed Provenance for Indian-Language Telephony Agents".
- Case-study facts (sourced 28 Nov 2026 from the repos and Atharva's own project sessions; keep the conditions with the numbers):
  - Hybrid search: presented as a retrieval pipeline only. Never name who it was built for, the search it replaced, the deployment, or any internal comparison; keep it free of sensitive data (Atharva, 28 Nov). Public metrics: median latency 5.4 s → 2.9 s (−46%); 36/36 query filters read correctly.
  - Auralis (team project, upstream github.com/ayushcody/auralis, private as of 28 Nov; add its GitHub link only once the repo is public): 22 Indian languages; time to first audio p50 2.06 s, 93% under 3 s (RTX 3050 Ti); consent-check EER 0.08% on 2,080 **synthetic-voice** trials; 5 of 6 cloned clips accepted; 4 merged commits (5 more unmerged); IEEE paper co-authored, not yet published.
  - Vakya (Gnani Great Indian AI Internship Challenge, upstream ayushcody/vakya): no My role block and no mention of the interview-round selection (Atharva's call, 28 Nov). Problem and What I built follow the README. Metrics from the README: 96% fields heard at 0 dB, 100% to 5 dB (synthetic calls); 0.8 s median recognition; Caller Theatre 9/9 scenarios, 41/41 fields; 3,152 + 632 tests. Demo film 59 s, no public URL yet.
  - Email-to-Report and AI Support Desk: no metrics exist; do not invent any.
- Roomtone (github.com/Atharva1399/Roomtone, team of four; teammates are not named on the site, and case studies have no What I learned block, per Atharva 28 Nov): AI interior paint palettes from one room photo. Own fine-tuned SegFormer-B4 (Roomtone-Surface) at 74.47% mIoU vs 74.01% on 933 unseen ADE20K rooms, 11% less paint leak; own ranker (Roomtone-Palette); 9,707 real paints; ~0.15 s previews; fully local on a 4 GB GPU; 62/62 tests.
- Research: an IEEE-format paper on the Auralis voice-consent safeguard: 2,080 speaker-verification trials, 0.08% EER, and cloned voices could bypass it.
- AI projects: AI Support Desk (multi-agent RAG), Email Analyzer & Report Generator, Brain Tumor Detection with YOLOv8 (github.com/Atharva1399/brain-tumor-detector), DaClean (github.com/Atharva1399/DaClean), AutoViron (github.com/Atharva1399/autoviron), AI agent-based learning environment.
- Web3 projects: EkMat (ZK-SNARK voting), Fundora (github.com/FundoraInvoice/Fundora-Invoices), VestaFi, Ayurvedic Herb Traceability (Polygon + IPFS).
- Achievements: Top 50 grand finalist, VOIS 2026 Innovation Hackathon; led teams to Smart India Hackathon Round 2 twice. Certifications: the 10 on LinkedIn (IBM, Cognitive Class, Cisco ×3, AWS Academy, Simplilearn, Microsoft, Tableau, Meta), listed in `src/data/portfolio.ts`; LinkedIn is the source of truth (Nov 2026). Clubs: Mirage AR/VR, AWS Cloud Club.
- Photo: `src/assets/atharva.jpg` (supplied by Atharva) and its keyed cutout `src/assets/atharva-cutout.png`.
- Links: GitHub github.com/Atharva1399, LinkedIn linkedin.com/in/atharva-gaikwad-72ba25295, email atharvaagaikwad04@gmail.com.
- **Absent:** testimonials, metrics, star counts, press, project screenshots. Do not fabricate any.

## Product Principles

1. **Show the work, link the code.** Every claim should point at something a developer can open and inspect.
2. **Writing is proof.** Every build should be paired with writing about it: a case study, a doc or an article.
3. **Talk like a peer.** Write for developers, not buyers: no sales funnels or service-menu language.
4. **Current or absent.** Stale or speculative content (future plans, old roles framed as present) is worse than none.
