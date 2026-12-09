import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Gift, Compass, BookX } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const icons = [Gift, Compass, BookX];
const colors = [
    { accent: 'text-violet-400', border: 'border-violet-500/20', bg: 'bg-violet-500/10', glow: 'from-violet-600 to-indigo-600' },
    { accent: 'text-cyan-400',   border: 'border-cyan-500/20',   bg: 'bg-cyan-500/10',   glow: 'from-cyan-600 to-teal-600'    },
    { accent: 'text-amber-400',  border: 'border-amber-500/20',  bg: 'bg-amber-500/10',  glow: 'from-amber-500 to-orange-600' },
];

export default function TrainingProblem() {
    const { t } = useTranslation();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    const points = t('journeys.training.problem.points', { returnObjects: true }) as { title: string; description: string }[];

    return (
        <section ref={ref} className="relative py-20 md:py-28 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-violet-600/6 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-cyan-500/6 blur-[100px] pointer-events-none" />

            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10">
                <div className="text-center mb-14">
                    <div className="inline-flex items-center justify-center gap-3 mb-6">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                        <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">
                            {t('journeys.training.problem.eyebrow')}
                        </span>
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                    </div>

                    <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6 text-foreground">
                        {t('journeys.training.problem.title1')}{' '}
                        <span className="italic bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                            {t('journeys.training.problem.title2')}
                        </span>
                    </h2>
                    <p className="font-body text-lg text-foreground/70 max-w-xl mx-auto">
                        {t('journeys.training.problem.description')}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {points.map((point, i) => {
                        const Icon = icons[i] ?? Gift;
                        const c = colors[i] ?? colors[0];
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 24 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: i * 0.12 }}
                                className={`bg-card/60 backdrop-blur-sm border ${c.border} rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300`}
                            >
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.glow} flex items-center justify-center mb-5 shadow-lg`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className={`font-serif text-xl mb-3 ${c.accent}`}>
                                    {point.title}
                                </h3>
                                <p className="font-body text-foreground/70 leading-relaxed text-sm">
                                    {point.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
