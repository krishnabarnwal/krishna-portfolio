import type { Config } from 'tailwindcss'
export default {
  content: ['./src/**/*.{tsx,ts}'],
  theme: { extend: { colors: { ink:'var(--ink)', accent:'var(--accent)', muted:'var(--muted)' } } }
} satisfies Config
