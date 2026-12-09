import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, Lightbulb, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { trackJourney } from '../lib/journeyAnalytics';

type Step = 'q1' | 'q2' | 'results';

const PLATFORM_DOTS: Record<number, string[]> = {
    // Q1 options dot colors
    0: ['#1877F2'],            // Facebook — bleu
    1: ['#69C9D0', '#1D2227'], // TikTok — teal + dark
    2: ['#E1306C', '#25D366'], // Instagram + WhatsApp
    3: ['#25D366'],            // WhatsApp — vert
};

export default function TrainingScenario() {
    const { t } = useTranslation();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    const navigate = useNavigate();

    const [step, setStep]           = useState<Step>('q1');
    const [q1Answer, setQ1Answer]   = useState<number | null>(null);
    const [q2Answer, setQ2Answer]   = useState<number | null>(null);
    const [transitioning, setTrans] = useState(false);

    const q1Opts    = t('journeys.training.scenario.q1.options', { returnObjects: true }) as string[];
    const q2Opts    = t('journeys.training.scenario.q2.options', { returnObjects: true }) as string[];
    const q1Correct = Number(t('journeys.training.scenario.q1.correctIndex'));
    const q2Correct = Number(t('journeys.training.scenario.q2.correctIndex'));

    const score = step === 'results'
        ? (q1Answer === q1Correct ? 1 : 0) + (q2Answer === q2Correct ? 1 : 0)
        : 0;

    const handleQ1 = (i: number) => {
        if (q1Answer !== null || transitioning) return;
        setQ1Answer(i);
        setTrans(true);
        trackJourney('scenario_q1', { answer: i, correct: i === q1Correct });
        setTimeout(() => { setStep('q2'); setTrans(false); }, 650);
    };

    const handleQ2 = (i: number) => {
        if (q2Answer !== null) return;
        setQ2Answer(i);
        trackJourney('scenario_q2', { answer: i, correct: i === q2Correct });
        setTimeout(() => setStep('results'), 450);
    };

    const scoreKey = `s${score}` as 's0' | 's1' | 's2';
    const progressStep = step === 'q1' ? 1 : step === 'q2' ? 2 : 2;

    return (
        <section ref={ref} className="relative py-20 md:py-28 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-amber-500/4 blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-violet-600/4 blur-[100px]" />
            </div>

            <div className="max-w-[700px] mx-auto px-4 sm:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    {/* Eyebrow */}
                    <div className="flex items-center justify-center gap-3 mb-7">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                        <span className="text-xs font-body font-semibold text-amber-400 uppercase tracking-[0.2em]">
                            {t('journeys.training.scenario.eyebrow')}
                        </span>
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                    </div>

                    {/* Card */}
                    <div className="rounded-3xl border border-border/50 bg-card/60 backdrop-blur-sm overflow-hidden">

                        {/* Progress bar */}
                        <div className="flex gap-1.5 px-7 pt-6">
                            {[1, 2].map((n) => (
                                <div key={n} className="flex-1 h-1 rounded-full bg-border/40 overflow-hidden">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"
                                        initial={{ width: '0%' }}
                                        animate={{ width: progressStep >= n ? '100%' : '0%' }}
                                        transition={{ duration: 0.4, ease: 'easeOut', delay: progressStep === n ? 0.1 : 0 }}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Step content */}
                        <AnimatePresence mode="wait">

                            {/* ── Q1 ── */}
                            {step === 'q1' && (
                                <motion.div
                                    key="q1"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -30 }}
                                    transition={{ duration: 0.3 }}
                                    className="px-7 pt-5 pb-7"
                                >
                                    <QuestionBlock
                                        tag={t('journeys.training.scenario.q1.tag')}
                                        intro={t('journeys.training.scenario.q1.intro')}
                                        situation={t('journeys.training.scenario.q1.situation')}
                                        question={t('journeys.training.scenario.q1.question')}
                                        options={q1Opts}
                                        selected={q1Answer}
                                        correctIndex={null}
                                        onSelect={handleQ1}
                                        disabled={transitioning}
                                        showDots
                                        dotMap={PLATFORM_DOTS}
                                    />
                                    {q1Answer !== null && (
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="mt-4 text-center font-body text-xs text-muted-foreground/60"
                                        >
                                            {t('journeys.training.scenario.step', { current: '2' })} →
                                        </motion.p>
                                    )}
                                </motion.div>
                            )}

                            {/* ── Q2 ── */}
                            {step === 'q2' && (
                                <motion.div
                                    key="q2"
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -30 }}
                                    transition={{ duration: 0.3 }}
                                    className="px-7 pt-5 pb-7"
                                >
                                    <QuestionBlock
                                        tag={t('journeys.training.scenario.q2.tag')}
                                        intro={t('journeys.training.scenario.q2.intro')}
                                        situation={t('journeys.training.scenario.q2.situation')}
                                        question={t('journeys.training.scenario.q2.question')}
                                        options={q2Opts}
                                        selected={q2Answer}
                                        correctIndex={null}
                                        onSelect={handleQ2}
                                        disabled={q2Answer !== null}
                                        showDots={false}
                                    />
                                </motion.div>
                            )}

                            {/* ── Results ── */}
                            {step === 'results' && (
                                <motion.div
                                    key="results"
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="px-7 pt-5 pb-7"
                                >
                                    {/* Score */}
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="flex flex-col">
                                            <span className="font-body text-xs font-semibold text-muted-foreground/50 uppercase tracking-widest mb-0.5">
                                                {t('journeys.training.scenario.results.title')}
                                            </span>
                                            <div className="flex items-baseline gap-1">
                                                <motion.span
                                                    className={`font-serif text-5xl italic font-bold leading-none ${
                                                        score === 2 ? 'text-emerald-400' :
                                                        score === 1 ? 'text-amber-400' : 'text-rose-400'
                                                    }`}
                                                    initial={{ opacity: 0, scale: 0.5 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ duration: 0.4, delay: 0.1, type: 'spring', stiffness: 200 }}
                                                >
                                                    {score}
                                                </motion.span>
                                                <span className="font-body text-xl text-muted-foreground/40 font-light">/2</span>
                                            </div>
                                        </div>
                                        <div className="flex-1 pl-4 border-l border-border/40">
                                            <p className={`font-body text-sm font-bold mb-1 ${
                                                score === 2 ? 'text-emerald-400' :
                                                score === 1 ? 'text-amber-400' : 'text-rose-400'
                                            }`}>
                                                {t(`journeys.training.scenario.results.${scoreKey}.label`)}
                                            </p>
                                            <p className="font-body text-xs text-muted-foreground leading-relaxed">
                                                {t(`journeys.training.scenario.results.${scoreKey}.text`)}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Answer review */}
                                    <div className="flex flex-col gap-2 mb-6">
                                        {[
                                            { label: t('journeys.training.scenario.q1.tag'), answer: q1Answer, correct: q1Correct, opts: q1Opts, expl: t('journeys.training.scenario.q1.explanation') },
                                            { label: t('journeys.training.scenario.q2.tag'), answer: q2Answer, correct: q2Correct, opts: q2Opts, expl: t('journeys.training.scenario.q2.explanation') },
                                        ].map((row, i) => {
                                            const isOk = row.answer === row.correct;
                                            return (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, y: 8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.2 + i * 0.12 }}
                                                    className={`rounded-2xl border p-4 ${isOk ? 'border-emerald-500/25 bg-emerald-500/6' : 'border-rose-500/25 bg-rose-500/6'}`}
                                                >
                                                    <div className="flex items-start gap-3 mb-2">
                                                        {isOk
                                                            ? <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                                                            : <XCircle size={15} className="text-rose-400 flex-shrink-0 mt-0.5" />
                                                        }
                                                        <div>
                                                            <span className="font-body text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">
                                                                {row.label}
                                                            </span>
                                                            <p className={`font-body text-xs font-semibold mt-0.5 ${isOk ? 'text-emerald-300' : 'text-rose-300'}`}>
                                                                {row.opts[row.answer ?? 0]}
                                                            </p>
                                                            {!isOk && (
                                                                <p className="font-body text-xs text-muted-foreground/60 mt-0.5">
                                                                    → {row.opts[row.correct]}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <p className="font-body text-xs text-muted-foreground/70 leading-relaxed pl-6">
                                                        {row.expl}
                                                    </p>
                                                </motion.div>
                                            );
                                        })}
                                    </div>

                                    {/* CTA */}
                                    <motion.button
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                        onClick={() => {
                                            trackJourney('training_cta_click', { placement: 'scenario_result', score });
                                            navigate('/preselection', { state: { source: 'training_scenario' } });
                                        }}
                                        className="group w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-body font-bold text-sm text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
                                        style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4, #10B981)' }}
                                    >
                                        {t(`journeys.training.scenario.results.${scoreKey}.cta`)}
                                        <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
                                    </motion.button>
                                </motion.div>
                            )}

                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

/* ── Sub-component: question block ─────────────────────────────────────────── */
interface QuestionBlockProps {
    tag: string;
    intro: string;
    situation: string;
    question: string;
    options: string[];
    selected: number | null;
    correctIndex: number | null;
    onSelect: (i: number) => void;
    disabled: boolean;
    showDots?: boolean;
    dotMap?: Record<number, string[]>;
}

function QuestionBlock({ tag, intro, situation, question, options, selected, onSelect, disabled, showDots, dotMap }: QuestionBlockProps) {
    return (
        <div>
            {/* Tag + Intro */}
            <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/12 border border-amber-500/20">
                    <Lightbulb size={11} className="text-amber-400" />
                    <span className="font-body text-[10px] font-semibold uppercase tracking-[0.15em] text-amber-400">{tag}</span>
                </span>
            </div>

            {/* Intro */}
            <p className="font-serif text-lg text-foreground leading-snug mb-2">{intro}</p>

            {/* Situation */}
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5 pl-3 border-l-2 border-amber-500/30">
                {situation}
            </p>

            {/* Question */}
            <p className="font-body text-sm font-semibold text-foreground mb-3">{question}</p>

            {/* Options */}
            <div className="flex flex-col gap-2">
                {options.map((opt, i) => {
                    const isSelected = selected === i;
                    return (
                        <button
                            key={i}
                            onClick={() => onSelect(i)}
                            disabled={disabled}
                            className={`
                                group w-full text-left px-4 py-3 rounded-xl border font-body text-sm
                                transition-all duration-200 cursor-pointer
                                ${disabled && !isSelected ? 'opacity-40 cursor-default' : ''}
                                ${isSelected
                                    ? 'border-amber-500/60 bg-amber-500/12'
                                    : 'border-border/40 bg-secondary/20 hover:border-amber-500/30 hover:bg-amber-500/6'
                                }
                            `}
                        >
                            <div className="flex items-center gap-3">
                                <span className={`
                                    w-6 h-6 rounded-full border flex items-center justify-center
                                    text-[11px] font-bold flex-shrink-0 transition-colors duration-200
                                    ${isSelected
                                        ? 'border-amber-500 text-amber-400 bg-amber-500/15'
                                        : 'border-border/60 text-muted-foreground/50 group-hover:border-amber-500/40 group-hover:text-amber-400/70'
                                    }
                                `}>
                                    {String.fromCharCode(65 + i)}
                                </span>

                                <span className={`flex-1 leading-snug transition-colors duration-200 ${
                                    isSelected ? 'text-foreground font-medium' : 'text-foreground/75'
                                }`}>
                                    {opt}
                                </span>

                                {/* Platform dots for Q1 */}
                                {showDots && dotMap?.[i] && (
                                    <div className="flex gap-1 flex-shrink-0">
                                        {dotMap[i].map((color, di) => (
                                            <span key={di} className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                                        ))}
                                    </div>
                                )}

                                {isSelected && (
                                    <ChevronRight size={14} className="text-amber-400 flex-shrink-0 ml-auto" />
                                )}
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
