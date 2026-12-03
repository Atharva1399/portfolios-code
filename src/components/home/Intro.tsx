import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, PenLine } from 'lucide-react';
import Portrait from '@/components/home/Portrait';
import { profile } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { ScrambleText } from '@/components/ui/motion-scramble-text';

const links = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'Medium', href: profile.medium, icon: PenLine },
].filter((l) => l.href);

/** Copies the email address and confirms it in place for a moment. */
const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the Email link still works */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm font-medium transition-colors duration-200 active:translate-y-px',
        copied
          ? 'border-blue bg-blue-soft text-blue-deep'
          : 'border-border bg-white text-ink hover:border-blue hover:text-blue',
      )}
    >
      {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
    </button>
  );
};

/** The top of the homepage: who Atharva is, the taped portrait, and where to get in touch. */
const Intro = () => (
  <section id="about" aria-labelledby="intro-name" className="scroll-mt-24 pb-10 pt-28 sm:pt-32">
    <div className="flex flex-col-reverse gap-10 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
      <div className="min-w-0 flex-1">
        <h1
          id="intro-name"
          className="font-display text-[2.9rem] uppercase leading-[0.9] text-ink sm:text-[3.5rem]"
        >
          <ScrambleText text="Atharva" duration={800} />{' '}
          <ScrambleText text="Gaikwad" duration={800} className="text-blue" />
        </h1>
        <p className="type-label mt-3 text-blue">
          Engineer who writes about and builds GenAI systems · {profile.location}
        </p>

        <div className="mt-6 max-w-[58ch] space-y-4 leading-relaxed text-ink">
          <p>
            I'm an AI Agent Intern at Quensulting AI and a final-year computer science student who builds with
            Generative AI: RAG pipelines, multi-agent architectures and the full-stack apps around them. At Tata
            Communications I shipped GenAI automation for intent classification and text triage. I also write about AI
            and blockchain on Medium, and I like getting developers in a room together.
          </p>
        </div>

        <ul className="mt-7 flex flex-wrap gap-2">
          {links.map(({ label, href, icon: Icon }, i) => (
            <li key={label} className={i === 0 ? 'order-none' : 'order-2'}>
              <a
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm font-medium transition-colors duration-200 active:translate-y-px',
                  i === 0
                    ? 'border-blue bg-blue text-white hover:border-blue-deep hover:bg-blue-deep'
                    : 'border-border bg-white text-ink hover:border-blue hover:text-blue',
                )}
              >
                <Icon size={15} aria-hidden />
                {label}
              </a>
            </li>
          ))}
          <li className="order-1">
            <CopyEmail />
          </li>
        </ul>
      </div>

      <Portrait className="w-[180px] self-start sm:mt-1 sm:w-[190px]" />
    </div>
  </section>
);

export default Intro;
