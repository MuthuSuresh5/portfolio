import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Serves api/contact.js during `npm run dev`, so the contact form works locally with a .env file. */
function devApi() {
  return {
    name: 'dev-api-contact',
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ''));
      server.middlewares.use('/api/contact', async (req, res) => {
        let raw = '';
        for await (const chunk of req) raw += chunk;
        const { default: handler } = await server.ssrLoadModule('/api/contact.js');
        const shim = {
          setHeader: (k, v) => res.setHeader(k, v),
          status(code) {
            res.statusCode = code;
            return shim;
          },
          json(obj) {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(obj));
          },
        };
        await handler({ method: req.method, body: raw }, shim);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion';
            if (id.includes('react-icons')) return 'icons';
            return 'vendor';
          }
        },
      },
    },
  },
});
