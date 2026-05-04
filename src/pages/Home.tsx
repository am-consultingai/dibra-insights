import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { getAllDrivesMeta } from '@/src/lib/content';
import { DriveCard } from '@/src/components/DriveCard';
import { CtaBand } from '@/src/components/CtaBand';
import { StickyMobileCta } from '@/src/components/StickyMobileCta';
import { ReadingProgress } from '@/src/components/ReadingProgress';
import { Link } from 'react-router-dom';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function Home() {
  const { t, i18n } = useTranslation();
  const drives = getAllDrivesMeta();
  const isRtl = i18n.language === 'he';
  const arrow = isRtl ? '←' : '→';

  return (
    <div className="space-y-0">
      <ReadingProgress />

      {/* Hero Section */}
      <section className="px-6 sm:px-10 pt-16 pb-20 md:pt-32 md:pb-32">
        <div className="max-w-screen-xl mx-auto">
          <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.08, delayChildren: 0.05 }}
            className="max-w-4xl space-y-6 md:space-y-8"
          >
            <motion.span
              variants={fadeUp}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="font-mono text-xs tracking-[0.12em] text-foreground/70 uppercase block"
            >
              {t('home.eyebrow')}
            </motion.span>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="font-serif text-[2.25rem] sm:text-[2.75rem] md:text-[4.5rem] font-bold tracking-tight leading-[1.05] md:leading-[0.95] balance-wrap"
            >
              {t('home.title')}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="text-foreground/80 text-lg sm:text-xl md:text-2xl leading-relaxed max-w-2xl font-normal"
            >
              {t('home.sub')}
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-2"
            >
              <Link
                to="/article/1"
                className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-primary text-primary-foreground font-medium transition-transform active:scale-95"
              >
                {t('home.readArticle1')}
              </Link>
              <a
                href="mailto:office@amconsultingai.com?subject=Booking a meeting"
                className="inline-flex items-center justify-center sm:justify-start text-sm font-medium text-foreground/80 hover:text-primary underline-offset-4 hover:underline"
              >
                {t('home.bookMeeting')} <span className="ms-1" aria-hidden>{arrow}</span>
              </a>
            </motion.div>

            {/* 3-up label grid (desktop only — redundant on mobile with the cards below) */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="hidden md:grid pt-12 grid-cols-3 gap-6"
            >
              {drives.map((d) => {
                const num = d.drive.toString().padStart(2, '0');
                const label = d.title.split('—')[1]?.trim() || d.title.split('-')[0]?.trim() || (isRtl ? 'הכרזה' : 'ANNOUNCEMENT');
                return (
                  <div key={d.drive} className="flex items-center gap-3">
                    <span className="font-mono text-sm font-medium text-foreground">
                      {num}
                    </span>
                    <span className="font-mono text-xs tracking-[0.12em] text-foreground/70 uppercase">
                      {label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About / Summary Section */}
      <section className="px-6 sm:px-10 py-16 md:py-24 border-t border-border bg-muted/40">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5 space-y-5 md:space-y-6">
              <span className="font-mono text-xs tracking-[0.12em] text-foreground/70 uppercase block">
                {t('home.aboutEyebrow')}
              </span>
              <h2 className={`font-serif text-3xl md:text-4xl font-bold tracking-tight ${isRtl ? 'leading-snug' : 'leading-[1.1]'}`}>
                {t('home.aboutTitle')}
              </h2>
              <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
                {t('home.aboutBody')}
              </p>
              <div className="pt-1">
                <a
                  href="https://www.dibra.one"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-primary hover:underline underline-offset-4"
                >
                  <span>{t('home.aboutVisit')}</span>
                  <span aria-hidden>{arrow}</span>
                  <span className="font-mono text-xs text-foreground/60">www.dibra.one</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8 md:space-y-10">
              {/* Live app preview placeholder — drop a screenshot or short loop here */}
              <a
                href="https://www.dibra.one"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('home.previewCaption')}
                className="group relative block aspect-[16/10] rounded-xl border border-border bg-background overflow-hidden hover:border-primary/30 transition-colors"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-foreground/50 uppercase">
                    {t('home.previewLabel')} · www.dibra.one
                  </span>
                  <span className="font-serif text-xl md:text-2xl text-foreground/70">
                    {t('home.previewCaption')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-primary group-hover:underline underline-offset-4">
                    <span>{t('home.aboutVisit')}</span>
                    <span aria-hidden>{arrow}</span>
                  </span>
                </div>
                {/* Subtle gradient sheen so the placeholder doesn't read as "broken" */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-foreground/[0.03] via-transparent to-foreground/[0.05]" />
              </a>

              <div className="space-y-5 md:space-y-6">
                <h3 className="font-mono text-xs tracking-[0.12em] text-foreground/70 uppercase">
                  {t('home.aboutHighlightsTitle')}
                </h3>
                <ol className="space-y-5 md:space-y-6">
                  {[1, 2, 3].map((n) => (
                    <li key={n} className="flex gap-4 md:gap-5">
                      <span className="font-mono text-sm font-medium text-foreground pt-0.5 shrink-0 w-7">
                        0{n}
                      </span>
                      <div className="space-y-1.5">
                        <h4 className={`font-serif text-lg md:text-xl font-bold ${isRtl ? 'leading-snug' : 'leading-snug'}`}>
                          {t(`home.aboutHighlight${n}Title`)}
                        </h4>
                        <p className="text-foreground/75 text-base leading-relaxed">
                          {t(`home.aboutHighlight${n}Body`)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Drives Section */}
      <section className="px-6 sm:px-10 py-16 md:py-24 border-t border-border">
        <div className="max-w-screen-lg mx-auto space-y-6 md:space-y-12">
          {drives.map((drive) => (
            <DriveCard key={drive.drive} drive={drive} />
          ))}
        </div>
      </section>

      {/* Contact Section (replaces email registration) */}
      <section className="px-6 sm:px-10 py-16 md:py-20 border-t border-border">
        <div className="max-w-screen-lg mx-auto">
          <div className="space-y-4 max-w-2xl">
            <span className="font-mono text-xs tracking-[0.12em] text-foreground/70 uppercase block">
              {t('home.contactEyebrow')}
            </span>
            <h3 className={`font-serif text-2xl md:text-3xl font-bold tracking-tight ${isRtl ? 'leading-snug' : 'leading-tight'}`}>
              {t('home.contactTitle')}
            </h3>
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
              {t('home.contactBody')}
            </p>
            <div className="pt-2">
              <a
                href="mailto:office@amconsultingai.com"
                className="inline-flex items-center justify-center h-12 px-6 sm:px-8 rounded-lg bg-primary text-primary-foreground font-medium transition-transform active:scale-95 text-sm sm:text-base text-center"
              >
                {t('home.contactCta')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <CtaBand />

      {/* Mobile-only sticky CTA */}
      <StickyMobileCta />
    </div>
  );
}
