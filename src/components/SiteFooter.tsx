import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { DibraLogo } from './DibraLogo';
import { getAllDrivesMeta } from '@/src/lib/content';

export function SiteFooter() {
  const { t, i18n } = useTranslation();
  const drives = getAllDrivesMeta();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border pt-24 pb-12 px-6 sm:px-10">
      <div className="max-w-screen-xl mx-auto space-y-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <DibraLogo />
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
              {t('footer.articlesTitle')}
            </h4>
            <nav className="flex flex-col gap-4">
              {drives.map((drive) => {
                const driveNum = drive.drive.toString().padStart(2, '0');
                return (
                  <Link
                    key={drive.drive}
                    to={`/article/${drive.drive}`}
                    className="font-mono text-[11px] tracking-[0.1em] uppercase text-foreground hover:text-primary/70 transition-colors"
                  >
                    {i18n.language === 'en' ? 'ARTICLE' : 'מאמר'} {driveNum}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
              {t('footer.contactTitle')}
            </h4>
            <div className="flex flex-col gap-4">
              <a 
                href="mailto:hello@example.com" 
                className="text-sm hover:underline underline-offset-4"
              >
                hello@example.com
              </a>
              <a 
                href="mailto:hello@example.com?subject=Booking a meeting" 
                className="text-sm hover:underline underline-offset-4"
              >
                {t('header.bookMeeting')}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 border-t border-border pt-8">
          <p className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
            © {year} AM Consulting. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
