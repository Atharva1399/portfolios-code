import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import SiteLayout from '@/components/layout/SiteLayout';
import { Row, Section } from '@/components/home/Section';
import { caseStudies, moreProjects, type CaseLink, type CaseStudy } from '@/data/portfolio';
import { pageMeta } from '@/data/seo';
import { Copy, isPlaceholder, Slot } from '@/lib/placeholder';
import { useSeo } from '@/hooks/use-seo';

const LinkItem = ({ link }: { link: CaseLink }) => {
  if (!link.href) return <Slot>[ADD: {link.label} link]</Slot>;
  const internal = link.href.startsWith('/');
  const cls =
    'inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-white px-3 text-sm font-medium text-ink transition-colors hover:border-blue hover:text-blue';
  const icon = link.label === 'GitHub' ? <Github size={14} aria-hidden /> : null;
  return internal ? (
    <Link to={link.href} className={cls}>
      {icon}
      {link.label}
    </Link>
  ) : (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {icon}
      {link.label}
      <ArrowUpRight size={13} aria-hidden />
    </a>
  );
};

const Block = ({ title, value }: { title: string; value: string }) => (
  <section>
    <h3 className="font-type text-xs text-blue">{title}</h3>
    <p className="mt-1.5 max-w-[68ch] leading-relaxed text-ink">
      <Copy value={value} />
    </p>
  </section>
);

const Results = ({ study }: { study: CaseStudy }) => (
  <section>
    <h3 className="font-type text-xs text-blue">Results</h3>
    <dl className="mt-2 grid gap-2 sm:grid-cols-2">
      {study.metrics.map((m) => (
        <div key={m.label} className="rounded-md border border-border bg-white px-3.5 py-3 text-ink">
          <dt className="sr-only">{isPlaceholder(m.label) ? 'Metric' : m.label}</dt>
          <dd>
            <span className="block text-xl font-semibold leading-none text-blue tabular-nums">
              <Copy value={m.value} className="text-sm text-blue-deep" />
            </span>
            <span className="mt-1.5 block text-sm leading-snug text-ink-soft">
              <Copy value={m.label} className="text-blue-deep" />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

const CaseStudyArticle = ({ study }: { study: CaseStudy }) => (
  <article id={study.id} aria-labelledby={`${study.id}-title`} className="scroll-mt-24 border-t border-border py-10">
    <div>
      <div className="min-w-0">
        <h2
          id={`${study.id}-title`}
          className="font-display text-[1.5rem] font-black uppercase leading-none text-ink [font-stretch:120%]"
        >
          {study.title}
        </h2>
        <p className="mt-2 text-ink-soft">{study.kind}</p>
        <ul aria-label="Stack" className="mt-3 flex flex-wrap gap-1.5">
          {study.stack.map((s) => (
            <li key={s} className="rounded-sm border border-blue/40 px-2 py-0.5 font-type text-xs text-blue-deep">
              <Copy value={s} />
            </li>
          ))}
        </ul>

        <div className="mt-7 space-y-6">
          <Block title="Problem" value={study.problem} />
          <Block title="What I built" value={study.built} />
          {study.flow && (
            <figure className="max-w-[68ch] rounded-md border border-border bg-white p-3.5">
              <figcaption className="font-type text-xs text-blue">How it flows</figcaption>
              <ol className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-2 font-type text-xs text-ink">
                {study.flow.map((step, i) => (
                  <li key={step} className="flex items-center gap-1.5">
                    <span className="rounded-sm bg-blue-soft px-2 py-1">{step}</span>
                    {i < study.flow!.length - 1 && (
                      <span aria-hidden className="text-blue">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </figure>
          )}
          {study.role && <Block title="My role" value={study.role} />}
          {study.metrics.length > 0 && <Results study={study} />}
        </div>

        {study.links.length > 0 && (
          <section className="mt-7">
            <h3 className="font-type text-xs text-blue">Links</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {study.links.map((l) => (
                <LinkItem key={l.label} link={l} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  </article>
);

const ProjectsPage = () => {
  useSeo(pageMeta['/projects'], '/projects');

  return (
    <SiteLayout>
      <div className="column pb-16">
        <header className="pb-8 pt-28 sm:pt-32">
          <h1 className="font-display text-[2.1rem] font-black uppercase leading-[0.95] text-ink [font-stretch:125%] sm:text-[2.5rem]">
            Projects
          </h1>
          <p className="mt-5 max-w-[58ch] leading-relaxed text-ink">
            <Copy value="[WRITE: one or two sentences introducing these case studies]" />
          </p>
          <nav aria-label="Case studies" className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-type text-xs">
            {caseStudies.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="text-ink-soft transition-colors hover:text-blue">
                <span aria-hidden className="text-blue">
                  /{' '}
                </span>
                {s.title}
              </a>
            ))}
          </nav>
        </header>

        {caseStudies.map((s) => (
          <CaseStudyArticle key={s.id} study={s} />
        ))}

        <Section id="more-projects" label="more projects">
          <ul>
            {moreProjects.map((p) => (
              <Row key={p.title} href={p.href} main={p.title} sub={p.note} meta={p.kind} />
            ))}
          </ul>
        </Section>
      </div>
    </SiteLayout>
  );
};

export default ProjectsPage;
