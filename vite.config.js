import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/YouTube-clone/', // 👈 Adjust the base path if needed
  server: {
    open: true, // 👈 This line makes it open automatically in browser
  },
})
