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

  return (
    <motion.div
      whileHover={!isComingSoon ? { y: -4, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" } : {}}
      className={cn(
        "group relative border border-border rounded-lg p-8 transition-all",
        isComingSoon ? "opacity-90" : "hover:border-primary/20",
        className
      )}
    >
      <Link to={`/article/${drive.drive}`} className="absolute inset-0 z-10" />
      
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div className="space-y-4 max-w-2xl">
          <div className="flex items-center gap-4">
            <span className="font-serif text-5xl text-muted-foreground/30">
              {driveNum}
            </span>
            <div className="space-y-1">
              <span className="block font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
                {i18n.language === 'en' ? 'ARTICLE' : 'מאמר'} {driveNum} · {drive.title.split('—')[1]?.trim().toUpperCase() || (i18n.language === 'en' ? 'ANNOUNCEMENT' : 'הכרזה')}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl leading-tight">
                {drive.title}
              </h3>
            </div>
          </div>
          
          <p className="text-muted-foreground leading-relaxed line-clamp-3">
            {drive.dek}
          </p>

          <div className="flex items-center justify-between pt-2">
            <StatusPill status={drive.status} readingMinutes={drive.readingMinutes} />
            
            <div className="flex items-center gap-2 group/link font-medium text-sm">
              <span className="group-hover/link:underline underline-offset-4">
                {isComingSoon ? t('article.notifyMe') : `${t('article.readArticle')} ${driveNum}`}
              </span>
              <span className={cn("transition-transform group-hover/link:translate-x-1", i18n.language === 'he' && "group-hover/link:-translate-x-1")}>
                {i18n.language === 'en' ? '→' : '←'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
