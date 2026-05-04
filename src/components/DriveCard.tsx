import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { type ArticleMetadata } from '@/src/content/types';
import { StatusPill } from './StatusPill';
import { cn } from '@/src/lib/utils';

interface DriveCardProps {
  drive: ArticleMetadata;
  className?: string;
}

export function DriveCard({ drive, className }: DriveCardProps) {
  const { t, i18n } = useTranslation();
  const isComingSoon = drive.status === 'coming_soon';
  const driveNum = drive.drive.toString().padStart(2, '0');
  const isRtl = i18n.language === 'he';
  const arrow = isRtl ? '←' : '→';

  return (
    <motion.div
      whileHover={!isComingSoon ? { y: -4, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" } : {}}
      whileTap={!isComingSoon ? { scale: 0.99 } : {}}
      className={cn(
        "group relative border border-border rounded-lg p-6 md:p-8 transition-colors",
        isComingSoon ? "opacity-95" : "hover:border-primary/20 active:border-primary/40",
        className
      )}
    >
      <Link
        to={`/article/${drive.drive}`}
        className="absolute inset-0 z-10 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        aria-label={`${i18n.language === 'en' ? 'Article' : 'מאמר'} ${driveNum} — ${drive.title}`}
      />

      <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-8">
        <div className="space-y-4 md:max-w-2xl w-full">
          {/* Mobile: numeral on its own line above eyebrow.  Desktop: numeral inline. */}
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
            <span className="font-serif text-4xl md:text-5xl font-bold text-foreground/70 leading-none">
              {driveNum}
            </span>
            <div className="space-y-1.5">
              <span className="block font-mono text-xs tracking-[0.12em] text-foreground/70 uppercase font-medium">
                {i18n.language === 'en' ? 'ARTICLE' : 'מאמר'} {driveNum} · {drive.title.split('—')[1]?.trim().toUpperCase() || (i18n.language === 'en' ? 'ANNOUNCEMENT' : 'הכרזה')}
              </span>
              <h3 className={cn(
                "font-serif text-xl sm:text-2xl md:text-3xl",
                isRtl ? "leading-snug" : "leading-tight"
              )}>
                {drive.title}
              </h3>
            </div>
          </div>

          <p className="text-foreground/75 leading-relaxed line-clamp-3">
            {drive.dek}
          </p>

          <div className="flex items-center justify-between gap-3 pt-1">
            <StatusPill status={drive.status} readingMinutes={drive.readingMinutes} />

            <div className="flex items-center gap-2 font-medium text-sm text-primary">
              <span className="underline-offset-4 group-hover:underline">
                {isComingSoon ? t('article.notifyMe') : `${t('article.readArticle')} ${driveNum}`}
              </span>
              <span
                className={cn(
                  "transition-transform",
                  !isRtl && "group-hover:translate-x-1 group-active:translate-x-1",
                  isRtl && "group-hover:-translate-x-1 group-active:-translate-x-1"
                )}
                aria-hidden
              >
                {arrow}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
