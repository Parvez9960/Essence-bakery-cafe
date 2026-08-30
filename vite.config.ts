import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig} from 'vite';

// Custom lightweight build hook & development server middleware to copy and serve cinematic frames
function serveFramesPlugin() {
  return {
    name: 'serve-frames',
    configureServer(server: any) {
      server.middlewares.use((req: any, res: any, next: any) => {
        const urlPath = req.url ? req.url.split('?')[0] : '';
        if (urlPath.startsWith('/ezgif-frame-') && urlPath.endsWith('.jpg')) {
          const filePath = path.join(__dirname, urlPath);
          if (fs.existsSync(filePath)) {
            res.setHeader('Content-Type', 'image/jpeg');
            res.setHeader('Cache-Control', 'public, max-age=31536000');
            fs.createReadStream(filePath).pipe(res);
            return;
          }
        }
        next();
      });
    },
    closeBundle() {
      try {
        const outDir = path.resolve(__dirname, 'dist');
        if (!fs.existsSync(outDir)) {
          fs.mkdirSync(outDir, { recursive: true });
        }
        const files = fs.readdirSync(__dirname);
        let count = 0;
        files.forEach(file => {
          if (file.startsWith('ezgif-frame-') && file.endsWith('.jpg')) {
            const srcPath = path.resolve(__dirname, file);
            const destPath = path.resolve(outDir, file);
            fs.copyFileSync(srcPath, destPath);
            count++;
          }
        });
        console.log(`[Plugin: serve-frames] Successfully copied ${count} frame files directly to build dist/`);
      } catch (err) {
        console.error('[Plugin: serve-frames] Failed to copy cinematic frames:', err);
      }
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), serveFramesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
