import { defineConfig } from 'vite';

// Vite's own default drops older iPads and phones.
export default defineConfig({
  build: { target: ['es2020', 'chrome87', 'edge88', 'firefox78', 'safari14'] },
});
