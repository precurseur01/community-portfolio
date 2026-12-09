import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { trackJourney } from '../lib/journeyAnalytics';

const steps = [
  { num: '01', color: 'text-primary', hover: 'hover:border-blue-500/40' },
  { num: '02', color: 'text-accent',  hover: 'hover:border-emerald-500/40' },
  { num: '03', color: 'text-primary', hover: 'hover:border-blue-500/40' },
  { num: '04', color: 'text-accent',  hover: 'hover:border-emerald-500/40' },
] as const;

export default function ProcessSection() {
  const { t } = useTranslation();

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          {/* Eyebrow */}
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
            <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">
              {t('footer.processEyebrow', 'Notre processus')}
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground leading-[1.05] mb-4">
            {t('footer.processTitle')}
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            {t('footer.processSubtitle')}
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ num, color, hover }, i) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`group bg-secondary/20 backdrop-blur-lg border border-border rounded-2xl p-6 ${hover} transition-all duration-300 hover:-translate-y-2`}
            >
              <div className={`${color} font-serif text-3xl italic font-bold mb-4`}>{num}</div>
              <h4 className="font-body text-foreground font-semibold mb-3">
                {t(`footer.step${i + 1}`)}
              </h4>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                {t(`footer.step${i + 1}Desc`)}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="#contact"
            onClick={() => trackJourney('agency_cta_click', { placement: 'process' })}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl font-body font-semibold text-white hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-0.5 transition-all duration-300 text-lg">
            {t('journeys.agency.cta')}
            <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
