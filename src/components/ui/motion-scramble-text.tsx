import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

// ASCII only: every glyph exists in Courier Prime and VT323 (both monospaced), so text never changes width while it scrambles.
const CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~';

const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

/** Reveals `target` left to right; unrevealed letters are random symbols, spaces stay spaces. */
const scrambleWord = (target: string, progress: number) => {
  const reveal = Math.floor(progress * target.length);
  return target
    .split('')
    .map((ch, i) => (i < reveal || ch === ' ' ? ch : randomChar()))
    .join('');
};

type ScrambleTextProps = {
  text: string;
  className?: string;
  /** Scramble time in ms. */
  duration?: number;
};

/**
 * Text (labels and headings) that decodes itself from random symbols: once when it first scrolls into view,
 * and again on hover. Screen readers always get the real text; reduced motion shows it still.
 */
export function ScrambleText({ text, className, duration = 600 }: ScrambleTextProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  const [display, setDisplay] = useState(text);

  const run = useCallback(() => {
    if (reduce) return;
    cancelAnimationFrame(frame.current);
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration);
      setDisplay(progress >= 1 ? text : scrambleWord(text, progress));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [duration, reduce, text]);

  // First time the label enters the viewport
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce, run]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  useEffect(() => setDisplay(text), [text]);

  return (
    <span ref={ref} onMouseEnter={run} className={cn('whitespace-pre-wrap', className)}>
      <span aria-hidden>{display}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

export default ScrambleText;
