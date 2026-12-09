import { ArrowLeft, ArrowRight, CheckCircle, Send } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { trainingOrigin, upcomingTrainingDate, type TrainingProfile } from '../../data/trainingFunnel';
import { trackJourney } from '../../lib/journeyAnalytics';

const draftKey = 'community_training_application_v2';
const objectives = ['emploi', 'freelance', 'business', 'competences', 'incertain'] as const;
const formats = ['presentiel', 'enligne', 'incertain'] as const;
const defaultObjective: Record<TrainingProfile, (typeof objectives)[number]> = {
    reconversion: 'emploi',
    freelance: 'freelance',
    activite: 'competences',
};

const emptyFields = { objective: '', format: '', name: '', whatsapp: '', email: '' };
type Fields = typeof emptyFields;
type Draft = { fields: Fields; step: 1 | 2; started: boolean; completed: (1 | 2)[] };

function readDraft(profile?: TrainingProfile): Draft {
    const fields = { ...emptyFields, objective: profile ? defaultObjective[profile] : '' };
    try {
        const raw = sessionStorage.getItem(draftKey);
        if (raw) {
            const saved = JSON.parse(raw) as Partial<Draft> | null;
            for (const key of Object.keys(fields) as (keyof Fields)[]) {
                const value = saved?.fields?.[key];
                if (typeof value === 'string') fields[key] = value;
            }
            if (!objectives.some(value => value === fields.objective)) fields.objective = '';
            if (!formats.some(value => value === fields.format)) fields.format = '';
            return {
                fields,
                step: saved?.step === 2 && fields.objective && fields.format ? 2 : 1,
                started: saved?.started === true,
                completed: Array.isArray(saved?.completed) ? saved.completed.filter(step => step === 1 || step === 2) : [],
            };
        }
    } catch {
        // The form remains available when session storage is disabled.
    }
    return { fields, step: 1, started: false, completed: [] };
}

const inputClass = 'w-full rounded-2xl border border-input bg-background px-4 py-3 font-body text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';
const actionClass = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 font-body font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-60';

export default function TrainingPreselectionForm() {
    const { t, i18n } = useTranslation();
    const origin = trainingOrigin(useLocation().state);
    const [draft, setDraft] = useState(() => readDraft('profile' in origin ? origin.profile : undefined));
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [error, setError] = useState<'phone' | 'required' | null>(null);
    const { fields, step } = draft;
    const pending = useRef(false);
    const started = useRef(draft.started);
    const completed = useRef(new Set(draft.completed));
    const heading = useRef<HTMLHeadingElement>(null);
    const previousStep = useRef(step);
    const date = upcomingTrainingDate(i18n.resolvedLanguage ?? i18n.language);
    const analytics = { ...origin, version: 'guided' };

    useEffect(() => {
        if (status === 'success') return;
        try { sessionStorage.setItem(draftKey, JSON.stringify(draft)); } catch { /* Storage can be disabled. */ }
    }, [draft, status]);

    useEffect(() => {
        if (previousStep.current !== step || status === 'success') heading.current?.focus();
        previousStep.current = step;
    }, [step, status]);

    function markStarted() {
        if (started.current) return;
        started.current = true;
        setDraft(previous => ({ ...previous, started: true }));
        trackJourney('training_apply_start', analytics);
    }

    function completeStep(number: 1 | 2) {
        if (completed.current.has(number)) return;
        completed.current.add(number);
        setDraft(previous => ({ ...previous, completed: [...previous.completed, number] }));
        trackJourney('training_apply_step', { ...analytics, step: String(number) });
    }

    function updateField(key: keyof Fields, value: string) {
        markStarted();
        if (error) setError(null);
        if (status === 'error') setStatus('idle');
        setDraft(previous => ({ ...previous, fields: { ...previous.fields, [key]: value } }));
    }

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (pending.current || status === 'success') return;
        markStarted();
        setError(null);

        if (step === 1) {
            if (!fields.objective || !fields.format) {
                setError('required');
                return;
            }
            completeStep(1);
            setDraft(previous => ({ ...previous, step: 2 }));
            return;
        }

        const name = fields.name.trim();
        const whatsapp = fields.whatsapp.trim();
        if (!name || !whatsapp) {
            setError('required');
            return;
        }
        if (!/^\+?[\d\s().-]+$/.test(whatsapp) || !/^\d{7,15}$/.test(whatsapp.replace(/\D/g, ''))) {
            setError('phone');
            return;
        }

        completeStep(2);
        pending.current = true;
        setStatus('sending');

        try {
            const response = await fetch('https://formspree.io/f/xldnpebz', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    name,
                    whatsapp,
                    email: fields.email.trim(),
                    objective: fields.objective,
                    format: fields.format,
                    session: date ?? t('trainingFunnel.session.future'),
                    source: origin.source,
                    application_version: 'short',
                    _subject: 'Présélection formation – dossier court',
                }),
            });
            if (!response.ok) {
                setStatus('error');
                return;
            }

            setStatus('success');
            try { sessionStorage.removeItem(draftKey); } catch { /* Storage can be disabled. */ }
            trackJourney('training_application_submit', analytics);
        } catch {
            setStatus('error');
        } finally {
            pending.current = false;
        }
    }

    return (
        <main className="mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
            <div className="rounded-3xl border border-violet-500/20 bg-card/60 p-6 sm:p-8">
                <p className="font-body text-sm font-semibold text-muted-foreground">
                    {date ? t('trainingFunnel.session.announced', { date }) : t('trainingFunnel.session.future')}
                </p>
                <h1 className="mt-2 font-serif text-4xl text-foreground sm:text-5xl">
                    {t('trainingFunnel.form.title')}
                </h1>

                {status === 'success' ? (
                    <section role="status" className="mt-6 space-y-3">
                        <CheckCircle size={26} className="text-emerald-500" aria-hidden="true" />
                        <h2 ref={heading} tabIndex={-1} className="font-serif text-2xl text-foreground">
                            {t('trainingFunnel.form.received')}
                        </h2>
                        <p className="font-body leading-relaxed text-muted-foreground">{t('trainingFunnel.form.receivedNext')}</p>
                        <Link to="/" className="inline-flex min-h-11 items-center gap-2 font-body text-sm font-semibold text-primary underline underline-offset-4">
                            <ArrowLeft size={15} aria-hidden="true" /> {t('trainingFunnel.form.backHome')}
                        </Link>
                    </section>
                ) : (
                    <>
                        <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">
                            {t('trainingFunnel.application.noPayment')}
                        </p>
                        <form onSubmit={submit} className="mt-6 space-y-5">
                            <h2 ref={heading} tabIndex={-1} className="font-serif text-2xl text-foreground">
                                {t('trainingFunnel.form.step', { step, title: t(step === 1 ? 'trainingFunnel.form.project' : 'trainingFunnel.form.contact') })}
                            </h2>

                            <fieldset disabled={status === 'sending'} className="min-w-0 space-y-4">
                                {step === 1 ? (
                                    <>
                                        <div>
                                            <label htmlFor="training-objective" className="mb-2 block font-body text-sm font-semibold">{t('trainingFunnel.form.objective')}</label>
                                            <select id="training-objective" required value={fields.objective} onChange={event => updateField('objective', event.target.value)} className={inputClass}>
                                                <option value="">{t('trainingFunnel.form.choose')}</option>
                                                {objectives.map(value => <option key={value} value={value}>{t(`preselectionForm.objectiveOptions.${value}`)}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label htmlFor="training-format" className="mb-2 block font-body text-sm font-semibold">{t('trainingFunnel.form.format')}</label>
                                            <select id="training-format" required value={fields.format} onChange={event => updateField('format', event.target.value)} className={inputClass}>
                                                <option value="">{t('trainingFunnel.form.choose')}</option>
                                                {formats.map(value => <option key={value} value={value}>{t(value === 'incertain' ? 'trainingFunnel.form.notSure' : `preselectionForm.formatOptions.${value}`)}</option>)}
                                            </select>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div>
                                            <label htmlFor="training-name" className="mb-2 block font-body text-sm font-semibold">{t('preselectionForm.placeholders.name')}</label>
                                            <input id="training-name" autoComplete="name" required value={fields.name} onChange={event => updateField('name', event.target.value)} className={inputClass} />
                                        </div>
                                        <div>
                                            <label htmlFor="training-whatsapp" className="mb-2 block font-body text-sm font-semibold">{t('preselectionForm.placeholders.whatsapp')}</label>
                                            <input id="training-whatsapp" type="tel" autoComplete="tel" required aria-describedby="training-whatsapp-help" value={fields.whatsapp} onChange={event => updateField('whatsapp', event.target.value)} className={inputClass} />
                                            <p id="training-whatsapp-help" className="mt-1 text-sm text-muted-foreground">{t('trainingFunnel.form.phoneHint')}</p>
                                        </div>
                                        <div>
                                            <label htmlFor="training-email" className="mb-2 block font-body text-sm font-semibold">{t('trainingFunnel.form.optionalEmail')}</label>
                                            <input id="training-email" type="email" autoComplete="email" value={fields.email} onChange={event => updateField('email', event.target.value)} className={inputClass} />
                                        </div>
                                    </>
                                )}
                            </fieldset>

                            {error && <p role="alert" className="font-body text-sm text-destructive">{t(`trainingFunnel.form.errors.${error}`)}</p>}
                            {status === 'error' && <p role="alert" className="font-body text-sm text-destructive">{t('trainingFunnel.form.errors.send')}</p>}

                            <div className="flex flex-wrap items-center gap-3">
                                {step === 2 && (
                                    <button type="button" disabled={status === 'sending'} onClick={() => {
                                        setError(null);
                                        setStatus('idle');
                                        setDraft(previous => ({ ...previous, step: 1 }));
                                    }} className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-border bg-card px-5 py-3 font-body text-sm font-semibold">
                                        <ArrowLeft size={16} aria-hidden="true" /> {t('preselectionForm.previous')}
                                    </button>
                                )}
                                <button type="submit" disabled={status === 'sending'} className={actionClass}>
                                    {t(step === 1 ? 'trainingFunnel.form.continue' : status === 'sending' ? 'trainingFunnel.form.sending' : 'trainingFunnel.form.submit')}
                                    {step === 1 ? <ArrowRight size={16} aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
                                </button>
                            </div>
                            <Link to="/privacy-policy" className="inline-flex min-h-11 items-center font-body text-sm text-muted-foreground underline underline-offset-4">
                                {t('trainingFunnel.form.privacy')}
                            </Link>
                        </form>
                    </>
                )}
            </div>
        </main>
    );
}
