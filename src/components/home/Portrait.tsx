import { useRef, useState, type PointerEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import original from '@/assets/atharva-original.jpg';
import bayer from '@/assets/atharva-bayer.png';
import { cn } from '@/lib/utils';

/**
 * Taped print of the original photo. Hovering compiles it to its 1-bit Bayer
 * version: the dithered layer opens as a circle from wherever the cursor enters
 * and closes toward wherever it leaves. Touch and keyboard toggle it instead.
 */
const Portrait = ({ className }: { className?: string }) => {
  const reduce = useReducedMotion();
  const [bin, setBin] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const lastPointer = useRef<string>('');

  const aim = (e: PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <div className={cn('relative shrink-0', className)}>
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
              reduce ? { opacity: bin ? 1 : 0 } : { clipPath: `circle(${bin ? 150 : 0}% at ${origin.x}% ${origin.y}%)` }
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
    </div>
  );
};

export default Portrait;
