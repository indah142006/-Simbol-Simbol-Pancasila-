# Petualangan Simbol Pancasila — Game Edukasi PKN Kelas 4 SD

Game edukasi interaktif bergaya animasi dongeng Disney untuk mata pelajaran **Pendidikan Pancasila / PKN Kelas 4 SD** dengan materi **Makna Simbol-Simbol Pancasila**.

## Fitur Utama
- **Visualisasi & Animasi Dongeng Nusantara**: Latar kerajaan melayang dengan efek *Ken Burns*, awan bergerak, pancaran cahaya emas, kanvas partikel *pixie dust* 60fps, serta ilustrasi karakter **Gara si Garuda Muda** dan simbol Pancasila.
- **Audio & Narasi Interaktif**: Efek suara marimba dan melodi peri bawaan (*Web Audio API*) serta narasi suara Bahasa Indonesia (*Suara Gara*) tanpa file audio eksternal.
- **Mode 1 — Jelajah Materi & Lencana**:
  - *Rahasia Garuda Pancasila*: klik 6 bagian Garuda (jumlah bulu 17-8-19-45, Garis Khatulistiwa, semboyan *Bhinneka Tunggal Ika*, makna warna perisai).
  - *5 Dunia Simbol Pancasila*: Sila 1 s.d. 5 lengkap dengan bunyi sila, makna bagian simbol, *Fakta Ajaib*, contoh sikap sehari-hari, dan *Tantangan Lencana*.
- **Mode 2 — Misi Susun Perisai Garuda**:
  - *Tahap 1*: Pasangkan ke-5 simbol pada posisi resmi Perisai Garuda (seret atau klik).
  - *Tahap 2*: Cocokkan bagian-bagian simbol dengan maknanya.
- **Mode 3 — Kuis Bintang Nusantara (15 Soal Latihan)**:
  - Dilengkapi 3 nyawa hati, sistem kombo, 2x *Bantuan Gara* (50:50 + petunjuk), pembahasan edukatif setiap soal, dan **Sertifikat Pahlawan Pancasila** siap cetak.

## Struktur Folder
```text
petualangan-simbol-pancasila/
├── index.html
├── README.md
├── LICENSE
├── .gitignore
├── .nojekyll
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── audio.js
│   ├── animations.js
│   └── game.js
└── assets/
    └── images/
        ├── bg-kingdom.jpg
        ├── mascot-gara.jpg
        ├── sila-1-bintang.jpg
        ├── sila-2-rantai.jpg
        ├── sila-3-beringin.jpg
        ├── sila-4-banteng.svg
        └── sila-5-padi-kapas.jpg
```

## Cara Menjalankan Secara Lokal
- Buka file `index.html` langsung di browser modern (Google Chrome, Microsoft Edge, atau Firefox).

## Cara Publish Gratis di GitHub Pages
1. Buat repository baru di GitHub (misalnya `petualangan-simbol-pancasila`).
2. Upload seluruh isi folder proyek ini ke repository tersebut (atau push via `git`).
3. Buka tab **Settings** → **Pages** di repository GitHub Anda.
4. Pada bagian **Build and deployment** → **Source**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu 1–2 menit hingga tautan URL GitHub Pages muncul dan game siap dimainkan online!
