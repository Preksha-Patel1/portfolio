import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_CONTENT } from '@/content/education';
import { useReducedMotionPreference } from '@/lib/useReducedMotion';

export function EducationSection() {
  const reduced = useReducedMotionPreference();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[#CBD5E1] bg-[#EFF4FB] py-20 transition-colors duration-200 dark:border-[#243656] dark:bg-[#091122] lg:py-28"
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
            Academics
          </p>
          <h2 id="education-heading" className="section-title mt-2">
            Education
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {EDUCATION_CONTENT.rows.map((row, idx) => (
            <motion.article
              key={row.institution}
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="portfolio-card flex flex-col p-6"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#1D4ED8] dark:bg-[#132B52] dark:text-[#60A5FA]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>

              <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-[#0B162C] dark:text-[#F8FAFC]">
                {row.institution}
              </h3>
              <p className="mt-1.5 text-sm text-[#334155] dark:text-[#CBD5E1]">{row.credential}</p>
              {row.period && (
                <p className="mt-1 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                  {row.period}
                </p>
              )}

              <div className="mt-auto pt-5">
                <span className="inline-flex rounded-full border border-[#2563EB]/30 bg-[#DBEAFE] px-3 py-1 font-mono text-xs font-semibold text-[#1D4ED8] dark:border-[#60A5FA]/35 dark:bg-[#132B52] dark:text-[#60A5FA]">
                  {row.score}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
