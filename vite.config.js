import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' ensures assets load properly both on user sites (username.github.io)
// and project sites (username.github.io/repo-name/)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
