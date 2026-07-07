import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        home: path.resolve(__dirname, 'index.html'),
        userCreate: path.resolve(__dirname, 'user/create/index.html'),
        departmentCreate: path.resolve(
          __dirname,
          'department/create/index.html',
        ),
        records: path.resolve(__dirname, 'records/index.html'),
      },
    },
  },
})
