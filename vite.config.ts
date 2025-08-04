import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'  

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'remoteApp',
      filename: 'remoteEntry.js',
      exposes: {
        './services': './src/services.ts',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  server: {
    port: 5050,
  },
})
