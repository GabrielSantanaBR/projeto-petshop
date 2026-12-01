import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Caminhos relativos acompanham o nome do repositório no GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
