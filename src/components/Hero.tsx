import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AnimatedBadge from './animation/AnimatedBadge';
import Img from '../constants/img';
import { trackJourney } from '../lib/journeyAnalytics';


export default function Hero() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-start relative overflow-hidden pt-32 sm:pt-36"
    >
      {/* Local styles — grid + noise + pulse (harmonisés /growth) */}
      <style>{`
        .hero-grid-bg {
          background-image:
            linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        @keyframes hero-pulse-glow {
          0%, 100% { opacity: 0.35; }
          50%       { opacity: 0.75; }
        }
        .hero-pulse-glow { animation: hero-pulse-glow 4s ease-in-out infinite; }
        @keyframes hero-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }
        .hero-float { animation: hero-float 7s ease-in-out infinite; }
      `}</style>

      {/* Image de fond (adoucie) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${Img.bg3})` }}
      />

      {/* Overlay sombre profond (lisibilité + ambiance Playbook) */}
      <div className="absolute inset-0 bg-[#0A0B0F]/80" />

      {/* Gradient coloré signature — violet → cyan → emerald */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/15 via-cyan-600/10 to-emerald-600/10" />

      {/* Grille subtile (comme /growth) */}
      <div className="absolute inset-0 hero-grid-bg" />

      {/* Ambient blobs — violet + cyan (signature Playbook) */}
      <div className="absolute top-1/4 -left-32 w-[480px] h-[480px] rounded-full bg-violet-600/15 blur-[110px] hero-pulse-glow pointer-events-none" />
      <div
        className="absolute bottom-1/4 -right-32 w-[480px] h-[480px] rounded-full bg-cyan-600/15 blur-[110px] hero-pulse-glow pointer-events-none"
        style={{ animationDelay: '1.5s' }}
      />
      {/* Petit accent emerald (lien à la charte verte) */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-emerald-500/8 blur-[120px] hero-pulse-glow pointer-events-none"
        style={{ animationDelay: '3s' }}
      />

      {/* Contenu */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">
        <div
          className={`text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Eyebrow violet avec dash (reprise /growth) */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
            <span className="text-xs font-body font-medium text-violet-300 uppercase tracking-[0.2em]">
              Free Digital Solutions
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
          </div>

          <AnimatedBadge t={t} />

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl mb-6 leading-[1.05] text-white">
            {t('hero.headingPrefix')}{' '}
            <span className="block italic bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent animate-gradient">
              {t('hero.headingGradient')}
            </span>
          </h1>

          <p className="font-body text-lg sm:text-xl text-white/80 mb-10 max-w-3xl mx-auto leading-relaxed">
            {t('hero.descriptionMiddle')}{' '}
            <span className="text-emerald-400 font-medium">{t('hero.descriptionStrong')}</span>,{' '}
            <span className="text-cyan-400 font-medium">{t('hero.descriptionHuman')}</span> {t('journeys.agency.and')}{' '}
            <span className="text-violet-300 font-medium">{t('hero.descriptionHigh')}</span>{' '}
            {t('hero.descriptionSuffix')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-4">
            <a
              href="#contact"
              onClick={() => trackJourney('agency_cta_click', { placement: 'hero' })}
              className="group px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl font-body font-semibold hover:shadow-2xl hover:shadow-violet-500/40 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 text-white"
            >
              {t('journeys.agency.cta')}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#services"
              className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/15 rounded-2xl font-body font-medium text-white/90 hover:bg-white/10 hover:border-white/25 transition-all duration-300"
            >
              {t('hero.cta.services')}
            </a>
          </div>

          <Link
            to="/"
            onClick={() => trackJourney('journey_switch', { from: 'agency', to: 'training' })}
            className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white/90 underline underline-offset-4 transition-colors"
          >
            {t('journeys.training.switch')}
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-white/25 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/40 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
