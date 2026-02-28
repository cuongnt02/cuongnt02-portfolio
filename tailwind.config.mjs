/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        terminal: {
          bg:      '#0d0d0d',
          surface: '#111111',
          border:  '#1f1f1f',
          muted:   '#3a3a3a',
          dim:     '#6b6b6b',
          text:    '#c9c9c9',
          bright:  '#efefef',
          accent:  '#a8ff78',
        },
      },
    },
  },
  plugins: [],
};
