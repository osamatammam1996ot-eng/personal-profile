import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { SECTION_DOM_IDS, useVisibleSections } from '../../content/sections';
import { LIGHT_MODE_ENABLED } from '../../config/features';
import { IconButton, MotionIconButton } from '../ui/icon-button';
import { scrollToSection } from '../../lib/scroll';
import { ScrollProgress } from './ScrollProgress';

interface NavigationProps {
  isDark: boolean;
  onToggleDark: () => void;
}

const CMS_TO_LABEL_KEY = {
  hero: 'home',
  whyHireMe: 'whyMe',
  skills: 'skills',
  portfolio: 'work',
  recommendations: 'recommendations',
  tools: 'tools',
  contact: 'contact'
} as const;

export function Navigation({ isDark, onToggleDark }: NavigationProps) {
  const { lang, toggleLang, isRTL, t } = useLanguage();
  const sections = useVisibleSections();
  const NAV_LINKS = sections
    .filter((k) => k in CMS_TO_LABEL_KEY && SECTION_DOM_IDS[k])
    .map((k) => ({
      label: t.nav[CMS_TO_LABEL_KEY[k as keyof typeof CMS_TO_LABEL_KEY]],
      href: `#${SECTION_DOM_IDS[k]}`,
    }));
  const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1));

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(SECTION_IDS[0] || 'home');
  const [menuOpen, setMenuOpen] = useState(false);


  useEffect(() => {
    const detect = () => {
      setScrolled(window.scrollY > 20);

      if (SECTION_IDS.length === 0) return;

      const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      const threshold = window.innerHeight * 0.4;
      for (const id of [...SECTION_IDS].reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= threshold) {
            setActiveSection(id);
            return;
          }
        }
      }
      setActiveSection(SECTION_IDS[0] || 'home');
    };

    detect();
    window.addEventListener('scroll', detect, { passive: true });
    return () => window.removeEventListener('scroll', detect);
  }, [lang, SECTION_IDS.join(',')]);

  const scrollTo = (href: string) => {
    scrollToSection(href);
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav' : 'bg-transparent'}`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <motion.button
          onClick={() => scrollTo('#home')}
          className="flex items-center gap-2 group"
          whileHover={{ scale: 1.02 }}
        >
          <div className="relative h-7 flex items-center justify-center">
            <img src="/logo-burgundy.png" alt="OT Logo" className="h-full w-auto object-contain" />
          </div>
          <span className="text-lg font-semibold transition-colors duration-300 text-foreground">
            {t.nav.brand}
          </span>
        </motion.button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`relative px-4 py-2 rounded-lg transition-colors duration-200 group text-base font-medium ${
                  isActive ? 'text-nav-link-active' : 'text-nav-link-inactive hover:text-foreground'
                }`}
              >
                {link.label}
                <motion.span
                  className="absolute bottom-1 left-4 right-4 h-[2px] rounded-full bg-brand-line"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                />
              </button>
            );
          })}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <motion.button
            onClick={toggleLang}
            className="hex-frame relative flex h-9 items-center gap-1.5 px-5 [--hex-point:0.65rem] cursor-pointer transition-[color,filter] duration-200 before:bg-brand-accent/10 after:bg-brand-accent/25 text-brand-accent dark:text-brand-light hover:[filter:drop-shadow(var(--shadow-glow-soft))]"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            title={t.nav.switchLang}
          >
            <Globe size={13} strokeWidth={2} />
            <AnimatePresence mode="wait">
              <motion.span
                key={isRTL ? 'en' : 'ar'}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className={`text-sm font-bold ${isRTL ? 'font-[Inter,sans-serif] tracking-[0.04em]' : 'font-[Cairo,sans-serif] tracking-normal'}`}
              >
                {t.nav.langLabel}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Dark mode toggle (hidden while light mode is disabled) */}
          {LIGHT_MODE_ENABLED && (
            <MotionIconButton
              tone="toolbar"
              onClick={onToggleDark}
              aria-label={isDark ? t.nav.lightMode : t.nav.darkMode}
              className="text-brand-accent dark:text-brand-light"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </MotionIconButton>
          )}

          {/* Mobile menu toggle */}
          <IconButton
            tone="toolbar"
            className="md:hidden"
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </IconButton>
        </div>
      </div>

      {/* Reading progress along the header's bottom edge */}
      <ScrollProgress />

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden px-6 pb-4 flex flex-col gap-1 glass-nav"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`px-4 py-3 rounded-xl transition-colors duration-200 font-medium text-text-dim bg-foreground/4 hover:text-foreground hover:bg-foreground/8 text-start`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}