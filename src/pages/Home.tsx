import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { getAllDrivesMeta } from '@/src/lib/content';
import { DriveCard } from '@/src/components/DriveCard';
import { EmailCapture } from '@/src/components/EmailCapture';
import { CtaBand } from '@/src/components/CtaBand';
import { Link } from 'react-router-dom';

export function Home() {
  const { t, i18n } = useTranslation();
  const drives = getAllDrivesMeta();

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="px-6 sm:px-10 py-24 md:py-40">
        <div className="max-w-screen-xl mx-auto">
          <div className="max-w-4xl space-y-8">
            <span className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase block">
              {t('home.eyebrow')}
            </span>
            
            <h1 className="font-serif text-[2.75rem] md:text-[4.5rem] font-bold tracking-tight leading-[0.95] balance-wrap">
              {t('home.title')}
            </h1>
            
            <p className="text-muted-foreground text-xl md:text-2xl leading-relaxed max-w-2xl font-normal">
              {t('home.sub')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                to="/article/1" 
                className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-primary text-primary-foreground font-medium transition-transform active:scale-95"
              >
                {t('home.readArticle1')}
              </Link>
              <a 
                href="mailto:hello@example.com?subject=Booking a meeting"
                className="inline-flex items-center justify-center h-12 px-8 rounded-lg border border-border hover:bg-accent transition-colors font-medium"
              >
                {t('home.bookMeeting')}
              </a>
            </div>

            <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60">
              {drives.map((d) => (
                <div key={d.drive} className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-muted-foreground">
                    0{d.drive}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                    {d.title.split('—')[1]?.trim() || d.title.split('-')[0]?.trim() || 'ANNOUNCEMENT'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Drives Section */}
      <section className="px-6 sm:px-10 py-24 border-t border-border">
        <div className="max-w-screen-lg mx-auto space-y-12">
          {drives.map((drive) => (
            <DriveCard key={drive.drive} drive={drive} />
          ))}
        </div>
      </section>

      {/* Email Capture Section */}
      <section className="px-6 sm:px-10 py-24 border-t border-border">
        <div className="max-w-screen-lg mx-auto">
          <EmailCapture title={t('home.getNotified')} />
        </div>
      </section>

      {/* CTA Band */}
      <CtaBand />
    </div>
  );
}
