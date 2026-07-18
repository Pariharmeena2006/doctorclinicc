import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: '.',
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        doctors: resolve(__dirname, 'doctors.html'),
        doctorDetails: resolve(__dirname, 'doctor-details.html'),
        departments: resolve(__dirname, 'departments.html'),
        services: resolve(__dirname, 'services.html'),
        facilities: resolve(__dirname, 'facilities.html'),
        gallery: resolve(__dirname, 'gallery.html'),
        blog: resolve(__dirname, 'blog.html'),
        blogDetails: resolve(__dirname, 'blog-details.html'),
        appointment: resolve(__dirname, 'appointment.html'),
        faq: resolve(__dirname, 'faq.html'),
        contact: resolve(__dirname, 'contact.html'),
        privacyPolicy: resolve(__dirname, 'privacy-policy.html'),
        terms: resolve(__dirname, 'terms.html'),
        error404: resolve(__dirname, '404.html'),
      },
    },
  },
})
