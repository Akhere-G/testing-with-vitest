import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  test: {
    globals: true,      // Enables 'describe', 'test', and 'expect' globally
    environment: "jsdom" // Sets the testing environment to the virtual DOM
  }
})