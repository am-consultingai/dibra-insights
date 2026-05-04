import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

const DISMISSED_KEY = 'dibra:sticky-cta:dismissed';

export function StickyMobileCta() {
  const { t, i18n } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.localStorage.getItem(DISMISSED_KEY) === '1') return;

    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dismiss = () => {
    window.localStorage.setItem(DISMISSED_KEY, '1');
    setVisible(false);
  };

  const arrow = i18n.language === 'he' ? '←' : '→';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="md:hidden fixed bottom-3 left-3 right-3 z-40"
          role="region"
          aria-label="Quick actions"
        >
          <div className="flex items-stretch gap-2 rounded-xl bg-primary text-primary-foreground shadow-[0_10px_30px_-10px_rgba(0,0,0,0.4)]">
            <Link
              to="/article/1"
              className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-4 font-medium text-sm"
            >
              <span>{t('home.stickyStart')}</span>
              <span aria-hidden>{arrow}</span>
            </Link>
            <button
              type="button"
              onClick={dismiss}
              aria-label={t('home.stickyDismiss')}
              className="w-12 inline-flex items-center justify-center text-primary-foreground/80 hover:text-primary-foreground border-s border-primary-foreground/20"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
