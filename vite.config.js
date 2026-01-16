import { defineConfig } from 'vite'
 import react from '@vitejs/plugin-react' 
import tailwindcss from '@tailwindcss/vite' 
export default defineConfig({ plugins: [react(),tailwindcss()], })

// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'

// export default defineConfig({
//   plugins: [
//     react(),
//     tailwindcss()
//   ],
//   server: {
//     host: 'pera360.punjab.gov.pk', // or '0.0.0.0' if you want external access
//     port: 5174
//   }
// })
