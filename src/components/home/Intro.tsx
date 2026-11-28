import { Github, Linkedin, Mail, PenLine } from 'lucide-react';
import Portrait from '@/components/home/Portrait';
import { profile } from '@/data/portfolio';
import { Copy } from '@/lib/placeholder';
import { cn } from '@/lib/utils';

const links = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'Medium', href: profile.medium, icon: PenLine },
].filter((l) => l.href);

/** The top of the homepage: who Atharva is, the taped portrait, and where to get in touch. */
const Intro = () => (
  <section id="about" aria-labelledby="intro-name" className="scroll-mt-24 pb-10 pt-28 sm:pt-32">
    <div className="flex flex-col-reverse gap-10 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
      <div className="min-w-0 flex-1">
        <h1
          id="intro-name"
          className="font-display text-[2.1rem] font-black uppercase leading-[0.95] text-ink [font-stretch:125%] sm:text-[2.5rem]"
        >
          Atharva <span className="text-blue">Gaikwad</span>
        </h1>
        <p className="type-label mt-3 text-blue">
          Engineer who writes about and builds GenAI systems · {profile.location}
        </p>

        <div className="mt-6 max-w-[58ch] space-y-4 leading-relaxed text-ink">
          <p>
            <Copy value="[WRITE: your intro, presenting you as an engineer who writes about and builds GenAI systems]" />
          </p>
          <p className="text-ink-soft">
            I'm a final-year computer science student who builds with Generative AI: RAG pipelines, multi-agent
            architectures and the full-stack apps around them. At Tata Communications I shipped GenAI automation for
            intent classification and text triage. I also write about AI and blockchain on Medium, and I like getting
            developers in a room together.
          </p>
        </div>

        <ul className="mt-7 flex flex-wrap gap-2">
          {links.map(({ label, href, icon: Icon }, i) => (
            <li key={label}>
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
        </ul>
      </div>

      <Portrait className="w-[180px] self-start sm:mt-1 sm:w-[190px]" />
    </div>
  </section>
);

export default Intro;
