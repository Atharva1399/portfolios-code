import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ScrambleText } from '@/components/ui/motion-scramble-text';

const ease = [0.16, 1, 0.3, 1] as const;

// A section fades its parts up 8px, one after another, the first time it scrolls into view.
const sectionReveal: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.04 } },
};
export const itemReveal: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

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
}) => {
  const reduce = useReducedMotion();
  return (
    <motion.section
      id={id}
      aria-labelledby={`${id}-label`}
      className="scroll-mt-24 border-t border-border py-10"
      variants={sectionReveal}
      initial={reduce ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
    >
      <motion.div variants={itemReveal} className="flex items-baseline justify-between gap-4">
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
      </motion.div>
      <div className="mt-5">{children}</div>
    </motion.section>
  );
};

/** One line in a compact list: the main text on the left, quiet meta on the right. */
export const Row = ({
  main,
  sub,
  meta,
  href,
  icon,
}: {
  main: ReactNode;
  sub?: ReactNode;
  meta?: ReactNode;
  href?: string;
  /** A logo or badge shown before the text. */
  icon?: ReactNode;
}) => {
  const external = !!href && /^https?:/.test(href);
  const Arrow = external ? ArrowUpRight : ArrowRight;
  const body = (
    <>
      <span className="flex min-w-0 items-start gap-3">
        {icon}
        <span className="min-w-0">
          <span className="block font-medium text-ink transition-colors group-hover:text-blue">
            {main}
            {href && (
              <Arrow
                size={14}
                strokeWidth={2.5}
                aria-hidden
                className="ml-1 inline -translate-x-1 align-[-2px] text-blue opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
              />
            )}
          </span>
          {sub && <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{sub}</span>}
        </span>
      </span>
      {meta && <span className="shrink-0 font-type text-xs text-ink-soft tabular-nums sm:pt-0.5">{meta}</span>}
    </>
  );
  const cls = 'group flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4';
  if (!href)
    return (
      <motion.li variants={itemReveal} className={cls}>
        {body}
      </motion.li>
    );
  return (
    <motion.li variants={itemReveal}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {body}
        </a>
      ) : (
        <Link to={href} className={cls}>
          {body}
        </Link>
      )}
    </motion.li>
  );
};

/** A small square logo tile; falls back to the organisation's initial. */
export const LogoTile = ({ src, name }: { src?: string; name: string }) => (
  <span
    aria-hidden
    className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-md border border-border bg-white"
  >
    {src ? (
      <img src={src} alt="" loading="lazy" className="h-6 w-6 object-contain" />
    ) : (
      <span className="font-display text-sm font-black uppercase text-blue [font-stretch:125%]">{name[0]}</span>
    )}
  </span>
);
