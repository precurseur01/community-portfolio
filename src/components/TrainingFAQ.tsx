import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FAQ_KEYS = ['level', 'equipment', 'certificate', 'application'] as const;

export default function TrainingFAQ() {
    const { t } = useTranslation();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    const [open, setOpen] = useState<string | null>(null);

    return (
        <section ref={ref} className="relative py-20 md:py-28 overflow-hidden">
            <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-violet-600/5 blur-[100px] pointer-events-none" />

            <div className="max-w-[760px] mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center justify-center gap-3 mb-6">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                        <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">FAQ</span>
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
                        {t('trainingFunnel.faq.title')}
                    </h2>
                </motion.div>

                <div className="flex flex-col gap-3">
                    {FAQ_KEYS.map((key, i) => {
                        const isOpen = open === key;
                        return (
                            <motion.div
                                key={key}
                                initial={{ opacity: 0, y: 16 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                                className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpen(isOpen ? null : key)}
                                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                                >
                                    <span className="font-body font-semibold text-foreground text-sm sm:text-base">
                                        {t(`trainingFunnel.faq.${key}.question`)}
                                    </span>
                                    <ChevronDown
                                        size={18}
                                        className={`text-muted-foreground flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            key="content"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                                        >
                                            <p className="font-body text-sm text-muted-foreground leading-relaxed px-6 pb-5">
                                                {t(`trainingFunnel.faq.${key}.answer`)}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
