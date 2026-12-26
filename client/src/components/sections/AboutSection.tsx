import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ABOUT_CODE_LINES } from '@/content/site';
import { useReducedMotionPreference } from '@/lib/useReducedMotion';

const TOKEN_COLORS: Record<string, string> = {
  kw: 'text-[#7DD3FC]',
  var: 'text-[#F8FAFC]',
  key: 'text-[#93C5FD]',
  str: 'text-[#86EFAC]',
  num: 'text-[#FDE047]',
  p: 'text-[#CBD5E1]',
};

export function AboutSection() {
  const reduced = useReducedMotionPreference();
  const editorRef = useRef<HTMLDivElement>(null);
  const inView = useInView(editorRef, { once: true, amount: 0.35 });
  const [visibleLines, setVisibleLines] = useState(reduced ? ABOUT_CODE_LINES.length : 0);

  useEffect(() => {
    if (reduced) {
      setVisibleLines(ABOUT_CODE_LINES.length);
      return;
    }
    if (!inView) return;

    const timer = window.setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= ABOUT_CODE_LINES.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 95);

    return () => window.clearInterval(timer);
  }, [inView, reduced]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#CBD5E1] bg-[#EFF4FB] py-20 transition-colors duration-200 dark:border-[#243656] dark:bg-[#091122] lg:py-28"
    >
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA]">
            About
          </p>
          <h2 id="about-heading" className="section-title mt-2">
            A Little Bit About Me
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-[17px]">
            A Computer Engineering student at Pandit Deendayal Energy University who loves turning
            curiosity into working software. Enthusiastic, determined, and always eager to adapt, I
            explore full-stack development, AI/ML, and any new idea that pushes me to think
            sharper. Whether I&apos;m figuring out an unfamiliar tool or refining a tough build, I
            believe in staying curious, learning fast, and getting better with every project.
          </p>
        </motion.div>

        {/* Code editor component */}
        <motion.div
          ref={editorRef}
          className="editor-shell mx-auto mt-12 max-w-[680px]"
          initial={reduced ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="editor-bar flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
              <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
            </div>
            <span className="font-mono text-xs font-medium text-[#CBD5E1]">preksha-patel.js</span>
            <span className="w-12" aria-hidden="true" />
          </div>

          <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-7 sm:px-7 sm:text-sm">
            <code>
              {ABOUT_CODE_LINES.map((line, i) => {
                const shown = i < visibleLines;
                return (
                  <div
                    key={i}
                    className={`flex transition-opacity duration-200 ${
                      shown ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="mr-5 inline-block w-5 select-none text-right text-[#64748B]"
                    >
                      {i + 1}
                    </span>
                    <span>
                      {line.tokens.map((tok, j) => (
                        <span key={j} className={TOKEN_COLORS[tok.c] ?? 'text-[#F5F7FC]'}>
                          {tok.t}
                        </span>
                      ))}
                      {i === visibleLines - 1 && visibleLines < ABOUT_CODE_LINES.length && (
                        <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#60A5FA]" />
                      )}
                    </span>
                  </div>
                );
              })}
            </code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
