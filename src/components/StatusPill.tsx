import { useTranslation } from 'react-i18next';
import { cn } from '@/src/lib/utils';
import { type ArticleStatus } from '@/src/content/types';

interface StatusPillProps {
  status: ArticleStatus;
  readingMinutes?: number;
  className?: string;
}

export function StatusPill({ status, readingMinutes, className }: StatusPillProps) {
  const { t } = useTranslation();
  
  if (status === 'coming_soon') {
    return (
      <div className={cn(
        "inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-mono tracking-wider font-medium text-muted-foreground uppercase",
        className
      )}>
        {t('article.comingSoon')}
      </div>
    );
  }

  return (
    <div className={cn(
      "inline-flex items-center rounded-full bg-primary/5 px-2.5 py-0.5 text-[10px] font-mono tracking-wider font-medium text-primary uppercase",
      className
    )}>
      {t('article.publishedAt')} • {readingMinutes} {t('article.readingTime')}
    </div>
  );
}
