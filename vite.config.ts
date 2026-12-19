import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
    plugins: [
        react(),
        ...(process.env.ANALYZE === 'true'
            ? [
                  visualizer({
                      filename: 'stats.html',
                      open: true,
                      gzipSize: true,
                      brotliSize: true,
                  }),
              ]
            : []),
    ],
    server: {
        open: true,
    },
});
