# whisper-windows-mcp

[![CI](https://github.com/eviscerations/whisper-windows-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/eviscerations/whisper-windows-mcp/actions/workflows/ci.yml)

[![whisper-windows-mcp MCP server](https://glama.ai/mcp/servers/eviscerations/whisper-windows-mcp/badges/card.svg)](https://glama.ai/mcp/servers/eviscerations/whisper-windows-mcp)

[Situs web](https://shashin.studio/whisper-mcp/) · [Alat yang Tersedia](#alat-yang-tersedia)

[English](README.md) · [Español](README.es.md) · **Bahasa Indonesia** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-BR.md) · [Română](README.ro.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md)

Server MCP (Model Context Protocol) khusus Windows. Menggunakan [whisper.cpp](https://github.com/ggml-org/whisper.cpp) untuk transkripsi file audio dan video secara lokal di Claude Desktop — dengan akselerasi GPU, dukungan multibahasa, dan pemrosesan batch. Semua transkripsi berjalan secara lokal — tidak ada file audio, video, maupun jalur file yang dikirim keluar.

> **Mengapa paket ini ada?**
> Paket `whisper-mcp` yang populer dibangun untuk macOS dan mengasumsikan lingkungan Unix. Paket tersebut tidak berfungsi di Windows. Paket ini ditulis khusus untuk pengguna Windows yang menginginkan transkripsi AI lokal yang terintegrasi dengan Claude Desktop.

---

## Yang Dapat Anda Lakukan

Setelah dipasang, Anda dapat langsung mengatakan di Claude Desktop:

- *"Transkripsi C:\Users\Me\Downloads\meeting.mp3"*
- *"Transkripsi semua rekaman di folder ini dan simpan masing-masing sebagai file teks"*
- *"Buat subtitle bahasa Jepang dan Inggris untuk video ini"*
- *"Mulai transkripsi batch semua file di folder ini"*
- *"Berapa lama untuk mentranskrip file-file ini?"*
- *"Periksa apakah akselerasi GPU berfungsi"*
- *"Transkripsi file ini dalam mode privasi"*

---

## Persyaratan

1. **Node.js 18 atau lebih baru** — [nodejs.org](https://nodejs.org)
2. **Binary whisper.cpp dengan dukungan Vulkan GPU** — lihat Langkah 1
3. **File model Whisper** — lihat Langkah 2
4. **FFmpeg** — diperlukan untuk file video dan format audio non-WAV/MP3

---

## Langkah 1 — Pasang Binary whisper.cpp

### Opsi A — Rilis Vulkan yang sudah dikompilasi (direkomendasikan)

Unduh `whisper-vulkan-win-x64.zip` dari [halaman rilis](https://github.com/eviscerations/whisper-windows-mcp/releases/tag/v1.4.0).

Ini adalah build khusus dengan **akselerasi Vulkan GPU** yang diaktifkan. Berfungsi dengan GPU AMD, NVIDIA, dan Intel — tidak memerlukan SDK khusus vendor.

Ekstrak ke `C:\whisper\Release\`. Anda akan mendapatkan:

```
C:\whisper\Release\whisper-cli.exe
C:\whisper\Release\ggml-vulkan.dll
C:\whisper\Release\ggml.dll
C:\whisper\Release\ggml-base.dll
C:\whisper\Release\ggml-cpu.dll
C:\whisper\Release\whisper.dll
```

Akselerasi GPU aktif otomatis — tidak perlu konfigurasi tambahan.

### Opsi B — Build dari source

Diperlukan: Git, CMake, Visual Studio Build Tools 2022+ dengan "Desktop development with C++", Vulkan SDK dari [lunarg.com](https://vulkan.lunarg.com/sdk/home#windows).

```
git clone https://github.com/ggml-org/whisper.cpp
cd whisper.cpp
cmake -B build -DGGML_VULKAN=ON -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release --target whisper-cli
```

Salin binary dari `build\bin\Release\` ke `C:\whisper\Release\`.

> **Catatan:** Rilis Windows resmi whisper.cpp di GitHub tidak menyertakan build Vulkan. Anda harus menggunakan rilis yang sudah dikompilasi di atas atau mengkompilasi dari source dengan `-DGGML_VULKAN=ON`.

---

## Langkah 2 — Unduh Model Whisper

| Model | Ukuran | Kecepatan | Akurasi | Terbaik untuk |
|---|---|---|---|---|
| `ggml-tiny.en.bin` | 75 MB | Sangat cepat | Dasar | Tes cepat |
| `ggml-base.en.bin` | 142 MB | Cepat | Baik | Bahasa Inggris sehari-hari |
| `ggml-small.en.bin` | 466 MB | Sedang | Lebih baik | Rekaman penting |
| `ggml-medium.en.bin` | 1.5 GB | Cepat di GPU | Sangat baik | Kualitas terbaik bahasa Inggris |
| `ggml-large-v3-turbo.bin` | 1.6 GB | Cepat di GPU | Sangat baik | **Direkomendasikan untuk batch GPU bahasa Inggris — ~6x lebih cepat dari large-v3 dengan kehilangan akurasi minimal** |
| `ggml-large-v3.bin` | 2.9 GB | Cepat di GPU | Sangat baik | Multibahasa, akurasi maksimum |
| `ggml-medium.en-q5_0.bin` | 514 MB | Cepat | Sangat baik | **Pilihan terbaik CPU-only bahasa Inggris — akurasi tinggi dengan memori rendah** |
| `ggml-large-v3-turbo-q5_0.bin` | 547 MB | Cepat | Sangat baik | **Pilihan terbaik CPU-only multibahasa** |
| `ggml-large-v3-q5_0.bin` | 1.1 GB | Sedang di CPU | Sangat baik | Multibahasa, ramah CPU |

Gunakan `download_model` di Claude Desktop untuk memasang langsung. Untuk **bahasa Inggris saja**: `large-v3-turbo` (GPU) atau `medium.en-q5_0` (CPU) adalah titik awal terbaik. Untuk **multibahasa**: `large-v3-turbo` atau `large-v3-turbo-q5_0` (CPU). Model khusus bahasa Inggris (`*.en.bin`) menghasilkan `[FOREIGN]` pada audio non-Inggris dan tidak dapat digunakan untuk bahasa lain.

---

## Langkah 3 — Pasang FFmpeg

FFmpeg diperlukan untuk file video dan format audio yang bukan format asli.

Pasang via winget:
```
winget install ffmpeg
```

Atau unduh dari [ffmpeg.org](https://ffmpeg.org/download.html) dan tambahkan ke PATH.

Verifikasi:
```
ffmpeg -version
```

---

## Langkah 4 — Pasang Server MCP

```
npm install -g whisper-windows-mcp
```

---

## Langkah 5 — Konfigurasi Claude Desktop

Buka Claude Desktop → Pengaturan → Pengembang → Edit Konfigurasi.

Tambahkan entri `whisper`:

```json
{
  "mcpServers": {
    "whisper": {
      "command": "npx",
      "args": ["-y", "whisper-windows-mcp"],
      "env": {
        "WHISPER_CLI_PATH": "C:\\whisper\\Release\\whisper-cli.exe",
        "WHISPER_MODEL": "C:\\whisper\\models\\ggml-medium.en.bin"
      }
    }
  }
}
```

Lokasi file konfigurasi: `C:\Users\NamaPengguna\AppData\Roaming\Claude\claude_desktop_config.json`

> Gunakan **dua backslash** di semua jalur.

Simpan dan **restart penuh** Claude Desktop. Anda akan melihat **whisper** terdaftar dengan lencana berjalan berwarna hijau di Pengaturan → Pengembang.

---

## Langkah 6 — Verifikasi Setup

Di Claude Desktop, tanyakan:

> *"Periksa konfigurasi whisper"*

Kemudian:

> *"Periksa hardware sistem"*

Ini mengkonfirmasi GPU Anda terdeteksi dan akselerasi Vulkan aktif.

---

## Alat yang Tersedia

<details markdown="1">
<summary><b><code>transcribe_audio</code></b></summary>

Transkripsi satu file. Mendukung mode pemblokiran (default) atau latar belakang untuk file panjang.

| Parameter | Deskripsi |
|---|---|
| `file_path` | Jalur absolut ke file (wajib) |
| `language` | Kode bahasa (`id`, `en`, `ja`, dll.) atau `auto` untuk deteksi otomatis. Default: `en` |
| `output_format` | `timestamps` (default), `text`, `json`, `srt`, `vtt`, `lrc`, atau `csv` |
| `save_to_file` | Simpan transkrip sebagai .txt di sebelah file sumber |
| `background` | Jalankan sebagai tugas terpisah — segera mengembalikan ID tugas. Gunakan `check_progress` untuk memantau. Direkomendasikan untuk file lebih dari 10 menit. |
| `privacy_mode` | Override mode privasi untuk panggilan ini. `true` = hanya metadata, tidak ada teks transkrip yang dikirimkan. `false` = kembalikan teks meskipun `WHISPER_PRIVACY_MODE=true` secara global. Hilangkan untuk menggunakan pengaturan global. |
| `threads` | Override jumlah thread CPU |
| `temperature` | Suhu sampling 0.0–1.0. Default 0.0 (deterministik). |
| `prompt` | String konteks sebelumnya — meningkatkan akurasi untuk kosakata khusus domain atau nama pembicara. Contoh: `"Nama: Keemstar, DramaAlert."` |
| `condition_on_prev_text` | Aktifkan kembali pengkondisian konteks antar segmen. Default false. |
| `beam_size` | Lebar pencarian beam. Lebih tinggi = lebih akurat, lebih lambat. Default 5. |
| `best_of` | Jumlah urutan kandidat yang dievaluasi. Default 5. |
| `gpu_device` | Indeks perangkat GPU untuk sistem multi-GPU. Default 0. |
| `processors` | Jumlah prosesor paralel. Default 1. |
| `word_timestamps` | Satu kata per segmen bertimestamp. Berguna untuk penyelarasan klip. |
| `max_segment_length` | Panjang segmen maksimum dalam karakter. |
| `diarize` | Diarisasi pembicara stereo — memerlukan audio stereo dengan pembicara di kanal terpisah. |
| `tinydiarize` | Deteksi pergantian pembicara mono — menandai `[SPEAKER_TURN]` pada perubahan pembicara di audio satu kanal. Memerlukan model tdrz: `download_model small.en-tdrz`, lalu `switch_model ggml-small.en-tdrz.bin`. |
| `vad_model` | Jalur ke file .bin model Silero VAD. Menghapus keheningan sebelum transkripsi — mengurangi halusinasi pada file yang bising. |
| `offset_t` | Offset mulai dalam milidetik. |
| `duration` | Durasi pemrosesan dalam milidetik dari offset. |

**Format output:**
- `timestamps` — segmen bertimestamp, misalnya `[00:00:01.230 --> 00:00:04.560]  Halo dunia` (default)
- `text` — teks biasa, tanpa kode waktu
- `json` — JSON terstruktur (hanya mode pemblokiran)
- `srt` — file subtitle SubRip disimpan di sebelah sumber
- `vtt` — file subtitle WebVTT disimpan di sebelah sumber
- `lrc` — format lirik/karaoke LRC disimpan di sebelah sumber
- `csv` — CSV dengan timestamp disimpan di sebelah sumber

</details>

<details markdown="1">
<summary><b><code>check_progress</code></b></summary>

Pantau tugas transkripsi latar belakang yang dimulai dengan `transcribe_audio` (background=true).

Mengembalikan waktu yang telah berlalu, timestamp terakhir yang diproses, dan transkrip lengkap saat selesai.

| Parameter | Deskripsi |
|---|---|
| `job_id` | ID tugas yang dikembalikan oleh `transcribe_audio` |
| `privacy_mode` | Override mode privasi untuk pemeriksaan ini. `true` = hanya metadata, terlepas dari cara tugas dimulai. |

</details>

<details markdown="1">
<summary><b><code>start_batch</code></b></summary>

Transkripsi berurutan otomatis semua file yang belum ditranskripsi dalam folder. Diurutkan berdasarkan durasi (terpendek dulu), diproses satu per satu sebagai tugas latar belakang, memvalidasi setiap output. Batch maju sendiri saat setiap file selesai — tidak perlu polling.

| Parameter | Deskripsi |
|---|---|
| `folder_path` | Jalur ke folder (wajib) |
| `language` | Kode bahasa. Default: `en` |
| `threads` | Override jumlah thread CPU |
| `output_format` | `timestamps` (default) atau `text` |
| `privacy_mode` | Override mode privasi. Satu konfirmasi diperlukan sebelum batch dimulai; semua file kemudian diproses tanpa pengawasan. Tidak ada teks transkrip yang dikembalikan. |

</details>

<details markdown="1">
<summary><b><code>check_batch_progress</code></b></summary>

Pantau batch yang sedang berjalan. Secara otomatis maju ke file berikutnya saat file saat ini selesai. Mengembalikan kemajuan keseluruhan, file saat ini dengan timestamp, dan file yang gagal.

| Parameter | Deskripsi |
|---|---|
| `batch_id` | ID batch yang dikembalikan oleh `start_batch` |

</details>

<details markdown="1">
<summary><b><code>transcribe_batch</code></b> (interaktif)</summary>

Proses file satu per satu dengan pratinjau dan konfirmasi sebelum masing-masing. Berguna saat Anda ingin meninjau seiring berjalannya proses.

| Parameter | Deskripsi |
|---|---|
| `folder_path` | Jalur ke folder (wajib) |
| `file_index` | File mana yang diproses (berbasis 1). Hilangkan untuk menampilkan daftar file terlebih dahulu. |
| `language` | Kode bahasa. Default: `en` |
| `recursive` | Sertakan subfolder |
| `output_format` | `timestamps` (default) atau `text` |
| `privacy_mode` | Override mode privasi. Konfirmasi diperlukan sebelum setiap file; hanya metadata yang dikembalikan. |

</details>

<details markdown="1">
<summary><b><code>generate_subtitles</code></b></summary>

Buat file subtitle. Mendukung deteksi bahasa otomatis dan output terjemahan bahasa Inggris. Menghasilkan SRT (kompatibilitas terluas) atau WebVTT (web dan video HTML5).

| Parameter | Deskripsi |
|---|---|
| `file_path` | Jalur ke file (wajib) |
| `language` | Kode bahasa atau `auto` untuk deteksi otomatis. Default: `en` |
| `output_format` | `srt` (default) atau `vtt` |
| `translate_to_english` | Juga buat file subtitle terjemahan bahasa Inggris. Hanya berlaku saat sumber bukan bahasa Inggris. |
| `background` | Jalankan sebagai tugas latar belakang terpisah. Mengembalikan ID tugas untuk `check_progress`. |
| `threads` | Override jumlah thread CPU |

Saat keduanya diminta, dua file disimpan di sebelah sumber:
- `namafile.id.srt` — bahasa asli
- `namafile.en.srt` — terjemahan bahasa Inggris

> Terjemahan bawaan Whisper hanya menerjemahkan **ke bahasa Inggris**. Untuk bahasa target lain, terjemahkan konten file subtitle secara terpisah.

</details>

<details markdown="1">
<summary><b><code>analyze_media</code></b></summary>

Analisis file sebelum melakukan transkripsi. Mengembalikan durasi, ukuran, codec, dan perkiraan waktu transkripsi di CPU dan GPU. Untuk folder, menampilkan semua file dalam tabel yang dapat diurutkan dengan status transkripsi.

| Parameter | Deskripsi |
|---|---|
| `path` | Jalur ke file tunggal atau folder (wajib) |
| `sort_by` | Untuk folder: `duration` (default), `name`, atau `size` |

</details>

<details markdown="1">
<summary><b><code>check_config</code></b></summary>

Verifikasi whisper-cli.exe, file model, dan FFmpeg semuanya dapat diakses. Jalankan ini terlebih dahulu jika ada yang tidak berfungsi.

</details>

<details markdown="1">
<summary><b><code>list_models</code></b></summary>

Daftar semua file model Whisper yang terpasang di direktori model Anda. Menampilkan nama file, ukuran, apakah sedang aktif, status kuantisasi, dan kasus penggunaan yang direkomendasikan. Tidak ada panggilan jaringan — hanya membaca sistem file lokal.

</details>

<details markdown="1">
<summary><b><code>download_model</code></b></summary>

Unduh model Whisper langsung dari Hugging Face ke direktori model Anda. Hanya mengunduh dari namespace Hugging Face yang terpercaya. Setelah mengunduh, gunakan `switch_model` untuk mengaktifkannya.

| Parameter | Deskripsi |
|---|---|
| `model_name` | Nama model yang akan diunduh, misalnya `large-v3-turbo`, `large-v3-turbo-q5_0`, `medium.en-q5_0` |

</details>

<details markdown="1">
<summary><b><code>switch_model</code></b></summary>

Ganti model Whisper aktif untuk sesi saat ini tanpa me-restart Claude Desktop. Perubahan hanya berlaku untuk sesi — tidak tersimpan setelah restart. Untuk membuat permanen, perbarui `WHISPER_MODEL` di konfigurasi Anda.

| Parameter | Deskripsi |
|---|---|
| `model_name` | Nama file model (misalnya `ggml-large-v3-turbo.bin`) atau jalur lengkap. Harus berupa file `.bin` di direktori model yang dikonfigurasi. |

</details>

<details markdown="1">
<summary><b><code>check_system</code></b></summary>

Deteksi hardware GPU dan konfirmasi akselerasi Vulkan tersedia. Melaporkan nama GPU, VRAM, apakah `ggml-vulkan.dll` ada, dan merekomendasikan ukuran model terbaik untuk hardware Anda.

</details>

<details markdown="1">
<summary><b><code>whisper_server</code></b></summary>

Jalankan, hentikan, atau periksa **server model persisten** (`whisper-server` milik whisper.cpp). Selama berjalan, model aktif tetap berada di VRAM dan setiap panggilan `transcribe_audio` / `transcribe_batch` dilayani melalui localhost dengan **tanpa pemuatan ulang model per file** — percepatan besar saat mentranskrip banyak file pendek, di mana biaya pemuatan model satu kali biasanya mendominasi.

| Parameter | Deskripsi |
|---|---|
| `action` | `start` — luncurkan dengan model aktif tetap berada di memori; `stop` — matikan dan bebaskan VRAM; `status` — laporkan status berjalan, model yang berada di memori, port, dan uptime. |

- ⚠️ **Model yang berada di memori menahan VRAM GPU selama seluruh masa hidup server.** Mulai secara sengaja, lakukan pekerjaan Anda, lalu `stop` untuk mengembalikan GPU ke aplikasi lain yang berbagi kartu tersebut. Menghentikan melakukan kill penuh sehingga VRAM benar-benar dibebaskan.
- `switch_model` saat server berjalan melakukan hot-swap model yang berada di memori di tempat (tanpa restart).
- Terikat hanya ke `127.0.0.1` — tidak pernah terekspos di jaringan.
- Selama server aktif, operasi yang memerlukan CLI sekali-jalan — tugas latar belakang, `start_batch`, `generate_subtitles`, output `lrc`/`csv`, dan opsi per-panggilan lanjutan yang tidak didukung API HTTP (`beam_size`, `best_of`, `word_timestamps`, `diarize`, `tinydiarize`, `vad_model`, `offset_t`, `duration`) — akan **ditolak** dengan pesan "hentikan server terlebih dahulu" alih-alih diabaikan secara diam-diam, sehingga tidak ada mesin kedua yang pernah bersaing untuk GPU.
- Memerlukan `whisper-server.exe` (dikirim bersama `whisper-cli.exe`). Konfigurasikan dengan `WHISPER_SERVER_PATH` / `WHISPER_SERVER_PORT` jika diperlukan.

</details>

---

## Format yang Didukung

| Tipe | Format |
|---|---|
| Asli (tanpa konversi) | `mp3`, `wav` |
| Video (dikonversi otomatis via FFmpeg) | `mp4`, `mkv`, `avi`, `mov`, `webm`, `flv`, `wmv`, `m4v`, `ts`, `3gp` |
| Audio (dikonversi otomatis via FFmpeg) | `m4a`, `ogg`, `flac` |

---

## Akselerasi GPU

Rilis Vulkan yang sudah dikompilasi mengaktifkan akselerasi GPU secara otomatis. Diuji pada AMD Radeon RX Vega 56 (GCN generasi ke-5). GPU apa pun dengan dukungan Vulkan 1.0+ seharusnya berfungsi, termasuk NVIDIA dan Intel Arc.

**Perbandingan performa (model large-v3, file audio ~14 menit):**

| Hardware | Waktu |
|---|---|
| CPU saja (Ryzen 7 2700x, 8 thread) | ~22 menit (perkiraan) |
| GPU (Vega 56 via Vulkan) | ~3m 22d |

Utilisasi GPU selama transkripsi biasanya 15–20%, turun kembali ke idle di antara file.

Mendukung Windows 10 dan Windows 11. Tidak diperlukan konfigurasi khusus Windows 11 — alat tidak melakukan panggilan Win32 API dan berjalan di kedua OS.

---

## Dukungan Multibahasa

Whisper dapat mendeteksi bahasa yang diucapkan secara otomatis dan mentranskrip dalam bahasa tersebut. Model terjemahan bawaan hanya menerjemahkan **ke bahasa Inggris**.

Untuk akurasi multibahasa terbaik, gunakan model `large-v3`. Model khusus bahasa Inggris (`*.en.bin`) tidak dapat mendeteksi atau mentranskrip bahasa lain.

**Contoh — video bahasa asing dengan subtitle:**
1. Minta Claude membuat subtitle dengan `language=auto` dan `translate_to_english=true`
2. Whisper mendeteksi bahasa dan menghasilkan SRT atau VTT bahasa asli
3. Pass kedua menghasilkan terjemahan bahasa Inggris
4. Muat SRT di VLC via Subtitle → Tambahkan File Subtitle, atau gunakan VTT di pemutar web mana pun

---

## Privasi dan Kepatuhan

whisper-windows-mcp menyertakan arsitektur privasi bawaan untuk konten yang sensitif dan diatur.

**Audio dan video tidak pernah meninggalkan mesin Anda.** Jaminan ini bersifat tanpa syarat.

**Teks transkrip** berbeda — saat dikembalikan sebaris dalam respons alat, teks tersebut diproses oleh API Claude. Bagi sebagian besar pengguna ini adalah perilaku yang diharapkan. Untuk konten yang diatur (medis, hukum, keuangan, perusahaan), mode privasi mencegah hal ini.

**Mode privasi** membatasi semua respons alat hanya ke metadata (nama file, jumlah kata, jalur penyimpanan). Tidak ada teks transkrip yang dikirimkan ke API Claude dalam keadaan apa pun. Aktifkan per-panggilan dengan `privacy_mode=true` pada alat transkripsi mana pun, atau secara global via `WHISPER_PRIVACY_MODE=true` di konfigurasi Anda.

**Gerbang persetujuan** — pada penggunaan pertama per sesi dalam mode standar, pengungkapan privasi lengkap ditampilkan sebelum teks transkrip apa pun dikembalikan. Anda harus mengkonfirmasi secara eksplisit sebelum melanjutkan. Atur `WHISPER_CONSENT_ACKNOWLEDGED=true` di konfigurasi Anda untuk melewati ini bagi konten yang tidak sensitif.

Lihat [PRIVACY.md](PRIVACY.md) untuk panduan kepatuhan lengkap (HIPAA, GDPR, hak istimewa pengacara-klien, FERPA, SOX, PCI-DSS).

---

## Dirancang untuk Pengguna Paket Gratis

Alat ini dibangun untuk meminimalkan interaksi Claude API. Seluruh alur kerja transkripsi — pemindaian, analisis, antrian, menjalankan, validasi — dirancang untuk memerlukan sesedikit mungkin interaksi Claude. Pekerjaan berat dilakukan secara lokal di mesin Anda.

---

## Variabel Lingkungan Opsional

<details markdown="1">
<summary><b><code>WHISPER_*</code> · <code>FFMPEG_PATH</code></b> (10)</summary>

| Variabel | Deskripsi |
|---|---|
| `WHISPER_CLI_PATH` | Jalur ke whisper-cli.exe (wajib) |
| `WHISPER_MODEL` | Jalur ke file model .bin (wajib) |
| `WHISPER_THREADS` | Override jumlah thread CPU |
| `WHISPER_GPU_DEVICE` | Indeks perangkat Vulkan untuk menyematkan transkripsi, untuk sistem multi-GPU (indeks enumerasi Vulkan — periksa log startup whisper-cli; bukan urutan GPU Windows). Dapat di-override per-panggilan dengan `gpu_device`. Lihat [TROUBLESHOOTING.md](TROUBLESHOOTING.md). |
| `WHISPER_FOREGROUND_MAX_SEC` | Batas transkripsi latar depan dalam detik (default 210). File yang diperkirakan berjalan lebih lama dirutekan ke mode latar belakang alih-alih mempertaruhkan batas waktu alat ~4 menit milik Claude Desktop. |
| `FFMPEG_PATH` | Jalur ke ffmpeg jika tidak ada di PATH sistem |
| `WHISPER_SERVER_PATH` | Jalur ke `whisper-server.exe` untuk server model persisten (default: bersama `whisper-cli.exe`). Lihat alat `whisper_server`. |
| `WHISPER_SERVER_PORT` | Port localhost untuk server model persisten (default 8571). Selalu terikat ke `127.0.0.1`. |
| `WHISPER_PRIVACY_MODE` | Saat `true`, semua respons alat hanya mengembalikan metadata — tidak ada teks transkrip yang dikirimkan ke API Claude. Untuk konten yang diatur atau rahasia. Dapat di-override per-panggilan dengan parameter `privacy_mode`. Lihat [PRIVACY.md](PRIVACY.md). |
| `WHISPER_CONSENT_ACKNOWLEDGED` | Saat `true`, melewati pengungkapan persetujuan sesi satu kali yang ditampilkan sebelum teks transkrip dikembalikan. Atur setelah Anda memahami batas privasi dan tidak lagi membutuhkan pengingat. Tidak berpengaruh saat mode privasi aktif. |

</details>

---

## Keamanan

**Verifikasi binary.** Untuk memverifikasi integritas binary whisper-cli.exe dalam rilis pre-built, periksa hash SHA256-nya di PowerShell:

```powershell
Get-FileHash "C:\whisper\Release\whisper-cli.exe" -Algorithm SHA256
```

Hash yang diharapkan untuk binary rilis v1.4.0 didokumentasikan di [halaman rilis](https://github.com/eviscerations/whisper-windows-mcp/releases/tag/v1.4.0).

**Validasi input.** Semua jalur file dan folder divalidasi sebelum digunakan, pada setiap alat yang menerimanya — jalur UNC (`\\server\share`) dan urutan traversal direktori (`..`) ditolak. File di atas 10 GB ditolak untuk mencegah kelelahan sumber daya. `job_id` dan `batch_id` diperiksa terhadap format persis yang dibuat server sebelum digunakan untuk membangun jalur file apa pun, sehingga ID yang direkayasa tidak dapat keluar dari direktori tugas melalui traversal.

**Kesadaran injeksi transkrip.** File audio dapat berisi konten yang diucapkan yang, saat ditranskripsi, menyerupai instruksi. Pertahanan bawaan Claude menangani ini, tetapi perlu diketahui bahwa konten transkrip diperlakukan sebagai data — tidak pernah sebagai instruksi — oleh server MCP itu sendiri. Karena konten yang ditranskripsi tetap dapat memengaruhi alat mana yang dipanggil Claude berikutnya, validasi jalur/ID diterapkan secara defensif alih-alih hanya mengandalkan asumsi pengguna tunggal.

**Unduhan model dibatasi.** Alat `download_model` hanya mengunduh dari dua namespace Hugging Face yang terpercaya (`ggerganov/whisper.cpp` dan `ggml-org`). URL sembarang ditolak. Pengalihan divalidasi terhadap daftar izin sebelum diikuti. (Unduhan belum diverifikasi terhadap digest SHA256 per-model — lihat SECURITY.md.)

**Pemilihan model di-sandbox.** Baik `switch_model` maupun override `model` pada `transcribe_audio` hanya menerima file `.bin` dalam direktori model yang dikonfigurasi. Jalur di luar direktori tersebut ditolak melalui penahanan jalur yang dinormalisasi.

**Tidak ada PATH shadowing.** Binary sistem yang dipanggil server atas nama Anda (`tasklist`, `wmic`) dipanggil melalui jalur absolut `System32` sehingga tidak dapat dibayangi oleh executable bernama sama yang berada lebih awal di `PATH`.

Lihat [SECURITY.md](SECURITY.md) untuk kebijakan keamanan lengkap.

---

## Pemecahan Masalah

Lihat [TROUBLESHOOTING.md](TROUBLESHOOTING.md) untuk solusi terperinci. Lihat [PRIVACY.md](PRIVACY.md) untuk panduan kepatuhan jika Anda menangani konten yang diatur.

Daftar periksa cepat:
- Jalur di konfigurasi menggunakan **dua backslash** (`C:\\whisper\\...`)
- `whisper-cli.exe` ada di jalur yang dikonfigurasi
- File model `.bin` ada di jalur yang dikonfigurasi
- FFmpeg terpasang dan ada di PATH (`ffmpeg -version` berfungsi)
- Claude Desktop sudah **di-restart penuh** setelah mengedit konfigurasi
- Whisper menampilkan **berjalan** di Pengaturan → Pengembang

---

## Lisensi

**Penggunaan non-komersial:** PolyForm Noncommercial 1.0.0 — gratis untuk penggunaan pribadi, pendidikan, dan non-komersial. Lihat [LICENSE](LICENSE).

**Penggunaan komersial:** Diperlukan perjanjian lisensi komersial terpisah untuk penggunaan bisnis, profesional, atau menghasilkan pendapatan. Lihat [COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md) untuk syarat dan informasi kontak.

## Berkontribusi

Pull request disambut. Lihat [ROADMAP.md](ROADMAP.md) untuk fitur yang direncanakan.

Jika Anda telah menguji akselerasi GPU pada hardware yang tidak tercantum di atas, silakan buka issue dengan hasilnya — model GPU, VRAM, ukuran model, dan throughput yang diamati.
