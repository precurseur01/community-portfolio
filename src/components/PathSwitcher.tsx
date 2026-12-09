import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackJourney } from '../lib/journeyAnalytics';

interface Props {
    to: 'agency' | 'training';
}

export default function PathSwitcher({ to }: Props) {
    const { t } = useTranslation();

    if (to === 'agency') {
        return (
            <div className="flex justify-center py-4">
                <Link
                    to="/agence"
                    onClick={() => trackJourney('journey_switch', { from: 'training', to: 'agency' })}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 backdrop-blur-sm border border-violet-500/20 hover:border-violet-500/40 text-sm font-body text-foreground/70 hover:text-foreground transition-all duration-200 cursor-pointer"
                >
                    <span className="text-foreground/50">{t('journeys.agency.pathSwitcher.question')}</span>
                    <span className="text-violet-400 font-medium">{t('journeys.agency.pathSwitcher.cta')}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-violet-400" />
                </Link>
            </div>
        );
    }

    return (
        <div className="flex justify-center py-4">
            <Link
                to="/"
                onClick={() => trackJourney('journey_switch', { from: 'agency', to: 'training' })}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 backdrop-blur-sm border border-violet-500/20 hover:border-violet-500/40 text-sm font-body text-foreground/70 hover:text-foreground transition-all duration-200 cursor-pointer"
            >
                <span className="text-foreground/50">{t('journeys.training.switch')}</span>
                <ArrowRight className="w-3.5 h-3.5 text-violet-400" />
            </Link>
        </div>
    );
}
