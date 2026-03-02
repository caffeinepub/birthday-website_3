import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['index.html', 'src/**/*.{js,ts,jsx,tsx,html,css}'],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px'
            }
        },
        extend: {
            colors: {
                border: 'oklch(var(--border))',
                input: 'oklch(var(--input))',
                ring: 'oklch(var(--ring) / <alpha-value>)',
                background: 'oklch(var(--background))',
                foreground: 'oklch(var(--foreground))',
                primary: {
                    DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
                    foreground: 'oklch(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
                    foreground: 'oklch(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
                    foreground: 'oklch(var(--destructive-foreground))'
                },
                muted: {
                    DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
                    foreground: 'oklch(var(--muted-foreground) / <alpha-value>)'
                },
                accent: {
                    DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
                    foreground: 'oklch(var(--accent-foreground))'
                },
                popover: {
                    DEFAULT: 'oklch(var(--popover))',
                    foreground: 'oklch(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'oklch(var(--card))',
                    foreground: 'oklch(var(--card-foreground))'
                },
                chart: {
                    1: 'oklch(var(--chart-1))',
                    2: 'oklch(var(--chart-2))',
                    3: 'oklch(var(--chart-3))',
                    4: 'oklch(var(--chart-4))',
                    5: 'oklch(var(--chart-5))'
                },
                sidebar: {
                    DEFAULT: 'oklch(var(--sidebar))',
                    foreground: 'oklch(var(--sidebar-foreground))',
                    primary: 'oklch(var(--sidebar-primary))',
                    'primary-foreground': 'oklch(var(--sidebar-primary-foreground))',
                    accent: 'oklch(var(--sidebar-accent))',
                    'accent-foreground': 'oklch(var(--sidebar-accent-foreground))',
                    border: 'oklch(var(--sidebar-border))',
                    ring: 'oklch(var(--sidebar-ring))'
                },
                // Grayscale color scales
                deepRed: {
                    DEFAULT: 'oklch(15% 0 0)',
                    50: 'oklch(95% 0 0)',
                    100: 'oklch(90% 0 0)',
                    200: 'oklch(80% 0 0)',
                    300: 'oklch(70% 0 0)',
                    400: 'oklch(60% 0 0)',
                    500: 'oklch(50% 0 0)',
                    600: 'oklch(40% 0 0)',
                    700: 'oklch(30% 0 0)',
                    800: 'oklch(20% 0 0)',
                    900: 'oklch(15% 0 0)',
                    950: 'oklch(10% 0 0)'
                },
                maroon: {
                    DEFAULT: 'oklch(5% 0 0)',
                    50: 'oklch(95% 0 0)',
                    100: 'oklch(90% 0 0)',
                    200: 'oklch(80% 0 0)',
                    300: 'oklch(70% 0 0)',
                    400: 'oklch(60% 0 0)',
                    500: 'oklch(50% 0 0)',
                    600: 'oklch(40% 0 0)',
                    700: 'oklch(30% 0 0)',
                    800: 'oklch(20% 0 0)',
                    900: 'oklch(10% 0 0)',
                    950: 'oklch(5% 0 0)'
                },
                wine: {
                    DEFAULT: 'oklch(10% 0 0)',
                    50: 'oklch(95% 0 0)',
                    100: 'oklch(90% 0 0)',
                    200: 'oklch(80% 0 0)',
                    300: 'oklch(70% 0 0)',
                    400: 'oklch(60% 0 0)',
                    500: 'oklch(50% 0 0)',
                    600: 'oklch(40% 0 0)',
                    700: 'oklch(30% 0 0)',
                    800: 'oklch(20% 0 0)',
                    900: 'oklch(15% 0 0)',
                    950: 'oklch(10% 0 0)'
                },
                burgundy: {
                    DEFAULT: 'oklch(0% 0 0)',
                    50: 'oklch(95% 0 0)',
                    100: 'oklch(90% 0 0)',
                    200: 'oklch(80% 0 0)',
                    300: 'oklch(70% 0 0)',
                    400: 'oklch(60% 0 0)',
                    500: 'oklch(50% 0 0)',
                    600: 'oklch(40% 0 0)',
                    700: 'oklch(30% 0 0)',
                    800: 'oklch(20% 0 0)',
                    900: 'oklch(10% 0 0)',
                    950: 'oklch(0% 0 0)'
                },
                gold: {
                    DEFAULT: 'oklch(95% 0 0)',
                    50: 'oklch(98% 0 0)',
                    100: 'oklch(95% 0 0)',
                    200: 'oklch(90% 0 0)',
                    300: 'oklch(85% 0 0)',
                    400: 'oklch(80% 0 0)',
                    500: 'oklch(75% 0 0)',
                    600: 'oklch(70% 0 0)',
                    700: 'oklch(65% 0 0)',
                    800: 'oklch(60% 0 0)',
                    900: 'oklch(55% 0 0)',
                    950: 'oklch(50% 0 0)'
                },
                champagne: {
                    DEFAULT: 'oklch(90% 0 0)',
                    50: 'oklch(98% 0 0)',
                    100: 'oklch(95% 0 0)',
                    200: 'oklch(90% 0 0)',
                    300: 'oklch(85% 0 0)',
                    400: 'oklch(80% 0 0)',
                    500: 'oklch(75% 0 0)',
                    600: 'oklch(70% 0 0)',
                    700: 'oklch(65% 0 0)',
                    800: 'oklch(60% 0 0)',
                    900: 'oklch(55% 0 0)',
                    950: 'oklch(50% 0 0)'
                },
                ivory: {
                    DEFAULT: 'oklch(95% 0 0)',
                    50: 'oklch(98% 0 0)',
                    100: 'oklch(95% 0 0)',
                    200: 'oklch(90% 0 0)',
                    300: 'oklch(85% 0 0)',
                    400: 'oklch(80% 0 0)',
                    500: 'oklch(75% 0 0)',
                    600: 'oklch(70% 0 0)',
                    700: 'oklch(65% 0 0)',
                    800: 'oklch(60% 0 0)',
                    900: 'oklch(55% 0 0)',
                    950: 'oklch(50% 0 0)'
                }
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            boxShadow: {
                xs: '0 1px 2px 0 rgba(0,0,0,0.05)',
                luxury: '0 20px 60px rgba(0, 0, 0, 0.8), 0 10px 30px rgba(255, 255, 255, 0.1)'
            },
            fontFamily: {
                serif: ['Playfair Display', 'Bodoni Moda', 'serif'],
                sans: ['Cormorant Garamond', 'serif'],
                handwriting: ['Dancing Script', 'Great Vibes', 'cursive']
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out'
            }
        }
    },
    plugins: [typography, containerQueries, animate]
};
