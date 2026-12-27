import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
    plugins: [
        react(),
        ...(process.env.ANALYZE === "true"
            ? [
                  visualizer({
                      filename: "stats.html",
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

    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        {
                            name: "vendor-react",
                            test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                        },
                        {
                            name: "vendor-mui",
                            test: /[\\/]node_modules[\\/](@mui|@emotion)[\\/]/,
                        },
                        {
                            name: "vendor-redux",
                            test: /[\\/]node_modules[\\/](@reduxjs|redux|react-redux|redux-persist|immer|reselect)[\\/]/,
                        },
                        {
                            name: "vendor-router",
                            test: /[\\/]node_modules[\\/](react-router|react-router-dom)[\\/]/,
                        },
                    ],
                },
            },
        },
    },
});
