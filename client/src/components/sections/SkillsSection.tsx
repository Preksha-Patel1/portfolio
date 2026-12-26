import { motion } from 'motion/react';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/content/site';
import { useReducedMotionPreference } from '@/lib/useReducedMotion';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  fullstack: Layers,
  systems: Database,
  genai: BrainCircuit,
  tools: Wrench,
  fundamentals: Cpu,
};

export function SkillsSection() {
  const reduced = useReducedMotionPreference();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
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
            Skills
          </p>
          <h2 id="skills-heading" className="section-title mt-2">
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 text-base text-[#334155] dark:text-[#CBD5E1]">
            A focused toolkit organized by engineering layer.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <motion.article
                key={category.id}
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="portfolio-card group relative flex flex-col overflow-hidden p-6 hover:-translate-y-1"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#2563EB]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:via-[#60A5FA]/75"
                />

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-[#DBEAFE] text-[#1D4ED8] transition-colors duration-200 group-hover:border-[#2563EB]/45 dark:border-[#60A5FA]/20 dark:bg-[#132B52] dark:text-[#60A5FA] dark:group-hover:border-[#60A5FA]/45">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold leading-snug text-[#0B162C] transition-colors group-hover:text-[#2563EB] dark:text-[#F8FAFC] dark:group-hover:text-[#60A5FA]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul
                  className="mt-5 flex flex-wrap gap-2 border-t border-[#CBD5E1] pt-4 dark:border-[#243656]"
                  aria-label={category.title}
                >
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-[#CBD5E1] bg-[#F1F5F9] px-2.5 py-1 text-[12px] font-medium text-[#0B162C] transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#DBEAFE] hover:text-[#1D4ED8] dark:border-[#243656] dark:bg-[#152340] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA] dark:hover:bg-[#132B52] dark:hover:text-[#93C5FD]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
