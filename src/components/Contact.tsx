import { Mail, Linkedin, Send, Facebook, Github, Phone, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { trackJourney } from '../lib/journeyAnalytics';

export default function Contact({ agency = false }: { agency?: boolean }) {
    const { t } = useTranslation();

    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const pending = useRef(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (pending.current || status === 'success') return;

        pending.current = true;
        setStatus('sending');

        try {
            const res = await fetch('https://formspree.io/f/xldnpebz', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    ...(agency ? { source: 'community_agence' } : {}),
                    _subject: agency ? '[Agence] Nouvelle demande de projet' : `Nouveau message de ${formData.name}`,
                }),
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                if (agency) trackJourney('agency_lead_submit', { source: 'community_agence' });
                else setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                if (!agency) setTimeout(() => setStatus('idle'), 4000);
            }
        } catch {
            setStatus('error');
            if (!agency) setTimeout(() => setStatus('idle'), 4000);
        } finally {
            pending.current = false;
        }
    };

    const socialLinks = [
        { icon: Linkedin, url: "https://linkedin.com/in/yndris-douanla-060968273", label: 'LinkedIn', key: 'LinkedIn', color: 'hover:text-blue-500' },
        { icon: Facebook, url: 'https://www.facebook.com/share/1C6Lz8aFes/?mibextid=wwXIfr', label: 'Facebook', key: 'Facebook', color: 'hover:text-blue-500' },
        { icon: Github, url: 'https://github.com/precurseur01', label: 'Github', key: 'Github', color: 'hover:text-foreground' },
        { icon: Mail, url: 'mailto:contact@freedry.dev', label: 'Email', key: 'Email', color: 'hover:text-primary' },
    ];

    const isDisabled = status === 'sending' || status === 'success';

    return (
        <section id="contact" tabIndex={-1} className="py-24 relative overflow-hidden scroll-mt-24">
            {/* Ambient blobs Playbook */}
            <div className="absolute top-1/4 -left-24 w-[420px] h-[420px] rounded-full bg-violet-600/10 blur-[110px] pointer-events-none" />
            <div className="absolute bottom-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-cyan-500/10 blur-[110px] pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent pointer-events-none" />

            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    {/* Eyebrow violet */}
                    <div className="inline-flex items-center justify-center gap-3 mb-6">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                        <span className="text-xs font-body font-semibold text-violet-400 uppercase tracking-[0.2em]">
                            Contact
                        </span>
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
                    </div>

                    <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6 text-foreground">
                        {t(agency ? 'journeys.agency.contactPrefix' : 'contact.titlePrefix')}{' '}
                        <span className="italic bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
                            {t(agency ? 'journeys.agency.contactAccent' : 'contact.titleGradient')}
                        </span>
                        {!agency && '?'}
                    </h2>
                    <p className="font-body text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t(agency ? 'journeys.agency.contactDescription' : 'contact.description')}
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 mx-auto rounded-full mt-6" />
                </div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

                    {/* ── Colonne gauche ── */}
                    <div className="space-y-8">
                        <div className="relative bg-card/70 backdrop-blur-sm border border-violet-500/20 rounded-3xl p-8 shadow-sm">
                            {/* Gradient top bar */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500 opacity-70 rounded-t-3xl" />

                            <h3 className="font-serif text-2xl sm:text-3xl mb-6 text-foreground">{t('contact.connect.title')}</h3>

                            {/* Email */}
                            <div className="space-y-4 mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-violet-500/20">
                                        <Mail size={22} className="text-white" />
                                    </div>
                                    <div>
                                        <div className="font-body text-xs text-muted-foreground font-medium uppercase tracking-[0.15em]">{t('contact.connect.emailLabel')}</div>
                                        <div className="font-body text-foreground font-semibold mt-0.5">{t('contact.connect.emailValue')}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Téléphone */}
                            <a href="tel:+237670616710" className="flex items-center gap-4 mb-6 group cursor-pointer">
                                <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-teal-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                                    <Phone size={22} className="text-white" />
                                </div>
                                <div>
                                    <div className="font-body text-xs text-muted-foreground font-medium uppercase tracking-[0.15em]">{t('contact.connect.phone')}</div>
                                    <div className="font-body text-foreground font-semibold mt-0.5">+237 670616710</div>
                                </div>
                            </a>

                            {/* Réseaux sociaux */}
                            <div className="pt-5 border-t border-border">
                                <h4 className="font-body text-sm font-semibold text-foreground mb-4">{t('contact.connect.followTitle')}</h4>
                                <div className="flex gap-3">
                                    {socialLinks.map((social, index) => {
                                        const Icon = social.icon;
                                        return (
                                            <a
                                                key={index}
                                                href={social.url}
                                                className={`w-11 h-11 bg-card border border-violet-500/15 hover:border-violet-500/40 hover:bg-violet-500/5 rounded-2xl flex items-center justify-center text-muted-foreground transition-all duration-200 ${social.color} hover:-translate-y-0.5 cursor-pointer`}
                                                aria-label={t(`contact.connect.socialLinks.${social.key}`)}
                                            >
                                                <Icon size={18} />
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Pourquoi nous */}
                            <div className="mt-6 p-5 bg-violet-500/5 rounded-2xl border border-violet-500/15">
                                <h4 className="font-body font-semibold mb-3 text-violet-400 text-sm uppercase tracking-[0.12em]">{t('contact.whyWorkWithMe.title')}</h4>
                                <ul className="space-y-2 font-body text-sm text-muted-foreground">
                                    {Object.values(t('contact.whyWorkWithMe.features', { returnObjects: true })).map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5">
                                            <div className="w-1.5 h-1.5 bg-gradient-to-br from-violet-400 to-cyan-400 rounded-full mt-2 flex-shrink-0" />
                                            <span>{feature as string}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* ── Colonne droite — Formulaire ── */}
                    <div>
                        <form
                            onSubmit={handleSubmit}
                            className="relative bg-card/70 backdrop-blur-sm border border-cyan-500/20 rounded-3xl p-8 space-y-5 shadow-sm"
                        >
                            {/* Gradient top bar */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-emerald-500 to-violet-500 opacity-70 rounded-t-3xl" />
                            {/* Nom */}
                            <div>
                                <label htmlFor="contact-name" className="block font-body text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-[0.12em]">
                                    {t('contact.form.nameLabel')}
                                </label>
                                <input
                                    type="text"
                                    id="contact-name"
                                    name="name"
                                    required
                                    disabled={isDisabled}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder={t('contact.form.namePlaceholder')}
                                    className="w-full px-4 py-3 bg-background border border-input rounded-2xl font-body text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="contact-email" className="block font-body text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-[0.12em]">
                                    {t('contact.form.emailLabel')}
                                </label>
                                <input
                                    type="email"
                                    id="contact-email"
                                    name="email"
                                    required
                                    disabled={isDisabled}
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder={t('contact.form.emailPlaceholder')}
                                    className="w-full px-4 py-3 bg-background border border-input rounded-2xl font-body text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label htmlFor="contact-message" className="block font-body text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-[0.12em]">
                                    {t('contact.form.messageLabel')}
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    required
                                    rows={5}
                                    disabled={isDisabled}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder={t(agency ? 'journeys.agency.contactPlaceholder' : 'contact.form.messagePlaceholder')}
                                    className="w-full px-4 py-3 bg-background border border-input rounded-2xl font-body text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                                />
                            </div>

                            {/* Bouton */}
                            <button
                                type="submit"
                                disabled={isDisabled}
                                className="w-full px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-body font-semibold text-sm hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none cursor-pointer"
                            >
                                {status === 'sending' && (
                                    <>
                                        <Loader size={18} className="animate-spin" />
                                        {t('journeys.form.sending')}
                                    </>
                                )}
                                {status === 'success' && (
                                    <>
                                        <CheckCircle size={18} />
                                        {t('journeys.form.sent')}
                                    </>
                                )}
                                {status === 'error' && (
                                    <>
                                        <AlertCircle size={18} />
                                        {t('journeys.form.retry')}
                                    </>
                                )}
                                {status === 'idle' && (
                                    <>
                                        {t('contact.form.submitButton.default')}
                                        <Send size={18} />
                                    </>
                                )}
                            </button>

                            {/* Feedback messages */}
                            {status === 'success' && (
                                <div role="status" className="flex items-start gap-3 p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-emerald-600 text-sm">
                                    <CheckCircle size={17} className="flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-semibold mb-0.5">{t('journeys.form.success')}</p>
                                        <p className="text-emerald-600/70 text-xs">{t('journeys.form.next')}</p>
                                    </div>
                                </div>
                            )}
                            {status === 'error' && (
                                <div role="alert" className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/25 rounded-xl text-red-600 text-sm">
                                    <AlertCircle size={17} className="flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-semibold mb-0.5">{t('journeys.form.error')}</p>
                                        <p className="text-red-600/70 text-xs">{t('journeys.form.help')}</p>
                                    </div>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
