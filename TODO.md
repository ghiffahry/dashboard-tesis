# Rencana pengembangan Dashboard Tesis

Backlog ini mengumpulkan gagasan pengembangan sebelumnya. Fitur yang sudah berjalan ditandai selesai. Prioritas tinggi berfokus pada audit statistika, keterbacaan grafik, dan konsistensi desktop dengan ponsel.

## Pengalaman pengguna

- [x] Sinkronkan tahun, indikator, dan wilayah terpilih antarhalaman melalui URL dan penyimpanan lokal.
- [x] Sediakan unduh grafik SVG/PNG dan tabel CSV dari kartu visualisasi.
- [x] Tambahkan panduan baca yang dapat dibuka pada grafik dan tabel.
- [x] Atur ulang kontrol ekspor dan tabel agar tetap dapat digunakan pada ponsel.

## Peta

- [x] Gunakan biru tua IPB sebagai aksen antarmuka dan tambahkan lambang IPB pada header.
- [x] Perbaiki lebar header peta agar tidak terpotong pada desktop maupun ponsel.
- [x] Tampilkan status signifikansi LISA pada detail wilayah dan sediakan sorotan klaster FDR 5% tanpa mengganti warna kuartil.
- [x] Tambahkan ringkasan jumlah data, median, IQR, dan rentang yang mengikuti indikator serta tahun aktif.
- [x] Jelaskan bahwa kuartil menggambarkan posisi nilai, sedangkan LISA menggambarkan asosiasi wilayah bertetangga.
- [ ] Tambahkan skala nilai kontinu sebagai pilihan; pertahankan kuartil sebagai tampilan baku dan cocokkan arah warna dengan risiko, capaian, atau indikator konteks.
- [x] Tambahkan pencarian nama kabupaten/kota yang menyorot wilayah pada peta serta tombol kembali ke seluruh Sumatera.
- [ ] Tambahkan unduh ringkasan wilayah yang sedang tampil ke CSV, tanpa memasukkan data mentah tesis.

## Beranda

- [x] Pilihan indikator dan tahun mengubah ringkasan, grafik, peringkat, distribusi, perpindahan kuartil, dan Moran jika tersedia.
- [x] Tambahkan boxplot atau rentang antarkuartil per tahun untuk membaca sebaran, bukan hanya rerata wilayah.
- [x] Tambahkan pilihan provinsi yang menautkan peta, peringkat, dan ringkasan.
- [x] Tambahkan indikator kelengkapan data dan penanda tahun dengan observasi yang berkurang.

## Analisis

- [x] Pisahkan pembacaan spasial, temporal, dan spasial-temporal; Moran utama tetap memakai kemiskinan sebagai respons Y.
- [x] Scatterplot Moran dapat dipilih menurut tahun dan bobot spasial, dengan detail wilayah saat titik dipilih.
- [ ] Tambahkan tabel hasil uji yang menampilkan statistik, p-value, jumlah permutasi, bobot, dan status FDR dalam satu format konsisten.
- [x] Tampilkan tabel Moran galat per tahun, model, dan bobot di bawah scatterplot; klik tahun untuk memperbarui plot. Status hanya “Nyata” atau “Tidak nyata”, disertai p-value.
- [x] Sediakan PACF hingga lag 6 untuk wilayah, model, dan bobot tanpa menghilangkan ringkasan antarwilayah.
- [x] Tambahkan dimensi Komputasi pada Analisis dengan durasi dari Gambar 16, status konvergensi, batas parameter, dan ringkasan waktu antarmodel. Iterasi ditandai belum dilaporkan karena angkanya tidak tersedia pada materi sumber.
- [x] Tambahkan sensitivitas Moran terhadap bobot Queen dan jarak sebagai perbandingan deskriptif yang jelas.
- [x] Tambahkan scatterplot Moran galat model dalam sel agregat, dengan pilihan tahun, struktur model, dan bobot.
- [x] Tambahkan ringkasan PACF galat temporal berupa median, rentang kuartil, dan hitungan di luar batas acuan per lag.
- [x] Tambahkan transisi kuadran LISA antarperiode hanya jika data dan definisi inferensinya mendukung.

## Metode dan data

- [x] Terangkan unit analisis, periode, Moran global, LISA, FDR, dan batas interpretasi.
- [x] Tambahkan diagram alur dari sumber data, pemeriksaan, pengolahan, bobot spasial, sampai keluaran.
- [ ] Lengkapi kamus indikator dengan definisi operasional, satuan, arah makna, sumber, dan ketersediaan tahun.
- [x] Tambahkan panel interaktif untuk membandingkan definisi Queen, jarak, serta konsekuensi wilayah tidak terhubung.

## Dokumen Draft

- [x] Sediakan satu pembaca PDF responsif dengan menu untuk Seminar Hasil, artikel jurnal, draf tesis, dan poster ilmiah.

## Ponsel, aksesibilitas, dan rilis

- [x] Terapkan komponen baru peta pada layout responsif, dengan panel filter dan legenda yang dapat dibuka atau ditutup.
- [ ] Audit sentuh dan orientasi layar pada perangkat Android dan iPhone fisik.
- [ ] Audit kontras warna, keyboard, pembaca layar, teks grafik, dan preferensi gerak minimum.
- [ ] Periksa ukuran unduhan dan waktu tampil peta pada jaringan seluler.

## Aturan prioritas

1. Selesaikan validitas angka, definisi, dan status uji sebelum menambah grafik.
2. Setiap kontrol harus mengubah keluaran yang terlihat dan mempertahankan indikator serta tahun pada URL.
3. Jangan menambah dekorasi yang mengurangi ruang peta atau menyulitkan pembacaan.
4. Semua komponen desktop yang bermakna harus memiliki padanan ponsel yang bisa digunakan.

## Penyelarasan PPT dan draft seminar hasil (rilis 1.4.0)

- [x] Gunakan M1–M4 sebagai nama model; jelaskan M5 sebagai label kode stmmlib untuk M4.
- [x] Tampilkan delapan fit, komponen ragam, ukuran kecocokan, dan 16 koefisien dengan pilihan model interaktif.
- [x] Pisahkan eksplorasi Moran/LISA dari hasil Model Campuran Beta Spatio-Temporal.
- [x] Tandai IPM sebagai indikator eksplorasi, bukan salah satu dari 16 prediktor model.
- [x] Tandai beda narasi hasil draft dari tabel koefisien dan presentasi.
- [x] Tandai perbedaan median dashboard dari angka pada presentasi tanpa memalsukan nilai.
- [x] Pertahankan halaman Draft sebagai pembaca PDF tanpa kartu tambahan.
- [ ] Selaraskan narasi hasil koefisien halaman 8 draft dengan Tabel 4–5 dan presentasi. Dashboard sementara mengikuti tabel.
- [ ] Konfirmasi median kemiskinan yang benar: dashboard 11,34% (2015) dan 8,35% (2025), presentasi 11,5% dan 8,5%.
- [ ] Sediakan hasil Spatial EBLUP Rao-Yu jika metode tersebut tetap dilaporkan sebagai hasil utama.
- [ ] Lengkapi definisi operasional dan sumber 18 indikator.


## Audit antarmuka dan notasi 1.4.1

- [x] Hapus banner catatan/cakupan sejenis dari halaman.
- [x] Bedakan ϕ untuk presisi Beta dan φ untuk koefisien AR(1).
- [x] Tulis formula Beta dalam parameterisasi rerata-presisi.
- [x] Isi kolom kosong Analisis dengan temuan model utama dari presentasi.

## Tampilan KPI Beranda 1.4.2

- [x] Pulihkan lima card KPI berjajar pada desktop dengan jarak visual yang konsisten.
- [x] Susun card menjadi tiga kolom pada tablet dan dua kolom pada ponsel.
- [x] Perbaiki selector CSS kartu perpindahan kuartil.

## Cache tampilan KPI 1.4.3

- [x] Ganti versi URL stylesheet di seluruh laman agar cache lama tidak menutupi grid yang sudah diperbaiki.

## Audit mobile 1.4.4

- [x] Cegah grid Model Beta meluap pada Android dan iPhone.
- [x] Pastikan card hasil, tabel yang dapat digeser, dan grafik tetap berada di dalam viewport.
- [x] Sisakan area aman untuk navigasi bawah dan home indicator iPhone.
- [x] Cegah kontrol zoom menutupi panel filter peta.
- [x] Atur tinggi pembaca PDF agar tidak tertutup navigasi bawah.






## Penyempurnaan diagnostik galat · 1.4.15

- [x] Cocokkan model, bobot, tahun, lag 1–4, dan batas PACF dengan berkas Materi Bimbingan 3.
- [x] Samakan rentang sumbu galat dan lag spasial agar kuadran serta kemiringan Moran terbaca jujur.
- [x] Tampilkan pilihan bobot secara eksplisit pada PACF; nonaktifkan saat model memakai area IID.
- [x] Tampilkan median, rentang kuartil, dan jumlah wilayah di luar batas acuan tanpa mengandalkan tooltip.
- [x] Ikuti warna biru dashboard dan status tema terang/gelap.
- [x] Periksa ulang plot diagnostik pada ponsel setelah penyesuaian ukuran SVG responsif; pada viewport 390 px tidak ada overflow horizontal.
