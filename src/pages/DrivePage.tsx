import { useParams, Link, Navigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { getDriveContent, getAllDrivesMeta } from '@/src/lib/content';
import { ReadingProgress } from '@/src/components/ReadingProgress';
import { CtaBand } from '@/src/components/CtaBand';
import { StatusPill } from '@/src/components/StatusPill';
import { DriveCard } from '@/src/components/DriveCard';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function DrivePage() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const driveNum = parseInt(id || '0');
  const drive = getDriveContent(driveNum);
  const allDrives = getAllDrivesMeta();

  if (!drive) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center space-y-6">
        <h1 className="font-serif text-3xl">{i18n.language === 'en' ? "We don't have an article at that number." : "אין לנו מאמר במספר הזה."}</h1>
        <Link to="/" className="text-sm font-mono tracking-widest uppercase hover:underline">
          {i18n.language === 'en' ? '← Back to the series' : 'חזרה לסדרה →'}
        </Link>
      </div>
    );
  }

  const isPublished = drive.status === 'published';
  const nextDrive = allDrives.find(d => d.drive === driveNum + 1);

  return (
    <div className="relative">
      {isPublished && <ReadingProgress />}

      <article className="px-6 sm:px-10 py-12 md:py-24">
        <div className="max-w-[72ch] mx-auto space-y-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-foreground/70 uppercase hover:text-primary transition-colors"
          >
            {i18n.language === 'en' ? <ArrowLeft size={12} /> : <ArrowRight size={12} />}
            {t('article.back')}
          </Link>

          <header className="space-y-6">
            <span className="block font-mono text-xs font-medium tracking-[0.12em] text-foreground/70 uppercase">
              {i18n.language === 'en' ? 'ARTICLE' : 'מאמר'} 0{drive.drive} · {drive.title.split('—')[1]?.trim().toUpperCase() || (i18n.language === 'en' ? 'ANNOUNCEMENT' : 'הכרזה')}
            </span>
            <h1 className="font-serif text-[2.25rem] md:text-[3rem] font-bold tracking-tight leading-[1.1]">
              {drive.title}
            </h1>
            <div className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.12em] text-foreground/70 uppercase pt-2">
              <span>{isPublished ? drive.publishedAt : t('article.statusComingSoon')}</span>
              <span>·</span>
              <span>{isPublished ? `${drive.readingMinutes} ${t('article.readingTime')}` : t('article.expectedTuesday')}</span>
              {drive.author && (
                <>
                  <span>·</span>
                  <span>{drive.author.toUpperCase()}</span>
                </>
              )}
            </div>
          </header>

          <div className="h-[1px] bg-border w-full" />

          {isPublished ? (
            <div className="space-y-12">
              <div className="markdown-body">
                <ReactMarkdown>{drive.body}</ReactMarkdown>
              </div>

              {drive.hookToNext && (
                <div className="pt-12 border-t border-border">
                  <div className={cn(
                    "ps-8 border-s-4 border-primary",
                    i18n.language === 'he' ? "border-r-4 border-l-0 ps-0 pe-8" : "border-l-4 ps-8"
                  )}>
                    <p className="font-serif italic text-2xl text-foreground">
                      {drive.hookToNext}
                    </p>
                  </div>
                </div>
              )}

              {nextDrive && (
                <div className="pt-12 space-y-6">
                  <h4 className="font-mono text-xs font-medium tracking-[0.12em] text-foreground/70 uppercase">
                    {t('article.nextInSeries')}
                  </h4>
                  <div className={cn(nextDrive.status === 'coming_soon' && "opacity-80")}>
                    <DriveCard drive={nextDrive} />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-16 py-12">
              <p className="text-xl md:text-2xl leading-relaxed text-foreground/80 font-light">
                {drive.dek}
              </p>

              <div className="p-10 border border-border rounded-lg bg-accent/30 space-y-5">
                <h3 className="font-serif text-2xl font-bold">{t('article.getNotifiedTitle')}</h3>
                <p className="text-foreground/80 leading-relaxed">
                  {t('home.contactBody')}
                </p>
                <a
                  href="mailto:office@amconsultingai.com"
                  className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-primary text-primary-foreground font-medium transition-transform active:scale-95"
                >
                  {t('home.contactCta')}
                </a>
              </div>

              <div className="space-y-8">
                <h4 className="font-mono text-xs font-medium tracking-[0.12em] text-foreground/70 uppercase">
                  {t('article.readAlreadyPublished')}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {allDrives.filter(d => d.status === 'published' && d.drive !== driveNum).map(d => (
                    <Link
                      key={d.drive}
                      to={`/article/${d.drive}`}
                      className="p-6 border border-border rounded-lg hover:border-primary/20 hover:bg-accent/10 transition-all space-y-2"
                    >
                      <span className="font-mono text-xs font-medium text-foreground/70 tracking-[0.12em] uppercase">
                        {i18n.language === 'en' ? 'ARTICLE' : 'מאמר'} 0{d.drive}
                      </span>
                      <h5 className="font-serif text-lg leading-tight">{d.title}</h5>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </article>

      <CtaBand />
    </div>
  );
}
