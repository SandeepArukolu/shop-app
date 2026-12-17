import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // ClaudeApi "https" launch profile. Override with VITE_API_TARGET in .env.local if needed.
  const apiTarget = env.VITE_API_TARGET || 'https://localhost:7100';

  return {
    plugins: [react()],
    server: {
      // 5173 is used by ClaudeApi's launch profile, so the UI runs on 5174.
      port: 5174,
      strictPort: true,
      proxy: {
        '/api': { target: apiTarget, changeOrigin: true, secure: false },
      },
    },
  };
});
