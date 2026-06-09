import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
// Relative base, damit die App auch aus einem Unterordner / offline funktioniert.
export default defineConfig({
    base: './',
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
            manifest: {
                name: 'Straßburg-Werwolf',
                short_name: 'Werwolf',
                description: 'Digitale Rollenverteilung für Straßburg-Werwolf',
                theme_color: '#1f6f43',
                background_color: '#0f1c14',
                display: 'standalone',
                orientation: 'portrait',
                start_url: './',
                icons: [
                    { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
                    { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
                    { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
                ],
            },
            workbox: {
                globPatterns: ['**/*.{js,css,html,png,svg,woff2}'],
                // Bilder können groß sein – Limit anheben, damit alles gecached wird.
                maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
            },
        }),
    ],
});
