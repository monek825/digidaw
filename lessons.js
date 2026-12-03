// Materi digidaw: 4 unit × 3 pelajaran × 4 soal. a = indeks jawaban benar, e = penjelasan singkat.
window.UNITS = [
  {
    title: 'Kenalan sama uang',
    img: 'coin',
    desc: 'Kebutuhan, keinginan, dan uang saku',
    lessons: [
      { title: 'Kebutuhan vs keinginan', img: 'thinking_face', qs: [
        { q: 'Mana yang termasuk kebutuhan?', o: ['Ongkos ke sekolah', 'Sepatu edisi terbatas', 'Skin game baru'], a: 0, e: 'Kebutuhan itu hal yang harus ada supaya kegiatan harianmu jalan, seperti ongkos ke sekolah.' },
        { q: 'Kamu pengin boba setiap pulang sekolah. Itu…', o: ['Kebutuhan', 'Keinginan'], a: 1, e: 'Boba enak, tapi kamu tetap baik-baik saja tanpanya. Itu keinginan, dan boleh kok sesekali.' },
        { q: 'Uangmu tinggal sedikit. Yang sebaiknya didahulukan?', o: ['Keinginan yang lagi tren', 'Kebutuhan dulu, sisanya baru keinginan', 'Bagi rata saja'], a: 1, e: 'Penuhi kebutuhan dulu. Kalau masih ada sisa, baru pakai untuk keinginan.' },
        { q: 'Benar atau salah: keinginan itu selalu buruk.', o: ['Benar', 'Salah'], a: 1, e: 'Salah. Keinginan wajar, asal direncanakan dan tidak mengganggu kebutuhan.' }
      ]},
      { title: 'Atur uang saku', img: 'money_bag', qs: [
        { q: 'Uang saku Rp200.000 seminggu. Cara paling aman memakainya?', o: ['Habiskan di hari pertama', 'Bagi per hari dan sisihkan sedikit untuk nabung', 'Pinjam teman kalau kurang'], a: 1, e: 'Dibagi per hari bikin uangmu cukup sampai akhir minggu, dan ada yang bisa ditabung.' },
        { q: 'Rp200.000 dibagi 5 hari sekolah, berapa jatah per hari?', o: ['Rp20.000', 'Rp40.000', 'Rp50.000'], a: 1, e: '200.000 ÷ 5 = 40.000. Jatah harian bikin kamu tahu batas belanja tiap hari.' },
        { q: 'Kenapa mencatat pengeluaran itu berguna?', o: ['Biar kelihatan sibuk', 'Supaya tahu uang habis ke mana', 'Wajib dari sekolah'], a: 1, e: 'Catatan memperlihatkan pola belanjamu, jadi kamu tahu bagian mana yang bisa dihemat.' },
        { q: 'Uang saku habis hari Kamis. Langkah pertama yang tepat?', o: ['Cek catatan, cari pengeluaran yang bisa dikurangi', 'Minta tambahan terus tiap minggu', 'Biarkan saja'], a: 0, e: 'Lihat dulu ke mana uangnya pergi. Dari situ kamu bisa atur ulang minggu depan.' }
      ]},
      { title: 'Harga bisa naik', img: 'money_with_wings', qs: [
        { q: 'Dulu Rp5.000 dapat 2 roti, sekarang cuma 1. Ini contoh…', o: ['Inflasi', 'Diskon', 'Cashback'], a: 0, e: 'Inflasi artinya harga barang naik dari waktu ke waktu, jadi uang yang sama dapat barang lebih sedikit.' },
        { q: 'Uang yang disimpan di bawah kasur bertahun-tahun…', o: ['Nilainya selalu tetap', 'Daya belinya bisa turun karena harga naik', 'Otomatis bertambah'], a: 1, e: 'Jumlahnya sama, tapi harga barang naik, jadi yang bisa dibeli makin sedikit.' },
        { q: 'Salah satu cara supaya tabungan aman dan tercatat?', o: ['Simpan di bank resmi', 'Titip ke orang asing', 'Bawa ke mana-mana'], a: 0, e: 'Bank resmi lebih aman dari hilang atau dicuri, dan saldonya tercatat.' },
        { q: 'Benar atau salah: harga barang yang sama bisa beda tahun depan.', o: ['Benar', 'Salah'], a: 0, e: 'Benar. Karena itu rencana keuangan perlu dicek ulang sesekali.' }
      ]}
    ]
  },
  {
    title: 'Jago nabung',
    img: 'pig',
    desc: 'Sisihkan di awal, pasang target',
    lessons: [
      { title: 'Sisihkan di awal', img: 'pig', qs: [
        { q: 'Kapan waktu terbaik menyisihkan uang untuk ditabung?', o: ['Begitu terima uang saku', 'Kalau ada sisa di akhir minggu', 'Kalau ingat saja'], a: 0, e: 'Menabung di awal bikin tabunganmu pasti terisi. Sisa di akhir minggu sering kali tidak ada.' },
        { q: 'Uang saku Rp150.000. Kalau menabung 10%, berapa yang disisihkan?', o: ['Rp1.500', 'Rp15.000', 'Rp50.000'], a: 1, e: '10% dari 150.000 = 15.000. Mulai kecil tidak apa-apa, yang penting rutin.' },
        { q: 'Mana yang lebih penting di awal?', o: ['Jumlah besar sekali-sekali', 'Rutin walau jumlahnya kecil'], a: 1, e: 'Kebiasaan rutin lebih kuat. Jumlahnya bisa naik pelan-pelan.' },
        { q: 'Tips supaya tidak tergoda memakai tabungan?', o: ['Pisahkan dari uang jajan', 'Campur jadi satu dompet', 'Hitung tiap jam'], a: 0, e: 'Tempat terpisah (celengan, rekening, atau kantong lain) bikin tabungan tidak ikut terpakai.' }
      ]},
      { title: 'Pasang target', img: 'bullseye', qs: [
        { q: 'Target nabung yang paling jelas?', o: ['Pengin punya uang banyak', 'Rp600.000 untuk headset dalam 3 bulan', 'Nabung aja dulu'], a: 1, e: 'Target yang jelas punya jumlah, tujuan, dan batas waktu, jadi gampang dihitung.' },
        { q: 'Rp600.000 dalam 12 minggu. Berapa per minggu?', o: ['Rp25.000', 'Rp50.000', 'Rp60.000'], a: 1, e: '600.000 ÷ 12 = 50.000 per minggu.' },
        { q: 'Kalau target per minggu terasa berat, sebaiknya…', o: ['Menyerah', 'Perpanjang waktunya atau kecilkan target', 'Pinjam uang'], a: 1, e: 'Target boleh disesuaikan. Lebih baik pelan tapi sampai.' },
        { q: 'Kenapa melihat progres tabungan bikin semangat?', o: ['Kelihatan sudah sejauh mana', 'Biar bisa pamer'], a: 0, e: 'Melihat progres bikin target terasa nyata dan dekat.' }
      ]},
      { title: 'Dana darurat mini', img: 'light_bulb', qs: [
        { q: 'Dana darurat dipakai untuk…', o: ['Kejadian mendadak, misal ban sepeda bocor', 'Beli jajanan diskon', 'Top up game'], a: 0, e: 'Dana darurat untuk hal penting yang tidak terduga, bukan untuk keinginan.' },
        { q: 'Dana darurat sebaiknya disimpan…', o: ['Terpisah dan gampang diambil saat perlu', 'Dipakai untuk jajan dulu'], a: 0, e: 'Terpisah supaya tidak terpakai, tapi tetap bisa diambil saat benar-benar perlu.' },
        { q: 'Setelah dana darurat terpakai, langkah berikutnya?', o: ['Isi lagi pelan-pelan', 'Lupakan saja'], a: 0, e: 'Isi ulang sedikit demi sedikit supaya siap kalau ada kejadian lain.' },
        { q: 'Benar atau salah: pelajar juga perlu dana darurat kecil.', o: ['Benar', 'Salah'], a: 0, e: 'Benar. Jumlahnya tidak perlu besar, yang penting ada.' }
      ]}
    ]
  },
  {
    title: 'Belanja cerdas',
    img: 'shopping_bags',
    desc: 'Tahan impuls, bandingkan harga',
    lessons: [
      { title: 'Belanja impulsif', img: 'shopping_cart', qs: [
        { q: 'Lihat barang lucu di toko online dan langsung checkout. Ini namanya…', o: ['Belanja impulsif', 'Belanja terencana'], a: 0, e: 'Belanja impulsif terjadi tanpa rencana, sering karena lagi senang atau tergoda promo.' },
        { q: 'Trik sederhana menahan belanja impulsif?', o: ['Tunggu 24 jam sebelum beli', 'Beli sekarang sebelum habis', 'Simpan kartu di keranjang'], a: 0, e: 'Kasih jeda sehari. Kalau besok masih butuh, baru pertimbangkan.' },
        { q: 'Pesan "Sisa 1 lagi! Promo berakhir 5 menit!" tujuannya…', o: ['Bikin kamu buru-buru beli', 'Membantu kamu menabung'], a: 0, e: 'Itu taktik bikin panik supaya kamu tidak sempat berpikir.' },
        { q: 'Sebelum beli, pertanyaan paling berguna?', o: ['Aku butuh ini atau cuma pengin?', 'Teman-teman punya belum?'], a: 0, e: 'Membedakan butuh dan pengin bikin keputusan belanja lebih tenang.' }
      ]},
      { title: 'Bandingkan harga', img: 'purse', qs: [
        { q: 'Snack A 100 gram Rp10.000, Snack B 150 gram Rp12.000. Mana lebih hemat per gram?', o: ['Snack A', 'Snack B'], a: 1, e: 'A: Rp100/gram. B: Rp80/gram. B lebih hemat.' },
        { q: 'Kenapa perlu cek harga di beberapa tempat?', o: ['Harga barang sama bisa beda', 'Biar lama di toko'], a: 0, e: 'Toko berbeda bisa pasang harga berbeda untuk barang yang sama.' },
        { q: 'Saat belanja online, biaya apa yang sering lupa dihitung?', o: ['Ongkos kirim dan biaya layanan', 'Harga di foto'], a: 0, e: 'Ongkir dan biaya layanan bisa bikin harga akhir lebih mahal.' },
        { q: 'Harga lebih murah tapi cepat rusak. Pilihan cerdas?', o: ['Pertimbangkan kualitas dan berapa lama dipakai', 'Pokoknya yang termurah'], a: 0, e: 'Barang awet bisa lebih hemat dalam jangka panjang.' }
      ]},
      { title: 'Diskon dan promo', img: 'sparkles', qs: [
        { q: 'Diskon 50% untuk barang yang tidak kamu butuhkan itu…', o: ['Tetap pengeluaran', 'Penghematan 50%'], a: 0, e: 'Kalau tidak butuh, kamu tetap mengeluarkan uang. Hemat 100% kalau tidak beli.' },
        { q: 'Harga Rp80.000 diskon 25%. Harga akhirnya?', o: ['Rp55.000', 'Rp60.000', 'Rp65.000'], a: 1, e: '25% dari 80.000 = 20.000. 80.000 − 20.000 = 60.000.' },
        { q: '"Beli 2 gratis 1" paling menguntungkan kalau…', o: ['Kamu memang butuh 3', 'Kamu cuma butuh 1'], a: 0, e: 'Promo bagus kalau sesuai kebutuhan. Kalau tidak, kamu justru keluar uang lebih.' },
        { q: 'Benar atau salah: harga coret selalu harga asli sebelumnya.', o: ['Benar', 'Salah'], a: 1, e: 'Salah. Kadang harga coret dinaikkan dulu supaya diskon terlihat besar. Bandingkan di tempat lain.' }
      ]}
    ]
  },
  {
    title: 'Uang digital aman',
    img: 'shield',
    desc: 'Bank, e-wallet, dan anti penipuan',
    lessons: [
      { title: 'Bank dan e-wallet', img: 'credit_card', qs: [
        { q: 'Kelebihan menabung di bank resmi?', o: ['Aman dan saldonya tercatat', 'Bisa diambil siapa saja'], a: 0, e: 'Bank resmi diawasi OJK dan simpanannya dijamin LPS sesuai ketentuan.' },
        { q: 'Lembaga yang menjamin simpanan di bank di Indonesia?', o: ['LPS', 'BPOM', 'KPU'], a: 0, e: 'LPS (Lembaga Penjamin Simpanan) menjamin simpanan nasabah bank, sampai Rp2 miliar per nasabah per bank.' },
        { q: 'E-wallet paling cocok untuk…', o: ['Bayar sehari-hari', 'Simpan semua tabungan jangka panjang'], a: 0, e: 'E-wallet praktis untuk transaksi. Tabungan jangka panjang lebih cocok di rekening tabungan.' },
        { q: 'Ada rekening tabungan khusus pelajar dengan setoran awal ringan. Namanya…', o: ['SimPel (Simpanan Pelajar)', 'Kartu kredit'], a: 0, e: 'SimPel adalah program tabungan pelajar yang didorong OJK dan tersedia di banyak bank.' }
      ]},
      { title: 'PIN dan OTP', img: 'locked', qs: [
        { q: 'Seseorang mengaku petugas bank minta kode OTP kamu. Kamu…', o: ['Jangan kasih, siapa pun dia', 'Kasih kalau sopan'], a: 0, e: 'Petugas bank asli tidak pernah minta OTP. OTP hanya untuk kamu.' },
        { q: 'PIN yang paling aman?', o: ['Angka acak yang tidak berhubungan denganmu', 'Tanggal lahir', '123456'], a: 0, e: 'Tanggal lahir dan urutan angka gampang ditebak orang lain.' },
        { q: 'Boleh tidak berbagi PIN dengan sahabat?', o: ['Tidak, PIN itu rahasia', 'Boleh kalau sahabat dekat'], a: 0, e: 'PIN hanya untuk kamu. Kalau sudah terlanjur, ganti PIN-nya.' },
        { q: 'HP hilang dan ada aplikasi bank di dalamnya. Langkah pertama?', o: ['Hubungi bank untuk blokir akses', 'Tunggu HP ketemu'], a: 0, e: 'Segera hubungi call center resmi bank supaya akunmu diamankan.' }
      ]},
      { title: 'Penipuan online', img: 'mobile_phone', qs: [
        { q: 'Kamu dapat pesan "Selamat, kamu menang hadiah! Klik link ini." Sebaiknya…', o: ['Abaikan dan jangan klik', 'Klik dulu, siapa tahu benar'], a: 0, e: 'Hadiah tiba-tiba yang minta klik link atau data pribadi hampir selalu penipuan.' },
        { q: 'Ada yang kirim file .apk lewat chat mengaku kurir. Kamu…', o: ['Jangan dibuka', 'Install supaya tahu isinya'], a: 0, e: 'File .apk dari orang tak dikenal bisa mencuri data di HP-mu.' },
        { q: 'Pinjaman online yang aman itu…', o: ['Terdaftar dan diawasi OJK', 'Yang paling cepat cair tanpa syarat'], a: 0, e: 'Cek legalitasnya di situs OJK atau kontak OJK 157. Yang ilegal sering menagih dengan cara kasar.' },
        { q: 'Teman di medsos mendadak minta transfer uang. Kamu…', o: ['Konfirmasi lewat telepon atau langsung dulu', 'Langsung transfer'], a: 0, e: 'Akun teman bisa dibajak. Pastikan dulu lewat jalur lain.' }
      ]}
    ]
  }
];

window.GLOSSARY = [
  ['Anggaran', 'Rencana memakai uang: berapa untuk kebutuhan, keinginan, dan tabungan.'],
  ['Inflasi', 'Kenaikan harga barang dari waktu ke waktu, jadi uang yang sama dapat barang lebih sedikit.'],
  ['Dana darurat', 'Uang simpanan khusus untuk kejadian penting yang tidak terduga.'],
  ['OTP', 'Kode sekali pakai untuk memastikan transaksi benar-benar dari kamu. Jangan pernah dibagikan.'],
  ['LPS', 'Lembaga Penjamin Simpanan. Menjamin simpanan nasabah di bank sesuai ketentuan.'],
  ['OJK', 'Otoritas Jasa Keuangan. Mengawasi bank, asuransi, dan pinjaman online resmi.']
];
