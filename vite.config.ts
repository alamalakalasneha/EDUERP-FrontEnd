import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: [
      { find: /^(@radix-ui\/[^@]+)@[\d.]+$/, replacement: '$1' },
      { find: /^(vaul)@[\d.]+$/, replacement: '$1' },
      { find: /^(sonner)@[\d.]+$/, replacement: '$1' },
      { find: /^(recharts)@[\d.]+$/, replacement: '$1' },
      { find: /^(react-resizable-panels)@[\d.]+$/, replacement: '$1' },
      { find: /^(react-hook-form)@[\d.]+$/, replacement: '$1' },
      { find: /^(react-day-picker)@[\d.]+$/, replacement: '$1' },
      { find: /^(next-themes)@[\d.]+$/, replacement: '$1' },
      { find: /^(lucide-react)@[\d.]+$/, replacement: '$1' },
      { find: /^(input-otp)@[\d.]+$/, replacement: '$1' },
      { find: /^(embla-carousel-react)@[\d.]+$/, replacement: '$1' },
      { find: /^(cmdk)@[\d.]+$/, replacement: '$1' },
      { find: /^(class-variance-authority)@[\d.]+$/, replacement: '$1' },
      { find: '@', replacement: path.resolve(__dirname, './src') },
    ],
  },
  build: {
    target: 'esnext',
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
});
