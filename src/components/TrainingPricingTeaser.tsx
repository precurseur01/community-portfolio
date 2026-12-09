import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const PLAN_COLORS = [
    { border: 'border-violet-500/20', bg: 'bg-violet-500/10', accent: 'text-violet-400' },
    { border: 'border-cyan-500/20', bg: 'bg-cyan-500/10', accent: 'text-cyan-400' },
    { border: 'border-emerald-500/20', bg: 'bg-emerald-500/10', accent: 'text-emerald-400' },
];

export default function TrainingPricingTeaser() {
    const { t } = useTranslation();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    const navigate = useNavigate();

    const plans = t('journeys.training.pricingTeaser.plans', { returnObjects: true }) as { name: string; desc: string; badge?: string }[];

    return (
        <section ref={ref} className="relative py-20 md:py-28 overflow-hidden">
            <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-emerald-500/6 blur-[100px] pointer-events-none" />
            <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-violet-600/6 blur-[100px] pointer-events-none" />

            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center justify-center gap-3 mb-6">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
                        <span className="text-xs font-body font-semibold text-emerald-400 uppercase tracking-[0.2em]">
                            {t('journeys.training.pricingTeaser.eyebrow')}
                        </span>
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-4 text-foreground">
                        {t('journeys.training.pricingTeaser.title1')}{' '}
                        <span className="italic bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                            {t('journeys.training.pricingTeaser.title2')}
                        </span>
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    {plans.map((plan, i) => {
                        const c = PLAN_COLORS[i] ?? PLAN_COLORS[0];
                        const isHighlighted = !!plan.badge;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 24 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className={`relative rounded-2xl p-8 border ${c.border} ${c.bg} backdrop-blur-sm ${isHighlighted ? 'ring-1 ring-emerald-500/40' : ''}`}
                            >
                                {plan.badge && (
                                    <span className="absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-lg">
                                        {plan.badge}
                                    </span>
                                )}
                                <h3 className={`font-serif text-2xl mb-2 ${c.accent}`}>{plan.name}</h3>
                                <p className="font-body text-sm text-foreground/70 leading-relaxed">{plan.desc}</p>
                            </motion.div>
                        );
                    })}
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    className="text-center font-body text-sm text-muted-foreground mb-8"
                >
                    {t('journeys.training.pricingTeaser.more')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    className="flex flex-col items-center gap-3"
                >
                    <button
                        onClick={() => navigate('/growth/cm-programs')}
                        className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-body font-bold text-sm border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500/10 transition-all duration-200 cursor-pointer"
                    >
                        {t('journeys.training.pricingTeaser.cta')}
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck size={13} className="text-emerald-400" />
                        {t('journeys.training.pricingTeaser.noPayment')}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
