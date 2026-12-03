// Materi digidaw: 4 unit × 6 level (latihan, kasus, latihan, latihan, kasus, latihan berat). a = indeks jawaban benar, e = penjelasan singkat.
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

/* Levels per unit: practice → case story → practice → practice → case story → hard.
   Case stories are fictional students with worked numbers; questions analyse the case.
   Original lessons keep their old ids ("u-l") so saved progress still matches. */
(() => {
  const ADD = [
    { // Unit 1: Kenalan sama uang
      s1: { id: '0-s1', type: 'story', title: 'Kasus: Uang saku Bima', who: 'koko', story: [
        'Bima kelas 11. Uang sakunya Rp250.000 per minggu untuk 5 hari sekolah.',
        'Senin dia top up game Rp100.000. Senin sampai Rabu dia makan siang 3 × Rp15.000 dan naik angkot 3 × Rp10.000.',
        'Dia juga beli boba dua kali (2 × Rp25.000) dan patungan nonton Rp25.000.',
        'Rabu sore dompetnya kosong, padahal Kamis dan Jumat dia masih harus makan dan naik angkot.'],
        facts: [['Uang saku', 'Rp250.000 / minggu'], ['Makan + angkot', 'Rp25.000 / hari'], ['Top up game', 'Rp100.000'], ['Boba + nonton', 'Rp75.000']],
        qs: [
          { q: 'Berapa total yang Bima pakai untuk keinginan (game, boba, nonton)?', o: ['Rp75.000', 'Rp175.000', 'Rp250.000'], a: 1, e: '100.000 + 50.000 + 25.000 = 175.000. Itu 70% dari uang sakunya.' },
          { q: 'Pengeluaran mana yang paling bikin uangnya cepat habis?', o: ['Angkot', 'Makan siang', 'Top up game Rp100.000'], a: 2, e: 'Satu kali top up memakan 40% uang saku seminggu, di hari pertama pula.' },
          { q: 'Berapa yang seharusnya Bima simpan untuk kebutuhan Kamis dan Jumat?', o: ['Rp25.000', 'Rp50.000', 'Rp100.000'], a: 1, e: 'Kebutuhannya Rp25.000 per hari × 2 hari = Rp50.000.' },
          { q: 'Rencana paling masuk akal untuk minggu depan?', o: ['Sisihkan dulu Rp125.000 untuk kebutuhan 5 hari, sisanya baru buat keinginan', 'Top up lebih kecil tapi tiap hari', 'Pinjam teman tiap Kamis'], a: 0, e: '5 hari × Rp25.000 = Rp125.000 aman di awal. Sisa Rp125.000 bisa dibagi untuk keinginan dan tabungan.' }
        ]},
      p: { id: '0-p1', type: 'practice', title: 'Urutan prioritas', qs: [
        { q: 'Urutan yang sehat saat terima uang saku?', o: ['Keinginan, kebutuhan, tabungan', 'Kebutuhan, tabungan, keinginan', 'Tabungan saja'], a: 1, e: 'Pastikan kebutuhan aman, sisihkan tabungan, baru belanja keinginan.' },
        { q: 'Buku tulis untuk ujian minggu depan termasuk…', o: ['Kebutuhan', 'Keinginan'], a: 0, e: 'Kamu memerlukannya untuk sekolah, jadi kebutuhan.' },
        { q: 'Tas baru padahal tas lama masih bagus termasuk…', o: ['Kebutuhan', 'Keinginan'], a: 1, e: 'Tas lama masih berfungsi, jadi tas baru adalah keinginan.' },
        { q: 'Cara cepat menguji sebuah keinginan?', o: ['Tunggu 2–3 hari, kalau masih pengin baru rencanakan', 'Langsung beli sebelum kehabisan', 'Tanya harga ke teman'], a: 0, e: 'Jeda beberapa hari memisahkan keinginan sesaat dari yang benar-benar kamu mau.' }
      ]},
      s2: { id: '0-s2', type: 'story', title: 'Kasus: Bakso langganan Sari', who: 'dompi', story: [
        'Tiap Jumat Sari makan bakso di dekat sekolah. Tahun lalu harganya Rp12.000.',
        'Tahun ini harganya Rp15.000, padahal uang jajan Sari tetap Rp50.000 per minggu.',
        'Sari kesal dan bilang, "Uangku kok rasanya makin kecil ya?"'],
        facts: [['Harga lama', 'Rp12.000'], ['Harga baru', 'Rp15.000'], ['Uang jajan', 'Rp50.000 / minggu (tetap)']],
        qs: [
          { q: 'Harga bakso naik berapa rupiah?', o: ['Rp2.000', 'Rp3.000', 'Rp15.000'], a: 1, e: '15.000 − 12.000 = 3.000.' },
          { q: 'Kenaikannya berapa persen?', o: ['20%', '25%', '30%'], a: 1, e: '3.000 ÷ 12.000 = 0,25, jadi 25%.' },
          { q: 'Kenapa Sari merasa uangnya "mengecil"?', o: ['Uangnya hilang', 'Daya belinya turun karena harga naik', 'Banknya memotong saldo'], a: 1, e: 'Jumlah uangnya sama, tapi barang yang bisa dibeli lebih sedikit. Itu efek inflasi.' },
          { q: 'Respons paling sehat dari Sari?', o: ['Utang ke teman supaya tetap jajan sama', 'Atur ulang anggaran jajan atau cari pilihan lain yang setara', 'Berhenti makan siang'], a: 1, e: 'Saat harga naik, susun ulang anggaran. Jangan sampai mengorbankan kebutuhan atau berutang.' }
        ]}
    },
    { // Unit 2: Jago nabung
      s1: { id: '1-s1', type: 'story', title: 'Kasus: HP impian Nadia', who: 'dawi', story: [
        'Nadia ingin HP seharga Rp2.400.000. Uang sakunya Rp300.000 per minggu.',
        'Sekarang dia menabung Rp60.000 tiap minggu, langsung saat terima uang saku.',
        'Nadia juga bisa jualan stiker buatan sendiri ke teman sekelas.'],
        facts: [['Target', 'Rp2.400.000'], ['Uang saku', 'Rp300.000 / minggu'], ['Nabung sekarang', 'Rp60.000 / minggu']],
        qs: [
          { q: 'Dengan Rp60.000 per minggu, berapa minggu sampai target?', o: ['24 minggu', '40 minggu', '60 minggu'], a: 1, e: '2.400.000 ÷ 60.000 = 40 minggu, hampir 10 bulan.' },
          { q: 'Rp60.000 itu berapa persen dari uang sakunya?', o: ['10%', '20%', '30%'], a: 1, e: '60.000 ÷ 300.000 = 0,2, jadi 20%.' },
          { q: 'Kalau ditambah hasil stiker Rp40.000 per minggu, berapa minggu?', o: ['24 minggu', '30 minggu', '36 minggu'], a: 0, e: '60.000 + 40.000 = 100.000 per minggu. 2.400.000 ÷ 100.000 = 24 minggu.' },
          { q: 'Kenapa Nadia menabung saat terima uang saku, bukan dari sisa?', o: ['Biar tabungan pasti terisi', 'Karena bank tutup akhir minggu', 'Tidak ada bedanya'], a: 0, e: 'Sisa di akhir minggu sering tidak ada. Menyisihkan di awal bikin rutin.' }
        ]},
      p: { id: '1-p1', type: 'practice', title: 'Tempat nabung', qs: [
        { q: 'Tempat nabung yang saldonya tercatat dan aman?', o: ['Rekening bank resmi', 'Laci meja', 'Dititip ke kenalan online'], a: 0, e: 'Bank resmi mencatat saldo dan lebih aman dari hilang.' },
        { q: 'Celengan di rumah cocok untuk…', o: ['Latihan rutin nabung recehan', 'Menyimpan uang sangat besar bertahun-tahun'], a: 0, e: 'Celengan bagus untuk kebiasaan, tapi uang besar lebih aman di bank.' },
        { q: 'Kenapa rekening tabungan sebaiknya dipisah dari uang jajan?', o: ['Supaya tidak ikut terpakai', 'Supaya kena biaya', 'Biar ribet'], a: 0, e: 'Tempat terpisah mengurangi godaan memakai tabungan.' },
        { q: 'Pelajar bisa punya tabungan atas nama sendiri lewat…', o: ['Program tabungan pelajar di bank, biasanya didampingi orang tua atau sekolah', 'Akun media sosial', 'Grup chat kelas'], a: 0, e: 'Banyak bank punya produk tabungan pelajar. Tanyakan syaratnya ke bank bersama orang tua.' }
      ]},
      s2: { id: '1-s2', type: 'story', title: 'Kasus: Layar HP Raka retak', who: 'dawi', story: [
        'Raka sudah menabung Rp500.000 untuk sepatu futsal seharga Rp500.000.',
        'Seminggu sebelum beli, HP-nya jatuh dan layarnya retak. Biaya servis Rp300.000.',
        'HP itu dipakai untuk tugas sekolah. Raka belum punya dana darurat.'],
        facts: [['Tabungan', 'Rp500.000'], ['Servis layar', 'Rp300.000'], ['Harga sepatu', 'Rp500.000']],
        qs: [
          { q: 'Apa itu dana darurat?', o: ['Uang untuk belanja diskon', 'Uang cadangan untuk kejadian tak terduga', 'Uang untuk traktir teman'], a: 1, e: 'Dana darurat dipakai saat ada kejadian mendadak yang penting, seperti HP rusak.' },
          { q: 'Kalau servis dibayar dari tabungan, berapa sisanya?', o: ['Rp100.000', 'Rp200.000', 'Rp300.000'], a: 1, e: '500.000 − 300.000 = 200.000.' },
          { q: 'Berapa lagi yang harus ditabung untuk sepatu?', o: ['Rp200.000', 'Rp300.000', 'Rp500.000'], a: 1, e: 'Sepatu Rp500.000 − sisa Rp200.000 = Rp300.000.' },
          { q: 'Pelajaran terbaik dari kasus Raka?', o: ['Jangan pernah servis HP', 'Mulai dana darurat kecil di luar tabungan target', 'Simpan semua uang di dompet'], a: 1, e: 'Dana darurat terpisah melindungi tabungan target dari kejadian mendadak.' }
        ]}
    },
    { // Unit 3: Belanja cerdas
      s1: { id: '2-s1', type: 'story', title: 'Kasus: Flash sale tengah malam', who: 'dompi', story: [
        'Jam 23.00 Dinda lihat flash sale earbuds Rp199.000, "harga asli Rp399.000", sisa waktu 2 jam.',
        'Ongkirnya Rp20.000. Toko resmi lain menjual barang sama Rp229.000 gratis ongkir.',
        'Earphone Dinda yang lama sebenarnya masih bagus.'],
        facts: [['Flash sale', 'Rp199.000 + ongkir Rp20.000'], ['Toko lain', 'Rp229.000, gratis ongkir'], ['Earphone lama', 'Masih berfungsi']],
        qs: [
          { q: 'Total yang dibayar kalau ikut flash sale?', o: ['Rp199.000', 'Rp219.000', 'Rp229.000'], a: 1, e: '199.000 + 20.000 = 219.000.' },
          { q: 'Hematnya dibanding toko lain berapa?', o: ['Rp10.000', 'Rp30.000', 'Rp200.000'], a: 0, e: '229.000 − 219.000 = 10.000, jauh dari "hemat Rp200.000".' },
          { q: 'Trik apa yang dipakai penjual?', o: ['Hitung mundur supaya buru-buru', 'Garansi panjang', 'Ulasan jujur'], a: 0, e: 'Waktu terbatas dan harga coret membuat orang memutuskan tanpa berpikir.' },
          { q: 'Pertanyaan pertama yang sebaiknya Dinda ajukan?', o: ['Warna apa yang paling bagus?', 'Aku butuh ini, atau earphone lama masih cukup?', 'Bisa dapat diskon lagi nggak?'], a: 1, e: 'Kalau tidak dibutuhkan, diskon sebesar apa pun tetap pengeluaran.' }
        ]},
      p: { id: '2-p1', type: 'practice', title: 'Harga per satuan', qs: [
        { q: 'Susu 250 ml Rp5.000 atau 1 liter Rp16.000. Mana lebih murah per 100 ml?', o: ['250 ml (Rp2.000/100 ml)', '1 liter (Rp1.600/100 ml)', 'Sama saja'], a: 1, e: '5.000 ÷ 2,5 = 2.000; 16.000 ÷ 10 = 1.600 per 100 ml.' },
        { q: 'Kemasan besar lebih hemat hanya kalau…', o: ['Isinya habis terpakai sebelum rusak', 'Bungkusnya lebih keren', 'Selalu, tanpa syarat'], a: 0, e: 'Kalau sisanya basi atau terbuang, kemasan besar malah lebih mahal.' },
        { q: 'Pulpen 3 buah Rp9.000 vs 1 buah Rp3.500. Harga per pulpen paket?', o: ['Rp3.000', 'Rp3.500', 'Rp9.000'], a: 0, e: '9.000 ÷ 3 = 3.000, lebih murah Rp500 per pulpen.' },
        { q: 'Biaya yang sering lupa dihitung saat belanja online?', o: ['Ongkir dan biaya layanan', 'Warna kemasan', 'Nama toko'], a: 0, e: 'Bandingkan total akhir, bukan harga barangnya saja.' }
      ]},
      s2: { id: '2-s2', type: 'story', title: 'Kasus: Langganan Fajar', who: 'koko', story: [
        'Fajar punya tiga langganan: musik Rp55.000, film Rp65.000, dan game Rp49.000 per bulan.',
        'Langganan game awalnya uji coba gratis, lalu otomatis bayar karena Fajar lupa membatalkan.',
        'Aplikasi film cuma dia buka sebulan sekali.'],
        facts: [['Musik', 'Rp55.000 / bulan'], ['Film', 'Rp65.000 / bulan'], ['Game', 'Rp49.000 / bulan']],
        qs: [
          { q: 'Total langganan Fajar per bulan?', o: ['Rp149.000', 'Rp169.000', 'Rp189.000'], a: 1, e: '55.000 + 65.000 + 49.000 = 169.000.' },
          { q: 'Kalau dibiarkan setahun, totalnya?', o: ['Rp1.690.000', 'Rp2.028.000', 'Rp2.280.000'], a: 1, e: '169.000 × 12 = 2.028.000.' },
          { q: 'Langganan mana paling masuk akal dibatalkan dulu?', o: ['Film yang cuma dibuka sebulan sekali', 'Musik yang dipakai tiap hari', 'Semua harus tetap'], a: 0, e: 'Rp65.000 untuk sekali tonton itu mahal per pemakaian.' },
          { q: 'Kebiasaan yang mencegah kasus uji coba ini?', o: ['Catat tanggal uji coba berakhir dan pasang pengingat', 'Jangan pernah pakai aplikasi', 'Ganti HP'], a: 0, e: 'Pengingat sehari sebelum uji coba habis memberi waktu untuk memutuskan.' }
        ]}
    },
    { // Unit 4: Uang digital aman
      s1: { id: '3-s1', type: 'story', title: 'Kasus: "Selamat, kamu menang!"', who: 'gembok', story: [
        'Tia dapat DM dari akun yang mirip toko online terkenal: dia menang HP dari giveaway.',
        'Supaya hadiah dikirim, Tia diminta transfer "ongkir dan pajak" Rp150.000.',
        'Lalu akun itu minta kode OTP yang baru masuk ke HP Tia, "untuk verifikasi pemenang".'],
        facts: [['Pengirim', 'Akun mirip toko resmi'], ['Permintaan 1', 'Transfer Rp150.000 dulu'], ['Permintaan 2', 'Kode OTP']],
        qs: [
          { q: 'Tanda bahaya paling jelas di kasus ini?', o: ['Harus bayar dulu untuk dapat hadiah', 'Hadiahnya HP', 'Dikirim lewat DM'], a: 0, e: 'Hadiah asli tidak meminta pemenang transfer uang lebih dulu.' },
          { q: 'Kode OTP boleh dikasih ke siapa?', o: ['Admin toko', 'Teman dekat', 'Tidak ke siapa pun'], a: 2, e: 'OTP adalah kunci akunmu. Pihak resmi tidak pernah memintanya.' },
          { q: 'Langkah yang tepat untuk Tia?', o: ['Transfer biar cepat', 'Jangan balas, cek akun resmi toko, blokir dan laporkan', 'Kirim OTP saja tanpa transfer'], a: 1, e: 'Cek langsung ke akun atau situs resmi, lalu blokir dan laporkan akun palsu.' },
          { q: 'Kalau OTP terlanjur terkirim, apa yang dilakukan dulu?', o: ['Tunggu saja', 'Segera hubungi layanan resmi aplikasi atau bank, ganti PIN dan kata sandi', 'Hapus chat-nya'], a: 1, e: 'Makin cepat akun diamankan, makin kecil kerugiannya. Beri tahu orang tua juga.' }
        ]},
      p: { id: '3-p1', type: 'practice', title: 'Akun tetap aman', qs: [
        { q: 'Kata sandi yang paling kuat?', o: ['Tanggal lahir', 'Kalimat panjang yang hanya kamu tahu', 'password123'], a: 1, e: 'Panjang dan tidak mudah ditebak itu kuncinya.' },
        { q: 'Pakai kata sandi yang sama di semua aplikasi itu…', o: ['Praktis dan aman', 'Berisiko: satu bocor, semua ikut terbuka'], a: 1, e: 'Kata sandi berbeda membatasi kerusakan kalau satu akun bocor.' },
        { q: 'Verifikasi dua langkah gunanya?', o: ['Menambah pengaman selain kata sandi', 'Mempercepat login', 'Menghapus akun'], a: 0, e: 'Orang lain tetap butuh langkah kedua walau tahu kata sandimu.' },
        { q: 'Transaksi di Wi-Fi umum sebaiknya…', o: ['Dihindari, pakai data seluler sendiri', 'Lebih aman', 'Wajib'], a: 0, e: 'Wi-Fi umum bisa diintip. Untuk transaksi, pakai koneksimu sendiri.' }
      ]},
      s2: { id: '3-s2', type: 'story', title: 'Kasus: Pinjaman 5 menit cair', who: 'gembok', story: [
        'Kak Andi, sepupumu, dapat link di grup WhatsApp: pinjaman Rp1.000.000, cair 5 menit, tanpa syarat.',
        'Aplikasinya minta izin akses kontak dan galeri. Biaya admin Rp200.000 langsung dipotong saat cair.',
        'Dalam 14 hari dia harus mengembalikan Rp1.300.000.'],
        facts: [['Pinjaman', 'Rp1.000.000'], ['Potongan admin', 'Rp200.000'], ['Wajib kembali', 'Rp1.300.000 dalam 14 hari']],
        qs: [
          { q: 'Berapa uang yang benar-benar diterima Kak Andi?', o: ['Rp800.000', 'Rp1.000.000', 'Rp1.300.000'], a: 0, e: '1.000.000 − 200.000 potongan admin = 800.000.' },
          { q: 'Total beban biayanya dalam 14 hari?', o: ['Rp300.000', 'Rp500.000', 'Rp200.000'], a: 1, e: 'Bayar 1.300.000, terima 800.000. Bebannya 500.000.' },
          { q: 'Tanda bahaya lainnya?', o: ['Minta akses kontak dan galeri', 'Ada aplikasi', 'Nominalnya bulat'], a: 0, e: 'Akses kontak dan galeri sering dipakai untuk menagih dengan cara mempermalukan.' },
          { q: 'Cara cek pinjaman itu legal atau tidak?', o: ['Lihat jumlah bintang di grup', 'Cek daftar resmi di situs OJK atau hubungi kontak OJK 157', 'Tanya admin grup'], a: 1, e: 'Penyelenggara yang legal terdaftar di OJK. Kalau tidak ada di daftar, jangan dipakai.' }
        ]}
    }
  ];
  const TYPES = ['practice', 'practice', 'hard'];
  window.UNITS.forEach((u, ui) => {
    const [a, b, c] = u.lessons.map((l, li) => ({ ...l, id: `${ui}-${li}`, type: TYPES[li] }));
    const x = ADD[ui];
    u.lessons = [a, x.s1, b, x.p, x.s2, c];
  });
})();
