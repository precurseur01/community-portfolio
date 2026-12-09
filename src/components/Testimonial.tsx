import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, ArrowRight, Star, Trophy } from "lucide-react";
import AnimatedCounter from "./animation/animationCounter";
import { useTranslation } from "react-i18next";
import { useCurrency } from "../hooks/useCurrency";

interface Testimonial {
    id: number;
    nameKey: string;
    jobKey?: string;
    weekKey?: string;
    quoteKey: string;
    highlights?: { value: number; suffix: string; labelKey: string; isCurrency?: boolean }[];
    initials: string;
    color: string;
}

// ─── Agency testimonials (brand clients) ───────────────────────────────────
const agencyTestimonials: Testimonial[] = [
    {
        id: 1,
        nameKey: "testimonials.quotes.0.name",
        quoteKey: "testimonials.quotes.0.quote",
        highlights: [
            { value: 15, suffix: "", labelKey: "testimonials.quotes.0.highlights.0.label" },
            { value: 30, suffix: "", labelKey: "testimonials.quotes.0.highlights.1.label" },
        ],
        initials: "BE",
        color: "from-violet-600 to-indigo-600",
    },
    {
        id: 2,
        nameKey: "testimonials.quotes.1.name",
        quoteKey: "testimonials.quotes.1.quote",
        highlights: [
            { value: 30, suffix: "", labelKey: "testimonials.quotes.0.highlights.0.label" },
        ],
        initials: "CG",
        color: "from-cyan-600 to-teal-600",
    },
    {
        id: 3,
        nameKey: "testimonials.quotes.2.name",
        quoteKey: "testimonials.quotes.2.quote",
        highlights: [],
        initials: "YN",
        color: "from-emerald-600 to-green-600",
    },
    {
        id: 4,
        nameKey: "testimonials.quotes.3.name",
        quoteKey: "testimonials.quotes.3.quote",
        highlights: [
            { value: 300, suffix: "", labelKey: "testimonials.quotes.3.highlights.0.label" },
        ],
        initials: "CF",
        color: "from-amber-500 to-orange-600",
    },
    {
        id: 5,
        nameKey: "testimonials.quotes.4.name",
        quoteKey: "testimonials.quotes.4.quote",
        highlights: [],
        initials: "PA",
        color: "from-violet-500 via-cyan-500 to-emerald-500",
    },
    {
        id: 6,
        nameKey: "testimonials.quotes.5.name",
        quoteKey: "testimonials.quotes.5.quote",
        highlights: [
            { value: 20, suffix: "", labelKey: "testimonials.quotes.5.highlights.0.label" },
            { value: 25, suffix: "", labelKey: "testimonials.quotes.5.highlights.1.label" },
        ],
        initials: "RL",
        color: "from-violet-600 to-indigo-600",
    },
];

// ─── Formation testimonials (student success stories) ──────────────────────
const trainingTestimonials: Testimonial[] = [
    {
        id: 1,
        nameKey: "journeys.training.testimonials.quotes.0.name",
        jobKey: "journeys.training.testimonials.quotes.0.job",
        weekKey: "journeys.training.testimonials.quotes.0.week",
        quoteKey: "journeys.training.testimonials.quotes.0.quote",
        highlights: [{ value: 300, suffix: "", labelKey: "journeys.training.testimonials.quotes.0.stat", isCurrency: true }],
        initials: "SM",
        color: "from-violet-600 to-indigo-600",
    },
    {
        id: 2,
        nameKey: "journeys.training.testimonials.quotes.1.name",
        jobKey: "journeys.training.testimonials.quotes.1.job",
        weekKey: "journeys.training.testimonials.quotes.1.week",
        quoteKey: "journeys.training.testimonials.quotes.1.quote",
        highlights: [{ value: 2, suffix: "", labelKey: "journeys.training.testimonials.quotes.1.stat" }],
        initials: "KD",
        color: "from-cyan-600 to-teal-600",
    },
    {
        id: 3,
        nameKey: "journeys.training.testimonials.quotes.2.name",
        jobKey: "journeys.training.testimonials.quotes.2.job",
        weekKey: "journeys.training.testimonials.quotes.2.week",
        quoteKey: "journeys.training.testimonials.quotes.2.quote",
        highlights: [],
        initials: "NF",
        color: "from-emerald-600 to-green-600",
    },
    {
        id: 4,
        nameKey: "journeys.training.testimonials.quotes.3.name",
        jobKey: "journeys.training.testimonials.quotes.3.job",
        weekKey: "journeys.training.testimonials.quotes.3.week",
        quoteKey: "journeys.training.testimonials.quotes.3.quote",
        highlights: [{ value: 400, suffix: "", labelKey: "journeys.training.testimonials.quotes.3.stat", isCurrency: true }],
        initials: "TB",
        color: "from-amber-500 to-orange-600",
    },
    {
        id: 5,
        nameKey: "journeys.training.testimonials.quotes.4.name",
        jobKey: "journeys.training.testimonials.quotes.4.job",
        weekKey: "journeys.training.testimonials.quotes.4.week",
        quoteKey: "journeys.training.testimonials.quotes.4.quote",
        highlights: [{ value: 3, suffix: "", labelKey: "journeys.training.testimonials.quotes.4.stat" }],
        initials: "AK",
        color: "from-violet-500 via-cyan-500 to-emerald-500",
    },
    {
        id: 6,
        nameKey: "journeys.training.testimonials.quotes.5.name",
        jobKey: "journeys.training.testimonials.quotes.5.job",
        weekKey: "journeys.training.testimonials.quotes.5.week",
        quoteKey: "journeys.training.testimonials.quotes.5.quote",
        highlights: [{ value: 2, suffix: "", labelKey: "journeys.training.testimonials.quotes.5.stat" }],
        initials: "PL",
        color: "from-violet-600 to-indigo-600",
    },
];

const agencyStats = [
    { value: 85,  suffix: "%", labelKey: "testimonials.stats.prospects" },
    { value: 220, suffix: "+", labelKey: "testimonials.stats.campaigns" },
    { value: 95,  suffix: "%", labelKey: "testimonials.stats.satisfiedClients" },
    { value: 25,  suffix: "+", labelKey: "testimonials.stats.appointments" },
];

interface Props {
    variant?: "agency" | "training";
}

const Testimonials = ({ variant = "agency" }: Props) => {
    const { t } = useTranslation();
    const [current, setCurrent] = useState(0);
    const currency = useCurrency();

    const isTraining = variant === "training";
    const testimonials = isTraining ? trainingTestimonials : agencyTestimonials;

    const next = () => setCurrent((p) => (p + 1) % testimonials.length);
    const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

    const currentTestimonial = testimonials[current];

    const sectionTitle1 = isTraining
        ? t("journeys.training.testimonials.sectionTitle1")
        : t("testimonials.sectionTitle1");
    const sectionTitle2 = isTraining
        ? t("journeys.training.testimonials.sectionTitle2")
        : t("testimonials.sectionTitle2");
    const sectionDescription = isTraining
        ? t("journeys.training.testimonials.sectionDescription")
        : t("testimonials.sectionDescription");
    const ctaLabel = isTraining
        ? t("journeys.training.testimonials.cta")
        : t("testimonials.cta.button");
    const ctaDescription = isTraining ? null : t("testimonials.cta.description");
    const ctaHref = isTraining ? "/preselection" : "#contact";

    return (
        <section
            aria-label={sectionTitle1 + " " + sectionTitle2}
            role="region"
            className="relative py-20 md:py-28 overflow-hidden bg-card/50"
        >
            <div className="absolute top-1/4 -left-24 w-[420px] h-[420px] rounded-full bg-violet-600/8 blur-[110px] pointer-events-none" />
            <div className="absolute bottom-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-cyan-500/8 blur-[110px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-[1280px]">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center gap-3 mb-6">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                        <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">
                            {isTraining ? "Résultats" : "Testimonials"}
                        </span>
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                    </div>

                    <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6 text-foreground">
                        {sectionTitle1}{' '}
                        <span className="italic bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
                            {sectionTitle2}
                        </span>
                    </h2>
                    <p className="font-body text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto">
                        {sectionDescription}
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 mx-auto rounded-full mt-6" />
                </div>

                {/* Carousel */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentTestimonial.id}
                            initial={{ opacity: 0, x: 60 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -60 }}
                            transition={{ duration: 0.4 }}
                            className="relative bg-card/60 backdrop-blur-sm rounded-3xl border border-violet-500/20 p-8 md:p-12 overflow-hidden"
                        >
                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                {/* Avatar */}
                                <div className="relative flex-shrink-0">
                                    <div className={`absolute inset-0 bg-gradient-to-br ${currentTestimonial.color} rounded-full blur-xl opacity-40 scale-110`} />
                                    <div
                                        className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br ${currentTestimonial.color} flex items-center justify-center shadow-lg`}
                                    >
                                        <span className="font-serif text-white font-bold text-2xl italic">
                                            {currentTestimonial.initials}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    {isTraining ? (
                                        /* Formation: week badge + previous job */
                                        <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                                            {currentTestimonial.weekKey && (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-body font-semibold">
                                                    <Trophy className="w-3 h-3" />
                                                    {t(currentTestimonial.weekKey)}
                                                </span>
                                            )}
                                            {currentTestimonial.jobKey && (
                                                <span className="inline-flex items-center px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-body">
                                                    {t(currentTestimonial.jobKey)}
                                                </span>
                                            )}
                                        </div>
                                    ) : (
                                        /* Agency: stars */
                                        <div className="flex gap-1 justify-center md:justify-start mb-3">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                                            ))}
                                        </div>
                                    )}

                                    {/* Quote */}
                                    <div className="relative">
                                        <Quote className="absolute -top-2 -left-2 w-10 h-10 text-violet-400/30" />
                                        <blockquote className="font-serif text-xl md:text-2xl leading-relaxed italic text-foreground pl-8">
                                            "{t(currentTestimonial.quoteKey, isTraining ? { amount: currency.market } : undefined)}"
                                        </blockquote>
                                    </div>

                                    {/* Name */}
                                    <div className="flex items-center gap-3 mt-6 justify-center md:justify-start">
                                        <span className="w-6 h-px bg-gradient-to-r from-violet-400 to-transparent" />
                                        <h3 className="font-serif text-lg italic text-violet-400">
                                            {t(currentTestimonial.nameKey)}
                                        </h3>
                                    </div>

                                    {/* Highlights */}
                                    {currentTestimonial.highlights && currentTestimonial.highlights.length > 0 && (
                                        <div className="flex gap-6 mt-5 justify-center md:justify-start flex-wrap">
                                            {currentTestimonial.highlights.map((h, i) => (
                                                <div key={i} className="text-center">
                                                    {h.isCurrency ? (
                                                        <motion.span
                                                            className="font-serif text-3xl italic text-cyan-400 block"
                                                            initial={{ scale: 0.5, opacity: 0 }}
                                                            animate={{ scale: 1, opacity: 1 }}
                                                            transition={{ type: "spring", stiffness: 100 }}
                                                        >
                                                            {currency.market}
                                                        </motion.span>
                                                    ) : (
                                                        <AnimatedCounter
                                                            target={h.value}
                                                            suffix={h.suffix}
                                                            className="font-serif text-3xl italic text-cyan-400"
                                                        />
                                                    )}
                                                    <p className="font-body text-muted-foreground text-xs mt-0.5">
                                                        {t(h.labelKey)}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-8">
                        <div className="flex gap-2">
                            <button
                                onClick={prev}
                                aria-label={t("testimonials.carousel.previous")}
                                className="p-3 rounded-2xl border border-violet-500/20 hover:border-violet-500/40 hover:bg-violet-500/5 transition-colors cursor-pointer"
                            >
                                <ChevronLeft className="w-5 h-5 text-violet-400" />
                            </button>
                            <button
                                onClick={next}
                                aria-label={t("testimonials.carousel.next")}
                                className="p-3 rounded-2xl border border-violet-500/20 hover:border-violet-500/40 hover:bg-violet-500/5 transition-colors cursor-pointer"
                            >
                                <ChevronRight className="w-5 h-5 text-violet-400" />
                            </button>
                        </div>

                        <div className="flex gap-2 items-center">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrent(i)}
                                    aria-label={t("testimonials.carousel.dotLabel", { index: i + 1 })}
                                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                        i === current
                                            ? "w-8 bg-gradient-to-r from-violet-400 to-cyan-400"
                                            : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Agency stats strip */}
                {!isTraining && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                        {agencyStats.map((stat, i) => (
                            <div key={i} className="text-center p-4 rounded-2xl bg-card/40 border border-violet-500/10">
                                <AnimatedCounter
                                    target={stat.value}
                                    suffix={stat.suffix}
                                    className="font-serif text-2xl italic text-violet-400"
                                />
                                <p className="font-body text-muted-foreground text-xs mt-1">
                                    {t(stat.labelKey)}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {/* CTA */}
                <div className="text-center mt-16">
                    <a
                        href={ctaHref}
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-body font-semibold text-lg hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                    >
                        {ctaLabel}
                        <ArrowRight className="w-5 h-5" />
                    </a>

                    {ctaDescription && (
                        <p className="font-body text-muted-foreground text-sm mt-3">
                            {ctaDescription}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
