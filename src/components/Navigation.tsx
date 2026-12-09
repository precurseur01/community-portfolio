import {
  Menu, X, ChevronRight, ChevronDown, BookOpen, Zap, Star, Brain,
  LogIn, UserPlus, GraduationCap, LogOut, Sun, Moon, Sparkles,
  ArrowUpRight, Circle
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import Img from '../constants/img';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import UserMenu from './auth/UserMenu';
import { useTheme } from '../context/ThemeContext';
import { trackJourney } from '../lib/journeyAnalytics';

interface NavigationProps {
  scrolled: boolean;
  onOpenLogin: () => void;
  onOpenSignup: () => void;
}

const playbookItems = [
  {
    icon: Zap,
    labelKey: 'playbook.items.conversion.label',
    descKey: 'playbook.items.conversion.desc',
    href: '/growth/conversion',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    requiresAuth: true,
  },
  {
    icon: GraduationCap,
    labelKey: 'playbook.items.community.label',
    descKey: 'playbook.items.community.desc',
    href: '/academy',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    requiresAuth: true,
  },
  {
    icon: Brain,
    labelKey: 'playbook.items.psychology.label',
    descKey: 'playbook.items.psychology.desc',
    href: '/growth/psychology',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    requiresAuth: false,
  },
];

const serviceItems = [
  {
    icon: Zap,
    labelKey: 'nav.services',
    descKey: 'nav.servicesDesc',
    href: '/services',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
  {
    icon: Star,
    labelKey: 'nav.pricing',
    descKey: 'nav.pricingDesc',
    href: '/pricing',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
];

export default function Navigation({ scrolled, onOpenLogin, onOpenSignup }: NavigationProps) {
  const { user, loading, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();
  const location = useLocation();
  const onAgencyPage = location.pathname.replace(/\/$/, '') === '/agence';
  const onTrainingPage = location.pathname === '/';
  const [isOpen, setIsOpen] = useState(false);
  const [playbook, setPlaybook] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [mobilePlaybook, setMobilePlaybook] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPlaybook(false);
      }
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navLinks = [
    { name: t('journeys.training.nav'), href: '/', delay: 'delay-75', shortcut: '1' },
    { name: t('journeys.agency.nav'), href: '/agence', delay: 'delay-100', shortcut: '5' },
    { name: t('nav.about'), href: '/about', delay: 'delay-100', shortcut: '2' },
    { name: t('nav.projects'), href: '/projects', delay: 'delay-150', shortcut: '3' },
    { name: t('nav.contact'), href: '/contact', delay: 'delay-200', shortcut: '4' },
  ];

  const filteredPlaybookItems = playbookItems.filter(item => !item.requiresAuth || (user && !loading));

  const displayName = user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split('@')[0] || 'Utilisateur';
  const initial = displayName.charAt(0).toUpperCase();

  // Détermine le path actif pour le sliding indicator
  const isLinkActive = (href: string) =>
    href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Backdrop — couvre uniquement le bord supérieur au-dessus de la pill (sans flouter le contenu en dessous) */}
      <div
        className={`absolute inset-x-0 top-0 pointer-events-none transition-all duration-500 ${
          scrolled
            ? 'h-[12px] bg-background/85'
            : 'h-[20px] bg-gradient-to-b from-background/70 to-transparent'
        }`}
      />

      <div
        className={`relative mx-auto px-3 sm:px-4 xl:px-6 max-w-[1500px] transition-all duration-500 ease-out ${
          scrolled ? 'pt-2 sm:pt-3' : 'pt-3 sm:pt-5'
        }`}
      >
        {/* Glow gradient derrière la pill — signature violet/cyan */}
        <div
          className={`absolute inset-x-6 top-3 h-[64px] rounded-full blur-2xl transition-opacity duration-500 ${
            scrolled ? 'opacity-25' : 'opacity-40'
          }`}
          style={{
            background: 'linear-gradient(90deg, rgba(139,92,246,0.25), rgba(6,182,212,0.25), rgba(16,185,129,0.25))',
          }}
        />

        {/* === FLOATING PILL CONTAINER === */}
        <div
          className={`relative flex items-center gap-3 h-[64px] rounded-full border transition-all duration-500 ${
            scrolled
              ? 'bg-background/80 backdrop-blur-2xl border-violet-500/15 shadow-lg shadow-violet-500/5'
              : 'bg-background/60 backdrop-blur-xl border-violet-500/10 shadow-xl shadow-violet-500/10'
          }`}
        >
          {/* Hairline gradient top (signature) */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />

          {/* ── Logo ── */}
          <NavLink to="/" className="relative z-50 flex-shrink-0 flex items-center pl-4 pr-2 group">
            <div className="relative">
              {/* Halo au hover */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/40 via-cyan-500/40 to-emerald-500/40 blur-lg opacity-0 group-hover:opacity-70 transition-opacity duration-500" />
              <img
                src={Img.logo}
                alt="Free Digital Logo"
                className={`relative w-auto transition-all duration-300 ${scrolled ? 'max-h-[72px]' : 'max-h-[84px]'}`}
              />
            </div>
          </NavLink>

          {/* Séparateur vertical */}
          <div className="hidden xl:block w-px h-6 bg-gradient-to-b from-transparent via-border to-transparent" />

          {/* ── Centre : liens avec sliding indicator ── */}
          <LayoutGroup id="nav-indicator">
            <div className="hidden xl:flex flex-1 items-center justify-center gap-1">
              {navLinks.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <NavLink
                    key={link.name}
                    to={link.href}
                    className="relative px-3.5 py-2 text-[12.5px] uppercase font-body font-medium tracking-[0.08em] transition-colors duration-200 group cursor-pointer flex items-center gap-2"
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/20 via-cyan-500/15 to-emerald-500/15 border border-violet-500/30"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {/* Dot indicator pour route active (pattern Figma/Linear) */}
                    {active && (
                      <Circle
                        size={6}
                        className="relative z-10 text-violet-400 fill-violet-400 animate-pulse"
                      />
                    )}
                    <span
                      className={`relative z-10 whitespace-nowrap transition-colors duration-200 ${
                        active
                          ? 'text-foreground'
                          : 'text-foreground/60 group-hover:text-foreground'
                      }`}
                    >
                      {link.name}
                    </span>
                    {/* Keyboard shortcut hint au hover (pattern Raycast/Linear) */}
                    <kbd className="relative z-10 hidden group-hover:inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded border border-border bg-foreground/5 font-mono text-[9px] font-semibold text-muted-foreground transition-all">
                      {link.shortcut}
                    </kbd>
                  </NavLink>
                );
              })}

              {/* ── Services dropdown ── */}
              <div ref={servicesRef} className="relative">
                <button
                  onClick={() => setServicesDropdown(!servicesDropdown)}
                  onMouseEnter={() => setServicesDropdown(true)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-[12.5px] uppercase font-body font-medium tracking-[0.08em] rounded-full transition-all duration-200 cursor-pointer ${
                    servicesDropdown
                      ? 'text-foreground bg-violet-500/10'
                      : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'
                  }`}
                >
                  {t('nav.services')}
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-300 ${servicesDropdown ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {servicesDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      onMouseLeave={() => setServicesDropdown(false)}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-72"
                    >
                      <div className="relative bg-card/95 backdrop-blur-2xl rounded-2xl border border-violet-500/20 shadow-2xl shadow-violet-500/10 overflow-hidden">
                        <div className="h-0.5 w-full bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500" />
                        <div className="p-2">
                          {serviceItems.map((item) => (
                            <NavLink
                              key={item.href}
                              to={item.href}
                              onClick={() => setServicesDropdown(false)}
                              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-violet-500/8 transition-all duration-200 group cursor-pointer"
                            >
                              <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110`}>
                                <item.icon size={15} className={item.color} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-body text-[13px] font-semibold text-foreground">{t(item.labelKey)}</div>
                                <div className="font-body text-[11px] text-muted-foreground">{t(item.descKey)}</div>
                              </div>
                              <ChevronRight
                                size={14}
                                className="text-muted-foreground group-hover:text-violet-400 group-hover:translate-x-0.5 transition-all"
                              />
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ── Growth Playbook dropdown ── */}
              <div ref={dropdownRef} className="relative">
                <button
                  onClick={() => setPlaybook(!playbook)}
                  onMouseEnter={() => setPlaybook(true)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-[12.5px] uppercase font-body font-medium tracking-[0.08em] rounded-full transition-all duration-200 cursor-pointer ${
                    playbook
                      ? 'text-foreground bg-violet-500/10'
                      : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'
                  }`}
                >
                  <Sparkles size={12} className="text-violet-400" />
                  {t('playbook.title')}
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-300 ${playbook ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {playbook && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      onMouseLeave={() => setPlaybook(false)}
                      className="absolute top-full right-0 mt-4 w-[560px]"
                    >
                      <div className="relative bg-card/95 backdrop-blur-2xl rounded-2xl border border-violet-500/20 shadow-2xl shadow-violet-500/10 overflow-hidden">
                        <div className="h-0.5 w-full bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500" />

                        <div className="grid grid-cols-5 gap-0">

                          {/* ── Colonne gauche : Featured card (2/5) ── */}
                          <NavLink
                            to="/growth"
                            onClick={() => setPlaybook(false)}
                            className="col-span-2 relative p-5 bg-gradient-to-br from-violet-600/15 via-cyan-600/10 to-emerald-600/15 hover:from-violet-600/25 hover:via-cyan-600/20 hover:to-emerald-600/25 transition-colors duration-300 group cursor-pointer border-r border-violet-500/15"
                          >
                            {/* Noise overlay */}
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
                              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
                            }} />

                            <div className="relative flex flex-col h-full">
                              {/* Icon avec glow */}
                              <div className="relative w-12 h-12 mb-4">
                                <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-2xl blur-lg opacity-60" />
                                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg">
                                  <Sparkles size={20} className="text-white" />
                                </div>
                              </div>

                              {/* Eyebrow */}
                              <div className="flex items-center gap-2 mb-2">
                                <div className="w-5 h-px bg-violet-400/60" />
                                <span className="font-mono text-[9px] font-semibold text-violet-400 uppercase tracking-[0.2em]">
                                  {t('playbook.title')}
                                </span>
                              </div>

                              {/* Title */}
                              <h4 className="font-serif text-xl italic text-foreground leading-snug mb-2">
                                {t('playbook.subtitle')}
                              </h4>

                              <p className="font-body text-[12px] text-muted-foreground leading-relaxed mb-4 flex-1">
                                Techniques, scripts, méthodes. Tout ce qu'il faut pour convertir mieux.
                              </p>

                              {/* CTA pill */}
                              <div className="flex items-center gap-1.5 text-violet-400 font-body text-xs font-semibold">
                                {t('playbook.viewAll')}
                                <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </div>
                            </div>
                          </NavLink>

                          {/* ── Colonne droite : Items (3/5) ── */}
                          <div className="col-span-3 p-2 flex flex-col">
                            <div className="px-3 py-2 flex items-center gap-2">
                              <span className="font-mono text-[9px] font-semibold text-muted-foreground uppercase tracking-[0.2em]">
                                Modules
                              </span>
                              <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
                            </div>

                            {filteredPlaybookItems.map((item) => (
                              <NavLink
                                key={item.href}
                                to={item.href}
                                onClick={() => setPlaybook(false)}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-violet-500/8 transition-all duration-200 group cursor-pointer"
                              >
                                <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110`}>
                                  <item.icon size={15} className={item.color} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-serif text-[15px] italic text-foreground leading-tight">{t(item.labelKey)}</div>
                                  <div className="font-body text-[11px] text-muted-foreground mt-0.5">{t(item.descKey)}</div>
                                </div>
                                <ChevronRight
                                  size={14}
                                  className="text-muted-foreground group-hover:text-violet-400 group-hover:translate-x-0.5 transition-all"
                                />
                              </NavLink>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </LayoutGroup>

          {/* Séparateur vertical droit */}
          <div className="hidden xl:block w-px h-6 bg-gradient-to-b from-transparent via-border to-transparent" />

          {/* ── Droite : langue + thème + auth ── */}
          <div className="hidden xl:flex flex-shrink-0 items-center gap-2 pr-2">

            {/* Command Menu trigger (⌘K) — désactivé pour le moment, à réactiver avec palette */}
            {/*
            <button
              onClick={() => {
                const evt = new KeyboardEvent('keydown', { key: 'k', metaKey: true });
                document.dispatchEvent(evt);
              }}
              aria-label="Rechercher"
              className="group flex items-center gap-2 h-9 pl-2.5 pr-1.5 rounded-full border border-border hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-200 cursor-pointer"
            >
              <Search size={13} className="text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="font-mono text-[10px] text-muted-foreground group-hover:text-foreground transition-colors">Search</span>
              <kbd className="flex items-center justify-center gap-0.5 min-w-[28px] h-5 px-1.5 rounded border border-border bg-foreground/5 font-mono text-[10px] font-semibold text-muted-foreground">
                <Command size={9} strokeWidth={2.5} />K
              </kbd>
            </button>
            */}

            <LanguageSwitcher />

            {/* Toggle Dark / Light — morphing + glow */}
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
              className="relative w-9 h-9 flex items-center justify-center rounded-full border border-border bg-foreground/5 text-muted-foreground hover:text-foreground hover:bg-violet-500/10 hover:border-violet-500/30 transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              {/* Glow au hover */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/30 via-cyan-500/20 to-emerald-500/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className={`relative transition-all duration-500 ease-out ${theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}>
                <Sun size={15} className="group-hover:text-amber-400 transition-colors" />
              </span>
              <span className={`absolute transition-all duration-500 ease-out ${theme === 'light' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`}>
                <Moon size={15} className="group-hover:text-violet-400 transition-colors" />
              </span>
            </button>

            {/* Auth buttons / UserMenu */}
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-16 h-9 rounded-full bg-foreground/5 animate-pulse" />
                <div className="w-20 h-9 rounded-full bg-violet-500/15 animate-pulse" />
              </div>
            ) : user ? (
              <UserMenu />
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenLogin}
                  className="group flex items-center gap-2 text-[12.5px] font-body font-medium text-foreground/70 hover:text-foreground px-3.5 py-2 h-9 rounded-full transition-all duration-200 hover:bg-foreground/5 cursor-pointer"
                >
                  <LogIn size={13} />
                  {t('nav.login')}
                  <kbd className="hidden group-hover:inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded border border-border bg-foreground/5 font-mono text-[9px] font-semibold">L</kbd>
                </button>
                <button
                  onClick={onOpenSignup}
                  className="relative flex items-center gap-1.5 text-[12.5px] font-body font-semibold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 bg-[length:200%_100%] bg-[position:0%_0%] hover:bg-[position:100%_0%] px-4 h-9 rounded-full shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:-translate-y-0.5 active:scale-95 transition-[background-position,box-shadow,transform] duration-500 cursor-pointer overflow-hidden group"
                >
                  {/* Shine sweep */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <UserPlus size={13} className="relative" />
                  <span className="relative">{t('nav.signup')}</span>
                  <ArrowUpRight size={13} className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            )}
          </div>

          {/* ── Mobile toggle ── */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden ml-auto mr-2 text-foreground relative z-[70] w-10 h-10 flex items-center justify-center rounded-full bg-foreground/5 border border-violet-500/15 hover:bg-violet-500/10 hover:border-violet-500/30 transition-all duration-300 cursor-pointer"
            aria-label={t('nav.toggleMenu')}
          >
            <div className="relative w-5 h-5">
              <span className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}>
                <Menu size={20} />
              </span>
              <span className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}>
                <X size={20} />
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* ── Menu mobile fullscreen ── */}
      <div
        className={`xl:hidden fixed inset-0 z-[60] bg-background/95 backdrop-blur-2xl transition-all duration-500 ease-out ${isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
        style={{ top: 0, paddingTop: '90px' }}
      >
        {/* Ambient blobs mobile */}
        <div className="absolute top-20 -left-24 w-[300px] h-[300px] rounded-full bg-violet-600/15 blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 -right-24 w-[300px] h-[300px] rounded-full bg-cyan-500/15 blur-[90px] pointer-events-none" />

        <div className="relative h-full overflow-y-auto">
          <div className="min-h-full flex flex-col justify-between p-6">
            <div className="space-y-2.5">

              {navLinks.map((link, index) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 transform ${
                      isOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                    } ${link.delay} ${
                      isActive
                        ? 'bg-gradient-to-br from-violet-500/20 via-cyan-500/15 to-emerald-500/15 border-violet-500/40'
                        : 'bg-card/60 backdrop-blur-sm border-violet-500/10 hover:border-violet-500/30'
                    }`
                  }
                  style={{ transitionDelay: isOpen ? `${index * 50}ms` : '0ms' }}
                >
                  <span className="font-serif text-2xl text-foreground group-hover:text-violet-400 transition-colors duration-300">
                    {link.name}
                  </span>
                  <ChevronRight
                    size={22}
                    className="text-muted-foreground group-hover:text-violet-400 group-hover:translate-x-2 transition-all duration-300"
                  />
                </NavLink>
              ))}

              {/* Mobile Services accordion */}
              <div
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'} delay-150 ${
                  mobileServices
                    ? 'border-violet-500/40 bg-gradient-to-br from-violet-500/15 to-cyan-500/10'
                    : 'border-violet-500/10 bg-card/60 backdrop-blur-sm'
                }`}
              >
                <button
                  onClick={() => setMobileServices(!mobileServices)}
                  className="w-full flex items-center justify-between p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                      <Zap size={16} className="text-white" />
                    </div>
                    <span className="font-serif text-2xl text-foreground">
                      {t('nav.services')}
                    </span>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-300 ${mobileServices ? 'rotate-180 text-violet-400' : 'text-muted-foreground'}`}
                  />
                </button>

                <div className={`transition-all duration-300 ${mobileServices ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-4 pb-4 space-y-1.5">
                    {serviceItems.map((item) => (
                      <NavLink
                        key={item.href}
                        to={item.href}
                        onClick={() => { setIsOpen(false); setMobileServices(false); }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-card/80 hover:bg-violet-500/10 border border-violet-500/10 transition-all group cursor-pointer"
                      >
                        <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                          <item.icon size={14} className={item.color} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-body text-sm font-semibold text-foreground">{t(item.labelKey)}</div>
                          <div className="font-body text-xs text-muted-foreground">{t(item.descKey)}</div>
                        </div>
                        <ChevronRight size={14} className="text-muted-foreground group-hover:text-violet-400 transition-colors" />
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Playbook accordion */}
              <div
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'} delay-300 ${
                  mobilePlaybook
                    ? 'border-violet-500/40 bg-gradient-to-br from-violet-500/15 to-cyan-500/10'
                    : 'border-violet-500/10 bg-card/60 backdrop-blur-sm'
                }`}
              >
                <button
                  onClick={() => setMobilePlaybook(!mobilePlaybook)}
                  className="w-full flex items-center justify-between p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 via-cyan-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                      <Sparkles size={16} className="text-white" />
                    </div>
                    <span className="font-serif text-2xl text-foreground">
                      {t('playbook.title')}
                    </span>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-300 ${mobilePlaybook ? 'rotate-180 text-violet-400' : 'text-muted-foreground'}`}
                  />
                </button>

                <div className={`transition-all duration-300 ${mobilePlaybook ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-4 pb-4 space-y-1.5">
                    {filteredPlaybookItems.map((item) => (
                      <NavLink
                        key={item.href}
                        to={item.href}
                        onClick={() => { setIsOpen(false); setMobilePlaybook(false); }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-card/80 hover:bg-violet-500/10 border border-violet-500/10 transition-all group cursor-pointer"
                      >
                        <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                          <item.icon size={14} className={item.color} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-body text-sm font-semibold text-foreground">{t(item.labelKey)}</div>
                          <div className="font-body text-xs text-muted-foreground">{t(item.descKey)}</div>
                        </div>
                        <ChevronRight size={14} className="text-muted-foreground group-hover:text-violet-400 transition-colors" />
                      </NavLink>
                    ))}

                    <NavLink
                      to="/growth"
                      onClick={() => { setIsOpen(false); setMobilePlaybook(false); }}
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-body text-sm font-semibold mt-2 hover:shadow-lg hover:shadow-violet-500/30 transition-all duration-300 cursor-pointer"
                    >
                      <BookOpen size={14} />
                      {t('playbook.viewAll')} →
                    </NavLink>
                  </div>
                </div>
              </div>

              <LanguageSwitcher />

              {/* Toggle thème mobile */}
              <button
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
                className="flex items-center justify-between w-full p-4 rounded-2xl border border-violet-500/10 bg-card/60 backdrop-blur-sm hover:border-violet-500/30 hover:bg-violet-500/5 transition-all cursor-pointer"
              >
                <span className="font-body text-base font-semibold text-foreground/80">
                  {theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
                </span>
                <span className="w-9 h-9 flex items-center justify-center rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400">
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </span>
              </button>
            </div>

            <div className={`mt-8 space-y-4 transform transition-all duration-500 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} delay-500`}>
              <div className="h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

              {loading ? (
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-14 rounded-2xl bg-foreground/5 animate-pulse" />
                  <div className="h-14 rounded-2xl bg-violet-500/15 animate-pulse" />
                </div>
              ) : user ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-card/60 backdrop-blur-sm border border-violet-500/15">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-500 via-cyan-500 to-emerald-500 flex items-center justify-center text-white font-serif italic text-xl shadow-lg shadow-violet-500/20 flex-shrink-0">
                      {initial}
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-body text-sm font-semibold text-foreground">{displayName}</p>
                      <p className="font-body text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={async () => {
                      await signOut();
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-red-500/30 text-red-400 font-body font-medium hover:bg-red-500/10 transition-all cursor-pointer"
                  >
                    <LogOut size={16} />
                    {t('nav.logout')}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => { setIsOpen(false); onOpenLogin(); }}
                    className="flex items-center justify-center gap-2 py-3.5 rounded-2xl border border-violet-500/20 text-foreground font-body font-semibold hover:bg-violet-500/5 hover:border-violet-500/40 transition-all cursor-pointer"
                  >
                    <LogIn size={16} />
                    {t('nav.login')}
                  </button>
                  <button
                    onClick={() => { setIsOpen(false); onOpenSignup(); }}
                    className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-body font-semibold shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all cursor-pointer"
                  >
                    <UserPlus size={16} />
                    {t('nav.signup')}
                  </button>
                </div>
              )}

              <Link
                to={onAgencyPage ? '#contact' : onTrainingPage ? '/preselection' : '/contact'}
                state={onTrainingPage ? { source: 'training_home' } : undefined}
                onClick={() => {
                  setIsOpen(false);
                  if (onAgencyPage) trackJourney('agency_cta_click', { placement: 'mobile_menu' });
                  if (onTrainingPage) trackJourney('training_cta_click', { placement: 'mobile_menu' });
                }}
                className="block w-full px-8 py-4 bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 rounded-2xl font-body font-semibold text-white text-center hover:shadow-2xl hover:shadow-violet-500/40 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                {t(onAgencyPage ? 'journeys.agency.cta' : onTrainingPage ? 'journeys.training.apply' : 'nav.cta')}
              </Link>
              <p className="font-body text-center text-sm text-muted-foreground italic">{t('nav.tagline')}</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
