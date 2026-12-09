import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, AlertCircle, MessageCircle, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { trackJourney } from '../lib/journeyAnalytics';

const SESSION_DATE = new Date('2027-01-13T07:00:00Z').getTime();
const WHATSAPP_URL = 'https://wa.me/237670616710';

function pad(n: number) { return String(n).padStart(2, '0'); }

export default function TrainingFinalCTA() {
    const { t } = useTranslation();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    const navigate = useNavigate();
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const tick = () => {
            const diff = SESSION_DATE - Date.now();
            if (diff <= 0) { setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
            setTimeLeft({
                days: Math.floor(diff / 86400000),
                hours: Math.floor((diff % 86400000) / 3600000),
                minutes: Math.floor((diff % 3600000) / 60000),
                seconds: Math.floor((diff % 60000) / 1000),
            });
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    const countdownUnits = [
        { value: timeLeft.days, label: t('cmTraining.countdown.days') },
        { value: timeLeft.hours, label: t('cmTraining.countdown.hours') },
        { value: timeLeft.minutes, label: t('cmTraining.countdown.minutes') },
        { value: timeLeft.seconds, label: t('cmTraining.countdown.seconds') },
    ];

    return (
        <section ref={ref} className="relative py-20 md:py-28 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 -left-24 w-[400px] h-[400px] rounded-full bg-violet-600/8 blur-[100px]" />
                <div className="absolute bottom-1/4 -right-24 w-[400px] h-[400px] rounded-full bg-cyan-500/8 blur-[100px]" />
            </div>

            <div className="max-w-[760px] mx-auto px-4 sm:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-10"
                >
                    <div className="inline-flex items-center justify-center gap-3 mb-6">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                        <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">
                            {t('journeys.training.finalCta.eyebrow')}
                        </span>
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-4 text-foreground">
                        {t('journeys.training.finalCta.title1')}{' '}
                        <span className="italic bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                            {t('journeys.training.finalCta.title2')}
                        </span>
                    </h2>
                </motion.div>

                {/* Countdown */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-card/60 border border-[#FF8C42]/25 rounded-3xl p-6 md:p-8 backdrop-blur-sm mb-8"
                >
                    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
                        <div className="flex-1 text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF8C42] opacity-75" />
                                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#FF8C42]" />
                                </span>
                                <p className="font-body text-xs font-semibold text-[#FF8C42] uppercase tracking-widest">
                                    {t('cmTraining.countdown.label')}
                                </p>
                            </div>
                            <div className="flex items-center justify-center md:justify-start gap-1.5 mt-1">
                                <AlertCircle size={13} className="text-[#FF8C42]" />
                                <p className="font-body text-sm text-muted-foreground">
                                    {t('cmTraining.spotsLeft')}
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            {countdownUnits.map(({ value, label }) => (
                                <div key={label} className="text-center bg-secondary/50 rounded-xl px-3 py-2.5 min-w-[58px]">
                                    <div className="font-serif text-2xl italic font-bold text-[#FF8C42] leading-none tabular-nums">
                                        {pad(value)}
                                    </div>
                                    <div className="font-body text-[9px] uppercase tracking-widest text-muted-foreground mt-1">
                                        {label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* CTA block */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="flex flex-col items-center gap-4"
                >
                    <button
                        onClick={() => {
                            trackJourney('training_cta_click', { placement: 'final_cta' });
                            navigate('/preselection', { state: { source: 'training_home' } });
                        }}
                        className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 rounded-2xl font-body font-bold text-white text-lg shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                        style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4, #10B981)' }}
                    >
                        {t('journeys.training.finalCta.cta')}
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck size={13} className="text-emerald-400" />
                        {t('journeys.training.finalCta.noPayment')}
                    </div>

                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-emerald-400 transition-colors"
                    >
                        <MessageCircle size={15} />
                        {t('journeys.training.finalCta.whatsapp')}
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
