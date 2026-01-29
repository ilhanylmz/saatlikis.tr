import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
        }),
        react(),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'resources/js'),
        },
    },
    server: {
        host: '0.0.0.0',
        port: 8443,
        strictPort: true,
        https: {
            key: fs.readFileSync('C:/nginx-1.29.4/ssl/heyorbis.com.key'),
            cert: fs.readFileSync('C:/nginx-1.29.4/ssl/heyorbis.com.pem'),
        },
        hmr: {
            protocol: 'wss',
            host: 'heyorbis.com',
            port: 8443,
        },
    },
});



