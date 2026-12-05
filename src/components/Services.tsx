import { Target, Palette, TrendingUp, Megaphone, Zap, ArrowRight, Code, GraduationCap, Video, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';


// Définition du type pour un service
interface Service {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  titleKey: string;
  subtitleKey?: string;
  descriptionKey: string;
  color: string;
  featuresKeys?: string[];
  priceKey?: string;
  priceRangeKey?: string;
}


export default function Services() {
  const { t } = useTranslation();

  const navigate = useNavigate();

  // Tous les "En savoir plus" redirigent vers la page Contact (comportement unifié)
  const handleLearnMore = (_service: Service, _index: number) => {
    navigate('/contact');
  };

  // Palette Playbook — 4 couleurs rotatives (violet / cyan / emerald / amber)
  const services = [
    {
      icon: Users,
      titleKey: 'services.service9.title',
      subtitleKey: 'services.service9.subtitle',
      descriptionKey: 'services.service9.description',
      color: 'from-cyan-600 to-teal-600',
      accent: 'text-cyan-400',
      border: 'border-cyan-500/20',
      hover: 'hover:border-cyan-500/40',
      glow: 'hover:shadow-cyan-500/20',
      featuresKeys: [
        'services.service9.features.feature1',
        'services.service9.features.feature2',
        'services.service9.features.feature3'
      ],
      priceKey: 'services.service9.price',
      priceRangeKey: 'services.service9.priceRange'
    },
    {
      icon: Target,
      titleKey: 'services.service1.title',
      subtitleKey: 'services.service1.subtitle',
      descriptionKey: 'services.service1.description',
      color: 'from-violet-600 to-indigo-600',
      accent: 'text-violet-400',
      border: 'border-violet-500/20',
      hover: 'hover:border-violet-500/40',
      glow: 'hover:shadow-violet-500/20',
      featuresKeys: [
        'services.service1.features.feature1',
        'services.service1.features.feature2',
        'services.service1.features.feature3'
      ],
      priceKey: 'services.service1.price',
      priceRangeKey: 'services.service1.priceRange'
    },
    {
      icon: Palette,
      titleKey: 'services.service2.title',
      subtitleKey: 'services.service2.subtitle',
      descriptionKey: 'services.service2.description',
      color: 'from-emerald-600 to-green-600',
      accent: 'text-emerald-400',
      border: 'border-emerald-500/20',
      hover: 'hover:border-emerald-500/40',
      glow: 'hover:shadow-emerald-500/20',
      featuresKeys: [
        'services.service2.features.feature1',
        'services.service2.features.feature2',
        'services.service2.features.feature3'
      ],
      priceKey: 'services.service2.price',
      priceRangeKey: 'services.service2.priceRange'
    },
    {
      icon: TrendingUp,
      titleKey: 'services.service3.title',
      subtitleKey: 'services.service3.subtitle',
      descriptionKey: 'services.service3.description',
      color: 'from-amber-500 to-orange-600',
      accent: 'text-amber-400',
      border: 'border-amber-500/20',
      hover: 'hover:border-amber-500/40',
      glow: 'hover:shadow-amber-500/20',
      featuresKeys: [
        'services.service3.features.feature1',
        'services.service3.features.feature2',
        'services.service3.features.feature3'
      ],
      priceKey: 'services.service3.price',
      priceRangeKey: 'services.service3.priceRange'
    },
    {
      icon: Megaphone,
      titleKey: 'services.service4.title',
      subtitleKey: 'services.service4.subtitle',
      descriptionKey: 'services.service4.description',
      color: 'from-violet-600 to-indigo-600',
      accent: 'text-violet-400',
      border: 'border-violet-500/20',
      hover: 'hover:border-violet-500/40',
      glow: 'hover:shadow-violet-500/20',
      featuresKeys: [
        'services.service4.features.feature1',
        'services.service4.features.feature2',
        'services.service4.features.feature3'
      ],
      priceKey: 'services.service4.price',
      priceRangeKey: 'services.service4.priceRange'
    },
    {
      icon: Zap,
      titleKey: 'services.service5.title',
      subtitleKey: 'services.service5.subtitle',
      descriptionKey: 'services.service5.description',
      color: 'from-cyan-600 to-teal-600',
      accent: 'text-cyan-400',
      border: 'border-cyan-500/20',
      hover: 'hover:border-cyan-500/40',
      glow: 'hover:shadow-cyan-500/20',
      featuresKeys: [
        'services.service5.features.feature1',
        'services.service5.features.feature2',
        'services.service5.features.feature3'
      ],
      priceKey: 'services.service5.price',
      priceRangeKey: 'services.service5.priceRange'
    },
    /* === Service6 — Développement Web & Applications (désactivé pour le moment) ===
    {
      icon: Code,
      titleKey: 'services.service6.title',
      subtitleKey: 'services.service6.subtitle',
      descriptionKey: 'services.service6.description',
      color: 'from-violet-600 to-indigo-600',
      accent: 'text-violet-400',
      border: 'border-violet-500/20',
      hover: 'hover:border-violet-500/40',
      glow: 'hover:shadow-violet-500/20',
      featuresKeys: [
        'services.service6.features.feature1',
        'services.service6.features.feature2',
        'services.service6.features.feature3'
      ],
      priceKey: 'services.service6.price',
      priceRangeKey: 'services.service6.priceRange'
    },
    */
    {
      icon: Code,
      titleKey: 'services.service10.title',
      subtitleKey: 'services.service10.subtitle',
      descriptionKey: 'services.service10.description',
      color: 'from-violet-600 to-indigo-600',
      accent: 'text-violet-400',
      border: 'border-violet-500/20',
      hover: 'hover:border-violet-500/40',
      glow: 'hover:shadow-violet-500/20',
      featuresKeys: [
        'services.service10.features.feature1',
        'services.service10.features.feature2',
        'services.service10.features.feature3'
      ],
      priceKey: 'services.service10.price',
      priceRangeKey: 'services.service10.priceRange'
    },
    {
      icon: GraduationCap,
      titleKey: 'services.service7.title',
      subtitleKey: 'services.service7.subtitle',
      descriptionKey: 'services.service7.description',
      color: 'from-emerald-600 to-green-600',
      accent: 'text-emerald-400',
      border: 'border-emerald-500/20',
      hover: 'hover:border-emerald-500/40',
      glow: 'hover:shadow-emerald-500/20',
      featuresKeys: [
        'services.service7.features.feature1',
        'services.service7.features.feature2',
        'services.service7.features.feature3'
      ],
      priceKey: 'services.service7.price',
      priceRangeKey: 'services.service7.priceRange'
    },
    {
      icon: Video,
      titleKey: 'services.service8.title',
      subtitleKey: 'services.service8.subtitle',
      descriptionKey: 'services.service8.description',
      color: 'from-amber-500 to-orange-600',
      accent: 'text-amber-400',
      border: 'border-amber-500/20',
      hover: 'hover:border-amber-500/40',
      glow: 'hover:shadow-amber-500/20',
      featuresKeys: [
        'services.service8.features.feature1',
        'services.service8.features.feature2',
        'services.service8.features.feature3'
      ],
      priceKey: 'services.service8.price',
      priceRangeKey: 'services.service8.priceRange'
    }
  ];


  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Ambient blobs Playbook */}
      <div className="absolute top-1/4 -left-24 w-[420px] h-[420px] rounded-full bg-violet-600/8 blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-cyan-500/8 blur-[110px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          {/* Eyebrow violet */}
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
            <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">
              Services
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6 text-foreground">
            {t('services.titlePrefix')}{' '}
            <span className="italic bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              {t('services.titleGradient')}
            </span>
          </h2>
          <p className="font-body text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto">{t('services.description')}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group relative bg-card/60 backdrop-blur-sm border ${service.border} ${service.hover} rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${service.glow}`}
              >
                {/* Gradient top bar (signature /growth) */}
                <div className={`h-1 w-full bg-gradient-to-r ${service.color} opacity-60 group-hover:opacity-100 transition-opacity`} />

                <div className="p-8">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={26} className="text-white" />
                  </div>

                  <h3 className="font-serif text-2xl mb-2 text-foreground">{t(service.titleKey)}</h3>
                  <p className={`font-body text-sm italic mb-4 font-medium ${service.accent}`}>{t(service.subtitleKey)}</p>
                  <p className="font-body text-foreground/80 mb-6 leading-relaxed">{t(service.descriptionKey)}</p>

                  <ul className="space-y-2 mb-6">
                    {service.featuresKeys.map((featureKey, idx) => (
                      <li key={idx} className="flex items-center font-body text-sm text-muted-foreground">
                        <div className={`w-1.5 h-1.5 rounded-full mr-2 bg-gradient-to-br ${service.color}`}></div>
                        {t(featureKey)}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-border">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleLearnMore(service, index);
                      }}
                      className={`${service.accent} hover:opacity-80 flex items-center gap-2 text-sm font-body font-medium group-hover:gap-3 transition-all`}
                    >
                      {t('services.learnMore')}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl font-body font-semibold text-white hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-0.5 transition-all duration-300 text-lg"
          >
            {t('services.cta')}
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
