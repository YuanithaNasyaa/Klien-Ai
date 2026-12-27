# 🤖 Klien AI Multi-Model

Aplikasi chat berbasis **React Native (Expo)** yang menghubungkan **ChatGPT, Claude, dan Gemini** dalam satu layar, dengan konsep **BYOK (Bring Your Own Key)**: pengguna memakai API key miliknya sendiri, dan riwayat obrolan disimpan di HP.

> **Penjelasan**: Proyek ini dibuat sebagai sarana belajar pemrograman mobile menggunakan Expo, TypeScript, SQLite, dan API model AI.

---

## ✨ Fitur

- 🔀 Pilih model AI langsung dari layar obrolan
- 🔑 API key diisi lewat menu **API Keys** dan disimpan terenkripsi (Keychain/Keystore)
- 💬 Riwayat obrolan tersimpan lokal dengan SQLite
- 🗂️ Menu **Riwayat** untuk membuat, membuka, dan menghapus obrolan (tekan lama)
- 📝 Balasan AI ditampilkan dengan format Markdown
- 📋 Tombol **Salin** pada setiap blok kode
- 🛡️ API key disensor dari pesan error dan log
- ↩️ Jika pengiriman gagal, teks kembali ke kotak input

---

## 🛠️ Teknologi

| Kebutuhan | Library |
| --- | --- |
| Framework | Expo SDK 58, React Native 0.88, React 19 |
| Bahasa | TypeScript |
| Koneksi ke AI | Vercel AI SDK (`ai`, `@ai-sdk/openai`, `@ai-sdk/anthropic`, `@ai-sdk/google`) |
| Penyimpanan API key | `expo-secure-store` |
| Riwayat obrolan | `expo-sqlite` |
| Tampilan Markdown | `react-native-markdown-display` |
| Salin kode | `expo-clipboard` |
| Area aman layar | `react-native-safe-area-context` |

---

## ⚙️ Cara Kerja

1. Pengguna menyimpan API key di menu **API Keys**.
2. Pengguna memilih model, lalu mengirim pesan.
3. Pesan disimpan ke SQLite.
4. Aplikasi mengambil API key dari SecureStore, lalu mengirim riwayat obrolan langsung ke server penyedia AI (tanpa server perantara).
5. Balasan disimpan ke SQLite dan ditampilkan di layar.

### Model yang digunakan

| Model di aplikasi | Penyedia | Sumber API key |
| --- | --- | --- |
| GPT-6.2 Sol | OpenAI | platform.openai.com |
| Claude Sonnet 5.6 | Anthropic | platform.claude.com |
| Gemini Flash Lite. | Google | aistudio.google.com/apikey |

Daftar model bisa diubah di `src/constants/models.ts`.

---

## 📋 Prasyarat

- [Node.js](https://nodejs.org/) versi LTS
- [VS Code](https://code.visualstudio.com/) (disarankan)
- Aplikasi **Expo Go** di HP (Android atau iOS)
- HP dan laptop terhubung ke **WiFi yang sama**
- Koneksi internet
- Minimal satu API key

---

## 🚀 Cara Menjalankan

```sh
# 1. Clone repository
git clone https://github.com/YuanithaNasyaa/Klien-Ai.git
cd Klien-Ai

# 2. Install dependency
npm install

# 3. Jalankan Expo
npx expo start
```

Setelah QR code muncul:

- **Android**: buka Expo Go, pilih **Scan QR code**.
- **iOS**: scan dengan app Kamera, lalu buka lewat Expo Go.

Jika HP tidak bisa terhubung:

```sh
npx expo start --tunnel
```

Setelah aplikasi terbuka, masuk ke **API Keys**, simpan kunci, lalu pilih model dari penyedia yang sama.

---

## 🖼️ Screenshot Aplikasi

<p align="center">
  <img src="https://github.com/user-attachments/assets/1c028a54-8d5b-426a-9f55-b0016054a656" width="250" alt="Screenshot 1" />
  &nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/4e236489-1a74-44e3-a114-1ff2ea498cf6" width="250" alt="Screenshot 2" />
</p>

## 📁 Struktur Project

```
Klien-Ai/
├── App.tsx                 # Entry tampilan dan perpindahan layar
├── src/
│   ├── components/         # MarkdownMessage
│   ├── constants/          # Daftar model dan warna
│   ├── db/                 # Database SQLite
│   ├── screens/            # Chat, Settings, Threads
│   ├── services/           # Koneksi AI dan penyimpanan API key
│   └── types/              # Tipe data
├── assets/
├── app.json
└── package.json
```

---

## 🧩 Masalah yang Pernah Ditemui dan Solusinya

| Masalah | Penyebab | Solusi |
| --- | --- | --- |
| `Unable to resolve module punycode` | `markdown-it` membutuhkan modul `punycode` | `npm install punycode` |
| Error TypeScript saat memilih provider | Tipe fungsi ketiga provider tidak bisa digabung | Pakai `switch` per provider |
| `Incorrect API key provided` | Kunci Gemini ditempel di kotak OpenAI | Tempel kunci di kotak penyedia yang sesuai |
| Tombol **API Keys** tertutup | Tombol gerigi milik Expo Go | Geser tombol gerigi |

---

## ⚠️ Keterbatasan

- Balasan muncul sekaligus (belum *streaming*), sehingga jawaban panjang terasa lama.
- API GPT dan Claude umumnya memerlukan saldo berbayar. Gemini punya paket gratis dengan batas pemakaian.
- Tidak bisa dijalankan di browser karena `expo-secure-store` tidak tersedia di web.
- Belum bisa mengirim gambar atau file.

---

## 🔐 Keamanan

Jangan menulis API key di dalam kode atau mengunggahnya ke GitHub. Jika terlanjur bocor, hapus kunci tersebut dan buat yang baru.

---

## 📝 Kesimpulan

Klien AI Multi-Model menunjukkan bagaimana penyimpanan aman, database lokal, dan beberapa API AI dapat digabung dalam satu aplikasi mobile.

---

## Author : Yuanitha Nasya Arthanti
