import { defineConfig } from 'vite'

export default defineConfig({
    base: './', // Using relative base for easier deployment on GitHub Pages without knowing repo name
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
    }
})
