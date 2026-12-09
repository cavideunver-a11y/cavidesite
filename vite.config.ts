import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { transformSync } from 'esbuild';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

function buildSelfContainedPlugin(): Plugin {
  return {
    name: 'build-self-contained-github-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        // Strip embedded fallback templates during vite build so dist/index.html starts clean
        if (ctx.bundle || process.env.NODE_ENV === 'production') {
          return html.replace(/<!-- GH_STANDALONE_START -->[\s\S]*?<!-- GH_STANDALONE_END -->/g, '');
        }
        return html;
      },
    },
    closeBundle(error?: Error): void {
      if (error) return;

      const rootDir = __dirname;
      const distDir = path.resolve(rootDir, 'dist');
      const docsDir = path.resolve(rootDir, 'docs');
      const srcAssets = path.resolve(rootDir, 'src/assets');
      const distAssets = path.resolve(distDir, 'src/assets');

      if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
        fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
      }

      const cssPath = path.resolve(distDir, 'assets/index.css');
      const jsPath = path.resolve(distDir, 'assets/app.js');
      const distHtmlPath = path.resolve(distDir, 'index.html');

      if (!fs.existsSync(cssPath) || !fs.existsSync(jsPath) || !fs.existsSync(distHtmlPath)) {
        return;
      }

      const rawCss = fs.readFileSync(cssPath, 'utf8');
      const rawJs = fs.readFileSync(jsPath, 'utf8');

      // Minify JS and convert import.meta.url so bundle works in classic <script>, file://, and GitHub Pages
      const minified = transformSync(rawJs, {
        minify: true,
        target: 'es2020',
      }).code;

      const makeClassicBundle = (assetsSubdir: string) => {
        const patchedJs = minified.replace(
          /import\.meta\.url/g,
          `new URL(${JSON.stringify(assetsSubdir)},window.location.href).href`
        );
        return `(function(){${patchedJs}})();`;
      };

      const cssB64 = Buffer.from(rawCss, 'utf8').toString('base64');
      const distJsB64 = Buffer.from(makeClassicBundle('./assets/'), 'utf8').toString('base64');
      const rootJsB64 = Buffer.from(makeClassicBundle('./docs/assets/'), 'utf8').toString('base64');

      // 1. Make dist/index.html & docs/index.html 100% self-contained single-file HTML
      const headTemplate = fs
        .readFileSync(distHtmlPath, 'utf8')
        .replace(/<script[^>]*src="\.\/assets\/app\.js"[^>]*><\/script>/gi, '')
        .replace(/<link[^>]*href="\.\/assets\/index\.css"[^>]*>/gi, '')
        .replace(/<!-- GH_STANDALONE_START -->[\s\S]*?<!-- GH_STANDALONE_END -->/g, '');

      const inlineRunner = (cB64: string, jB64: string) => `
    <style>${rawCss.replace(/<\/style>/gi, '<\\/style>')}</style>
    <script>
      (function () {
        function b64ToText(b64) {
          var bin = atob(b64);
          var bytes = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          return new TextDecoder().decode(bytes);
        }
        try {
          var s = document.createElement('script');
          s.text = b64ToText("${jB64}");
          document.body.appendChild(s);
        } catch (err) {
          var root = document.getElementById('root');
          if (root) {
            root.innerHTML = '<div style="padding:24px;font-family:sans-serif">Yükleme hatası: ' + (err && err.message ? err.message : err) + '</div>';
          }
        }
      })();
    </script>`;

      const standaloneDistHtml = headTemplate.replace('</body>', `${inlineRunner(cssB64, distJsB64)}\n  </body>`);
      fs.writeFileSync(distHtmlPath, standaloneDistHtml, 'utf8');

      // Sync dist -> docs so GitHub Pages branch (/docs) works identically
      fs.rmSync(docsDir, { recursive: true, force: true });
      fs.cpSync(distDir, docsDir, { recursive: true, force: true });

      // 2. Embed self-contained fallback inside root index.html so GitHub Pages (main / root)
      // AND single-file copy of index.html work with ZERO white screen!
      const rootHtmlPath = path.resolve(rootDir, 'index.html');
      if (fs.existsSync(rootHtmlPath)) {
        const currentRootHtml = fs.readFileSync(rootHtmlPath, 'utf8');
        const fallbackBlock = `<!-- GH_STANDALONE_START -->
    <template id="bty-fallback-css">${cssB64}</template>
    <template id="bty-fallback-js">${rootJsB64}</template>
    <!-- GH_STANDALONE_END -->`;

        if (/<!-- GH_STANDALONE_START -->[\s\S]*?<!-- GH_STANDALONE_END -->/.test(currentRootHtml)) {
          const updatedRootHtml = currentRootHtml.replace(
            /<!-- GH_STANDALONE_START -->[\s\S]*?<!-- GH_STANDALONE_END -->/,
            fallbackBlock
          );
          fs.writeFileSync(rootHtmlPath, updatedRootHtml, 'utf8');
        }
      }
    },
  };
}

export default defineConfig(({ command }) => {
  return {
    base: command === 'build' ? './' : '/',
    build: {
      rollupOptions: {
        output: {
          entryFileNames: 'assets/app.js',
          chunkFileNames: 'assets/[name].js',
          assetFileNames: 'assets/[name][extname]',
        },
      },
    },
    plugins: [react(), tailwindcss(), buildSelfContainedPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
