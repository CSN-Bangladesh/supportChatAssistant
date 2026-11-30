import { copyFileSync } from 'node:fs';
import { defineConfig } from 'vite';

// Build the widget as one self-contained IIFE file.
// The CSS is inlined into the JS bundle (imported with ?inline), so a host
// site only needs a single <script> tag. We also copy src/styles.css out as
// dist/widget.css, for hosts that prefer to load the stylesheet themselves.
export default defineConfig({
  build: {
    lib: {
      entry: 'src/widget.js',
      name: 'CSNAssistant',
      formats: ['iife'],
      fileName: () => 'widget.js',
    },
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true,
    rollupOptions: {
      output: {
        // One file: no hashed chunk names in the public bundle.
        assetFileNames: (assetInfo) => (assetInfo.name === 'style.css' ? 'widget.css' : assetInfo.name),
      },
    },
  },
  plugins: [
    {
      name: 'copy-widget-css',
      writeBundle() {
        copyFileSync('src/styles.css', 'dist/widget.css');
        // `vite preview` serves dist/ — without an index.html the root URL
        // 404s, so the demo page is also the landing page.
        copyFileSync('dist/demo.html', 'dist/index.html');
      },
    },
  ],
});
