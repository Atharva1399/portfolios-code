// Writing: Medium articles and research. Titles, summaries and dates are
// Atharva's to fill in; replace each [WRITE: ...] / [ADD: ...] value.

export type Article = {
  id: string;
  title: string;
  summary: string;
  /** ISO date (YYYY-MM-DD). Leave as a placeholder until known. */
  date: string;
  readingMinutes: number | null;
  url: string;
};

// From https://medium.com/@athguy.dev (RSS, Nov 2026): tech posts only; reading time at 238 words a minute.
export const articles: Article[] = [
  {
    id: '5769bffa0708',
    title: 'I Bought a 20-Year-Old iPod, and I’ve Never Been Happier',
    summary: '[WRITE: one-line summary of what the reader learns]',
    date: '2025-08-11',
    readingMinutes: 3,
    url: 'https://medium.com/@athguy.dev/i-bought-a-20-year-old-ipod-and-ive-never-been-happier-5769bffa0708',
  },
  {
    id: 'a91594f78806',
    title: 'Code, Coffee, and Tariffs: An Indian Engineering Student’s Guide to the New Tech World Order',
    summary: '[WRITE: one-line summary of what the reader learns]',
    date: '2025-08-04',
    readingMinutes: 4,
    url: 'https://medium.com/@athguy.dev/code-coffee-and-tariffs-an-indian-engineering-students-guide-to-the-new-tech-world-order-a91594f78806',
  },
  {
    id: '87ca388c956a',
    title: 'Meet DaClean: The Smart Data Cleaner I Always Wanted (So I Built It!)',
    summary: '[WRITE: one-line summary of what the reader learns]',
    date: '2025-07-10',
    readingMinutes: 2,
    url: 'https://medium.com/@athguy.dev/meet-daclean-the-smart-data-cleaner-i-always-wanted-so-i-built-it-87ca388c956a',
  },
  {
    id: '38713f93b4e5',
    title: 'DeFi Protocol Architecture: A Builder’s Guide to What Actually Happens Under the Hood',
    summary: '[WRITE: one-line summary of what the reader learns]',
    date: '2025-06-15',
    readingMinutes: 6,
    url: 'https://medium.com/@athguy.dev/defi-protocol-architecture-a-builders-guide-to-what-actually-happens-under-the-hood-38713f93b4e5',
  },
  {
    id: 'f8648a400113',
    title: 'I Tested Every AI Writer for Content Creation here’s the One That Actually Gets It',
    summary: '[WRITE: one-line summary of what the reader learns]',
    date: '2025-05-29',
    readingMinutes: 5,
    url: 'https://medium.com/@athguy.dev/i-tested-every-ai-writer-for-content-creation-heres-the-one-that-actually-gets-it-f8648a400113',
  },
  {
    id: 'b16146e976af',
    title: 'The AI Revolution: How New Tech is Changing the Game for Athletes',
    summary: '[WRITE: one-line summary of what the reader learns]',
    date: '2025-05-28',
    readingMinutes: 3,
    url: 'https://medium.com/@athguy.dev/the-ai-revolution-how-new-tech-is-changing-the-game-for-athletes-b16146e976af',
  },
  {
    id: '091783ff7f52',
    title: 'Why Every Developer Will Need an AI Co-pilot by 2026 (And It’s Not What You Think)',
    summary: '[WRITE: one-line summary of what the reader learns]',
    date: '2025-05-26',
    readingMinutes: 4,
    url: 'https://medium.com/@athguy.dev/why-every-developer-will-need-an-ai-co-pilot-by-2026-and-its-not-what-you-think-091783ff7f52',
  },
];

/** Newest first; articles without a real date keep their listed order at the end. */
export const latestArticles = (count: number) =>
  [...articles]
    .sort((a, b) => {
      const ta = Date.parse(a.date);
      const tb = Date.parse(b.date);
      if (Number.isNaN(ta) && Number.isNaN(tb)) return 0;
      if (Number.isNaN(ta)) return 1;
      if (Number.isNaN(tb)) return -1;
      return tb - ta;
    })
    .slice(0, count);

export const research = {
  title: 'Consent-Bound Voice Cloning with Revocable Signed Provenance for Indian-Language Telephony Agents',
  venue: 'IEEE format · co-authored',
  topic: 'Auralis voice-consent safeguard',
  abstract:
    'Voice-cloning systems for Indian-language telephony agents make it easy to speak in someone else’s voice and hard to prove that the person ever agreed to it. We present a consent-bound cloning pipeline in which a voice can only be cloned after its owner records a spoken consent statement that is checked by speaker verification, and every clone carries signed provenance that ties generated audio back to that consent and can be revoked at any time, deleting the voice. We implement the design in Auralis, an open-source, local-first voice studio covering 22 Indian languages, and evaluate the consent check over 2,080 speaker-verification trials on synthetic voices (130 genuine and 1,950 impostor attempts), where it reaches an equal error rate of 0.08%. A spoofing test tells a more cautious story: five of six cloned-voice clips were accepted as the genuine speaker. We conclude that speaker verification alone cannot serve as proof of consent once high-quality cloning is available, and argue that signed, revocable provenance has to sit alongside it.',
  facts: [
    { value: '2,080', label: 'speaker-verification trials (synthetic voices)' },
    { value: '0.08%', label: 'equal error rate (EER)' },
    { value: '5 of 6', label: 'cloned-voice clips accepted' },
  ],
  /** Public PDF or preprint link. The button stays hidden until it's set. */
  pdfUrl: '',
};
