import { Code2, Heart, TrendingUp, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  const timeline = [
    { year: '2019', event: t('about.timeline.2019'), icon: Code2 },
    { year: '2021', event: t('about.timeline.2021'), icon: Heart },
    { year: '2023', event: t('about.timeline.2023'), icon: Users },
    { year: '2025', event: t('about.timeline.2025'), icon: TrendingUp },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Harmonisation Playbook — ambient violet + cyan */}
      <div className="absolute top-1/4 -left-24 w-[420px] h-[420px] rounded-full bg-violet-600/10 blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-cyan-500/10 blur-[110px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/15 to-transparent pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          {/* Eyebrow violet */}
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
            <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">
              About
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6 text-center text-foreground">
            {t('about.heading.before')}{" "}
            <span className="italic bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              {t('about.heading.highlight1')}
            </span>{" "}
            {t('about.heading.middle')}{" "}
            <span className="italic bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 bg-clip-text text-transparent">
              {t('about.heading.highlight2')}
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <p className="font-body text-lg text-foreground/80 leading-relaxed">{t('about.paragraph1')}</p>
            <p className="font-body text-lg text-foreground/80 leading-relaxed">{t('about.paragraph2')}</p>
            <div className="relative bg-card/60 backdrop-blur-sm border border-violet-500/20 rounded-2xl p-6 hover:border-violet-500/40 transition-all duration-300">
              <div className="absolute -top-3 -left-1 font-serif text-6xl text-violet-400/30 leading-none select-none">"</div>
              <p className="font-serif text-xl italic text-foreground pl-6">{t('about.quote')}</p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-cyan-600/20 rounded-3xl blur-2xl scale-105" />
            <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-violet-600/15 via-cyan-600/10 to-emerald-600/15 backdrop-blur-sm border border-violet-500/20 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:32px_32px]" />
              <div className="relative z-10 text-center p-8">
                <Code2 size={80} className="mx-auto mb-4 text-violet-400" />
                <div className="font-serif text-6xl italic mb-2 bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">+</div>
                <TrendingUp size={80} className="mx-auto text-emerald-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="text-center mb-12">
            <h3 className="font-serif text-3xl sm:text-4xl text-foreground">{t('about.timeline.heading')}</h3>
          </div>

          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-600 via-cyan-600 to-emerald-600 -translate-y-1/2 hidden md:block"></div>

            <div className="grid md:grid-cols-4 gap-8 relative">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="text-center group">
                    <div className="relative inline-block mb-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-violet-600 via-cyan-600 to-emerald-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border-4 border-background shadow-lg shadow-violet-500/20">
                        <Icon size={32} className="text-white" />
                      </div>
                    </div>
                    <div className="font-serif text-2xl italic text-violet-400 mb-2">{item.year}</div>
                    <div className="font-body text-foreground/80 font-medium">{item.event}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {/* Stats */}
      <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto relative z-10">
        <div className="text-center">
          <div className="font-serif text-3xl sm:text-5xl italic text-violet-400 mb-2">+30</div>
          <div className="font-body text-sm text-muted-foreground">{t('hero.stats.brands')}</div>
        </div>
        <div className="text-center">
          <div className="font-serif text-3xl sm:text-5xl italic text-cyan-400 mb-2">+200K</div>
          <div className="font-body text-sm text-muted-foreground">{t('hero.stats.followers')}</div>
        </div>
        <div className="text-center">
          <div className="font-serif text-3xl sm:text-5xl italic text-emerald-400 mb-2">+320%</div>
          <div className="font-body text-sm text-muted-foreground">{t('hero.stats.engagement')}</div>
        </div>
      </div>
    </section>
  );
}
