import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import.meta.env
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
