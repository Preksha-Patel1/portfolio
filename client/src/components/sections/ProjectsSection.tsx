import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Github,
  Globe,
  Linkedin,
  Lock,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '@/content/site';
import { useReducedMotionPreference } from '@/lib/useReducedMotion';

export function ProjectsSection() {
  const reduced = useReducedMotionPreference();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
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
            Portfolio
          </p>
          <h2 id="projects-heading" className="section-title mt-2">
            Featured Projects
          </h2>
          <p className="mt-3 text-base text-[#334155] dark:text-[#CBD5E1]">
            Applications and systems I&apos;ve designed, developed and brought to life.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={reduced ? undefined : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (idx % 2) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="portfolio-card group relative flex flex-col overflow-hidden p-6 hover:-translate-y-1 sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#2563EB]/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:via-[#60A5FA]/80"
              />

              <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#2563EB] dark:text-[#60A5FA]">
                0{idx + 1} · {project.shortTitle}
              </p>
              <h3 className="font-serif text-2xl font-semibold leading-snug text-[#0B162C] transition-colors group-hover:text-[#2563EB] dark:text-[#F8FAFC] dark:group-hover:text-[#60A5FA]">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                {project.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-sm text-[#0B162C] dark:text-[#F8FAFC]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#CBD5E1] bg-[#F1F5F9] px-2.5 py-1 font-mono text-[11px] font-medium text-[#334155] dark:border-[#243656] dark:bg-[#152340] dark:text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#2563EB]/20 transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#050B18] dark:shadow-[#60A5FA]/25 dark:hover:bg-[#93C5FD]"
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      <span>Live Website</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}

                  {project.linkUrl ? (
                    <a
                      href={project.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        project.liveUrl
                          ? 'inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F1F5F9] px-5 py-2.5 text-sm font-semibold text-[#0B162C] transition-all hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#243656] dark:bg-[#152340] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]'
                          : 'inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#2563EB]/20 transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#050B18] dark:shadow-[#60A5FA]/25 dark:hover:bg-[#93C5FD]'
                      }
                    >
                      {project.linkType === 'linkedin' ? (
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Github className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>
                        {project.linkType === 'linkedin'
                          ? 'LinkedIn Post'
                          : 'View on GitHub'}
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F1F5F9] px-4 py-2 text-xs font-medium text-[#334155] dark:border-[#243656] dark:bg-[#152340] dark:text-[#CBD5E1]">
                      <Lock className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      <span>Private Repo</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
