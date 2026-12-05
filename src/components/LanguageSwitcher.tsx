import React from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = React.useState(false);

    const languages = [
        { code: 'fr', name: 'Français', flag: '🇫🇷' },
        { code: 'en', name: 'English', flag: '🇺🇸' },
    ];

    const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

    const handleLanguageChange = (languageCode: string) => {
        i18n.changeLanguage(languageCode);
        setIsOpen(false);
    };

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;
            if (!target.closest('.language-switcher')) {
                setIsOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    return (
        <div className="relative language-switcher">
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Changer de langue"
                className="flex items-center gap-1.5 h-9 pl-2.5 pr-2 rounded-full border border-border hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-200 cursor-pointer group"
                title="Changer de langue / Change language"
            >
                <span className="text-base leading-none">{currentLanguage.flag}</span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground/80 group-hover:text-foreground transition-colors">
                    {currentLanguage.code}
                </span>
                <ChevronDown
                    size={12}
                    className={`text-muted-foreground transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.96 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full right-0 mt-3 min-w-[180px] z-50"
                    >
                        <div className="relative bg-card/95 backdrop-blur-2xl border border-violet-500/20 rounded-2xl shadow-2xl shadow-violet-500/10 overflow-hidden">
                            <div className="h-0.5 w-full bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500" />
                            <div className="p-1.5">
                                {languages.map((language) => {
                                    const active = i18n.language === language.code;
                                    return (
                                        <button
                                            key={language.code}
                                            onClick={() => handleLanguageChange(language.code)}
                                            className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-colors duration-150 cursor-pointer ${
                                                active
                                                    ? 'bg-violet-500/10 text-foreground'
                                                    : 'text-foreground/70 hover:bg-violet-500/5 hover:text-foreground'
                                            }`}
                                        >
                                            <span className="text-lg leading-none">{language.flag}</span>
                                            <span className="font-body text-sm font-medium flex-1">{language.name}</span>
                                            {active && (
                                                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500">
                                                    <Check size={11} className="text-white" strokeWidth={3} />
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LanguageSwitcher;
