import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('react-router-dom') || id.includes('/react/')) {
              return 'vendor-react';
            }
            if (id.includes('firebase')) {
              return 'vendor-firebase';
            }
            if (id.includes('framer-motion')) {
              return 'vendor-motion';
            }
            if (id.includes('chart.js') || id.includes('react-chartjs-2')) {
              return 'vendor-charts';
            }
            if (id.includes('three') || id.includes('@react-three')) {
              return 'vendor-three';
            }
            if (id.includes('gsap') || id.includes('tsparticles') || id.includes('aos')) {
              return 'vendor-fx';
            }
            if (id.includes('lucide-react') || id.includes('react-icons')) {
              return 'vendor-icons';
            }
            if (id.includes('next-sanity') || id.includes('@sanity') || id.includes('@portabletext')) {
              return 'vendor-sanity';
            }
          }
        },
      },
    },
  },
  server: {
    proxy: {
      '/api/ifsc-proxy': {
        target: 'https://ifsc.razorpay.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/ifsc-proxy/, ''),
      },
      '/api/pincode-proxy': {
        target: 'https://api.postalpincode.in',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/pincode-proxy/, ''),
      },
    },
  },
});
