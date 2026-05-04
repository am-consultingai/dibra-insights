import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe } from 'lucide-react';
import { LogoLockup } from './DibraLogo';
import { cn } from '@/src/lib/utils';
import { getAllDrivesMeta } from '@/src/lib/content';

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const drives = getAllDrivesMeta();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'he' ? 'en' : 'he';
    i18n.changeLanguage(newLang);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 px-6 sm:px-10",
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-background"
      )}
    >
      <div className="max-w-screen-xl mx-auto h-full flex items-center justify-between">
        <LogoLockup />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {drives.map((drive) => {
            const driveNum = drive.drive.toString().padStart(2, '0');
            return (
              <NavLink
                key={drive.drive}
                to={`/article/${drive.drive}`}
                className={({ isActive }) => cn(
                  "font-mono text-[10px] tracking-[0.1em] transition-colors flex items-center gap-1.5 uppercase",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
                )}
              >
                {i18n.language === 'en' ? 'ARTICLE' : 'מאמר'} {driveNum}
                {drive.status === 'coming_soon' && (
                  <div className="w-[3px] h-[3px] rounded-full bg-muted-foreground/50" />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 text-[10px] font-mono tracking-[0.1em] uppercase text-muted-foreground hover:text-primary transition-colors"
            aria-label="Toggle language"
          >
            <Globe size={12} />
            {i18n.language === 'he' ? 'English' : 'עברית'}
          </button>
          
          <a
            href="mailto:hello@example.com?subject=Booking a meeting"
            className="text-[11px] font-mono tracking-[0.08em] uppercase hover:text-primary/70 transition-colors"
          >
            {t('header.bookMeeting')}
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="p-2 text-muted-foreground"
            aria-label="Toggle language"
          >
            <Globe size={18} />
          </button>
          <button 
            className="p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-16 left-0 right-0 bg-background border-b border-border px-6 py-10 md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {drives.map((drive) => {
                const driveNum = drive.drive.toString().padStart(2, '0');
                return (
                  <NavLink
                    key={drive.drive}
                    to={`/article/${drive.drive}`}
                    className={({ isActive }) => cn(
                      "font-mono text-xs tracking-[0.1em] flex items-center gap-2 uppercase",
                      isActive ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    {i18n.language === 'en' ? 'ARTICLE' : 'מאמר'} {driveNum}
                    <span className="font-sans normal-case text-sm">
                      {drive.title}
                    </span>
                  </NavLink>
                );
              })}
              <div className="h-[1px] bg-border my-2" />
              <a
                href="mailto:hello@example.com?subject=Booking a meeting"
                className="font-mono text-xs tracking-[0.1em] uppercase"
              >
                {t('header.bookMeeting')}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
