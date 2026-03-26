import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        // Esta es la configuración del React Compiler que tenías en tu imagen
        plugins: [["babel-plugin-react-compiler", { target: "18" }]],
      },
    }),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Esto permite que uses @/ para referirte a la carpeta src
      '@': path.resolve(__dirname, './src'),
    },
  },
});