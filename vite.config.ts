import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react({ jsxRuntime: 'classic' })],
  build: {
    minify: true,
    lib: {
      entry: 'src/AIPromptPlugin.tsx',
      formats: ['es'],
      fileName: () => 'ai-prompt-plugin.js',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
});

