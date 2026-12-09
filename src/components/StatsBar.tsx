import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import AnimatedCounter from './animation/animationCounter';

const agencyStats = [
  { value: 85,  suffix: '%', labelKey: 'testimonials.stats.prospects' },
  { value: 220, suffix: '+', labelKey: 'testimonials.stats.campaigns' },
  { value: 95,  suffix: '%', labelKey: 'testimonials.stats.satisfiedClients' },
  { value: 25,  suffix: '+', labelKey: 'testimonials.stats.appointments' },
];

const trainingStats = [
  { value: 120, suffix: '+', labelKey: 'journeys.training.stats.studentsLabel' },
  { value: 85,  suffix: '%', labelKey: 'journeys.training.stats.clientsLabel' },
  { value: 92,  suffix: '%', labelKey: 'journeys.training.stats.completionLabel' },
  { value: 10,  suffix: '',  labelKey: 'journeys.training.stats.weeksLabel' },
];

interface Props {
  variant?: 'agency' | 'training';
}

export default function StatsBar({ variant = 'agency' }: Props) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const stats = variant === 'training' ? trainingStats : agencyStats;

  return (
    <section ref={ref} className="relative py-16 md:py-20 overflow-hidden bg-card/40">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-violet-500/6 blur-[90px]" />
        <div className="pointer-events-none absolute top-0 right-1/4 w-96 h-96 rounded-full bg-cyan-500/6 blur-[90px]" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-5 rounded-2xl bg-card/60 backdrop-blur-sm border border-violet-500/15 hover:border-violet-500/30 transition-colors"
            >
              <AnimatedCounter
                target={stat.value}
                suffix={stat.suffix}
                className="font-serif text-3xl md:text-5xl italic text-violet-400"
              />
              <p className="font-body text-muted-foreground text-sm mt-2">
                {t(stat.labelKey)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
