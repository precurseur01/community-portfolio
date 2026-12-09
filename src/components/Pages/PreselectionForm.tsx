import { useState, useRef, useEffect } from "react";
import {
    Send, Loader, CheckCircle, AlertCircle, ArrowRight, ArrowLeft,
    Clock, Briefcase, Rocket, TrendingUp, GraduationCap, HelpCircle,
    Sparkles, Flame, Users, MessageCircle, Wifi, MapPin, Gift, Check,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation, Trans } from "react-i18next";
import { useLocation } from "react-router-dom";
import { trackJourney } from "../../lib/journeyAnalytics";

const TOTAL_STEPS = 4;
const LS_KEY = "preselection_wizard_v2";
const SEATS_TOTAL = 15;
const SEATS_TAKEN = 9;

const INITIAL_FORM = {
    name: "",
    whatsapp: "",
    email: "",
    city: "",
    objective: "",
    experience: "",
    availability: "",
    format: "",
    practicalTest: "",
    motivation: "",
    payFees: "",
    creativity: "",
};

const OBJECTIVE_ICONS: Record<string, LucideIcon> = {
    emploi: Briefcase,
    freelance: Rocket,
    business: TrendingUp,
    competences: GraduationCap,
    incertain: HelpCircle,
};

// ── Scarcity meter (used in both mobile + left panel) ───────────────────────
function ScarcityMeter() {
    const { t } = useTranslation();
    const remaining  = Math.max(0, SEATS_TOTAL - SEATS_TAKEN);
    const fillPct    = Math.min(100, (SEATS_TAKEN / SEATS_TOTAL) * 100);
    const isFull     = remaining === 0;
    const isCritical = remaining > 0 && remaining <= 3;
    const label = isFull
        ? t("preselectionForm.scarcityFull")
        : isCritical
            ? t("preselectionForm.scarcityLastPlaces")
            : t("preselectionForm.scarcityRemaining", { count: remaining, total: SEATS_TOTAL });

    return (
        <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-border bg-secondary/40">
            <div className="relative flex-shrink-0 text-emerald-500">
                {isCritical || isFull ? (
                    <>
                        <Flame size={14} />
                        {!isFull && (
                            <span className="absolute inset-0 animate-ping opacity-50">
                                <Flame size={14} />
                            </span>
                        )}
                    </>
                ) : (
                    <Users size={14} />
                )}
            </div>
            <span className="text-xs font-medium text-foreground/90 truncate">{label}</span>
            <div className="ml-auto flex items-center gap-2 flex-shrink-0">
                <div className="w-16 h-1.5 rounded-full bg-background/60 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${fillPct}%` }}
                        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full bg-gradient-to-r from-blue-600 via-teal-500 to-emerald-500"
                    />
                </div>
                <span className="text-[11px] font-mono font-semibold text-muted-foreground tabular-nums">
                    {SEATS_TAKEN}/{SEATS_TOTAL}
                </span>
            </div>
        </div>
    );
}

export default function PreselectionForm() {
    const { t } = useTranslation();
    const { state } = useLocation();
    const source = state?.source === "training_home" ? "training_home" : "other";
    const formRef = useRef<HTMLFormElement>(null);

    const [currentStep, setCurrentStep]       = useState(1);
    const [formData, setFormData]             = useState(INITIAL_FORM);
    const [status, setStatus]                 = useState<"idle" | "sending" | "success" | "error">("idle");
    const [validationError, setValidationError] = useState<string | null>(null);
    const [showPayRedirect, setShowPayRedirect] = useState(false);
    const [submittedName, setSubmittedName]   = useState("");

    // ── Restore from localStorage ──
    useEffect(() => {
        try {
            const raw = localStorage.getItem(LS_KEY);
            if (raw) {
                const saved = JSON.parse(raw);
                if (saved.formData) setFormData({ ...INITIAL_FORM, ...saved.formData });
                if (saved.currentStep && saved.currentStep >= 1 && saved.currentStep <= TOTAL_STEPS) {
                    setCurrentStep(saved.currentStep);
                }
            }
        } catch { /* noop */ }
    }, []);

    // ── Persist progress ──
    useEffect(() => {
        if (status === "success") return;
        try {
            localStorage.setItem(LS_KEY, JSON.stringify({ formData, currentStep }));
        } catch { /* noop */ }
    }, [formData, currentStep, status]);

    const validateStep = (step: number): boolean => {
        switch (step) {
            case 1: return !!formData.objective;
            case 2: return !!formData.name && !!formData.whatsapp && !!formData.email && !!formData.city;
            case 3: return !!formData.experience && !!formData.format && !!formData.availability;
            case 4: return !!formData.motivation.trim() && !!formData.practicalTest && !!formData.payFees;
            default: return true;
        }
    };

    const goNext = () => {
        if (!validateStep(currentStep)) {
            setValidationError(t("preselectionForm.stepIncomplete"));
            return;
        }
        setValidationError(null);
        trackJourney("preselection_step_complete", { step: currentStep });
        if (currentStep < TOTAL_STEPS) setCurrentStep(currentStep + 1);
    };

    const goPrev = () => {
        setValidationError(null);
        setShowPayRedirect(false);
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const selectObjective = (key: string) => {
        setFormData((prev) => ({ ...prev, objective: key }));
        setValidationError(null);
        trackJourney("preselection_step_complete", { step: 1 });
        window.setTimeout(() => setCurrentStep(2), 280);
    };

    const handlePayFees = (value: string) => {
        setFormData((prev) => ({ ...prev, payFees: value }));
        setShowPayRedirect(value === "non");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (status === "sending" || status === "success") return;
        if (!validateStep(TOTAL_STEPS)) {
            setValidationError(t("preselectionForm.stepIncomplete"));
            return;
        }
        setStatus("sending");
        try {
            const res = await fetch("https://formspree.io/f/xldnpebz", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    ...formData,
                    _subject: `Préselection formation – ${formData.name}`,
                }),
            });
            if (res.ok) {
                setSubmittedName(formData.name);
                setStatus("success");
                trackJourney("training_application_submit", { source });
                try { localStorage.removeItem(LS_KEY); } catch { /* noop */ }
                setFormData(INITIAL_FORM);
                if (formRef.current) formRef.current.reset();
            } else {
                setStatus("error");
                setTimeout(() => setStatus("idle"), 4000);
            }
        } catch {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 4000);
        }
    };

    const isDisabled = status === "sending" || status === "success";
    const isLastStep = currentStep === TOTAL_STEPS;

    const objectiveOptions = Object.entries(
        t("preselectionForm.objectiveOptions", { returnObjects: true }) as Record<string, string>
    ).filter(([key]) => key !== "placeholder");

    const experienceOptions = Object.entries(
        t("preselectionForm.experienceOptions", { returnObjects: true }) as Record<string, string>
    ).filter(([key]) => key !== "placeholder");

    const stepLabels = t("preselectionForm.stepLabels", { returnObjects: true }) as string[];
    const benefits   = t("preselectionForm.leftPanel.benefits", { returnObjects: true }) as string[];

    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-950/6 via-background to-emerald-950/6">
            {/* Ambient glows */}
            <div aria-hidden className="pointer-events-none absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-blue-600/4 blur-[120px]" />
            <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-emerald-600/4 blur-[100px]" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:grid lg:grid-cols-[380px_1fr] lg:gap-12">

                {/* ═══════════════════════════════════════════════════════
                    LEFT PANEL — desktop only, sticky
                ═══════════════════════════════════════════════════════ */}
                <div className="hidden lg:block">
                    <div className="sticky top-24 h-[calc(100vh-6rem)] flex flex-col justify-center py-8 pr-4 overflow-y-auto">

                        {/* Eyebrow */}
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] font-semibold text-blue-400 uppercase tracking-widest mb-7 self-start">
                            {t("preselectionForm.leftPanel.eyebrow")}
                        </span>

                        {/* Heading */}
                        <h2 className="font-serif text-4xl italic font-bold text-foreground leading-tight mb-1.5">
                            {t("preselectionForm.leftPanel.heading")}
                        </h2>
                        <p className="font-body text-base text-muted-foreground mb-5">
                            <Trans i18nKey="preselectionForm.sessionInfo">
                                Session du <span className="text-orange-400 font-bold">13 janvier 2027</span>
                            </Trans>
                        </p>

                        {/* Time estimate */}
                        <div className="flex items-center gap-1.5 mb-4 text-xs text-muted-foreground">
                            <Clock size={12} />
                            <span>{t("preselectionForm.timeEstimate")}</span>
                        </div>

                        {/* Scarcity */}
                        <ScarcityMeter />

                        <div className="my-6 h-px bg-border/30" />

                        {/* Benefits */}
                        <p className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/40 mb-4">
                            {t("preselectionForm.leftPanel.benefitsTitle")}
                        </p>
                        <ul className="space-y-3 mb-7">
                            {benefits.map((b, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + i * 0.08 }}
                                    className="flex items-start gap-2.5"
                                >
                                    <CheckCircle size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                                    <span className="font-body text-sm text-foreground/75 leading-snug">{b}</span>
                                </motion.li>
                            ))}
                        </ul>

                        {/* Trust quote */}
                        <div className="p-4 rounded-2xl bg-card/60 border border-border/40">
                            <p className="font-body text-xs text-foreground/70 italic leading-relaxed mb-1.5">
                                {t("preselectionForm.trustQuote")}
                            </p>
                            <p className="font-body text-[10px] text-muted-foreground/50">
                                {t("preselectionForm.trustAuthor")}
                            </p>
                        </div>
                    </div>
                </div>

                {/* ═══════════════════════════════════════════════════════
                    RIGHT PANEL — form
                ═══════════════════════════════════════════════════════ */}
                <div className="py-24 lg:py-28">

                    {/* Mobile header */}
                    <div className="lg:hidden text-center mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-3 tracking-tight">
                            {t("preselectionForm.title")}
                        </h2>
                        <p className="text-foreground/80 mb-3">
                            <Trans i18nKey="preselectionForm.sessionInfo">
                                Session du <span className="text-orange-400 font-bold">13 janvier 2027</span>
                            </Trans>
                        </p>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/60 border border-border/60 text-xs text-muted-foreground">
                            <Clock size={12} />
                            <span>{t("preselectionForm.timeEstimate")}</span>
                        </div>
                    </div>

                    {/* Mobile scarcity */}
                    <div className="lg:hidden mb-6">
                        <ScarcityMeter />
                    </div>

                    {/* Form container */}
                    <div className="max-w-[560px] lg:mx-auto">

                        {/* ── Step pills ── */}
                        {status !== "success" && (
                            <div className="flex items-center gap-1 mb-7 overflow-x-auto pb-1">
                                {stepLabels.map((label, i) => {
                                    const stepNum = i + 1;
                                    const isDone   = stepNum < currentStep;
                                    const isActive = stepNum === currentStep;
                                    return (
                                        <div key={i} className="flex items-center flex-shrink-0">
                                            <div className={`
                                                flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold
                                                transition-all duration-300
                                                ${isDone
                                                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                                                    : isActive
                                                        ? 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white shadow-md shadow-blue-500/20'
                                                        : 'text-muted-foreground/35'
                                                }
                                            `}>
                                                {isDone
                                                    ? <Check size={9} className="flex-shrink-0" />
                                                    : <span className={`text-[10px] ${isActive ? 'text-white/80' : ''}`}>{stepNum}</span>
                                                }
                                                <span>{label}</span>
                                            </div>
                                            {i < stepLabels.length - 1 && (
                                                <div className={`w-4 h-px mx-1 flex-shrink-0 transition-colors duration-300 ${
                                                    stepNum < currentStep ? 'bg-emerald-500/40' : 'bg-border/30'
                                                }`} />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        {/* ── Form card ── */}
                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            className="bg-card/80 backdrop-blur-sm border border-border/60 rounded-3xl p-6 sm:p-8 shadow-xl shadow-black/5"
                        >
                            {status !== "success" && (
                                <div className="mb-6">
                                    <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                                        {t(`preselectionForm.steps.${currentStep}.title`)}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        {t(`preselectionForm.steps.${currentStep}.desc`)}
                                    </p>
                                </div>
                            )}

                            <AnimatePresence mode="wait">
                                {status !== "success" && (
                                    <motion.div
                                        key={currentStep}
                                        initial={{ opacity: 0, x: 24 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -24 }}
                                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                    >

                                        {/* ══ STEP 1 — OBJECTIF ══ */}
                                        {currentStep === 1 && (
                                            <div className="grid sm:grid-cols-2 gap-3">
                                                {objectiveOptions.map(([key, label]) => {
                                                    const Icon = OBJECTIVE_ICONS[key] || HelpCircle;
                                                    const active = formData.objective === key;
                                                    return (
                                                        <button
                                                            key={key}
                                                            type="button"
                                                            onClick={() => selectObjective(key)}
                                                            disabled={isDisabled}
                                                            className={`group text-left p-4 rounded-2xl border transition-all duration-300 flex items-center gap-3 cursor-pointer ${
                                                                active
                                                                    ? "border-emerald-500 bg-emerald-500/10 shadow-lg shadow-emerald-500/10"
                                                                    : "border-border/60 bg-background/40 hover:border-foreground/20 hover:bg-background/60"
                                                            }`}
                                                        >
                                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                                                                active
                                                                    ? "bg-gradient-to-br from-blue-600 to-emerald-500 text-white"
                                                                    : "bg-secondary text-muted-foreground group-hover:text-foreground"
                                                            }`}>
                                                                <Icon size={18} />
                                                            </div>
                                                            <span className="font-medium text-sm text-foreground">{label}</span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {/* ══ STEP 2 — COORDONNÉES ══ */}
                                        {currentStep === 2 && (
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <input type="text"     placeholder={t("preselectionForm.placeholders.name")}     required disabled={isDisabled} value={formData.name}     onChange={e => setFormData({ ...formData, name: e.target.value })}     name="name"     className="input-field" />
                                                <input type="tel"      placeholder={t("preselectionForm.placeholders.whatsapp")} required disabled={isDisabled} value={formData.whatsapp} onChange={e => setFormData({ ...formData, whatsapp: e.target.value })} name="whatsapp" className="input-field" />
                                                <input type="email"    placeholder={t("preselectionForm.placeholders.email")}    required disabled={isDisabled} value={formData.email}    onChange={e => setFormData({ ...formData, email: e.target.value })}    name="email"    className="input-field" />
                                                <input type="text"     placeholder={t("preselectionForm.placeholders.city")}     required disabled={isDisabled} value={formData.city}     onChange={e => setFormData({ ...formData, city: e.target.value })}     name="city"     className="input-field" />
                                            </div>
                                        )}

                                        {/* ══ STEP 3 — PROFIL (card buttons) ══ */}
                                        {currentStep === 3 && (
                                            <div className="space-y-6">
                                                {/* Expérience */}
                                                <div>
                                                    <label className="block text-sm font-semibold text-foreground mb-3">
                                                        {t("preselectionForm.experienceOptions.placeholder")}
                                                    </label>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {experienceOptions.map(([key, label]) => {
                                                            const active = formData.experience === key;
                                                            return (
                                                                <button key={key} type="button" disabled={isDisabled}
                                                                    onClick={() => setFormData({ ...formData, experience: key })}
                                                                    className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 cursor-pointer ${active ? "border-emerald-500 bg-emerald-500/10 text-foreground" : "border-border/60 bg-background/40 text-muted-foreground hover:border-foreground/20 hover:text-foreground"}`}
                                                                >
                                                                    {label as string}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>

                                                {/* Format */}
                                                <div>
                                                    <label className="block text-sm font-semibold text-foreground mb-3">
                                                        {t("preselectionForm.formatOptions.placeholder")}
                                                    </label>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {([
                                                            { key: "presentiel", Icon: MapPin },
                                                            { key: "enligne",    Icon: Wifi  },
                                                        ] as const).map(({ key, Icon }) => {
                                                            const active = formData.format === key;
                                                            return (
                                                                <button key={key} type="button" disabled={isDisabled}
                                                                    onClick={() => setFormData({ ...formData, format: key })}
                                                                    className={`flex items-center gap-2.5 px-4 py-3.5 rounded-xl border text-sm font-medium transition-all duration-200 cursor-pointer ${active ? "border-emerald-500 bg-emerald-500/10 text-foreground" : "border-border/60 bg-background/40 text-muted-foreground hover:border-foreground/20 hover:text-foreground"}`}
                                                                >
                                                                    <Icon size={15} className={active ? "text-emerald-400" : "text-muted-foreground"} />
                                                                    {t(`preselectionForm.formatOptions.${key}`)}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>

                                                {/* Disponibilité */}
                                                <div>
                                                    <label className="block text-sm font-semibold text-foreground mb-3">
                                                        {t("preselectionForm.availabilityOptions.placeholder")}
                                                    </label>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {(["oui", "non"] as const).map(key => {
                                                            const active = formData.availability === key;
                                                            return (
                                                                <button key={key} type="button" disabled={isDisabled}
                                                                    onClick={() => setFormData({ ...formData, availability: key })}
                                                                    className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 cursor-pointer ${active ? "border-emerald-500 bg-emerald-500/10 text-foreground" : "border-border/60 bg-background/40 text-muted-foreground hover:border-foreground/20 hover:text-foreground"}`}
                                                                >
                                                                    {t(`preselectionForm.availabilityOptions.${key}`)}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* ══ STEP 4 — ENGAGEMENT + MISE EN SITUATION ══ */}
                                        {currentStep === 4 && (
                                            <div className="space-y-6">

                                                {/* Mise en situation */}
                                                <div>
                                                    <label className="block text-sm font-semibold text-foreground mb-1">
                                                        {t("preselectionForm.practicalTestQuestion")}
                                                    </label>
                                                    <p className="text-xs text-muted-foreground mb-3 pl-3 border-l-2 border-border/40 leading-relaxed">
                                                        {t("preselectionForm.practicalTestDesc1")} {t("preselectionForm.practicalTestDesc2")}
                                                    </p>
                                                    <div className="space-y-2">
                                                        {(t("preselectionForm.practicalTestOptions", { returnObjects: true }) as string[]).map(option => {
                                                            const active = formData.practicalTest === option;
                                                            return (
                                                                <button key={option} type="button" disabled={isDisabled}
                                                                    onClick={() => setFormData({ ...formData, practicalTest: option })}
                                                                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all duration-200 cursor-pointer ${active ? "border-emerald-500 bg-emerald-500/10 text-foreground font-medium" : "border-border/60 bg-background/40 text-muted-foreground hover:text-foreground hover:border-foreground/20"}`}
                                                                >
                                                                    {option}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>

                                                {/* Motivation */}
                                                <div>
                                                    <label className="block text-sm font-semibold text-foreground mb-2">
                                                        {t("preselectionForm.motivationTitle")}
                                                    </label>
                                                    <textarea
                                                        required disabled={isDisabled}
                                                        value={formData.motivation}
                                                        onChange={e => setFormData({ ...formData, motivation: e.target.value })}
                                                        name="motivation"
                                                        placeholder={t("preselectionForm.motivationPlaceholder")}
                                                        rows={3}
                                                        className="input-field resize-none"
                                                    />
                                                </div>

                                                {/* payFees — card buttons */}
                                                <div>
                                                    <label className="block text-sm font-semibold text-foreground mb-3">
                                                        {t("preselectionForm.payFeesOptions.placeholder")}
                                                    </label>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {(["oui", "non"] as const).map(key => {
                                                            const active = formData.payFees === key;
                                                            return (
                                                                <button key={key} type="button" disabled={isDisabled}
                                                                    onClick={() => handlePayFees(key)}
                                                                    className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 cursor-pointer ${
                                                                        active
                                                                            ? key === "oui"
                                                                                ? "border-emerald-500 bg-emerald-500/10 text-foreground"
                                                                                : "border-amber-500/60 bg-amber-500/8 text-foreground"
                                                                            : "border-border/60 bg-background/40 text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                                                                    }`}
                                                                >
                                                                    {t(`preselectionForm.payFeesOptions.${key}`)}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>

                                                    <AnimatePresence>
                                                        {showPayRedirect && (
                                                            <motion.div
                                                                initial={{ opacity: 0, height: 0 }}
                                                                animate={{ opacity: 1, height: "auto" }}
                                                                exit={{ opacity: 0, height: 0 }}
                                                                className="overflow-hidden"
                                                            >
                                                                <div className="mt-3 flex items-start gap-3 px-4 py-3.5 rounded-xl bg-amber-500/8 border border-amber-500/25">
                                                                    <Sparkles size={13} className="text-amber-400 flex-shrink-0 mt-0.5" />
                                                                    <div>
                                                                        <p className="font-body text-xs text-foreground/80 leading-relaxed mb-2">
                                                                            {t("preselectionForm.payFeesNon")}
                                                                        </p>
                                                                        <a
                                                                            href={`https://wa.me/237670616710?text=${encodeURIComponent(t("preselectionForm.payFeesNonMessage"))}`}
                                                                            target="_blank" rel="noopener noreferrer"
                                                                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                                                                        >
                                                                            <MessageCircle size={12} />
                                                                            {t("preselectionForm.payFeesNonCta")}
                                                                        </a>
                                                                    </div>
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>

                                                {/* Créativité — OPTIONNELLE */}
                                                <div>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <label className="text-sm font-semibold text-foreground">
                                                            {t("preselectionForm.creativityTitle")}
                                                        </label>
                                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-500/12 border border-violet-500/20 text-[10px] font-semibold text-violet-400 uppercase tracking-wide">
                                                            <Gift size={9} />
                                                            {t("preselectionForm.optional")}
                                                        </span>
                                                    </div>
                                                    <textarea
                                                        disabled={isDisabled}
                                                        value={formData.creativity}
                                                        onChange={e => setFormData({ ...formData, creativity: e.target.value })}
                                                        name="creativity"
                                                        placeholder={t("preselectionForm.creativityPlaceholder")}
                                                        rows={2}
                                                        className="input-field resize-none"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Validation error */}
                            {validationError && status !== "success" && (
                                <motion.div
                                    initial={{ opacity: 0, y: -4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-4 flex items-center gap-2 text-xs text-red-400"
                                >
                                    <AlertCircle size={13} />
                                    <span>{validationError}</span>
                                </motion.div>
                            )}

                            {/* Navigation */}
                            {status !== "success" && (
                                <div className="mt-8 flex items-center justify-between gap-3">
                                    <button
                                        type="button" onClick={goPrev}
                                        disabled={currentStep === 1 || isDisabled}
                                        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                    >
                                        <ArrowLeft size={15} />
                                        {t("preselectionForm.previous")}
                                    </button>

                                    {currentStep === 1 && (
                                        <span className="text-xs text-muted-foreground italic">
                                            ↑ {t("preselectionForm.stepIncomplete").replace(".", "")}
                                        </span>
                                    )}

                                    {!isLastStep && currentStep !== 1 && (
                                        <button
                                            type="button" onClick={goNext} disabled={isDisabled}
                                            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 text-white text-sm font-semibold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                                        >
                                            {t("preselectionForm.next")}
                                            <ArrowRight size={15} />
                                        </button>
                                    )}

                                    {isLastStep && (
                                        <button
                                            type="submit" disabled={isDisabled}
                                            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 text-white text-sm font-semibold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                                        >
                                            {status === "sending" ? (
                                                <><Loader size={15} className="animate-spin" />{t("preselectionForm.sending")}</>
                                            ) : status === "error" ? (
                                                <><AlertCircle size={15} />{t("preselectionForm.retry")}</>
                                            ) : (
                                                <>{t("preselectionForm.submitButton")}<Send size={15} /></>
                                            )}
                                        </button>
                                    )}
                                </div>
                            )}

                            {/* Success */}
                            {status === "success" && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-10"
                                >
                                    <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center shadow-xl shadow-emerald-500/20">
                                        <CheckCircle size={32} className="text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-2">
                                        {t("preselectionForm.successTitle", { name: submittedName })}
                                    </h3>
                                    <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-7">
                                        {t("preselectionForm.successBody")}
                                    </p>

                                    {/* Timeline */}
                                    <div className="text-left max-w-xs mx-auto mb-8 space-y-3">
                                        {(t("preselectionForm.successTimeline", { returnObjects: true }) as string[]).map((step: string, i: number) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, x: -8 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.2 + i * 0.1 }}
                                                className="flex items-start gap-3"
                                            >
                                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center text-[10px] font-bold text-white mt-0.5">
                                                    {i + 1}
                                                </span>
                                                <span className="font-body text-xs text-muted-foreground leading-relaxed">{step}</span>
                                            </motion.div>
                                        ))}
                                    </div>

                                    <a
                                        href={`https://wa.me/237670616710?text=${encodeURIComponent(t("preselectionForm.whatsappMessage"))}`}
                                        target="_blank" rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-white bg-gradient-to-br from-[#25D366] to-[#128C7E] shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                                    >
                                        <MessageCircle size={18} />
                                        {t("preselectionForm.whatsappCta")}
                                    </a>
                                    <p className="text-xs text-muted-foreground mt-3">
                                        {t("preselectionForm.whatsappHint")}
                                    </p>
                                </motion.div>
                            )}

                            {/* Error */}
                            {status === "error" && (
                                <div className="mt-4 flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-sm">
                                    <AlertCircle size={16} className="flex-shrink-0 mt-0.5 text-red-400" />
                                    <div>
                                        <p className="font-semibold text-red-300 mb-0.5">{t("preselectionForm.errorTitle")}</p>
                                        <p className="text-red-400/80 text-xs">{t("preselectionForm.errorBody")}</p>
                                    </div>
                                </div>
                            )}
                        </form>

                        {/* Step encouragement */}
                        {status !== "success" && (
                            <div className="flex items-center gap-1.5 mt-4 text-xs text-muted-foreground justify-center">
                                <Sparkles size={11} className="text-emerald-500" />
                                <span>{t(`preselectionForm.steps.${currentStep}.encouragement`)}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .input-field {
                    width: 100%;
                    padding: 0.75rem 1rem;
                    border-radius: 0.875rem;
                    border: 1px solid hsl(var(--border) / 0.6);
                    background: hsl(var(--background) / 0.5);
                    color: hsl(var(--foreground));
                    font-size: 0.95rem;
                    outline: none;
                    transition: all 0.2s;
                }
                .input-field::placeholder { color: hsl(var(--muted-foreground)); }
                .input-field:focus {
                    border-color: #10b981;
                    box-shadow: 0 0 0 3px rgba(16,185,129,0.2);
                }
                .input-field:disabled { opacity: 0.5; cursor: not-allowed; }
            `}</style>
        </section>
    );
}
