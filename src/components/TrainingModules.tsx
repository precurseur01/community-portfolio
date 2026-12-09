import { motion } from 'framer-motion';
import { BarChart3, Brain, Palette, Users, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const modules = [
    { icon: Users, titleKey: 'cmTraining.modules.fundamentals.title', descKey: 'cmTraining.modules.fundamentals.desc' },
    { icon: Brain, titleKey: 'cmTraining.modules.ia.title', descKey: 'cmTraining.modules.ia.desc' },
    { icon: Palette, titleKey: 'cmTraining.modules.content.title', descKey: 'cmTraining.modules.content.desc' },
    { icon: BarChart3, titleKey: 'cmTraining.modules.ads.title', descKey: 'cmTraining.modules.ads.desc' },
];

export default function TrainingModules() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <section id="cm-modules" className="relative py-14 md:py-20 overflow-hidden scroll-mt-24">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
                <svg width="0" height="0" className="absolute">
                    <linearGradient id="blue-green-gradient-modules" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#09A9E3" />
                        <stop offset="100%" stopColor="#50BC74" />
                    </linearGradient>
                </svg>

                <div className="flex items-center justify-between mb-8">
                    <h3 className="font-serif text-2xl sm:text-3xl text-foreground">
                        {t('cmTraining.modulesTitle')}
                    </h3>
                    <button
                        onClick={() => navigate('/growth/cm-curriculum')}
                        className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors cursor-pointer"
                    >
                        {t('cmTraining.viewFullProgram')}
                        <ArrowRight size={15} />
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {modules.map((mod, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="group relative rounded-2xl p-px transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                            style={{ background: 'linear-gradient(135deg, #09A9E3, #50BC74, #FF8C42)' }}
                            onClick={() => navigate('/growth/cm-curriculum')}
                        >
                            <div className="bg-card rounded-2xl p-6 h-full border border-border group-hover:bg-secondary/50 transition-colors">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-primary/10">
                                    <mod.icon size={26} style={{ stroke: 'url(#blue-green-gradient-modules)' }} />
                                </div>
                                <h4 className="font-bold text-base mb-2 text-foreground">{t(mod.titleKey)}</h4>
                                <p className="text-sm text-muted-foreground leading-relaxed">{t(mod.descKey)}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
                    <p className="text-sm text-muted-foreground">{t('cmTraining.intensiveProgram')}</p>
                    <div className="flex gap-3">
                        <button
                            onClick={() => navigate('/growth/cm-curriculum')}
                            className="flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary/80 transition-colors cursor-pointer"
                        >
                            {t('cmTraining.viewFullProgram')} <ArrowRight size={14} />
                        </button>
                        <button
                            onClick={() => navigate('/growth/cm-programs')}
                            className="px-5 py-2 rounded-full text-sm font-semibold border-2 border-primary text-primary hover:bg-primary/10 transition-all cursor-pointer"
                        >
                            {t('cmTraining.discoverFormulas')} →
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
