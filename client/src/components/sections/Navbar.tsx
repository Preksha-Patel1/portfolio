import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Code2, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '@/content/site';

export function Navbar() {
  const [activeId, setActiveId] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isGallery = location.pathname === '/gallery';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const elements = NAV_ITEMS.filter((i) => !i.isRoute)
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const resolveHashHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#243656] bg-[#050B18]/95 backdrop-blur-md'
          : 'border-[#243656]/50 bg-[#050B18]/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-serif text-lg font-semibold tracking-tight text-[#F8FAFC] transition-colors hover:text-[#60A5FA]"
        >
          <Code2 className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
          <span>{SITE_CONFIG.shortName}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = item.isRoute ? isGallery : isHome && activeId === item.id;
            const classes = `relative py-1 text-[13.5px] font-medium transition-colors ${
              active ? 'text-[#60A5FA]' : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
            }`;
            if (item.isRoute) {
              return (
                <Link key={item.id} to={item.href} className={classes}>
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#60A5FA]" />
                  )}
                </Link>
              );
            }
            return (
              <a key={item.id} href={resolveHashHref(item.href)} className={classes}>
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#60A5FA]" />
                )}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#243656] bg-[#0F1A30] text-[#F8FAFC] lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#243656] bg-[#050B18] px-5 py-4 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = item.isRoute ? isGallery : isHome && activeId === item.id;
              const classes = `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#132B52] text-[#60A5FA]'
                  : 'text-[#CBD5E1] hover:bg-[#0F1A30] hover:text-[#F8FAFC]'
              }`;
              if (item.isRoute) {
                return (
                  <Link
                    key={item.id}
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={classes}
                  >
                    {item.label}
                  </Link>
                );
              }
              return (
                <a
                  key={item.id}
                  href={resolveHashHref(item.href)}
                  onClick={() => setMenuOpen(false)}
                  className={classes}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
