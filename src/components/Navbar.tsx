import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuVertical } from '@/components/ui/menu-vertical';
import { cn } from '@/lib/utils';

type Tab = { label: string; to: string; section?: string; page?: string; external?: boolean };

const tabs: Tab[] = [
  { label: 'about', to: '/#about', section: 'about' },
  { label: 'writing', to: '/writing', page: '/writing' },
  { label: 'projects', to: '/projects', page: '/projects' },
  { label: 'stack', to: '/#stack', section: 'stack' },
  { label: 'experience', to: '/#experience', section: 'experience' },
  { label: 'contact', to: '/#contact', section: 'contact' },
  { label: 'resume', to: '/resume', page: '/resume' },
];

const SECTIONS = [
  'about',
  'writing',
  'projects',
  'github',
  'experience',
  'research',
  'stack',
  'recognition',
  'certifications',
  'contact',
];

/**
 * Site navigation: a quiet vertical menu fixed to the left on wide screens,
 * and a slim top bar with a scrolling row of links on smaller ones.
 */
const Navbar = () => {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const [section, setSection] = useState('');

  // On the homepage, the section in view marks its link
  useEffect(() => {
    if (!onHome) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [onHome]);

  const isActive = (t: Tab) =>
    t.external
      ? false
      : t.page
        ? pathname.startsWith(t.page) || (t.page === '/writing' && pathname.startsWith('/docs'))
        : onHome && section === t.section;

  const monogram = (
    <Link to="/" className="font-display text-base font-black uppercase leading-none text-blue [font-stretch:125%]">
      <span aria-hidden>AG</span>
      <span className="sr-only">Atharva Gaikwad, home</span>
    </Link>
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only left-4 top-3 z-[60] rounded-md bg-blue px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed"
      >
        Skip to content
      </a>

      {/* Wide screens: fixed left rail */}
      <aside className="fixed left-8 top-0 z-40 hidden h-screen flex-col pt-10 lg:flex xl:left-12">
        {monogram}
        <nav aria-label="Main" className="mt-16">
          <MenuVertical
            className="-ml-1"
            menuItems={tabs.map((t) => ({ label: t.label, href: t.to, active: isActive(t), external: t.external }))}
          />
        </nav>
      </aside>

      {/* Smaller screens: slim top bar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-paper/95 lg:hidden">
        <div className="column flex h-12 items-center gap-5">
          {monogram}
          <nav
            aria-label="Main"
            className="min-w-0 overflow-x-auto [mask-image:linear-gradient(to_right,#000_85%,transparent)] [scrollbar-width:none]"
          >
            <ul className="flex items-center gap-4 pr-6">
              {tabs.map((t) => {
                const active = isActive(t);
                const cls = cn(
                  'block whitespace-nowrap border-b py-1 text-sm transition-colors',
                  active ? 'border-blue font-semibold text-blue' : 'border-transparent text-ink-soft hover:text-blue',
                );
                return (
                  <li key={t.label}>
                    {t.external ? (
                      <a href={t.to} target="_blank" rel="noopener noreferrer" className={cls}>
                        {t.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link to={t.to} aria-current={active ? 'page' : undefined} className={cls}>
                        {t.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Navbar;
