import { FileText } from 'lucide-react';
import SiteLayout from '@/components/layout/SiteLayout';
import { Row, Section } from '@/components/home/Section';
import { formatDate } from '@/lib/dates';
import { articles, research } from '@/data/writing';
import { profile } from '@/data/portfolio';
import { pageMeta } from '@/data/seo';
import { Copy } from '@/lib/placeholder';
import { useSeo } from '@/hooks/use-seo';
import { ScrambleText } from '@/components/ui/motion-scramble-text';

const Writing = () => {
  useSeo(pageMeta['/writing'], '/writing');

  return (
    <SiteLayout>
      <div className="column pb-16">
        <header className="pb-10 pt-28 sm:pt-32">
          <h1 className="font-display text-[2.9rem] uppercase leading-[0.9] text-ink sm:text-[3.5rem]">
            <ScrambleText text="Writing" duration={800} />
          </h1>
        </header>

        <Section id="articles" label="articles" more={{ to: profile.medium, label: 'Medium' }}>
          <ul>
            {articles.map((a) => (
              <Row
                key={a.id}
                href={a.url || undefined}
                main={<Copy value={a.title} />}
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
            <h2 className="font-display text-[1.75rem] leading-[1.05] text-ink">
              <ScrambleText text={research.title} duration={900} />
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
            {research.pdfUrl && (
              <p className="mt-5">
                <a
                  href={research.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-blue px-3.5 text-sm font-medium text-white transition-colors hover:bg-blue-deep"
                >
                  <FileText size={15} aria-hidden />
                  Read the paper (PDF)
                </a>
              </p>
            )}
          </article>
        </Section>
      </div>
    </SiteLayout>
  );
};

export default Writing;
