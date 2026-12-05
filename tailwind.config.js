/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1360px",
      },
    },
    extend: {
      fontFamily: {
        // Body: DM Sans (lecture, UI)
        sans: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        // Display: Playfair Display (titres éditoriaux — harmonisé avec /growth)
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        // Alias serif pour compat avec les classes font-serif existantes dans /growth
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        // Alias body pour compat avec font-body existant dans /growth
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        success: "hsl(var(--success))",
        warning: "hsl(var(--warning))",

        // === Nouvelle palette resserrée ===
        brand: {
          ink: '#0A0B0F',       // noir profond — dark mode base
          paper: '#F7F6F3',     // off-white chaud — light mode base
          primary: '#09A9E3',   // bleu CM (conservé)
          accent: '#50BC74',    // vert CM (conservé, usage parcimonieux)
          signal: '#FF8C42',    // orange CM — CTA uniquement
        },
        surface: {
          1: 'hsl(var(--surface-1))',
          2: 'hsl(var(--surface-2))',
          3: 'hsl(var(--surface-3))',
        },

        // CM Academy brand colors (conservés pour compat Academy)
        cm: {
          blue: "#09A9E3",
          green: "#50BC74",
          orange: "#FF8C42",
          deep: "#0B3C5D",
          "light-green": "#A8E6CF",
          gray: "#2B2B2B",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      spacing: {
        'section-sm': '4rem',    // 64px
        'section': '7rem',       // 112px
        'section-lg': '10rem',   // 160px
      },
      maxWidth: {
        'container': '1360px',
        'prose-md': '68ch',
      },
      borderRadius: {
        // Scale unique pour tout le design system
        'sm': '0.5rem',    // 8px
        'md': '0.75rem',   // 12px
        'lg': '1.25rem',   // 20px — défaut cards
        'xl': '1.75rem',   // 28px — grands blocs
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
