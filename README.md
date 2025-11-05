# News Feed App

## Deskripsi
Aplikasi News Feed adalah aplikasi berbasis web yang memungkinkan pengguna untuk melihat dan berinteraksi dengan berbagai berita. Aplikasi ini dibangun menggunakan React + TypeScript dan Vite sebagai build tool.

## Teknologi yang Digunakan
- React
- TypeScript
- Vite
- Context API untuk state management
- React Router untuk navigasi

## Prasyarat
Sebelum memulai, pastikan Anda telah menginstal:
- Node.js (versi 14.0.0 atau lebih tinggi)
- npm (Node Package Manager)

## Cara Instalasi

1. Clone repositori ini:
```bash
git clone https://github.com/Ianrury/fe-news-feed-app.git
```

2. Masuk ke direktori proyek:
```bash
cd fe-news-feed-app
```

3. Install dependensi:
```bash
npm install
```

4. Jalankan aplikasi dalam mode development:
```bash
npm run dev
```

## Struktur Direktori

```
src/
├── assets/         # Berisi gambar, ikon, dan asset statis lainnya
├── components/     # Komponen React yang dapat digunakan kembali
│   └── Navbar.tsx  # Komponen navigasi utama
├── contexts/       # Context API untuk state management
│   └── AuthContext.tsx  # Konteks untuk autentikasi
├── pages/          # Halaman-halaman utama aplikasi
│   ├── Home.tsx    # Halaman beranda
│   ├── Login.tsx   # Halaman login
│   ├── Register.tsx# Halaman registrasi
│   └── Users.tsx   # Halaman daftar pengguna
├── services/       # Layanan API dan utilitas
│   └── api.ts      # Konfigurasi dan fungsi-fungsi API
├── types/          # Type definitions TypeScript
│   └── index.ts    # Definisi tipe global
├── App.tsx         # Komponen utama aplikasi
└── main.tsx        # Entry point aplikasi
```

## Fitur Utama

### 1. Autentikasi
- Login
- Register
- Logout
- Manajemen sesi pengguna

### 2. Halaman Utama
- Daftar berita terbaru
- Fitur pencarian berita
- Filtering berdasarkan kategori

### 3. Manajemen Pengguna
- Lihat daftar pengguna
- Edit profil pengguna
- Manajemen role dan permission

## Penggunaan Context API

AuthContext digunakan untuk manajemen state autentikasi global:

```typescript
// Menggunakan AuthContext dalam komponen
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, login, logout } = useAuth();
  // ... kode komponen
}
```

## API Integration

Aplikasi menggunakan axios untuk integrasi API:

```typescript
// Contoh penggunaan API service
import { api } from '../services/api';

// GET request
const getNews = async () => {
  try {
    const response = await api.get('/news');
    return response.data;
  } catch (error) {
    console.error('Error fetching news:', error);
  }
};
```

## Script yang Tersedia

- `npm run dev` - Menjalankan aplikasi dalam mode development
- `npm run build` - Membuild aplikasi untuk production
- `npm run preview` - Preview build production
- `npm run lint` - Menjalankan ESLint
- `npm run type-check` - Memeriksa tipe TypeScript

## Best Practices

1. **Penulisan Kode**
   - Gunakan TypeScript strict mode
   - Implementasikan proper error handling
   - Gunakan proper typing untuk props dan state

2. **State Management**
   - Gunakan Context API untuk state global
   - Gunakan local state untuk UI-specific state
   - Implementasikan proper state updates

3. **Performance**
   - Implementasikan lazy loading untuk komponen besar
   - Optimalkan re-renders menggunakan useMemo dan useCallback
   - Implementasikan proper code splitting

## Kontribusi

1. Fork repositori
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## Lisensi

Distributed under the MIT License. See `LICENSE` for more information.

## Kontak

Ian Rury - [@ianrury](https://github.com/Ianrury)
