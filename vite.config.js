import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
    plugins: [react(), tsconfigPaths(), tailwindcss()],
    base: "/HealthApp/",
    build: {
        target: 'ES2022',
        minify: 'esbuild',
        cssMinify: true,
        rollupOptions: {
            output: {
                manualChunks: {
                    vendor: ['react', 'react-dom', 'zustand'],
                    ui: ['lucide-react', 'clsx', 'tailwind-merge'],
                },
            },
        },
    },
    server: {
        port: 3000,
        open: true,
    },
    css: {
        postcss: {
            plugins: [],
        },
    },
});
