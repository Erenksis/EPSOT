import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Crucial for GitHub Pages to find assets correctly
  define: {
    // Prevents "process is not defined" error in browser
    'process.env': {} 
  }
});