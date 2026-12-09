import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackJourney } from '../lib/journeyAnalytics';

export default function AgencyCTA() {
    const { t } = useTranslation();

    return (
        <section className="relative py-20 md:py-28 overflow-hidden">
            {/* Ambient blobs */}
            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-violet-600/12 blur-[120px] pointer-events-none" />

            <div className="max-w-[800px] mx-auto px-4 sm:px-6 relative z-10 text-center">
                {/* Eyebrow */}
                <div className="inline-flex items-center justify-center gap-3 mb-8">
                    <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                    <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">
                        Agence
                    </span>
                    <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                </div>

                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6 text-foreground">
                    {t('journeys.agency.finalCta.title1')}{' '}
                    <span className="block italic bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
                        {t('journeys.agency.finalCta.title2')}
                    </span>
                </h2>

                <p className="font-body text-lg text-foreground/70 max-w-lg mx-auto mb-10 leading-relaxed">
                    {t('journeys.agency.finalCta.description')}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <a
                        href="#contact"
                        onClick={() => trackJourney('agency_cta_click', { placement: 'final_cta' })}
                        className="group px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl font-body font-semibold text-white hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 cursor-pointer"
                    >
                        {t('journeys.agency.finalCta.primary')}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <Link
                        to="/projects"
                        onClick={() => trackJourney('agency_cta_click', { placement: 'final_cta_secondary' })}
                        className="px-8 py-4 bg-card/60 backdrop-blur-sm border border-violet-500/20 hover:border-violet-500/40 rounded-2xl font-body font-medium text-foreground/80 hover:text-foreground transition-all duration-300 flex items-center gap-2 cursor-pointer"
                    >
                        {t('journeys.agency.finalCta.secondary')}
                        <ExternalLink className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
