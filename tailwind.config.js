/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    primary: '#0B0E14',
                    secondary: '#151A23',
                    card: 'rgba(21, 26, 35, 0.7)',
                },
                accent: {
                    primary: '#00E5FF',
                    secondary: '#00FF94',
                    tertiary: '#7C3AED',
                },
                text: {
                    primary: '#F8FAFC',
                    secondary: '#94A3B8',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                fadeIn: 'fadeIn 0.5s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
}
