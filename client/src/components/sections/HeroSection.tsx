import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Github, Linkedin } from 'lucide-react';
import { HERO_ROLES, SITE_CONFIG } from '@/content/site';
import { useReducedMotionPreference } from '@/lib/useReducedMotion';

function useTypingRole(roles: readonly string[], reduced: boolean) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charCount, setCharCount] = useState(reduced ? roles[0]!.length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const current = roles[roleIdx] ?? roles[0]!;

    const delay = deleting ? 32 : charCount === current.length ? 1650 : 62;
    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, reduced, roleIdx, roles]);

  if (reduced) return roles[0]!;
  return (roles[roleIdx] ?? roles[0]!).slice(0, charCount);
}

export function HeroSection() {
  const reduced = useReducedMotionPreference();
  const typedRole = useTypingRole(HERO_ROLES, reduced);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-[#CBD5E1] bg-[#F8FAFC] transition-colors duration-200 dark:border-[#243656] dark:bg-[#050B18]"
    >
      <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-page grid-cols-1 items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
        {/* Left side */}
        <motion.div
          className="lg:col-span-8"
          initial={reduced ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#2563EB]/25 bg-[#DBEAFE] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#1D4ED8] dark:border-[#60A5FA]/30 dark:bg-[#132B52] dark:text-[#60A5FA]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" aria-hidden="true" />
            <span>B.Tech Computer Engineering · PDEU ’28</span>
          </div>

          <h1 className="font-serif text-[clamp(2.65rem,5.4vw,4.4rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#0B162C] dark:text-[#F8FAFC]">
            Preksha Patel
            <span className="mt-2.5 block text-[0.54em] font-medium italic leading-[1.22] tracking-[-0.01em] text-[#2563EB] dark:text-[#60A5FA]">
              Turning complex ideas into dependable software.
            </span>
          </h1>

          {/* Typing role line */}
          <div className="mt-5 flex min-h-[2rem] items-center font-mono text-sm text-[#0B162C] dark:text-[#F8FAFC] sm:text-base">
            <span className="mr-2 text-[#2563EB] dark:text-[#60A5FA]">&gt;</span>
            <span>{typedRole}</span>
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-[#2563EB] dark:bg-[#60A5FA]"
            />
          </div>

          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-[17px]">
            I&apos;m a Computer Engineering student at PDEU passionate about building full-stack
            applications, exploring backend engineering and designing reliable software systems.
          </p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3.5"
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <a
              href="#projects"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-medium text-[#0B162C] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#243656] dark:bg-[#0F1A30] dark:text-[#F8FAFC] dark:shadow-none dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
            >
              <span>View My Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-medium text-[#0B162C] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#243656] dark:bg-[#0F1A30] dark:text-[#F8FAFC] dark:shadow-none dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
            >
              <span>Get In Touch</span>
            </a>
          </motion.div>

          <div className="mt-7 flex items-center gap-3">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#243656] dark:bg-[#0F1A30] dark:text-[#CBD5E1] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>

            {SITE_CONFIG.linkedin && (
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#243656] dark:bg-[#0F1A30] dark:text-[#CBD5E1] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </motion.div>

        {/* Right side: Plain rounded portrait with nothing written or drawn over/below it */}
        <motion.div
          className="flex justify-center lg:col-span-4 lg:justify-end"
          initial={reduced ? undefined : { opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-full max-w-[270px] overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-xl shadow-slate-900/10 dark:border-[#243656] dark:bg-[#0F1A30] dark:shadow-2xl dark:shadow-black/50 sm:max-w-[290px]">
            <img
              src={SITE_CONFIG.portraitPath}
              alt={SITE_CONFIG.portraitAlt}
              width={290}
              height={362}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
