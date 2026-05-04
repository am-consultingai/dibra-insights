import { useTranslation } from 'react-i18next';
import { cn } from '@/src/lib/utils';

export function CtaBand({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <section className={cn("w-full bg-muted py-24 md:py-32 px-6", className)}>
      <div className="max-w-screen-lg mx-auto">
        <div className="space-y-6 max-w-2xl">
          <span className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
            {t('cta.eyebrow')}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-[1.1]">
            {t('cta.title')}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
            {t('cta.sub')}
          </p>
          <div className="pt-4">
            <a
              href="mailto:office@amconsultingai.com?subject=Booking a meeting"
              className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-primary text-primary-foreground font-medium transition-transform active:scale-95"
            >
              {t('cta.button')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
