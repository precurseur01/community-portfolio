import { useTranslation } from 'react-i18next';
import Img from '../constants/img';

// ─── Strategic partners ──────────────────────────────────────────────────────
const partners = [
  {
    src:      Img.partnerIfpit,
    alt:      'IFPIT',
    roleKey:  'ecosystem.partners.ifpit.role',
    accent:   'text-blue-400',
  },
  {
    src:      Img.partnerPixiris,
    alt:      'Pixiris',
    roleKey:  'ecosystem.partners.pixiris.role',
    accent:   'text-teal-400',
  },
  {
    src:      Img.partnerFreetech,
    alt:      'FreeTech',
    roleKey:  'ecosystem.partners.freetech.role',
    accent:   'text-emerald-400',
  },
];

// ─── Platform pills ──────────────────────────────────────────────────────────
const platformsRow1 = [
  { name: 'Instagram', dot: '#E1306C' },
  { name: 'Facebook',  dot: '#1877F2' },
  { name: 'TikTok',    dot: '#69C9D0' },
  { name: 'LinkedIn',  dot: '#0A66C2' },
  { name: 'YouTube',   dot: '#FF0000' },
  { name: 'WhatsApp',  dot: '#25D366' },
  { name: 'Canva',     dot: '#00C4CC' },
  { name: 'Meta Ads',  dot: '#0668E1' },
  { name: 'Hootsuite', dot: '#ED1A2D' },
  { name: 'Buffer',    dot: '#168EEA' },
];

const platformsRow2 = [
  { name: 'Reels',       dot: '#833AB4' },
  { name: 'Stories',     dot: '#FD1D1D' },
  { name: 'Google Ads',  dot: '#4285F4' },
  { name: 'Analytics',   dot: '#E37400' },
  { name: 'ChatGPT',     dot: '#10A37F' },
  { name: 'Notion',      dot: '#8B8B8B' },
  { name: 'Figma',       dot: '#F24E1E' },
  { name: 'CapCut',      dot: '#1D2227' },
  { name: 'Mailchimp',   dot: '#FFE01B' },
  { name: 'Shopify',     dot: '#95BF47' },
];

const track1 = [...platformsRow1, ...platformsRow1, ...platformsRow1];
const track2 = [...platformsRow2, ...platformsRow2, ...platformsRow2];

export default function PartnersMarquee() {
  const { t } = useTranslation();

  return (
    <section className="relative py-14 overflow-hidden border-y border-border/40 bg-background/70 backdrop-blur-sm">
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-16 rounded-full bg-violet-500/5 blur-[70px]"
      />

      {/* ── Trust Rail ──────────────────────────────────────────────────── */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 mb-10">

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-4 mb-7">
          <div className="flex-1 max-w-[80px] h-px bg-gradient-to-r from-transparent to-border/50" />
          <span className="text-[11px] font-body font-semibold uppercase tracking-[0.25em] text-muted-foreground/50 whitespace-nowrap">
            {t('ecosystem.partnersLabel')}
          </span>
          <div className="flex-1 max-w-[80px] h-px bg-gradient-to-l from-transparent to-border/50" />
        </div>

        {/* Single rail card — 3 columns with dividers */}
        <div className="bg-card/40 backdrop-blur-sm border border-border/40 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border/40">
            {partners.map((p) => (
              <div
                key={p.alt}
                className="flex sm:flex-col items-center gap-5 sm:gap-4 px-8 py-6 sm:py-8 sm:items-center sm:text-center"
              >
                {/* Logo */}
                <div className="flex items-center justify-center sm:justify-center h-12 sm:h-14 w-auto flex-shrink-0">
                  <img
                    src={p.src}
                    alt={p.alt}
                    className="max-h-full w-auto max-w-[120px] sm:max-w-[140px] object-contain opacity-70 hover:opacity-95 transition-opacity duration-300"
                    loading="lazy"
                  />
                </div>

                {/* Name + role */}
                <div>
                  <p className="font-body text-sm font-semibold text-foreground leading-none mb-1.5">
                    {p.alt}
                  </p>
                  <p className={`font-body text-[11px] uppercase tracking-[0.14em] ${p.accent}`}>
                    {t(p.roleKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Platform strip label ─────────────────────────────────────────── */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-border/25" />
          <span className="font-body text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground/35 whitespace-nowrap">
            {t('ecosystem.platformsLabel')}
          </span>
          <div className="flex-1 h-px bg-border/25" />
        </div>
      </div>

      {/* ── Dual-track platform marquee ──────────────────────────────────── */}
      <div className="space-y-3 relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-28 z-10 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-28 z-10 bg-gradient-to-l from-background to-transparent" />

        {/* Row 1 — left → right */}
        <div className="flex gap-3 w-max animate-marquee">
          {track1.map((p, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex items-center gap-2 bg-card/50 backdrop-blur-sm border border-border/40 rounded-full px-4 py-2"
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: p.dot }}
              />
              <span className="font-body text-xs text-muted-foreground/70 whitespace-nowrap">
                {p.name}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2 — right → left */}
        <div className="flex gap-3 w-max animate-marquee-reverse">
          {track2.map((p, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex items-center gap-2 bg-card/50 backdrop-blur-sm border border-border/40 rounded-full px-4 py-2"
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: p.dot }}
              />
              <span className="font-body text-xs text-muted-foreground/70 whitespace-nowrap">
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
