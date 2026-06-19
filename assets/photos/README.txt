Masukkan foto-foto kamu di folder ini.

Struktur yang disiapkan:
- assets/photos/timeline/
- assets/photos/dump/

Contoh nama file:
- assets/photos/timeline/memory-1.jpg
- assets/photos/timeline/memory-2.jpg
- assets/photos/dump/dump-1.jpg
- assets/photos/dump/dump-2.jpg

Cara pakai di script.js:

1. Timeline
Cari `const timelineMemories = [...]`
Lalu isi field `image`.

Contoh:
image: "./assets/photos/timeline/memory-1.jpg"

2. Photo dump
Cari `const photoDumpItems = [...]`
Lalu isi field `image`.

Contoh:
image: "./assets/photos/dump/dump-1.jpg"

Kalau field `image` dikosongkan, placeholder tulip akan tetap tampil otomatis.
