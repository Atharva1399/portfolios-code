import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ScrambleText } from '@/components/ui/motion-scramble-text';

/** A quiet homepage section: a typewriter "/ label", an optional "View all", then its rows. */
export const Section = ({
  id,
  label,
  more,
  children,
}: {
  id: string;
  label: string;
  more?: { to: string; label?: string };
  children: ReactNode;
}) => (
  <section id={id} aria-labelledby={`${id}-label`} className="scroll-mt-24 border-t border-border py-10">
    <div className="flex items-baseline justify-between gap-4">
      <h2 id={`${id}-label`} className="font-type text-sm text-ink-soft">
        <span aria-hidden className="text-blue">
          /{' '}
        </span>
        <ScrambleText text={label} />
      </h2>
      {more &&
        (() => {
          const cls =
            'group inline-flex items-center gap-1 font-type text-xs text-ink-soft transition-colors hover:text-blue';
          const inner = (
            <>
              {more.label ?? 'View all'}
              <ArrowRight size={12} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
            </>
          );
          return /^https?:/.test(more.to) ? (
            <a href={more.to} target="_blank" rel="noopener noreferrer" className={cls}>
              {inner}
            </a>
          ) : (
            <Link to={more.to} className={cls}>
              {inner}
            </Link>
          );
        })()}
    </div>
    <div className="mt-5">{children}</div>
  </section>
);

/** One line in a compact list: the main text on the left, quiet meta on the right. */
export const Row = ({
  main,
  sub,
  meta,
  href,
}: {
  main: ReactNode;
  sub?: ReactNode;
  meta?: ReactNode;
  href?: string;
}) => {
  const body = (
    <>
      <span className="min-w-0">
        <span className="block font-medium text-ink transition-colors group-hover:text-blue">{main}</span>
        {sub && <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{sub}</span>}
      </span>
      {meta && <span className="shrink-0 font-type text-xs text-ink-soft tabular-nums sm:pt-0.5">{meta}</span>}
    </>
  );
  const cls = 'group flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4';
  if (!href) return <li className={cls}>{body}</li>;
  const external = /^https?:/.test(href);
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {body}
        </a>
      ) : (
        <Link to={href} className={cls}>
          {body}
        </Link>
      )}
    </li>
  );
};
