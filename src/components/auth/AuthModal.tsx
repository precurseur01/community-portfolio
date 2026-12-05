import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, Rocket, CheckCircle, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useAuthModal } from '../../context/AuthModalContext';
import Img from '../../constants/img';

type AuthView = 'login' | 'signup' | 'reset';

interface AuthModalProps {
  isOpen: boolean;
  initialView?: 'login' | 'signup';
  onClose: () => void;
}

interface InputFieldProps {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  icon: React.ReactNode;
  rightElement?: React.ReactNode;
  disabled?: boolean;
}

function InputField({ id, label, type, placeholder, value, onChange, icon, rightElement, disabled }: InputFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-foreground pl-0.5">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
          {icon}
        </div>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className="
            w-full pl-11 pr-12 py-3
            bg-background
            border border-input
            rounded-xl
            text-foreground
            placeholder:text-muted-foreground
            text-sm
            focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary
            transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AuthModal({ isOpen, initialView = 'login', onClose }: AuthModalProps) {
  const { t } = useTranslation();
  const { signIn, signUp, signInWithGoogle, resetPassword } = useAuth();
  const { redirectTo } = useAuthModal();
  const navigate = useNavigate();

  const [view, setView] = useState<AuthView>(initialView);
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setView(initialView);
      setEmail('');
      setFullName('');
      setPassword('');
      setFeedback(null);
      setShowPassword(false);
    }
  }, [isOpen, initialView]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    if (view === 'login') {
      const { error } = await signIn(email, password);
      if (error) {
        setFeedback({ type: 'error', message: t('auth.errors.invalidCredentials') });
      } else {
        onClose();
        if (redirectTo) navigate(redirectTo, { replace: true });
      }
    } else if (view === 'signup') {
      const { error } = await signUp(email, password, fullName);
      if (error) {
        setFeedback({ type: 'error', message: error.message });
      } else {
        setFeedback({ type: 'success', message: t('auth.success.accountCreated') });
      }
    } else {
      const { error } = await resetPassword(email);
      if (error) {
        setFeedback({ type: 'error', message: error.message });
      } else {
        setFeedback({ type: 'success', message: t('auth.success.resetLinkSent') });
      }
    }

    setLoading(false);
  };

  const switchView = (v: AuthView) => {
    setView(v);
    setFeedback(null);
    setPassword('');
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setFeedback(null);
    const { error } = await signInWithGoogle(redirectTo || undefined);
    if (error) {
      setFeedback({ type: 'error', message: t('auth.errors.googleUnavailable') });
      setGoogleLoading(false);
    }
  };

  const titles: Record<AuthView, string> = {
    login: t('auth.titles.login'),
    signup: t('auth.titles.signup'),
    reset: t('auth.titles.reset'),
  };

  const subtitles: Record<AuthView, string> = {
    login: t('auth.subtitles.login'),
    signup: t('auth.subtitles.signup'),
    reset: t('auth.subtitles.reset'),
  };

  const ctaLabels: Record<AuthView, string> = {
    login: t('auth.cta.login'),
    signup: t('auth.cta.signup'),
    reset: t('auth.cta.reset'),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Overlay ── */}
          <motion.div
            ref={overlayRef}
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
          />

          {/* ── Modal ── */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[201] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto w-full max-w-[900px] flex flex-col md:flex-row overflow-hidden rounded-2xl border border-border shadow-2xl bg-card"
              onClick={(e) => e.stopPropagation()}
            >

              {/* ── Colonne gauche : toujours sombre (décoration) ── */}
              <div
                className="hidden md:flex md:w-5/12 relative flex-col justify-end p-10 overflow-hidden"
                style={{ background: 'linear-gradient(135deg, hsl(220,30%,10%) 0%, hsl(220,25%,7%) 100%)' }}
              >
                <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/15 rounded-full blur-[80px]" />
                <div className="absolute bottom-0 right-0 w-48 h-48 bg-emerald-500/15 rounded-full blur-[60px]" />

                <div className="relative z-10 space-y-5">
                  <img src={Img.logo} alt="Free Digital Solutions" className="max-h-[100px] w-auto" />

                  <h2 className="text-2xl font-bold text-white leading-tight">
                    {t('auth.brand.headingPrefix')}{' '}
                    <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                      {t('auth.brand.headingHighlight')}
                    </span>
                  </h2>

                  <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                    {t('auth.brand.desc')}
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    {[
                      { value: '+300', label: t('auth.brand.stats.clients') },
                      { value: '98%', label: t('auth.brand.stats.satisfaction') },
                      { value: '5×', label: t('auth.brand.stats.roi') },
                      { value: '24h', label: t('auth.brand.stats.support') },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-white/8 border border-white/10 rounded-xl p-3">
                        <div className="text-lg font-bold text-white">{stat.value}</div>
                        <div className="text-xs text-white/50">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Colonne droite : formulaire adaptatif ── */}
              <div className="flex-1 flex flex-col p-7 md:p-9 bg-card">

                {/* En-tête */}
                <div className="flex items-start justify-between mb-7">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
                      <Rocket size={20} className="text-white" />
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-foreground leading-tight">{titles[view]}</h1>
                      <p className="text-sm text-muted-foreground mt-0.5">{subtitles[view]}</p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-secondary hover:bg-muted border border-border text-muted-foreground hover:text-foreground transition-all duration-200 cursor-pointer flex-shrink-0 ml-3"
                    aria-label={t('auth.close')}
                  >
                    <X size={17} />
                  </button>
                </div>

                {/* Tabs Login / Signup */}
                {view !== 'reset' && (
                  <div className="flex p-1 bg-muted rounded-xl border border-border mb-5">
                    {(['login', 'signup'] as const).map((v) => (
                      <button
                        key={v}
                        onClick={() => switchView(v)}
                        className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
                          view === v
                            ? 'bg-card text-foreground shadow-sm border border-border'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {v === 'login' ? t('auth.tabs.login') : t('auth.tabs.signup')}
                      </button>
                    ))}
                  </div>
                )}

                {/* Google OAuth */}
                {view !== 'reset' && (
                  <>
                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      disabled={loading || googleLoading}
                      className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-background border border-border text-foreground font-semibold text-sm hover:bg-secondary transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {googleLoading ? (
                        <span className="w-[18px] h-[18px] border-2 border-foreground/20 border-t-foreground rounded-full animate-spin" />
                      ) : (
                        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                      )}
                      {googleLoading ? t('auth.connectingGoogle') || 'Connexion à Google…' : t('auth.continueWithGoogle')}
                    </button>

                    <div className="flex items-center gap-3 my-5">
                      <div className="flex-1 h-px bg-border" />
                      <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-semibold">{t('auth.or')}</span>
                      <div className="flex-1 h-px bg-border" />
                    </div>
                  </>
                )}

                {/* Retour (reset) */}
                {view === 'reset' && (
                  <button
                    onClick={() => switchView('login')}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors self-start group cursor-pointer"
                  >
                    <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
                    {t('auth.backToLogin')}
                  </button>
                )}

                {/* Formulaire .... */}
                <form onSubmit={handleSubmit} className="space-y-4 flex-1">
                  <InputField
                    id="auth-email"
                    label={t('auth.labels.email')}
                    type="email"
                    placeholder={t('auth.placeholders.email')}
                    value={email}
                    onChange={setEmail}
                    icon={<Mail size={17} />}
                    disabled={loading}
                  />

                  {view === 'signup' && (
                    <InputField
                      id="auth-name"
                      label={t('auth.labels.fullName')}
                      type="text"
                      placeholder={t('auth.placeholders.fullName')}
                      value={fullName}
                      onChange={setFullName}
                      icon={<Rocket size={17} />}
                      disabled={loading}
                    />
                  )}

                  {view !== 'reset' && (
                    <InputField
                      id="auth-password"
                      label={t('auth.labels.password')}
                      type={showPassword ? 'text' : 'password'}
                      placeholder={t('auth.placeholders.password')}
                      value={password}
                      onChange={setPassword}
                      icon={<Lock size={17} />}
                      disabled={loading}
                      rightElement={
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer p-1"
                          tabIndex={-1}
                          aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
                        >
                          {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                      }
                    />
                  )}

                  {/* Mot de passe oublié */}
                  {view === 'login' && (
                    <div className="flex justify-end -mt-1">
                      <button
                        type="button"
                        onClick={() => switchView('reset')}
                        className="text-xs text-primary hover:text-primary/80 hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        {t('auth.forgotPassword')}
                      </button>
                    </div>
                  )}

                  {/* Feedback */}
                  <AnimatePresence>
                    {feedback && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm border ${
                          feedback.type === 'success'
                            ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-600'
                            : 'bg-red-500/10 border-red-500/25 text-red-600'
                        }`}
                      >
                        {feedback.type === 'success'
                          ? <CheckCircle size={16} className="flex-shrink-0 mt-0.5" />
                          : <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                        }
                        <span>{feedback.message}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* CTA */}
                  <button
                    type="submit"
                    disabled={loading || googleLoading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-semibold text-sm shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 cursor-pointer"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        {ctaLabels[view]}
                        <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </form>

                {/* Bas du modal */}
                <div className="mt-6 pt-5 border-t border-border text-center">
                  {view === 'login' && (
                    <p className="text-sm text-muted-foreground">
                      {t('auth.noAccount')}{' '}
                      <button
                        onClick={() => switchView('signup')}
                        className="text-primary hover:text-primary/80 font-semibold hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        {t('auth.createAccount')}
                      </button>
                    </p>
                  )}
                  {view === 'signup' && (
                    <p className="text-sm text-muted-foreground">
                      {t('auth.hasAccount')}{' '}
                      <button
                        onClick={() => switchView('login')}
                        className="text-primary hover:text-primary/80 font-semibold hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        {t('auth.signIn')}
                      </button>
                    </p>
                  )}
                  {view === 'reset' && (
                    <p className="text-xs text-muted-foreground">
                      {t('auth.spamCheck')}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
