import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, Users, Clock, AlertCircle, RefreshCw, Zap, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Img from '../constants/img';
import { trackJourney } from '../lib/journeyAnalytics';
import { useCurrency } from '../hooks/useCurrency';

type Path = 'reconversion' | 'freelance' | 'activite';

const PATH_CONFIG: { key: Path; icon: React.ElementType; accent: string; border: string; bg: string }[] = [
    { key: 'reconversion', icon: RefreshCw, accent: 'text-violet-400', border: 'border-violet-500/60', bg: 'bg-violet-500/15' },
    { key: 'freelance',    icon: Zap,       accent: 'text-cyan-400',   border: 'border-cyan-500/60',   bg: 'bg-cyan-500/15'   },
    { key: 'activite',     icon: TrendingUp, accent: 'text-emerald-400', border: 'border-emerald-500/60', bg: 'bg-emerald-500/15' },
];

const avatars = [Img.avatar1, Img.avatar2, Img.avatar3, Img.avatar4, Img.avatar5, Img.avatar6, Img.avatar7];

export default function CMTrainingHero() {
    const { t } = useTranslation();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [selectedPath, setSelectedPath] = useState<Path>('reconversion');
    const navigate = useNavigate();

    const { market: amount300 } = useCurrency();
    const p = `cmTraining.paths.${selectedPath}` as const;

    // Slider
    useEffect(() => {
        const timer = setInterval(() => setCurrentSlide(p => (p + 1) % 3), 6000);
        return () => clearInterval(timer);
    }, []);


    const slides = [
        { src: Img.slide_reconversion, captionKey: 'cmTraining.slide1Caption', subKey: 'cmTraining.slide1Sub' },
        { src: Img.slide_freelance,    captionKey: 'cmTraining.slide2Caption', subKey: 'cmTraining.slide2Sub' },
        { src: Img.slide_activite,     captionKey: 'cmTraining.slide3Caption', subKey: 'cmTraining.slide3Sub' },
    ];

    return (
        <section
            id="cm-academy"
            className="relative pt-28 pb-8 sm:pt-32 overflow-hidden bg-background scroll-mt-28"
        >
            {/* Grid background */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(rgba(127,127,127,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(127,127,127,0.05) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                }}
            />
            <div className="absolute top-1/4 -left-24 w-[460px] h-[460px] rounded-full bg-violet-600/10 blur-[110px] pointer-events-none" />
            <div className="absolute bottom-1/4 -right-24 w-[460px] h-[460px] rounded-full bg-cyan-500/10 blur-[110px] pointer-events-none" />

            <svg width="0" height="0" className="absolute">
                <linearGradient id="blue-green-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#09A9E3" />
                    <stop offset="100%" stopColor="#50BC74" />
                </linearGradient>
            </svg>

            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

                {/* ══════════════════════════════════════════
                    ABOVE FOLD — ZONE DE CONVERSION PRINCIPALE
                ══════════════════════════════════════════ */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-8">

                    {/* LEFT — Copy de conversion */}
                    <motion.div
                        initial={{ opacity: 0, y: 32 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-7 flex flex-col gap-5"
                    >
                        {/* ① Eyebrow — contexte immédiat */}
                        <div className="inline-flex items-center gap-2 w-fit bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-violet-400" />
                            </span>
                            <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.18em]">
                                {t('cmTraining.label')} · {t('cmTraining.date')} · {t('cmTraining.pillar2')}
                            </span>
                        </div>

                        {/* ① bis — Sélecteur de profil manuel */}
                        <div className="flex flex-wrap gap-2">
                            {PATH_CONFIG.map(({ key, icon: Icon, accent, border, bg }) => (
                                <button
                                    key={key}
                                    onClick={() => setSelectedPath(key)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-body text-sm font-semibold transition-all duration-200 cursor-pointer ${
                                        selectedPath === key
                                            ? `${bg} ${border} ${accent}`
                                            : 'bg-transparent border-border/40 text-muted-foreground/60 hover:border-border hover:text-muted-foreground'
                                    }`}
                                >
                                    <Icon size={14} />
                                    {t(`cmTraining.paths.${key}.label`)}
                                </button>
                            ))}
                        </div>

                        {/*
                        <Link to="/agence"
                            onClick={() => trackJourney('journey_switch', { from: 'training', to: 'agency' })}
                            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-violet-400 transition-colors w-fit underline underline-offset-4">
                            {t('journeys.agency.switch')}
                            <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                        */}

                        {/* ② H1 — formule Outcome-First dynamique par profil */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedPath}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25 }}
                            >
                                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-foreground">
                                    {t(`${p}.headline.prefix`)}
                                    <span className="italic bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                                        {` ${t(`${p}.headline.highlight`)}`}
                                    </span>
                                    <span className="block text-foreground/70 mt-1 text-3xl sm:text-4xl lg:text-[2.6rem]">
                                        {t(`${p}.headline.objection`)}
                                    </span>
                                </h1>
                            </motion.div>
                        </AnimatePresence>

                        {/* ③ Subhead — dynamique par profil */}
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={`sub-${selectedPath}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="font-body text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg"
                            >
                                {t(`${p}.subhead`)}
                            </motion.p>
                        </AnimatePresence>

                        {/* ④ 3 Pilliers — durée / format / résultat */}
                        <div className="flex flex-wrap gap-3">
                            {[
                                { icon: Clock, text: t('cmTraining.pillar1'), label: 'Durée' },
                                { icon: Users, text: t('cmTraining.pillar2'), label: 'Cohorte' },
                                { icon: CheckCircle, text: t('cmTraining.pillar3'), label: 'Objectif' },
                            ].map(({ icon: Icon, text, label }) => (
                                <div key={label} className="flex items-center gap-2 bg-card/60 border border-border rounded-xl px-3 py-2">
                                    <Icon size={14} className="text-emerald-400 flex-shrink-0" />
                                    <span className="font-body text-sm font-semibold text-foreground">{text}</span>
                                </div>
                            ))}
                        </div>

                        {/* ⑤ Social proof — avant le CTA (NNG / CXL) */}
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="flex -space-x-2.5">
                                {avatars.map((src, i) => (
                                    <img
                                        key={i}
                                        src={src}
                                        alt=""
                                        className="w-8 h-8 rounded-full border-2 border-background bg-secondary object-cover"
                                    />
                                ))}
                            </div>
                            <div className="flex flex-col">
                                <span className="font-body text-sm font-bold text-foreground">
                                    {t('cmTraining.proofLine')}
                                </span>
                                <span className="font-body text-xs text-muted-foreground">
                                    {t('cmTraining.ratingLabel')} · 4.9/5
                                </span>
                            </div>
                        </div>

                        {/* ⑥ CTA UNIQUE — dynamique par profil (Copyhackers : 1st person possessive) */}
                        <div className="flex flex-col gap-2">
                            <AnimatePresence mode="wait">
                                <motion.button
                                    key={`cta-${selectedPath}`}
                                    initial={{ opacity: 0, scale: 0.97 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.97 }}
                                    transition={{ duration: 0.2 }}
                                    onClick={() => {
                                        trackJourney('training_cta_click', { placement: 'hero', profile: selectedPath });
                                        navigate('/preselection', { state: { source: 'training_home' } });
                                    }}
                                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 rounded-2xl font-body font-bold text-white text-lg shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-0.5 active:scale-95"
                                    style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4, #10B981)' }}
                                >
                                    {t('journeys.training.apply')}
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            </AnimatePresence>

                            {/* ⑦ Micro-copy — proof point dynamique + scarcité capacité */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`proof-${selectedPath}`}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm"
                                >
                                    <AlertCircle size={13} className="text-[#FF8C42] flex-shrink-0" />
                                    <span className="text-[#FF8C42] font-semibold">{t('cmTraining.spotsLeft')}</span>
                                    <span className="text-muted-foreground">·</span>
                                    <span className="text-muted-foreground">{t(`${p}.proofPoint`, { amount: amount300 })}</span>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Lien secondaire discret — pas de CTA concurrent */}
                        <button
                            onClick={() => document.getElementById('cm-modules')?.scrollIntoView({ behavior: 'smooth' })}
                            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-violet-400 transition-colors w-fit"
                        >
                            {t('cmTraining.viewProgram')}
                            <ArrowRight size={13} />
                        </button>
                    </motion.div>

                    {/* RIGHT — Images conversion-first */}
                    <motion.div
                        initial={{ opacity: 0, x: 32 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-5 relative"
                    >
                        {/* Slider principal */}
                        <div
                            className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
                            style={{ boxShadow: '0 24px 64px rgba(124,58,237,0.18)' }}
                        >
                            {slides.map((slide, idx) => (
                                <div
                                    key={idx}
                                    className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                                >
                                    <img
                                        src={slide.src}
                                        alt={t(slide.captionKey)}
                                        className="w-full h-full object-cover"
                                    />
                                    {/* Gradient + caption masqués sur slide 2 (texte déjà dans l'image) */}
                                    {idx !== 1 && (
                                        <>
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                                            <div className="absolute bottom-14 left-5 right-5">
                                                <p className="font-serif text-xl italic text-white font-bold leading-tight">
                                                    {t(slide.captionKey)}
                                                </p>
                                                <p className="font-body text-sm text-white/75 mt-0.5">
                                                    {t(slide.subKey)}
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}

                            {/* Dots navigation */}
                            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                                {slides.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentSlide(idx)}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/40'}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Badge Live — gauche sur slide 2, droite sinon */}
                        <div className={`absolute top-4 ${currentSlide === 1 ? 'left-4' : 'right-4'} bg-black/70 backdrop-blur-md rounded-full px-3 py-1.5 flex items-center gap-1.5 border border-white/10`}>
                            <div className="w-2 h-2 rounded-full animate-pulse bg-emerald-400" />
                            <span className="text-xs font-bold text-white">Live · {t('cmTraining.date')}</span>
                        </div>

                        {/* Badge BOTTOM LEFT — places restantes */}
                        <div className="absolute -bottom-4 left-4 bg-card/95 backdrop-blur-md border border-[#FF8C42]/30 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-2.5">
                            <AlertCircle size={16} className="text-[#FF8C42] flex-shrink-0" />
                            <div>
                                <p className="font-body text-xs font-bold text-[#FF8C42] leading-none">
                                    {t('cmTraining.spotsLeft')}
                                </p>
                                <p className="font-body text-[10px] text-muted-foreground mt-0.5">
                                    {t('cmTraining.limitedPlaces')}
                                </p>
                            </div>
                        </div>

                        {/* Badge BOTTOM RIGHT — satisfaction */}
                        <div className="absolute -bottom-4 right-4 bg-card/95 backdrop-blur-md border border-border rounded-2xl px-4 py-3 shadow-xl hidden lg:flex items-center gap-2.5">
                            <div className="text-center">
                                <div className="font-serif text-2xl italic font-bold text-emerald-400 leading-none">98%</div>
                                <div className="font-body text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                                    {t('cmTraining.satisfaction')}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
