import { useEffect, useState } from 'react';

// Market-appropriate monthly income by country — psychologically significant locally,
// not a direct currency conversion of €300. Used to display relevant income targets.
export const MARKET_INCOME: Record<string, { amount: number; code: string; locale: string }> = {
    // High cost-of-living markets
    US: { amount: 600,     code: 'USD', locale: 'en-US' },
    CA: { amount: 600,     code: 'CAD', locale: 'fr-CA' },
    GB: { amount: 400,     code: 'GBP', locale: 'en-GB' },
    AU: { amount: 600,     code: 'AUD', locale: 'en-AU' },
    NZ: { amount: 550,     code: 'NZD', locale: 'en-NZ' },
    CH: { amount: 500,     code: 'CHF', locale: 'fr-CH' },
    // Maghreb
    MA: { amount: 3500,    code: 'MAD', locale: 'fr-MA' },
    TN: { amount: 950,     code: 'TND', locale: 'fr-TN' },
    DZ: { amount: 40000,   code: 'DZD', locale: 'fr-DZ' },
    // Sub-Saharan francophone Africa — realistic beginner income
    SN: { amount: 200000,  code: 'XOF', locale: 'fr-SN' },
    CI: { amount: 200000,  code: 'XOF', locale: 'fr-CI' },
    CM: { amount: 200000,  code: 'XAF', locale: 'fr-CM' },
    BJ: { amount: 200000,  code: 'XOF', locale: 'fr-BJ' },
    BF: { amount: 200000,  code: 'XOF', locale: 'fr-BF' },
    ML: { amount: 200000,  code: 'XOF', locale: 'fr-ML' },
    NE: { amount: 200000,  code: 'XOF', locale: 'fr-NE' },
    TG: { amount: 200000,  code: 'XOF', locale: 'fr-TG' },
    GA: { amount: 200000,  code: 'XAF', locale: 'fr-GA' },
    CG: { amount: 200000,  code: 'XAF', locale: 'fr-CG' },
    // Indian Ocean
    MU: { amount: 15000,   code: 'MUR', locale: 'fr-MU' },
    MG: { amount: 1500000, code: 'MGA', locale: 'fr-MG' },
    // Caribbean
    HT: { amount: 50000,   code: 'HTG', locale: 'fr-HT' },
};

const DEFAULT_EUR = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

export function useCurrency(): { market: string; zero: string } {
    const [info, setInfo] = useState({
        market: DEFAULT_EUR.format(300),
        zero:   DEFAULT_EUR.format(0),
    });

    useEffect(() => {
        fetch('https://api.country.is/')
            .then(r => r.json())
            .then(({ country }: { country: string }) => {
                const cfg = MARKET_INCOME[country];
                if (!cfg) return;
                const fmt = new Intl.NumberFormat(cfg.locale, { style: 'currency', currency: cfg.code, maximumFractionDigits: 0 });
                setInfo({ market: fmt.format(cfg.amount), zero: fmt.format(0) });
            })
            .catch(() => {});
    }, []);

    return info;
}
