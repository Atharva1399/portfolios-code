import { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import SiteLayout from '@/components/layout/SiteLayout';
import { pageMeta } from '@/data/seo';
import { useSeo } from '@/hooks/use-seo';
import { ScrambleText } from '@/components/ui/motion-scramble-text';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export const RESUME_PDF = '/Atharva_Gaikwad_Resume.pdf';

/**
 * The resume, drawn into the page with pdf.js so it previews in every browser,
 * including ones that would otherwise download the file.
 */
const ResumePage = () => {
  useSeo(pageMeta['/resume'], '/resume');
  const holder = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    const task = pdfjs.getDocument(RESUME_PDF);

    (async () => {
      try {
        const pdf = await task.promise;
        const el = holder.current;
        if (!el || cancelled) return;
        el.replaceChildren();
        const width = el.clientWidth;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n);
          if (cancelled) return;
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: (width / base.width) * dpr });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.style.width = '100%';
          canvas.className =
            'block rounded-sm border border-border bg-white shadow-[0_10px_24px_-18px_hsl(var(--ink)/0.45)]';
          canvas.setAttribute('aria-label', `Resume, page ${n} of ${pdf.numPages}`);
          canvas.setAttribute('role', 'img');
          el.appendChild(canvas);
          await page.render({ canvasContext: canvas.getContext('2d')!, viewport }).promise;
          // Swap the placeholder out as soon as the first page is drawn
          if (n === 1 && !cancelled) setState('ready');
        }
      } catch {
        if (!cancelled) setState('error');
      }
    })();

    return () => {
      cancelled = true;
      task.destroy();
    };
  }, []);

  return (
    <SiteLayout>
      <div className="column pb-16">
        <header className="flex flex-wrap items-end justify-between gap-4 pb-8 pt-28 sm:pt-32">
          <h1 className="font-display text-[2.9rem] uppercase leading-[0.9] text-ink sm:text-[3.5rem]">
            <ScrambleText text="Resume" duration={800} />
          </h1>
          <div className="flex gap-2">
            <a
              href={RESUME_PDF}
              download
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-blue px-3.5 text-sm font-medium text-white transition-colors hover:bg-blue-deep active:translate-y-px"
            >
              <Download size={15} aria-hidden />
              Download PDF
            </a>
            <a
              href={RESUME_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-white px-3 text-sm font-medium text-ink transition-colors hover:border-blue hover:text-blue"
            >
              <ExternalLink size={15} aria-hidden />
              Open
            </a>
          </div>
        </header>

        {state === 'loading' && (
          <div aria-live="polite" className="space-y-4">
            <span className="sr-only">Loading the resume…</span>
            <div className="aspect-[1/1.414] w-full animate-pulse rounded-sm border border-border bg-white" />
          </div>
        )}
        {state === 'error' && (
          <p className="rounded-md border border-border bg-white p-6 text-ink-soft">
            The preview didn’t load.{' '}
            <a href={RESUME_PDF} download className="font-medium text-blue underline underline-offset-4">
              Download the PDF
            </a>{' '}
            instead.
          </p>
        )}
        <div ref={holder} className="space-y-4" />
      </div>
    </SiteLayout>
  );
};

export default ResumePage;
