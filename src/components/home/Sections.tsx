import { caseStudies, certifications, certificationsUrl, journey, skills, wins } from '@/data/portfolio';
import { latestArticles, research } from '@/data/writing';
import { Copy, isPlaceholder } from '@/lib/placeholder';
import { formatDate } from '@/lib/dates';
import { LogoTile, Row, Section } from '@/components/home/Section';
import { logos } from '@/assets/logos';
import { BadgeCheck } from 'lucide-react';

export const Experience = () => (
  <Section id="experience" label="experience">
    <ul>
      {journey.map((j) => (
        <Row
          key={j.title + j.org}
          icon={<LogoTile src={j.logo ? logos[j.logo] : undefined} name={j.org} />}
          main={
            <>
              {j.org} <span className="font-normal text-ink-soft">· {j.title}</span>
            </>
          }
          sub={
            <span className="mt-1 block space-y-1">
              {j.points.map((p) => (
                <span key={p} className="block max-w-[60ch]">
                  {p}
                </span>
              ))}
            </span>
          }
          meta={j.when}
        />
      ))}
    </ul>
  </Section>
);

export const Projects = () => (
  <Section id="projects" label="projects" more={{ to: '/projects', label: 'All case studies' }}>
    <ul>
      {caseStudies.map((c) => {
        const lead = c.metrics.find((m) => !isPlaceholder(m.value));
        return (
          <Row
            key={c.id}
            href={`/projects#${c.id}`}
            main={c.title}
            sub={
              <>
                {c.kind}
                {lead && (
                  <>
                    {' · '}
                    <span className="text-blue-deep">
                      {lead.value} {lead.label}
                    </span>
                  </>
                )}
              </>
            }
          />
        );
      })}
    </ul>
  </Section>
);

export const Writing = () => (
  <Section id="writing" label="writing" more={{ to: '/writing' }}>
    <ul>
      {latestArticles(5).map((a) => (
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
);

export const ResearchAndDocs = () => (
  <Section id="research" label="research" more={{ to: '/writing#research', label: 'Abstract' }}>
    <ul>
      <Row
        href="/writing#research"
        main={<Copy value={research.title} />}
        sub={`${research.venue} · ${research.topic} · ${research.facts
          .slice(0, 2)
          .map((f) => `${f.value} ${f.label}`)
          .join(', ')}`}
      />
    </ul>
  </Section>
);

export const Stack = () => (
  <Section id="stack" label="stack">
    <dl className="space-y-3">
      {skills.map((g) => (
        <div key={g.name} className="grid gap-1 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
          <dt className="font-type text-xs leading-6 text-blue">{g.name}</dt>
          <dd className="text-sm leading-6 text-ink">{g.items.join(' · ')}</dd>
        </div>
      ))}
    </dl>
  </Section>
);

export const Recognition = () => (
  <Section id="recognition" label="recognition">
    <ul>
      {wins.map((w) => (
        <Row key={w.event} main={w.event} sub={w.result} />
      ))}
    </ul>
  </Section>
);

export const Certifications = () => (
  <Section id="certifications" label="certifications" more={{ to: certificationsUrl, label: 'On LinkedIn' }}>
    <ul>
      {certifications.map((c) => (
        <Row
          key={c.name}
          icon={<LogoTile src={logos[c.logo]} name={c.issuer} />}
          main={c.name}
          sub={
            <>
              {c.issuer}
              {c.credentialId && (
                <span className="ml-2 inline-flex items-center gap-1 rounded-sm border border-blue/30 bg-blue-soft/60 px-1.5 py-px align-middle font-type text-[0.7rem] text-blue-deep">
                  <BadgeCheck size={12} aria-hidden />
                  ID {c.credentialId}
                </span>
              )}
            </>
          }
          meta={c.issued}
        />
      ))}
    </ul>
  </Section>
);
