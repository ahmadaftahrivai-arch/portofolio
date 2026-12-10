import type { Project } from './types'
import marquisCover from '../assets/projects/marquis.webp'

export const projects: Project[] = [
  {
    id: 'marquis-coffee-eatery',
    title: 'Marquis Coffee & Eatery (Konsep)',
    summary:
      'Konsep website restoran dengan menu digital 108 item, galeri, layanan, ulasan Google, dan reservasi via WhatsApp. Tersedia dalam bahasa Indonesia dan Inggris.',
    description:
      'Masalah: menu restoran hanya tersedia sebagai PDF 20 halaman (±3 MB) yang berat dibuka di HP dan tidak bisa dicari. ' +
      'Solusi: menu digital yang bisa dibuka per kategori, halaman layanan dan galeri dengan lightbox, status buka/tutup otomatis berdasarkan WIB, ' +
      'tombol reservasi langsung ke WhatsApp, serta transisi antarhalaman. Seluruh halaman responsif untuk HP dan desktop. ' +
      'Hasil (Lighthouse, simulasi HP): SEO 100, Best Practices 100, Accessibility 97–100, Performance 80–88. ' +
      'Proyek ini adalah konsep untuk portofolio dan bukan situs resmi Marquis.',
    imageUrl: marquisCover,
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'anime.js', 'Vite', 'Vercel'],
    liveUrl: 'https://marquis-website.vercel.app',
    repoUrl: 'https://github.com/ahmadaftahrivai-arch/marquis-website',
  },
]
