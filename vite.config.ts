import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    base: '/',
    define: {
      // Correctly map the VITE_API_KEY from Vercel environment variables to process.env.API_KEY
      // Using `env` object ensures we catch system variables set in Vercel UI
      'process.env.API_KEY': JSON.stringify(env.VITE_API_KEY || process.env.VITE_API_KEY)
    },
    build: {
      outDir: 'dist',
      sourcemap: false
    }
  }
})