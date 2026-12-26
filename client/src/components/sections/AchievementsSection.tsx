import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CP_PROFILES } from '@/content/site';
import { useReducedMotionPreference } from '@/lib/useReducedMotion';

export function AchievementsSection() {
  const reduced = useReducedMotionPreference();

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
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
            Problem Solving
          </p>
          <h2 id="achievements-heading" className="section-title mt-2">
            Competitive Programming &amp; DSA
          </h2>
        </motion.div>

        {/* Competitive Programming Profiles */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CP_PROFILES.map((profile, idx) => (
            <motion.a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={reduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="portfolio-card group flex items-center justify-between p-5"
            >
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#DBEAFE] font-mono text-xs font-bold text-[#1D4ED8] transition-colors group-hover:bg-[#2563EB] group-hover:text-white dark:bg-[#132B52] dark:text-[#60A5FA] dark:group-hover:bg-[#60A5FA] dark:group-hover:text-[#050B18]">
                  {profile.badge}
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#0B162C] dark:text-[#F8FAFC]">
                    {profile.platform}
                  </h3>
                  <p className="font-mono text-xs text-[#334155] dark:text-[#CBD5E1]">
                    {profile.username}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#64748B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]"
                aria-hidden="true"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
