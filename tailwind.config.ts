import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: 'var(--accent)',
        bg: 'var(--bg)',
        txt: 'var(--text)',
        border: '#E8E8E8',
        muted: '#888888',
        placeholder: '#F0F0EE',
        pill: '#F5F5F3',
        staff: {
          bg: '#0F0F0F',
          card: '#1A1A1A',
          border: '#2A2A2A',
        },
      },
      borderRadius: {
        card: '8px',
      },
    },
  },
  plugins: [],
}

export default config
