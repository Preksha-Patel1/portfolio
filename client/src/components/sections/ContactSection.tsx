import { motion } from 'motion/react';
import { Github, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { useReducedMotionPreference } from '@/lib/useReducedMotion';

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SOCIAL_BUTTON_CLASS =
  'inline-flex min-h-[48px] min-w-[136px] items-center justify-center gap-2.5 rounded-lg border border-[#243656] bg-[#0F1A30] px-6 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-all hover:-translate-y-0.5 hover:border-[#60A5FA] hover:text-[#60A5FA]';

export function ContactSection() {
  const reduced = useReducedMotionPreference();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#050B18] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
            Contact
          </p>
          <h2 id="contact-heading" className="section-title mt-2">
            Let&apos;s Connect
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-[17px]">
            I&apos;m always interested in building meaningful software, collaborating on interesting
            projects and connecting with fellow developers.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={SOCIAL_BUTTON_CLASS}
            >
              <Linkedin className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className={SOCIAL_BUTTON_CLASS}
            >
              <Github className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={SITE_CONFIG.x}
              target="_blank"
              rel="noopener noreferrer"
              className={SOCIAL_BUTTON_CLASS}
            >
              <XIcon className="h-3.5 w-3.5 text-[#60A5FA]" />
              <span>X</span>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs text-[#CBD5E1]">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="transition-colors hover:text-[#60A5FA]"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
