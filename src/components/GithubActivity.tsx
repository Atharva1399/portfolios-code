import { useEffect, useMemo, useRef, useState } from 'react';
import { profile } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { Section } from '@/components/home/Section';

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const USER = 'Atharva1399';
// Public mirror of the GitHub contribution calendar (no token needed, CORS-enabled)
const API = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;

const LEVEL = ['bg-blue-soft/70', 'bg-blue/30', 'bg-blue/55', 'bg-blue/80', 'bg-blue'];

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', opts);

/** Groups days into Sunday-first week columns, padding the first week. */
const toWeeks = (days: Day[]) => {
  const weeks: (Day | null)[][] = [];
  let week: (Day | null)[] = Array(new Date(`${days[0].date}T00:00:00`).getDay()).fill(null);
  for (const d of days) {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);
  return weeks;
};

const stats = (days: Day[]) => {
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  return {
    total: days.reduce((a, d) => a + d.count, 0),
    active: days.filter((d) => d.count).length,
    longest,
  };
};

const GithubActivity = () => {
  const [days, setDays] = useState<Day[] | null>(null);
  const [failed, setFailed] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(API, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { contributions: Day[] }) => setDays(d.contributions))
      .catch((e) => e.name !== 'AbortError' && setFailed(true));
    return () => ctrl.abort();
  }, []);

  const weeks = useMemo(() => (days?.length ? toWeeks(days) : []), [days]);
  const s = useMemo(() => (days?.length ? stats(days) : null), [days]);

  // On narrow screens, start the graph at the most recent weeks
  useEffect(() => {
    if (weeks.length && scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [weeks]);

  const monthLabels = weeks.map((w, i) => {
    const first = w.find(Boolean);
    const prev = weeks[i - 1]?.find(Boolean);
    return first && (!prev || first.date.slice(5, 7) !== prev.date.slice(5, 7))
      ? fmt(first.date, { month: 'short' })
      : '';
  });

  return (
    <Section id="github" label="github" more={{ to: profile.github, label: 'Profile' }}>
      <figure>
        {failed ? (
          <p className="py-10 text-center text-ink-soft">
            Couldn’t load the contribution graph right now.{' '}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue underline underline-offset-4"
            >
              See it on GitHub
            </a>
            .
          </p>
        ) : (
          <div ref={scroller} className="overflow-x-auto pb-1 [scrollbar-width:thin]">
            <div
              role="img"
              aria-label={
                s
                  ? `GitHub contribution graph: ${s.total} contributions on ${s.active} days in the last year.`
                  : 'GitHub contribution graph, loading.'
              }
              className="inline-grid min-w-full grid-flow-col gap-[3px] [grid-template-rows:auto_repeat(7,minmax(0,1fr))]"
              style={{ gridTemplateColumns: `repeat(${weeks.length || 53}, minmax(9px, 1fr))` }}
            >
              {(weeks.length ? weeks : Array.from({ length: 53 }, () => Array(7).fill(null))).map((w, wi) => (
                <div key={wi} className="contents">
                  <span
                    aria-hidden
                    className="h-4 whitespace-nowrap font-type text-[0.7rem] leading-none text-ink-soft"
                  >
                    {monthLabels[wi]}
                  </span>
                  {w.map((d: Day | null, di: number) =>
                    d ? (
                      <span
                        key={d.date}
                        title={`${d.count || 'No'} contribution${d.count === 1 ? '' : 's'} on ${fmt(d.date, { day: 'numeric', month: 'short', year: 'numeric' })}`}
                        className={cn(
                          'aspect-square rounded-[2px] transition-transform duration-150 hover:scale-125',
                          LEVEL[d.level],
                        )}
                      />
                    ) : (
                      <span
                        key={`${wi}-${di}`}
                        className={cn(
                          'aspect-square rounded-[2px]',
                          weeks.length ? '' : 'animate-pulse bg-blue-soft/60',
                        )}
                      />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
        <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft">
          <span className="tabular-nums">
            {s
              ? `${s.total} contributions · ${s.active} active days · longest streak ${s.longest} ${s.longest === 1 ? 'day' : 'days'}`
              : 'Public contributions over the last 12 months.'}
          </span>
          <span aria-hidden className="flex items-center gap-1.5 font-type text-xs">
            Less
            {LEVEL.map((c) => (
              <span key={c} className={cn('h-3 w-3 rounded-[2px]', c)} />
            ))}
            More
          </span>
        </figcaption>
      </figure>
    </Section>
  );
};

export default GithubActivity;
