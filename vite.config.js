import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from './prerender.js'

const define = { __BUILD_YEAR__: new Date().getFullYear() }

// https://vitejs.dev/config/
export default defineConfig({
  define,
  plugins: [react(), prerender(define)],
})
