import { motion } from 'motion/react';
import { ArrowUpRight, Award, BookOpen, Users } from 'lucide-react';
import { LEADERSHIP_ITEMS } from '@/content/site';
import { useReducedMotionPreference } from '@/lib/useReducedMotion';

const LEADERSHIP_ICONS = {
  encode: Users,
  ca: Award,
  book: BookOpen,
} as const;

export function LeadershipSection() {
  const reduced = useReducedMotionPreference();

  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="border-b border-[#CBD5E1] bg-[#F8FAFC] py-20 transition-colors duration-200 dark:border-[#243656] dark:bg-[#050B18] lg:py-28"
    >
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA]">
            Community
          </p>
          <h2 id="leadership-heading" className="section-title mt-2">
            Leadership &amp; Involvement
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {LEADERSHIP_ITEMS.map((item, idx) => {
            const Icon = LEADERSHIP_ICONS[item.id];
            const isFullWidth = item.id === 'book';
            return (
              <motion.article
                key={item.id}
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`portfolio-card p-6 sm:p-7 ${
                  isFullWidth
                    ? 'md:col-span-2 md:flex md:items-center md:justify-between md:gap-8'
                    : ''
                }`}
              >
                <div className={isFullWidth ? 'md:flex md:items-start md:gap-5' : ''}>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#1D4ED8] dark:bg-[#132B52] dark:text-[#60A5FA]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className={isFullWidth ? 'mt-4 md:mt-0' : ''}>
                    <h3
                      className={`font-serif text-xl font-semibold text-[#0B162C] dark:text-[#F8FAFC] ${
                        isFullWidth ? '' : 'mt-4'
                      }`}
                    >
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                      {item.organization}
                    </p>

                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {item.linkUrl && (
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F1F5F9] px-5 py-2 text-sm font-semibold text-[#0B162C] transition-all hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#243656] dark:bg-[#152340] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA] md:mt-0"
                  >
                    <span>{item.linkLabel ?? 'Learn more'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
