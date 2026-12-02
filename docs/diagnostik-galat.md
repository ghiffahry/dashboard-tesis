# Ringkasan diagnostik galat

Panel Analisis menggunakan dua keluaran dari Materi Bimbingan 3.

## Moran galat

Untuk setiap struktur model, bobot spasial, dan tahun, galat model dipasangkan dengan lag spasialnya. Nilai galat dan lag dibagi ke sel dengan lebar 0,5 simpangan baku. Setiap titik pada grafik adalah satu sel; luas visual titik meningkat menurut banyaknya wilayah di dalam sel. Grafik mempertahankan pola sebaran umum, tetapi tidak menerbitkan koordinat observasi atau nama kabupaten/kota.

Nilai Moran I dan p-value permutasi mentah mengikuti tabel sumber. p-value belum dikoreksi untuk pengujian berganda. Model pada dashboard mengikuti istilah tesis M1-M4; nama fit M5 di sumber STMMLib ditampilkan sebagai M4.

## PACF galat waktu

Untuk setiap model dan lag 1-4, dashboard hanya menyimpan median, kuartil pertama, kuartil ketiga, dan jumlah wilayah dengan nilai absolut PACF di atas 1,96 dibagi akar 11. Batas tersebut adalah acuan aproksimasi untuk seri 11 tahun. Ringkasan ini bersifat eksploratif dan bukan uji inferensial.

## Pembaruan data

Skrip agregasi_diagnostik_galat.py membaca berkas sumber lokal Materi Bimbingan 3 dan menulis data/diagnostik-galat.json. Berkas CSV sumber tidak disertakan pada situs publik.



## Kontrol dan pembacaan grafik

Scatterplot memakai rentang simetris yang sama untuk sumbu galat dan lag spasial. Model, bobot, dan tahun mengganti seri yang digambar. Titik berfokus atau disentuh menampilkan jumlah wilayah dalam sel agregat. PACF menyediakan pilihan model dan bobot; bobot nonaktif untuk M1/M2 karena efek area IID. Jumlah wilayah di luar batas ditampilkan per lag bersama median dan rentang kuartil. Tema grafik mengikuti warna biru dashboard dan berubah mengikuti mode terang/gelap.
