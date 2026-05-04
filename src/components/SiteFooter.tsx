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
      <div className="max-w-screen-xl mx-auto space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <DibraLogo />
            <p className="text-sm text-foreground/75 max-w-xs leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="font-mono text-xs font-medium tracking-[0.12em] text-foreground/70 uppercase">
              {t('footer.articlesTitle')}
            </h4>
            <nav className="flex flex-col gap-4">
              {drives.map((drive) => {
                const driveNum = drive.drive.toString().padStart(2, '0');
                return (
                  <Link
                    key={drive.drive}
                    to={`/article/${drive.drive}`}
                    className="font-mono text-xs font-medium tracking-[0.12em] uppercase text-foreground hover:text-primary/70 transition-colors"
                  >
                    {i18n.language === 'en' ? 'ARTICLE' : 'מאמר'} {driveNum}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="font-mono text-xs font-medium tracking-[0.12em] text-foreground/70 uppercase">
              {t('footer.contactTitle')}
            </h4>
            <div className="flex flex-col gap-3">
              <p className="text-sm text-foreground/75 leading-relaxed max-w-xs">
                {t('footer.contactInvite')}
              </p>
              <a
                href="mailto:office@amconsultingai.com"
                className="text-sm font-medium text-foreground hover:underline underline-offset-4"
              >
                office@amconsultingai.com
              </a>
            </div>
          </div>
        </div>

        {/* AM Consulting attribution band */}
        <div className="border-t border-border pt-10 md:pt-12">
          <div className="flex flex-col md:flex-row items-center md:items-center md:justify-between gap-6 md:gap-8 text-center md:text-start">
            <a
              href="https://www.amconsultingai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 group"
              aria-label={t('footer.visitAm')}
            >
              <img
                src="/AM_Logo.png"
                alt={t('footer.amConsultingAlt')}
                className="h-10 md:h-14 w-auto object-contain"
              />
              <div className="flex flex-col gap-1 items-center sm:items-start">
                <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-foreground/60 uppercase">
                  {t('footer.builtBy')}
                </span>
                <span className="font-serif text-lg font-bold text-foreground group-hover:text-primary/70 transition-colors">
                  AM Consulting
                </span>
                <span className="font-mono text-xs text-foreground/60">
                  www.amconsultingai.com
                </span>
              </div>
            </a>

            <p className="font-mono text-[10px] sm:text-xs tracking-[0.12em] text-foreground/60 uppercase">
              © {year} AM Consulting. {t('footer.rights')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
