// Vite with the React plugin, so JSX uses React's automatic runtime.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });
