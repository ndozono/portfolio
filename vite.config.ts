/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// See src/features/decisions for the reasoning behind these choices.
export default defineConfig({
  plugins: [react()],
  // Relative base so the built site works from any path — root domain or a
  // GitHub Pages project subpath (…/portfolio/) — with no extra config.
  base: './',
  build: {
    // Route-level code splitting is handled by React.lazy; this keeps the
    // long-lived vendor code in its own cache-friendly chunk.
    rollupOptions: {
      output: {
        // Keep long-lived vendor code in its own cache-friendly chunk so app
        // changes don't bust the React entry.
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
            return 'react-vendor'
          }
          return undefined
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
})
