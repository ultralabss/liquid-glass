import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const here = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// The playground imports the package straight from the repo source (../../src), so it always shows the current code.
// React is pinned to this app's copy so the library source and the app share one instance.
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@ultralabs/glass': here('../../src/index.ts'),
      'react': here('./node_modules/react'),
      'react-dom': here('./node_modules/react-dom'),
    },
    dedupe: ['react', 'react-dom'],
  },
  server: { fs: { allow: [here('../..')] } },
  build: { target: 'es2022', chunkSizeWarningLimit: 1500 },
});
