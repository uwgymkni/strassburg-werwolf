import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Build für eine einzige, vollständig offline lauffähige HTML-Datei.
// Alle Bilder werden als Data-URIs eingebettet (assetsInlineLimit hoch),
// JS und CSS inlined das Singlefile-Plugin. Kein Service Worker nötig,
// da die Datei lokal per file:// in Safari läuft.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: 'dist-single',
    assetsInlineLimit: 100 * 1024 * 1024,
    cssCodeSplit: false,
    chunkSizeWarningLimit: 100000,
  },
})
