import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { crx } from '@crxjs/vite-plugin';
import zipPack from 'vite-plugin-zip-pack';
import manifest from './manifest.config';

export default defineConfig(({ command, mode }) => {
  const isProductionBuild = command === 'build' && mode === 'production';
  const plugins = [
    react(),
    crx({ manifest }),
    isProductionBuild
      ? zipPack({
          inDir: 'dist',
          outDir: 'release',
          outFileName: 'sudarshan-ai-munshi.zip',
        })
      : null,
  ].filter((plugin): plugin is NonNullable<typeof plugin> => Boolean(plugin));

  return {
    plugins,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 5173,
      strictPort: true,
      cors: {
        origin: [/chrome-extension:\/\//],
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      sourcemap: true,
    },
  };
});
