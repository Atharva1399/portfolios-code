import { FileText } from 'lucide-react';
import SiteLayout from '@/components/layout/SiteLayout';
import { Row, Section } from '@/components/home/Section';
import { formatDate } from '@/lib/dates';
import { articles, research } from '@/data/writing';
import { profile } from '@/data/portfolio';
import { pageMeta } from '@/data/seo';
import { docs } from '@/lib/docs';
import { Copy, Slot } from '@/lib/placeholder';
import { useSeo } from '@/hooks/use-seo';

const Writing = () => {
  useSeo(pageMeta['/writing'], '/writing');

  return (
    <SiteLayout>
      <div className="column pb-16">
        <header className="pb-10 pt-28 sm:pt-32">
          <h1 className="font-display text-[2.1rem] font-black uppercase leading-[0.95] text-ink [font-stretch:125%] sm:text-[2.5rem]">
            Writing
          </h1>
          <p className="mt-5 max-w-[58ch] leading-relaxed text-ink">
            <Copy value="[WRITE: one or two sentences on what you write about and who it's for]" />
          </p>
        </header>

        <Section id="articles" label="articles" more={{ to: profile.medium, label: 'Medium' }}>
          <ul>
            {articles.map((a) => (
              <Row
                key={a.id}
                href={a.url || undefined}
                main={<Copy value={a.title} />}
                sub={<Copy value={a.summary} />}
                meta={
                  <>
                    {formatDate(a.date) ?? <Copy value={a.date} />}
                    {a.readingMinutes ? ` · ${a.readingMinutes} min` : ''}
                  </>
                }
              />
            ))}
          </ul>
        </Section>

        <Section id="research" label="research">
          <article>
            <h2 className="text-lg font-semibold leading-snug text-ink">
              <Copy value={research.title} />
            </h2>
            <p className="mt-1 font-type text-xs text-blue">
              {research.venue} · {research.topic}
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-2">
              {research.facts.map((f) => (
                <div key={f.label} className="rounded-md border border-border bg-white px-3 py-2.5">
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block text-lg font-semibold leading-none text-blue tabular-nums">{f.value}</span>
                    <span className="mt-1 block text-xs leading-snug text-ink-soft">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-5 font-type text-xs text-ink-soft">Abstract</h3>
            <p className="mt-1.5 max-w-[68ch] leading-relaxed text-ink">
              <Copy value={research.abstract} />
            </p>
            <p className="mt-5">
              {research.pdfUrl ? (
                <a
                  href={research.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-blue px-3.5 text-sm font-medium text-white transition-colors hover:bg-blue-deep"
                >
                  <FileText size={15} aria-hidden />
                  Read the paper (PDF)
                </a>
              ) : (
                <Slot>[ADD: PDF or preprint link in research.pdfUrl, if shareable]</Slot>
              )}
            </p>
          </article>
        </Section>

        <Section id="docs" label="documentation samples">
          <p className="mb-3 max-w-[58ch] text-sm leading-relaxed text-ink-soft">
            Topic-based docs written in Markdown and published from Git: each page is a file in the repository's{' '}
            <code className="rounded-sm bg-blue-soft px-1 font-type text-ink">/docs</code> folder.
          </p>
          <ul>
            {docs.map((d) => (
              <Row
                key={d.slug}
                href={`/docs/${d.slug}`}
                main={d.title}
                sub={<Copy value={d.description} />}
                meta={`${d.type} topic`}
              />
            ))}
          </ul>
        </Section>
      </div>
    </SiteLayout>
  );
};

export default Writing;
