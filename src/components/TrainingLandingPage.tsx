import { ArrowRight, BarChart3, CalendarDays, CheckCircle, Clock, Palette, Target, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Img from '../constants/img';
import { trainingProfiles, upcomingTrainingDate, type TrainingProfile } from '../data/trainingFunnel';
import { trackJourney } from '../lib/journeyAnalytics';
import CurriculumTicker from './CurriculumTicker';

const stages = [
    { key: 'strategy', icon: Target },
    { key: 'content', icon: Palette },
    { key: 'measurement', icon: BarChart3 },
    { key: 'conversion', icon: Users },
] as const;

const faq = ['level', 'equipment', 'certificate', 'application'] as const;
const applicationButton = 'inline-flex min-h-11 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-3.5 font-body font-semibold text-white hover:shadow-xl hover:shadow-violet-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';
const textLink = 'inline-flex min-h-11 items-center gap-2 rounded-sm font-body text-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';

export default function TrainingLandingPage() {
    const { t, i18n } = useTranslation();
    const [profile, setProfile] = useState<TrainingProfile>('reconversion');
    const exerciseOpened = useRef(false);
    const date = upcomingTrainingDate(i18n.resolvedLanguage ?? i18n.language);
    const dateLabel = date ? t('trainingFunnel.session.announced', { date }) : t('trainingFunnel.session.future');
    const origin = { source: 'training_home', profile };
    const offerSchedule = t('programs.list.presential.start.scheduleLines', { returnObjects: true }) as string[];
    const copy = `trainingFunnel.profiles.${profile}`;

    useEffect(() => {
        const previousTitle = document.title;
        document.title = t('trainingFunnel.pageTitle');
        return () => { document.title = previousTitle; };
    }, [t]);

    return (
        <div className="relative bg-background">
            <section id="cm-academy" aria-labelledby="cm-training-title"
                className="relative overflow-hidden pt-28 pb-16 sm:pt-32 scroll-mt-28">
                <div aria-hidden="true" className="absolute top-1/4 -left-24 w-[460px] h-[460px] rounded-full bg-violet-600/10 blur-[110px] pointer-events-none" />
                <div aria-hidden="true" className="absolute bottom-1/4 -right-24 w-[460px] h-[460px] rounded-full bg-cyan-500/10 blur-[110px] pointer-events-none" />
                <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    <div className="flex flex-col gap-5 lg:col-span-7">
                        <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                            {dateLabel}
                        </p>

                        <div role="group" aria-label={t('trainingFunnel.chooseProfile')} className="flex flex-wrap gap-2">
                            {trainingProfiles.map(key => (
                                <button key={key} type="button" aria-pressed={profile === key} aria-controls="cm-training-copy"
                                    onClick={() => setProfile(key)}
                                    className={`min-h-11 rounded-xl border px-4 py-2 font-body text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${
                                        profile === key ? 'border-violet-500/60 bg-violet-500/10 text-foreground' : 'border-border bg-card text-muted-foreground hover:text-foreground'
                                    }`}>
                                    {t(`cmTraining.paths.${key}.label`)}
                                </button>
                            ))}
                        </div>

                        <div id="cm-training-copy" aria-live="polite" className="space-y-4">
                            <h1 id="cm-training-title" className="font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl lg:text-[3.4rem]">
                                {t('trainingFunnel.heroTitle')}{' '}
                                <span className="italic bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                                    {t(`${copy}.headline`)}
                                </span>
                            </h1>
                            <p className="max-w-xl font-body text-base leading-relaxed text-muted-foreground sm:text-lg">
                                {t(`${copy}.description`)}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                            <Link to="/preselection" state={origin}
                                onClick={() => trackJourney('training_cta_click', { placement: 'hero', profile, version: 'guided' })}
                                className={applicationButton}>
                                {t('journeys.training.apply')}
                                <ArrowRight size={18} aria-hidden="true" />
                            </Link>
                            <a href="#cm-modules" className={textLink}>{t('cmTraining.viewProgram')}</a>
                        </div>
                        <p className="font-body text-sm text-muted-foreground">{t('trainingFunnel.application.noPayment')}</p>
                    </div>

                    <div className="overflow-hidden rounded-3xl border border-border shadow-2xl lg:col-span-5">
                        <img src={Img.hero_cm_1} alt="" width={1024} height={1024} fetchPriority="high"
                            className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]" />
                    </div>
                </div>
            </section>

            <CurriculumTicker />

            <div className="relative mx-auto max-w-[1400px] space-y-14 px-4 pb-16 sm:px-6 lg:px-8">
                <section aria-labelledby="cm-practice-heading" className="rounded-3xl border border-violet-500/15 bg-card/60 p-6 sm:p-8">
                    <h2 id="cm-practice-heading" className="font-serif text-3xl text-foreground sm:text-4xl">{t('trainingFunnel.practice.title')}</h2>
                    <p className="mt-3 max-w-prose font-body leading-relaxed text-muted-foreground">{t(`${copy}.deliverable`)}</p>
                    <div className="mt-6 border-t border-border pt-5">
                        <h3 className="font-body font-semibold text-foreground">{t('trainingFunnel.practice.exerciseTitle')}</h3>
                        <p className="mt-2 max-w-prose font-body leading-relaxed text-muted-foreground">{t('trainingFunnel.practice.exercise')}</p>
                        <details className="mt-4" onToggle={event => {
                            if (!event.currentTarget.open || exerciseOpened.current) return;
                            exerciseOpened.current = true;
                            trackJourney('training_example_open', { profile, version: 'guided' });
                        }}>
                            <summary className="min-h-11 w-fit cursor-pointer rounded-sm font-body text-sm font-semibold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                                {t('trainingFunnel.practice.showAnswer')}
                            </summary>
                            <dl className="grid gap-4 rounded-2xl border border-border bg-background p-5 sm:grid-cols-3">
                                {(['goal', 'cta', 'metric'] as const).map(key => (
                                    <div key={key}>
                                        <dt className="font-body text-sm font-semibold text-foreground">{t(`trainingFunnel.practice.${key}.label`)}</dt>
                                        <dd className="mt-1 font-body text-sm leading-relaxed text-muted-foreground">{t(`trainingFunnel.practice.${key}.value`)}</dd>
                                    </div>
                                ))}
                            </dl>
                        </details>
                    </div>
                </section>

                <section id="cm-modules" aria-labelledby="cm-modules-heading" tabIndex={-1} className="scroll-mt-28">
                    <h2 id="cm-modules-heading" className="mb-6 font-serif text-3xl text-foreground sm:text-4xl">{t('trainingFunnel.program.title')}</h2>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {stages.map(({ key, icon: Icon }) => (
                            <article key={key} className="rounded-2xl border border-border bg-card p-6">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Icon size={23} aria-hidden="true" />
                                </div>
                                <h3 className="font-body font-semibold text-foreground">{t(`trainingFunnel.program.${key}.title`)}</h3>
                                <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{t(`trainingFunnel.program.${key}.output`)}</p>
                            </article>
                        ))}
                    </div>
                    <Link to="/growth/cm-curriculum" state={origin} className={`${textLink} mt-3`}>
                        {t('cmTraining.viewFullProgram')}
                        <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                </section>

                <section aria-labelledby="cm-offer-heading" className="rounded-3xl border border-border bg-card/60 p-6 sm:p-8">
                    <h2 id="cm-offer-heading" className="font-serif text-3xl text-foreground sm:text-4xl">{t('trainingFunnel.offer.title')}</h2>
                    <div className="mt-5 grid items-start gap-4 lg:grid-cols-2">
                        <div className="rounded-2xl border border-border bg-background p-5">
                            <p className="font-body text-sm font-semibold text-muted-foreground">{t('trainingFunnel.offer.inPerson')}</p>
                            <h3 className="mt-2 font-serif text-2xl text-foreground">{t('programs.list.presential.start.name')}</h3>
                            <p className="mt-2 font-body text-xl font-semibold text-foreground">{t('programs.list.presential.start.highlight')}</p>
                            <dl className="mt-4 space-y-2 font-body text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Clock size={16} aria-hidden="true" />
                                    <dt className="sr-only">{t('trainingFunnel.offer.durationLabel')}</dt>
                                    <dd>{t('trainingFunnel.offer.startDuration')}</dd>
                                </div>
                                <div className="flex items-start gap-2">
                                    <CalendarDays size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
                                    <dt className="sr-only">{t('trainingFunnel.offer.scheduleLabel')}</dt>
                                    <dd>
                                        {offerSchedule.map(line => <span key={line} className="block">{line}</span>)}
                                    </dd>
                                </div>
                            </dl>
                        </div>
                        <div className="space-y-3 font-body text-sm leading-relaxed text-muted-foreground">
                            <p>{t('trainingFunnel.offer.conditions')}</p>
                            <p>{t('trainingFunnel.offer.followUp')}</p>
                            <details>
                                <summary className="min-h-11 w-fit cursor-pointer rounded-sm font-semibold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                                    {t('trainingFunnel.offer.alternatives')}
                                </summary>
                                <dl className="space-y-3 rounded-2xl border border-border bg-background p-4">
                                    {(['presential', 'online'] as const).map(format => (
                                        <div key={format}>
                                            <dt className="font-semibold text-foreground">{t(`programs.list.${format}.boost.name`)}</dt>
                                            <dd>{t(`programs.list.${format}.boost.highlight`)} · {t('trainingFunnel.offer.boostDuration')}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <Link to="/growth/cm-programs" state={origin} className={textLink}>
                                    {t('cmTraining.discoverFormulas')} <ArrowRight size={15} aria-hidden="true" />
                                </Link>
                            </details>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="cm-faq-heading">
                    <h2 id="cm-faq-heading" className="mb-6 font-serif text-3xl text-foreground sm:text-4xl">{t('trainingFunnel.faq.title')}</h2>
                    <div className="divide-y divide-border rounded-2xl border border-border bg-card px-5 sm:px-6">
                        {faq.map(key => (
                            <details key={key} className="py-3">
                                <summary className="min-h-11 w-fit cursor-pointer rounded-sm py-2 font-body font-semibold text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                                    {t(`trainingFunnel.faq.${key}.question`)}
                                </summary>
                                <p className="pb-2 font-body text-sm leading-relaxed text-muted-foreground">{t(`trainingFunnel.faq.${key}.answer`)}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="cm-apply-heading" className="rounded-3xl border border-violet-500/15 bg-card/60 p-6 sm:p-8">
                    <p className="mb-2 font-body text-sm font-semibold text-muted-foreground">{dateLabel}</p>
                    <h2 id="cm-apply-heading" className="font-serif text-3xl text-foreground sm:text-4xl">{t('trainingFunnel.application.title')}</h2>
                    <p className="mt-3 max-w-prose font-body leading-relaxed text-muted-foreground">{t('trainingFunnel.application.nextSteps')}</p>
                    <Link to="/preselection" state={origin}
                        onClick={() => trackJourney('training_cta_click', { placement: 'close', profile, version: 'guided' })}
                        className={`${applicationButton} mt-5`}>
                        {t('journeys.training.apply')} <CheckCircle size={17} aria-hidden="true" />
                    </Link>
                </section>
            </div>
        </div>
    );
}
