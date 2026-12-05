import { TrendingUp, Users, BarChart3, Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function CaseStudies() {
  const { t } = useTranslation();

  // Palette Playbook — 3 cas, 3 couleurs signature
  const cases = [
    {
      title: t('cases.case1.title'),
      category: t('cases.case1.category'),
      challenge: t('cases.case1.challenge'),
      strategy: t('cases.case1.strategy'),
      results: [
        { label: t('cases.case1.results.followers.label'), value: '+5000', period: t('cases.case1.results.followers.period'), icon: Users },
        { label: t('cases.case1.results.engagement.label'), value: '8.2%', period: t('cases.case1.results.engagement.period'), icon: TrendingUp },
        { label: t('cases.case1.results.reach.label'), value: '150K', period: t('cases.case1.results.reach.period'), icon: BarChart3 },
      ],
      quote: t('cases.case1.quote'),
      color: 'from-violet-600 to-indigo-600',
      accent: 'text-violet-400',
      border: 'border-violet-500/20',
      glow: 'shadow-violet-500/10',
    },
    {
      title: t('cases.case2.title'),
      category: t('cases.case2.category'),
      challenge: t('cases.case2.challenge'),
      strategy: t('cases.case2.strategy'),
      results: [
        { label: t('cases.case2.results.interactions.label'), value: '+320%', period: t('cases.case2.results.interactions.period'), icon: TrendingUp },
        { label: t('cases.case2.results.leads.label'), value: '47', period: t('cases.case2.results.leads.period'), icon: Users },
        { label: t('cases.case2.results.conversion.label'), value: '12%', period: t('cases.case2.results.conversion.period'), icon: BarChart3 },
      ],
      quote: t('cases.case2.quote'),
      color: 'from-cyan-600 to-teal-600',
      accent: 'text-cyan-400',
      border: 'border-cyan-500/20',
      glow: 'shadow-cyan-500/10',
    },
    {
      title: t('cases.case3.title'),
      category: t('cases.case3.category'),
      challenge: t('cases.case3.challenge'),
      strategy: t('cases.case3.strategy'),
      results: [
        { label: t('cases.case3.results.traffic.label'), value: '+70%', period: t('cases.case3.results.traffic.period'), icon: TrendingUp },
        { label: t('cases.case3.results.community.label'), value: '+12K', period: t('cases.case3.results.community.period'), icon: Users },
        { label: t('cases.case3.results.sales.label'), value: '+45%', period: t('cases.case3.results.sales.period'), icon: BarChart3 },
      ],
      quote: t('cases.case3.quote'),
      color: 'from-emerald-600 to-green-600',
      accent: 'text-emerald-400',
      border: 'border-emerald-500/20',
      glow: 'shadow-emerald-500/10',
    },
  ];

  return (
    <section id="cases" className="py-24 relative overflow-hidden">
      {/* Ambient blobs Playbook */}
      <div className="absolute top-1/3 -left-24 w-[420px] h-[420px] rounded-full bg-violet-600/8 blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-24 w-[420px] h-[420px] rounded-full bg-cyan-500/8 blur-[110px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          {/* Eyebrow violet */}
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
            <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">
              Case Studies
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6 text-foreground">
            {t('cases.titlePrefix')}{' '}
            <span className="italic bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              {t('cases.titleGradient')}
            </span>
          </h2>
          <p className="font-body text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto">
            {t('cases.description')}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="space-y-12">
          {cases.map((caseStudy, index) => (
            <div
              key={index}
              className={`group relative bg-card/60 backdrop-blur-sm border ${caseStudy.border} rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl ${caseStudy.glow} hover:-translate-y-1`}
            >
              {/* Gradient top bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${caseStudy.color} opacity-70 group-hover:opacity-100 transition-opacity`} />

              <div className="grid lg:grid-cols-2 gap-8 p-8 lg:p-12">
                <div className="space-y-6">
                  <div>
                    <span className={`inline-flex items-center px-4 py-1 bg-card border ${caseStudy.border} rounded-full text-xs font-body font-semibold uppercase tracking-[0.15em] mb-4 ${caseStudy.accent}`}>
                      {caseStudy.category}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl leading-tight mb-4 text-foreground">{caseStudy.title}</h3>
                  </div>

                  <div>
                    <h4 className={`text-xs font-body font-semibold mb-2 uppercase tracking-[0.15em] ${caseStudy.accent}`}>{t('cases.challenge')}</h4>
                    <p className="font-body text-foreground/80 leading-relaxed">{caseStudy.challenge}</p>
                  </div>

                  <div>
                    <h4 className={`text-xs font-body font-semibold mb-2 uppercase tracking-[0.15em] ${caseStudy.accent}`}>{t('cases.strategy')}</h4>
                    <p className="font-body text-foreground/80 leading-relaxed">{caseStudy.strategy}</p>
                  </div>

                  <div className="relative bg-secondary/30 border border-border rounded-2xl p-6">
                    <Quote size={24} className={`${caseStudy.accent} mb-3`} />
                    <p className="font-serif text-lg italic text-foreground leading-relaxed">{caseStudy.quote}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-body font-semibold text-muted-foreground mb-6 uppercase tracking-[0.15em]">{t('cases.results')}</h4>
                  {caseStudy.results.map((result, idx) => {
                    const Icon = result.icon;
                    return (
                      <div
                        key={idx}
                        className={`bg-card/70 backdrop-blur-sm border ${caseStudy.border} rounded-2xl p-6 hover:-translate-y-0.5 transition-transform duration-300`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 bg-gradient-to-br ${caseStudy.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                            <Icon size={22} className="text-white" />
                          </div>
                          <div className="flex-1">
                            <div className={`font-serif text-3xl sm:text-4xl italic ${caseStudy.accent} mb-1`}>{result.value}</div>
                            <div className="font-body text-sm text-muted-foreground">{result.period}</div>
                            <div className="font-body text-xs text-muted-foreground mt-1">{result.label}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
