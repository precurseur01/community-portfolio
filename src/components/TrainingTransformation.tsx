import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, Award, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCurrency } from '../hooks/useCurrency';

const CARDS = [
    {
        icon: TrendingUp,
        beforeKey: 'cmTraining.transformBefore1',
        afterKey:  'cmTraining.transformAfter1',
        useCurrencyInterp: true,
        afterGradient: 'from-emerald-400 to-teal-400',
        iconGradient:  'from-emerald-600 to-teal-600',
        glowColor:     'bg-emerald-500/6',
        border:        'border-emerald-500/20',
    },
    {
        icon: Users,
        beforeKey: 'cmTraining.transformBefore2',
        afterKey:  'cmTraining.transformAfter2',
        useCurrencyInterp: false,
        afterGradient: 'from-cyan-400 to-violet-400',
        iconGradient:  'from-cyan-600 to-indigo-600',
        glowColor:     'bg-cyan-500/6',
        border:        'border-cyan-500/20',
    },
    {
        icon: Award,
        beforeKey: 'cmTraining.transformBefore3',
        afterKey:  'cmTraining.transformAfter3',
        useCurrencyInterp: false,
        afterGradient: 'from-violet-400 to-pink-400',
        iconGradient:  'from-violet-600 to-purple-600',
        glowColor:     'bg-violet-500/6',
        border:        'border-violet-500/20',
    },
] as const;

export default function TrainingTransformation() {
    const { t } = useTranslation();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });
    const { market: amount300, zero: amount0 } = useCurrency();

    return (
        <section ref={ref} className="relative py-16 md:py-24 overflow-hidden">
            {/* Ambient glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />
            </div>

            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10">

                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center justify-center gap-3 mb-5">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                        <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">
                            {t('cmTraining.transformEyebrow')}
                        </span>
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight">
                        {t('cmTraining.transformTitle')}
                    </h2>
                </motion.div>

                {/* Cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {CARDS.map((card, i) => {
                        const Icon = card.icon;
                        const beforeText = card.useCurrencyInterp
                            ? t(card.beforeKey, { zero: amount0 })
                            : t(card.beforeKey);
                        const afterText = card.useCurrencyInterp
                            ? t(card.afterKey, { amount: amount300 })
                            : t(card.afterKey);

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 32 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.55, delay: i * 0.12 }}
                                className={`relative rounded-3xl border ${card.border} bg-card/50 backdrop-blur-sm overflow-hidden`}
                            >
                                {/* Subtle card glow */}
                                <div className={`absolute inset-0 ${card.glowColor} pointer-events-none`} />

                                <div className="relative z-10 flex flex-col items-center text-center p-8 gap-0">

                                    {/* Icon */}
                                    <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${card.iconGradient} flex items-center justify-center mb-6 shadow-lg`}>
                                        <Icon size={20} className="text-white" />
                                    </div>

                                    {/* BEFORE — douleur */}
                                    <span className="font-body text-sm text-rose-400/70 line-through decoration-rose-400/50 decoration-1 leading-snug">
                                        {beforeText}
                                    </span>

                                    {/* Separator — animated flow */}
                                    <div className="flex flex-col items-center my-5 gap-0">
                                        {/* Top scanning line */}
                                        <div className="relative w-px h-6 overflow-hidden rounded-full">
                                            <div className="absolute inset-0 bg-gradient-to-b from-rose-500/20 to-rose-500/5" />
                                            <motion.div
                                                className="absolute w-full h-4 bg-gradient-to-b from-transparent via-rose-400/70 to-transparent"
                                                animate={{ y: ['-100%', '200%'] }}
                                                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear', repeatDelay: 0.2 }}
                                            />
                                        </div>

                                        {/* Staggered chevrons — visible par défaut, animation additive */}
                                        <div className="flex flex-col items-center">
                                            {([0, 0.18, 0.36] as const).map((delay, idx) => (
                                                <motion.div
                                                    key={delay}
                                                    animate={{ opacity: [0.35, 1, 0.35] }}
                                                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay }}
                                                    style={{ marginTop: idx === 0 ? 0 : -4 }}
                                                >
                                                    <ChevronDown size={14} className="text-violet-400" />
                                                </motion.div>
                                            ))}
                                        </div>

                                        {/* Bottom scanning line */}
                                        <div className="relative w-px h-5 overflow-hidden rounded-full">
                                            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 to-transparent" />
                                            <motion.div
                                                className="absolute w-full h-4 bg-gradient-to-b from-transparent via-emerald-400/60 to-transparent"
                                                animate={{ y: ['-100%', '200%'] }}
                                                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear', delay: 0.7, repeatDelay: 0.2 }}
                                            />
                                        </div>
                                    </div>

                                    {/* AFTER — outcome */}
                                    <span className={`font-serif text-2xl sm:text-3xl italic font-bold leading-tight bg-gradient-to-br ${card.afterGradient} bg-clip-text text-transparent`}>
                                        {afterText}
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
