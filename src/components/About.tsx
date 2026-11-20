import { useRef, useState, type PointerEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import original from '@/assets/atharva-original.jpg';
import bayer from '@/assets/atharva-bayer.png';
import { useParallax } from '@/hooks/use-parallax';
import { profile } from '@/data/portfolio';

const facts: [string, string][] = [
  ['Name', profile.name],
  ['Based in', profile.location],
  ['Studying', 'B.Tech CSE, MIT ADT University (2023 – 2027)'],
  ['Focus', 'Generative AI, LLM systems, multi-agent RAG'],
  ['Also builds', 'Full-stack web apps and Web3 / smart contracts'],
  ['Community', 'Co-founded WeConn; Mirage AR/VR Club; AWS Cloud Club'],
];

/**
 * Taped print of the original photo. Hovering compiles it to its 1-bit Bayer
 * version: the dithered layer opens as a circle from wherever the cursor enters
 * and closes toward wherever it leaves. Touch and keyboard toggle it instead.
 */
const Portrait = () => {
  const reduce = useReducedMotion();
  const [ref, y] = useParallax<HTMLDivElement>(40);
  const [bin, setBin] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const lastPointer = useRef<string>('');

  const aim = (e: PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <motion.div ref={ref} style={{ y }} className="relative mx-auto w-[280px] shrink-0 sm:w-[320px] md:mt-6">
      {/* Tape holding the print to the grid paper */}
      <div
        aria-hidden
        className="absolute -top-3 left-1/2 z-10 h-7 w-28 -translate-x-1/2 rotate-[-3deg] bg-blue/85 shadow-[0_8px_18px_-10px_hsl(var(--ink)/0.5)]"
      />
      <div className="rotate-[-2.5deg] bg-white p-3 pb-4 shadow-[0_10px_24px_-14px_hsl(var(--ink)/0.45)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-[0.5deg]">
        <button
          type="button"
          aria-pressed={bin}
          aria-label="Show the 1-bit dithered version of the photo"
          onPointerDown={(e) => (lastPointer.current = e.pointerType)}
          onPointerEnter={(e) => {
            if (e.pointerType !== 'mouse') return;
            aim(e);
            setBin(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== 'mouse') return;
            aim(e);
            setBin(false);
          }}
          onClick={() => {
            // Mouse users already got it on hover; touch and keyboard toggle.
            if (lastPointer.current !== 'mouse') setBin((b) => !b);
            lastPointer.current = '';
          }}
          className="group relative block aspect-square w-full cursor-crosshair overflow-hidden bg-blue outline-none focus-visible:ring-4 focus-visible:ring-blue focus-visible:ring-offset-4"
        >
          <img
            src={original}
            alt="Atharva in a grey beanie and headphones and a red T-shirt, by a window at night"
            draggable={false}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={bayer}
            alt=""
            aria-hidden
            draggable={false}
            loading="lazy"
            style={
              reduce
                ? { opacity: bin ? 1 : 0 }
                : { clipPath: `circle(${bin ? 150 : 0}% at ${origin.x}% ${origin.y}%)` }
            }
            className={`absolute inset-0 h-full w-full object-cover ${
              reduce
                ? 'transition-opacity duration-200'
                : 'transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]'
            }`}
          />
        </button>
        <div className="type-label mt-3 flex items-baseline justify-between gap-3 text-xs">
          <span className="text-ink" aria-live="polite">
            {bin ? 'atharva.bin' : 'atharva.jpg'}
          </span>
          <span className="text-ink-soft">
            {bin ? (
              '1-bit · bayer 4×4'
            ) : (
              <>
                <span className="[@media(hover:none)]:hidden">hover to compile</span>
                <span className="hidden [@media(hover:none)]:inline">tap to compile</span>
              </>
            )}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const About = () => (
  <section id="about" className="grid-paper py-20 md:py-28">
    <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-14 px-4 sm:px-6 md:flex-row md:items-start md:gap-16 lg:px-10">
      <Portrait />

      <div className="w-full flex-1 md:pt-20">
        <h2 className="display text-[clamp(2.5rem,7vw,5.5rem)] text-blue">About me</h2>

        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-ink">
          I'm a final-year computer science student who builds with Generative AI: RAG pipelines, multi-agent
          architectures and the full-stack apps around them. At Tata Communications I shipped GenAI automation for
          intent classification and text triage. I also write about AI and blockchain on Medium, and I like getting
          developers in a room together.
        </p>

        <dl className="mt-10 max-w-[44rem] border-t-2 border-blue bg-white">
          {facts.map(([k, v]) => (
            <div
              key={k}
              className="group grid grid-cols-[7.5rem_1fr] gap-4 border-b border-border px-4 py-3 transition-colors duration-200 hover:bg-blue-soft sm:grid-cols-[9rem_1fr]"
            >
              <dt className="type-label text-blue transition-transform duration-200 group-hover:translate-x-1">{k}</dt>
              <dd className="text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default About;
