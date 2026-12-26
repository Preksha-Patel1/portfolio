import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Briefcase, MapPin } from 'lucide-react';
import { useReducedMotionPreference } from '@/lib/useReducedMotion';

const EXPERIENCE_ITEMS = [
  {
    id: 'tata-power',
    company: 'TATA Power',
    role: 'IT Intern',
    location: 'Mundra',
    points: [
      'Applied my full-stack development foundation (React.js, Node.js, MongoDB), built through independent projects, to understand and follow the team’s internal software and digitalization workflows.',
      'Gained exposure to enterprise-level IT infrastructure, large-scale industrial operations, and practical AI/ML digitalization initiatives.',
    ],
  },
] as const;

export function ExperienceSection() {
  const reduced = useReducedMotionPreference();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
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
            Experience
          </p>
          <h2 id="experience-heading" className="section-title mt-2">
            Professional Experience
          </h2>
          <p className="mt-3 text-base text-[#334155] dark:text-[#CBD5E1]">
            My journey through technology, learning and building.
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative mx-auto mt-14 max-w-4xl">
          {/* Central vertical timeline line (left on mobile, center on desktop) */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-[2px] bg-[#CBD5E1] dark:bg-[#243656] md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-[2px] origin-top bg-[#2563EB] dark:bg-[#60A5FA] md:left-1/2 md:-translate-x-1/2"
            style={reduced ? undefined : { scaleY: lineScale }}
          />

          <div className="space-y-12">
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12"
                >
                  {/* Blue circular marker */}
                  <motion.span
                    aria-hidden="true"
                    initial={reduced ? undefined : { scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-4 top-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[#F8FAFC] bg-[#2563EB] ring-1 ring-[#2563EB] dark:border-[#050B18] dark:bg-[#60A5FA] dark:ring-[#60A5FA] md:left-1/2"
                  />

                  <motion.article
                    initial={reduced ? undefined : { opacity: 0, x: isLeft ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={`portfolio-card ml-10 p-6 sm:p-7 md:ml-0 ${
                      isLeft ? 'md:col-start-1' : 'md:col-start-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1D4ED8] dark:bg-[#132B52] dark:text-[#60A5FA]">
                          <Briefcase className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-[#0B162C] dark:text-[#F8FAFC]">
                            {item.company}
                          </h3>
                          <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                            {item.role}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full border border-[#CBD5E1] bg-[#EFF4FB] px-2.5 py-1 font-mono text-[11px] text-[#334155] dark:border-[#243656] dark:bg-[#091122] dark:text-[#CBD5E1]">
                        <MapPin className="h-3 w-3 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
