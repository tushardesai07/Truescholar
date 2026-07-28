import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Warn only when a single chunk exceeds 600 kB (after code splitting this won't trigger)
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        // Group stable vendor libraries into their own cached chunk
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // React runtime & DOM — tiny, loads first
            if (id.includes('react-dom') || id.includes('react/')) {
              return 'vendor-react';
            }
            // Everything else from node_modules
            return 'vendor';
          }
        },
      },
    },
  },
})
