import type { Config } from 'tailwindcss'

// ─────────────────────────────────────────────────────────────
//  CNS App — Tailwind Design System
//  Inspirado em: Stripe (precisão, sombras, tipografia) +
//                Asana  (cores vibrantes, warmth, badges)
// ─────────────────────────────────────────────────────────────

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    // ── Breakpoints ──────────────────────────────────────────
    screens: {
      xs:   '475px',
      sm:   '640px',
      md:   '768px',
      lg:   '1024px',
      xl:   '1280px',
      '2xl':'1440px',
      '3xl':'1600px',
    },

    extend: {
      // ── Paleta de Cores ───────────────────────────────────
      colors: {
        // Brand Primary — Navy (identidade CNS, elevada)
        navy: {
          50:  '#f0f4ff',
          100: '#e0eaff',
          200: '#c2d3ff',
          300: '#93b4fd',
          400: '#6089fb',
          500: '#3d65f8',
          600: '#2344ed',
          700: '#1a3068',  // cor original da marca
          800: '#172c5e',
          900: '#0f244f',  // navy-dark original
          950: '#091529',
        },

        // Brand Accent — Green (CNS verde, elevado)
        brand: {
          50:  '#edfdf4',
          100: '#d3f8e6',
          200: '#aaf0ce',
          300: '#72e3af',
          400: '#3dcf8e',
          500: '#2dbf7e',  // verde original
          600: '#22a568',  // green-dk original
          700: '#188050',
          800: '#17653f',
          900: '#145434',
          950: '#052e1c',
        },

        // Indigo — Stripe purple (premium, features, destaques)
        indigo: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#635bff',  // Stripe signature
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },

        // Coral — Asana accent (atenção, highlights, energia)
        coral: {
          50:  '#fff5f2',
          100: '#ffe8e0',
          200: '#ffd0c0',
          300: '#ffad96',
          400: '#ff7f60',
          500: '#f06a6a',  // Asana coral
          600: '#e84f4f',
          700: '#c93535',
          800: '#a72e2e',
          900: '#8a2c2c',
          950: '#4c1313',
        },

        // Amber — alertas, warnings (Asana-style)
        amber: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },

        // Sky — informações, links (Stripe-like)
        sky: {
          50:  '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },

        // Purple — métricas, relatórios
        purple: {
          50:  '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
          950: '#3b0764',
        },

        // ── Neutros (escala Stripe — precisão cirúrgica) ──
        neutral: {
          0:   '#ffffff',
          25:  '#fafafa',
          50:  '#f7f8f9',
          100: '#f0f2f5',
          150: '#eaecf0',
          200: '#d9dde6',
          300: '#b8bfcc',
          400: '#8c95a6',
          500: '#667085',
          600: '#475467',
          700: '#344054',
          800: '#1d2939',
          900: '#101828',
          950: '#0d1117',
        },
      },

      // ── Tipografia ────────────────────────────────────────
      fontFamily: {
        sans:    ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'monospace'],
      },

      fontSize: {
        // Escala compacta e precisa (Stripe usa fontes pequenas, limpas)
        'xs':   ['11px', { lineHeight: '16px', letterSpacing: '0.025em' }],
        'sm':   ['12px', { lineHeight: '18px', letterSpacing: '0.01em' }],
        'base': ['14px', { lineHeight: '20px' }],
        'md':   ['15px', { lineHeight: '22px' }],
        'lg':   ['16px', { lineHeight: '24px' }],
        'xl':   ['18px', { lineHeight: '28px' }],
        '2xl':  ['20px', { lineHeight: '30px' }],
        '3xl':  ['24px', { lineHeight: '32px', letterSpacing: '-0.01em' }],
        '4xl':  ['28px', { lineHeight: '36px', letterSpacing: '-0.02em' }],
        '5xl':  ['32px', { lineHeight: '40px', letterSpacing: '-0.02em' }],
        '6xl':  ['40px', { lineHeight: '48px', letterSpacing: '-0.03em' }],
        '7xl':  ['48px', { lineHeight: '56px', letterSpacing: '-0.03em' }],
      },

      // ── Espaçamento (grid de 4px — Stripe) ───────────────
      spacing: {
        '0.5':  '2px',
        '1':    '4px',
        '1.5':  '6px',
        '2':    '8px',
        '2.5':  '10px',
        '3':    '12px',
        '3.5':  '14px',
        '4':    '16px',
        '4.5':  '18px',
        '5':    '20px',
        '6':    '24px',
        '7':    '28px',
        '8':    '32px',
        '9':    '36px',
        '10':   '40px',
        '11':   '44px',
        '12':   '48px',
        '14':   '56px',
        '16':   '64px',
        '18':   '72px',
        '20':   '80px',
        '24':   '96px',
        '28':   '112px',
        '32':   '128px',
        '36':   '144px',
        '40':   '160px',
        '48':   '192px',
        '56':   '224px',
        '64':   '256px',
        // Layout constants
        'sidebar': '252px',
        'header':  '60px',
      },

      // ── Border Radius ─────────────────────────────────────
      borderRadius: {
        'none': '0',
        'xs':   '2px',
        'sm':   '4px',
        DEFAULT:'6px',    // inputs, tags
        'md':   '8px',    // botões
        'lg':   '12px',   // cards
        'xl':   '16px',   // modais pequenos
        '2xl':  '20px',   // cards hero
        '3xl':  '24px',   // painéis grandes
        'full': '9999px', // pills, badges
      },

      // ── Sombras (Stripe — multicamadas sutis) ─────────────
      boxShadow: {
        'xs':    '0 1px 2px 0 rgba(16,24,40,0.05)',
        'sm':    '0 1px 3px 0 rgba(16,24,40,0.10), 0 1px 2px -1px rgba(16,24,40,0.10)',
        DEFAULT: '0 4px 6px -1px rgba(16,24,40,0.08), 0 2px 4px -2px rgba(16,24,40,0.06)',
        'md':    '0 4px 8px -2px rgba(16,24,40,0.10), 0 2px 4px -2px rgba(16,24,40,0.06)',
        'lg':    '0 12px 16px -4px rgba(16,24,40,0.08), 0 4px 6px -2px rgba(16,24,40,0.03)',
        'xl':    '0 20px 24px -4px rgba(16,24,40,0.08), 0 8px 8px -4px rgba(16,24,40,0.03)',
        '2xl':   '0 24px 48px -12px rgba(16,24,40,0.18)',
        'inner': 'inset 0 2px 4px 0 rgba(16,24,40,0.06)',
        // Brand shadows
        'navy':   '0 4px 14px -2px rgba(26,48,104,0.25)',
        'green':  '0 4px 14px -2px rgba(45,191,126,0.30)',
        'indigo': '0 4px 14px -2px rgba(99,91,255,0.28)',
        'coral':  '0 4px 14px -2px rgba(240,106,106,0.28)',
        // Focus ring
        'focus-navy':   '0 0 0 3px rgba(26,48,104,0.20)',
        'focus-brand':  '0 0 0 3px rgba(45,191,126,0.25)',
        'focus-indigo': '0 0 0 3px rgba(99,91,255,0.25)',
        'none': 'none',
      },

      // ── Gradientes ────────────────────────────────────────
      backgroundImage: {
        // Sólidos com gradiente sutil (Stripe-style)
        'gradient-navy':    'linear-gradient(135deg, #1a3068 0%, #2a4a9a 100%)',
        'gradient-brand':   'linear-gradient(135deg, #2dbf7e 0%, #22a568 100%)',
        'gradient-indigo':  'linear-gradient(135deg, #635bff 0%, #4338ca 100%)',
        'gradient-coral':   'linear-gradient(135deg, #f06a6a 0%, #e84f4f 100%)',
        'gradient-amber':   'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        // Surfaces
        'gradient-surface': 'linear-gradient(180deg, #ffffff 0%, #f7f8f9 100%)',
        'gradient-card':    'linear-gradient(145deg, #ffffff 0%, #f7f8f9 100%)',
        // Hero (Stripe-style mesh)
        'gradient-hero':    'linear-gradient(135deg, #0f244f 0%, #1a3068 50%, #2344ed 100%)',
        'gradient-hero-sm': 'linear-gradient(135deg, #1a3068 0%, #2344ed 100%)',
        // Mesh radial (Stripe background effect)
        'mesh-blue':   'radial-gradient(at 20% 20%, rgba(99,91,255,0.12) 0px, transparent 50%), radial-gradient(at 80% 80%, rgba(26,48,104,0.08) 0px, transparent 50%)',
        'mesh-green':  'radial-gradient(at 30% 70%, rgba(45,191,126,0.10) 0px, transparent 50%), radial-gradient(at 70% 30%, rgba(14,165,233,0.08) 0px, transparent 50%)',
        'mesh-brand':  'radial-gradient(at 20% 20%, rgba(99,91,255,0.12) 0px, transparent 50%), radial-gradient(at 80% 80%, rgba(45,191,126,0.10) 0px, transparent 50%)',
      },

      // ── Animações ─────────────────────────────────────────
      // Keys sem prefixo 'ease-': o Tailwind já gera utilitários `ease-<key>`
      // (ex.: `ease-smooth`). Com o prefixo viraria `ease-ease-smooth`.
      transitionTimingFunction: {
        spring:    'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        smooth:    'cubic-bezier(0.4, 0, 0.2, 1)',
        'in-back': 'cubic-bezier(0.36, 0, 0.66, -0.56)',
        'out-back':'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      transitionDuration: {
        '75':  '75ms',
        '100': '100ms',
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
        '500': '500ms',
      },

      animation: {
        'fade-up':     'fadeUp 0.30s cubic-bezier(0.4,0,0.2,1)',
        'fade-in':     'fadeIn 0.20s ease-out',
        'fade-out':    'fadeOut 0.15s ease-in',
        'slide-in-r':  'slideInRight 0.25s cubic-bezier(0.4,0,0.2,1)',
        'slide-in-l':  'slideInLeft 0.25s cubic-bezier(0.4,0,0.2,1)',
        'slide-up':    'slideUp 0.30s cubic-bezier(0.4,0,0.2,1)',
        'slide-down':  'slideDown 0.25s cubic-bezier(0.4,0,0.2,1)',
        'scale-in':    'scaleIn 0.20s cubic-bezier(0.34,1.56,0.64,1)',
        'scale-out':   'scaleOut 0.15s cubic-bezier(0.4,0,1,1)',
        'pulse-soft':  'pulseSoft 2s cubic-bezier(0.4,0,0.6,1) infinite',
        'spin-slow':   'spin 2s linear infinite',
        'bounce-soft': 'bounceSoft 1s ease infinite',
        'shimmer':     'shimmer 1.5s infinite',
      },

      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        fadeOut: {
          from: { opacity: '1' },
          to:   { opacity: '0' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(16px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-16px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.94)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
        scaleOut: {
          from: { opacity: '1', transform: 'scale(1)' },
          to:   { opacity: '0', transform: 'scale(0.94)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.55' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-4px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },

      // ── Larguras layout ───────────────────────────────────
      maxWidth: {
        'xs':    '320px',
        'sm':    '480px',
        'md':    '640px',
        'lg':    '768px',
        'xl':    '1024px',
        '2xl':   '1280px',
        '3xl':   '1440px',
        'prose': '65ch',
        'page':  '1280px',
      },

      // ── Z-index layers ────────────────────────────────────
      zIndex: {
        'base':    '0',
        'raised':  '10',
        'dropdown':'100',
        'sticky':  '200',
        'overlay': '300',
        'modal':   '400',
        'toast':   '500',
        'tooltip': '600',
      },
    },
  },
  plugins: [],
}

export default config
