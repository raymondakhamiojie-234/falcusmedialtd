import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { prerenderMeta } from './scripts/prerender-meta.mjs'

// Writes dist/<route>/index.html with each route's own title, description and canonical
// after every build, so it runs whatever build command the host uses.
const routeHeads = () => ({
  name: 'falcus-route-heads',
  apply: 'build',
  closeBundle() { prerenderMeta('dist') },
})

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    routeHeads(),
  ],
})
