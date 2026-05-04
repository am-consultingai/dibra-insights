import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/src/lib/utils';

export function EmailCapture({ className, title }: { className?: string; title?: string }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const { t } = useTranslation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setStatus('success');
      setEmail('');
    } catch (error) {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className={cn("py-4", className)}>
        <p className="font-mono text-xs tracking-wider text-primary">{t('common.onList')}</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", className)}>
      {title && (
        <h4 className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
          {title}
        </h4>
      )}
      {!title && (
        <h4 className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
          {t('home.getNotified')}
        </h4>
      )}
      
      <form onSubmit={handleSubmit} className="flex gap-2 max-w-md">
        <input
          type="email"
          required
          placeholder={t('common.emailPlaceholder')}
          className="flex-1 h-10 px-4 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring font-sans"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email address"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className={cn(
            "h-10 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-medium transition-opacity",
            status === 'loading' && "opacity-50 cursor-not-allowed"
          )}
        >
          {status === 'loading' ? t('common.joining') : t('common.subscribe')}
        </button>
      </form>
      
      <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
        {t('common.privacyNote')}
      </p>
    </div>
  );
}
