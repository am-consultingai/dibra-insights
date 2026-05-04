import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

/**
 * Site header logo. Identical mark to the Dibra product sidebar.
 */
export function DibraLogo({ 
  showWordmark = true,
  className 
}: { 
  showWordmark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 overflow-hidden ${className}`}>
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold shrink-0">
        D
      </div>
      {showWordmark && (
        <span className="font-serif text-xl font-bold tracking-tight truncate">
          Dibra
        </span>
      )}
    </div>
  );
}

export function LogoLockup({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <Link to="/" className={`flex items-center gap-2 group ${className}`}>
      <DibraLogo />
      <div className="h-5 w-[1px] bg-border mx-1" />
      <span className="font-mono text-xs font-medium tracking-[0.12em] text-foreground/70 uppercase pt-0.5">
        {t('header.insights')}
      </span>
    </Link>
  );
}
