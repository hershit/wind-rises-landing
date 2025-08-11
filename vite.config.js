import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/wind-rises-landing/', // must match repo name exactly
  plugins: [react()],
})

