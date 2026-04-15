import { defineConfig, loadEnv } from 'vite'  // ✅ Добавь loadEnv
import react from '@vitejs/plugin-react'
import { resolve } from "node:path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src"),
      },
    },
    base: 'https://erlond92.github.io/SibirSoft-Test-Task/',
    server: {
      port: 5173,
      proxy: {
        '/football-api': {
          target: 'https://api.football-data.org/v4',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/football-api/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              const token = env.VITE_FOOTBALL_DATA_TOKEN;
              if (token) {
                proxyReq.setHeader('X-Auth-Token', token);
              }
            });
          },
        },
      },
    },
    publicDir: "public",
  }
})