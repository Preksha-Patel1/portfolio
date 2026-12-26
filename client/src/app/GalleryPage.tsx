import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, X } from 'lucide-react';
import { GALLERY_IMAGES, SITE_CONFIG, type GalleryImage } from '@/content/site';
import { useReducedMotionPreference } from '@/lib/useReducedMotion';

export function GalleryPage() {
  const reduced = useReducedMotionPreference();
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.title = `Gallery | ${SITE_CONFIG.shortName}`;
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="min-h-[calc(100vh-9rem)] bg-[#F8FAFC] py-14 transition-colors duration-200 dark:bg-[#050B18] lg:py-20"
    >
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#334155] transition-colors hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#60A5FA]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <motion.div
          className="mx-auto mt-8 max-w-2xl text-center"
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA]">
            Moments
          </p>
          <h1 id="gallery-heading" className="section-title mt-2">
            Gallery
          </h1>
        </motion.div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.button
              key={img.src}
              type="button"
              aria-label={`View image: ${img.alt}`}
              onClick={() => setSelected(img)}
              initial={reduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="portfolio-card group overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#60A5FA]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E2E8F0] dark:bg-[#091122]">
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{ objectPosition: img.objectPosition ?? 'center' }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Hover-only bottom caption overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-[#050B18]/95 via-[#050B18]/75 to-transparent px-5 pb-4 pt-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <p className="text-left text-sm font-medium leading-snug text-[#F8FAFC]">
                    {img.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox modal — image only, no caption */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white dark:border-[#243656] dark:bg-[#0F1A30]"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#243656] bg-[#050B18]/90 text-[#F8FAFC] hover:border-[#60A5FA] hover:text-[#60A5FA]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={selected.src}
              alt={selected.alt}
              className="max-h-[85vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
