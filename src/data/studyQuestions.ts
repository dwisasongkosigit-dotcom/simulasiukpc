import { Question } from '../types';

export const STUDY_QUESTIONS: Question[] = [
  // ======================== 1. PPh BADAN & SPT (10 SOAL BELAJAR) ========================
  {
    id: 's1',
    number: 1,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'SPDN vs Status PKP PPN',
    caseTitle: 'Kewajiban Pajak Global Entitas Baru di Indonesia',
    scenario:
      'PT Nusantara Digital berdiri secara sah berdasarkan akta pendirian di Jakarta pada Januari 2026. Seluruh kegiatan awalnya adalah pengembangan perangkat lunak yang dijual ke klien di Indonesia maupun di Singapura. Karena peredaran brutonya baru mencapai Rp1,2 miliar dalam tahun berjalan, manajemen belum mendaftarkan perusahaan sebagai Pengusaha Kena Pajak (PKP) untuk PPN. Atas penghasilan jasa konsultasi dari klien Singapura sebesar Rp400 juta yang masuk ke rekening perusahaan, Direktur Keuangan berpendapat penghasilan dari luar negeri tersebut tidak perlu dilaporkan dalam SPT Tahunan PPh Badan di Indonesia karena PT Nusantara Digital belum berstatus PKP.',
    questionText:
      'Bagaimana analisis perpajakan yang paling tepat atas pendapat Direktur Keuangan PT Nusantara Digital tersebut?',
    options: [
      {
        key: 'A',
        text: 'Pendapat tersebut benar karena kewajiban pelaporan SPT Tahunan PPh Badan baru timbul setelah perusahaan dikukuhkan sebagai PKP.',
      },
      {
        key: 'B',
        text: 'Pendapat tersebut keliru karena sebagai badan yang didirikan di Indonesia, perusahaan merupakan SPDN yang wajib melaporkan seluruh penghasilan dari dalam maupun luar negeri dalam SPT Tahunan PPh Badan, terlepas dari status PKP PPN.',
      },
      {
        key: 'C',
        text: 'Penghasilan dari klien Singapura dikecualikan dari SPT Tahunan PPh Badan karena Singapura merupakan Subjek Pajak Luar Negeri (SPLN).',
      },
      {
        key: 'D',
        text: 'Perusahaan hanya wajib melaporkan penghasilan dalam negeri pada SPT Tahunan, sedangkan penghasilan luar negeri otomatis diselesaikan dengan PPh Pasal 26.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Berdasarkan konsep SPDN (Subjek Pajak Dalam Negeri), badan yang didirikan atau bertempat kedudukan di Indonesia merupakan SPDN dengan cakupan kewajiban pajak atas penghasilan dari dalam maupun luar negeri sesuai ketentuan PPh. Status subjek pajak PPh berbeda dari status PKP (Pengusaha Kena Pajak) untuk PPN. Oleh karena itu, penghasilan dari klien Singapura tetap wajib diperhitungkan dan dilaporkan dalam SPT Tahunan PPh Badan.',
    keyTerms: ['SPDN', 'PKP', 'SPT Tahunan PPh Badan'],
  },
  {
    id: 's2',
    number: 2,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Koreksi Fiskal Positif & Negatif',
    caseTitle: 'Rekonsiliasi Fiskal PT Maju Sejahtera',
    scenario:
      'Pada tahun pajak 2025, PT Maju Sejahtera mencatat Laba Sebelum Pajak (komersial) sebesar Rp2.400.000.000. Dalam laporan laba rugi komersial tersebut terdapat beberapa pos berikut: (1) Beban sanksi administrasi dan denda pajak sebesar Rp120.000.000; (2) Beban entertainment tanpa bukti pendukung dan tanpa daftar nominatif sebesar Rp80.000.000; (3) Pendapatan sewa gudang milik perusahaan yang telah dipotong PPh Final Pasal 4 ayat (2) sebesar Rp300.000.000; dan (4) Beban gaji karyawan tetap yang didukung bukti sah sebesar Rp650.000.000.',
    questionText:
      'Berapakah Penghasilan Kena Pajak (PKP) PT Maju Sejahtera setelah dilakukan rekonsiliasi fiskal atas pos-pos di atas?',
    options: [
      { key: 'A', text: 'Rp2.300.000.000' },
      { key: 'B', text: 'Rp2.600.000.000' },
      { key: 'C', text: 'Rp2.900.000.000' },
      { key: 'D', text: 'Rp2.100.000.000' },
    ],
    correctKey: 'A',
    explanation:
      'Perhitungan Rekonsiliasi Fiskal:\n• Laba Komersial = Rp2.400.000.000\n• Koreksi Fiskal Positif (Non-Deductible Expense): Denda pajak (+Rp120.000.000) + Beban entertainment tanpa bukti/daftar nominatif (+Rp80.000.000) = +Rp200.000.000.\n• Koreksi Fiskal Negatif: Pendapatan sewa gudang yang telah dikenai PPh Final Pasal 4(2) dikeluarkan dari PKP reguler (-Rp300.000.000).\n• Beban gaji karyawan merupakan Deductible Expense sehingga tidak dikoreksi.\n• PKP = Rp2.400.000.000 + Rp200.000.000 - Rp300.000.000 = Rp2.300.000.000.',
    keyTerms: ['Koreksi Fiskal Positif', 'Koreksi Fiskal Negatif', 'Deductible Expense', 'Non-Deductible Expense', 'PKP'],
    requiresCalculator: true,
  },
  {
    id: 's3',
    number: 3,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'HPP & Rekonsiliasi Persediaan',
    caseTitle: 'Kesalahan Penilaian Persediaan Akhir PT Niaga Raya',
    scenario:
      'PT Niaga Raya (perusahaan perdagangan) memiliki data persediaan tahun berjalan: Persediaan awal Rp450.000.000, Pembelian bersih selama tahun berjalan Rp3.200.000.000, dan Penjualan bersih Rp4.600.000.000. Pada awalnya staf akuntansi mencatat saldo persediaan akhir sebesar Rp350.000.000. Namun saat rekonsiliasi fisik akhir tahun, ditemukan barang dagangan senilai Rp150.000.000 di gudang cabang yang belum tercatat sehingga persediaan akhir yang benar adalah Rp500.000.000.',
    questionText:
      'Berapakah Harga Pokok Penjualan (HPP) yang benar dan apa dampaknya terhadap laba kotor sebelum biaya usaha?',
    options: [
      {
        key: 'A',
        text: 'HPP yang benar Rp3.150.000.000; koreksi ini meningkatkan laba kotor sebesar Rp150.000.000.',
      },
      {
        key: 'B',
        text: 'HPP yang benar Rp3.300.000.000; koreksi ini menurunkan laba kotor sebesar Rp150.000.000.',
      },
      {
        key: 'C',
        text: 'HPP yang benar Rp3.150.000.000; koreksi ini menurunkan laba kotor sebesar Rp150.000.000.',
      },
      {
        key: 'D',
        text: 'HPP yang benar Rp4.150.000.000; tidak ada dampak terhadap laba kotor.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Formula HPP = Persediaan Awal + Pembelian Bersih - Persediaan Akhir.\n• HPP awal (persediaan akhir Rp350 jt) = Rp450 jt + Rp3.200 jt - Rp350 jt = Rp3.300.000.000.\n• HPP yang benar (persediaan akhir Rp500 jt) = Rp450 jt + Rp3.200 jt - Rp500 jt = Rp3.150.000.000.\nKarena HPP turun Rp150.000.000, maka Laba Kotor (Penjualan - HPP) meningkat Rp150.000.000.',
    keyTerms: ['HPP'],
    requiresCalculator: true,
  },
  {
    id: 's4',
    number: 4,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Fasilitas Pengurangan Tarif Pasal 31E',
    caseTitle: 'Penghitungan PPh Badan dengan Fasilitas Pasal 31E',
    scenario:
      'PT Karya Mandiri adalah wajib pajak badan dalam negeri yang membukukan peredaran bruto (omzet) komersial sekaligus fiskal pada tahun pajak 2025 sebesar Rp12.000.000.000. Setelah dilakukan rekonsiliasi fiskal, perusahaan memperoleh Penghasilan Kena Pajak (PKP) sebesar Rp1.500.000.000. Perusahaan menggunakan tarif umum PPh Badan 22% dan memenuhi seluruh persyaratan fasilitas pengurangan tarif 50% sesuai Pasal 31E UU PPh (bukan skema PPh Final UMKM).',
    questionText:
      'Berapakah jumlah PPh Badan Terutang PT Karya Mandiri untuk tahun pajak 2025?',
    options: [
      { key: 'A', text: 'Rp165.000.000' },
      { key: 'B', text: 'Rp264.000.000' },
      { key: 'C', text: 'Rp330.000.000' },
      { key: 'D', text: 'Rp210.000.000' },
    ],
    correctKey: 'B',
    explanation:
      'Karena peredaran bruto Rp12 miliar berada di antara Rp4,8 miliar hingga Rp50 miliar:\n1. Bagian PKP mendapat fasilitas = (Rp4.800.000.000 / Rp12.000.000.000) × Rp1.500.000.000 = Rp600.000.000.\n   PPh tarif fasilitas (50% × 22% = 11%) = 11% × Rp600.000.000 = Rp66.000.000.\n2. Bagian PKP tanpa fasilitas = Rp1.500.000.000 - Rp600.000.000 = Rp900.000.000.\n   PPh tarif normal (22%) = 22% × Rp900.000.000 = Rp198.000.000.\n3. Total PPh Terutang = Rp66.000.000 + Rp198.000.000 = Rp264.000.000.',
    keyTerms: ['Pasal 31E', 'PPh Terutang', 'PKP'],
    requiresCalculator: true,
  },
  {
    id: 's5',
    number: 5,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Kompensasi Kerugian Fiskal',
    caseTitle: 'Pemanfaatan Rugi Fiskal Tahun Sebelumnya',
    scenario:
      'PT Sinar Logistik memiliki riwayat penghasilan neto fiskal sebagai berikut: Tahun 2021 mengalami rugi fiskal Rp950.000.000; Tahun 2022 mengalami rugi fiskal Rp300.000.000; Tahun 2023 memperoleh laba fiskal Rp400.000.000; Tahun 2024 memperoleh laba fiskal Rp350.000.000. Pada Tahun 2025, PT Sinar Logistik membukukan laba neto fiskal sebesar Rp800.000.000.',
    questionText:
      'Dengan memanfaatkan kompensasi kerugian fiskal secara berurutan sesuai masa pemanfaatan 5 tahun, berapakah Penghasilan Kena Pajak (PKP) Tahun 2025 dan sisa rugi fiskal yang masih dapat dikompensasikan ke tahun 2026?',
    options: [
      {
        key: 'A',
        text: 'PKP 2025 sebesar Rp300.000.000 dan sisa rugi fiskal ke 2026 adalah Rp0.',
      },
      {
        key: 'B',
        text: 'PKP 2025 sebesar Rp800.000.000 dan sisa rugi fiskal 2022 hangus seluruhnya.',
      },
      {
        key: 'C',
        text: 'PKP 2025 sebesar Rp500.000.000 dan sisa rugi fiskal ke 2026 sebesar Rp200.000.000.',
      },
      {
        key: 'D',
        text: 'PKP 2025 sebesar Rp150.000.000 dan sisa rugi fiskal ke 2026 sebesar Rp150.000.000.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Penelusuran Kompensasi Kerugian Fiskal:\n• Rugi 2021 = Rp950 jt: dipakai tahun 2023 (Rp400 jt) + tahun 2024 (Rp350 jt) → sisa Rp200 jt, yang dipakai habis pada tahun 2025.\n• Rugi 2022 = Rp300 jt: dipakai habis pada tahun 2025 untuk menyerap sisa laba.\n• Total kompensasi tahun 2025 = Rp200 jt + Rp300 jt = Rp500 jt.\n• PKP Tahun 2025 = Rp800 jt - Rp500 jt = Rp300.000.000. Sisa rugi fiskal ke 2026 adalah Rp0.',
    keyTerms: ['Kompensasi Kerugian Fiskal', 'PKP'],
    requiresCalculator: true,
  },
  {
    id: 's6',
    number: 6,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Kredit Pajak vs PPh Final & PPh Pasal 25',
    caseTitle: 'Menghitung PPh Kurang Bayar Akhir Tahun',
    scenario:
      'Pada akhir tahun pajak 2025, PT Bahari Makmur menghitung PPh Badan Terutang atas PKP reguler sebesar Rp880.000.000. Selama tahun 2025, perusahaan memiliki catatan pembayaran dan pemotongan pajak berikut: (1) Bukti Potong PPh Pasal 23 atas jasa teknik yang sah sebesar Rp45.000.000; (2) Bukti Pungut PPh Pasal 22 Impor sebesar Rp135.000.000; (3) Bukti Potong PPh Final Pasal 4 ayat (2) atas bunga deposito dan sewa tanah/bangunan sebesar Rp60.000.000; dan (4) Angsuran PPh Pasal 25 yang telah disetor selama Januari–Desember 2025 sebesar Rp420.000.000.',
    questionText:
      'Berapakah jumlah PPh yang masih harus dibayar (Kurang Bayar) saat pelaporan SPT Tahunan PPh Badan PT Bahari Makmur?',
    options: [
      { key: 'A', text: 'Rp220.000.000' },
      { key: 'B', text: 'Rp280.000.000' },
      { key: 'C', text: 'Rp415.000.000' },
      { key: 'D', text: 'Rp340.000.000' },
    ],
    correctKey: 'B',
    explanation:
      'Kredit pajak yang dapat diperhitungkan hanyalah PPh nonfinal dan angsuran PPh 25:\n• PPh 23 = Rp45.000.000\n• PPh 22 Impor = Rp135.000.000\n• PPh Pasal 25 = Rp420.000.000\n• PPh Final Pasal 4(2) (Rp60 jt) TIDAK dapat dikreditkan terhadap PPh nonfinal.\nTotal Kredit Pajak = Rp45 jt + Rp135 jt + Rp420 jt = Rp600.000.000.\nPPh Kurang Bayar = Rp880.000.000 - Rp600.000.000 = Rp280.000.000.',
    keyTerms: ['PPh Terutang', 'Kredit Pajak', 'PPh Pasal 25', 'PPh Pasal 4 ayat (2)'],
    requiresCalculator: true,
  },
  {
    id: 's7',
    number: 7,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Penyusutan Fiskal & Amortisasi Fiskal',
    caseTitle: 'Perlakuan Aset Berwujud dan Lisensi Perangkat Lunak',
    scenario:
      'PT Cakrawala Manufaktur membeli mesin produksi seharga Rp1.600.000.000 (kelompok 2 fiskal, masa manfaat 8 tahun, metode garis lurus fiskal) namun secara komersial disusutkan 10 tahun. Di tahun yang sama, perusahaan juga membayar Rp400.000.000 untuk memperoleh lisensi software ERP dengan masa manfaat 4 tahun (kelompok 1 harta tak berwujud fiskal, garis lurus). Dalam laporan komersial, bagian akuntansi mencatat beban penyusutan mesin Rp160.000.000 dan membebankan sekaligus biaya lisensi ERP Rp400.000.000 sebagai biaya operasional tahun berjalan.',
    questionText:
      'Bagaimana penyesuaian fiskal yang tepat atas kedua pos aset tersebut dalam rekonsiliasi fiskal tahun pertama (asumsi digunakan setahun penuh)?',
    options: [
      {
        key: 'A',
        text: 'Penyusutan mesin memerlukan koreksi negatif Rp40.000.000, dan lisensi ERP memerlukan koreksi positif Rp300.000.000.',
      },
      {
        key: 'B',
        text: 'Penyusutan mesin memerlukan koreksi positif Rp40.000.000, dan lisensi ERP memerlukan koreksi negatif Rp300.000.000.',
      },
      {
        key: 'C',
        text: 'Keduanya tidak perlu dikoreksi karena prinsip konsistensi laporan keuangan komersial mengikat secara fiskal.',
      },
      {
        key: 'D',
        text: 'Penyusutan mesin dikoreksi negatif Rp40.000.000, dan lisensi ERP dikoreksi positif Rp400.000.000 karena harta tak berwujud tidak boleh diamortisasi.',
      },
    ],
    correctKey: 'A',
    explanation:
      '1. Penyusutan Fiskal Mesin = Rp1.600 jt / 8 = Rp200 jt vs Komersial Rp160 jt → biaya fiskal lebih besar Rp40 jt, sehingga dilakukan Koreksi Fiskal Negatif Rp40.000.000.\n2. Amortisasi Fiskal Lisensi ERP = Rp400 jt / 4 = Rp100 jt vs Komersial Rp400 jt → beban komersial terlalu besar Rp300 jt, sehingga dilakukan Koreksi Fiskal Positif Rp300.000.000.',
    keyTerms: ['Penyusutan Fiskal', 'Amortisasi Fiskal', 'Koreksi Fiskal Positif', 'Koreksi Fiskal Negatif'],
    requiresCalculator: true,
  },
  {
    id: 's8',
    number: 8,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Hubungan Istimewa & DER',
    caseTitle: 'Analisis Struktur Utang Afiliasi dan Pembatasan Biaya Pinjaman',
    scenario:
      'PT Graha Konstruksi memiliki rata-rata saldo ekuitas Rp10 miliar dan rata-rata saldo utang sebesar Rp60 miliar (rasio utang terhadap modal / DER mencapai 6:1). Sebagian besar utang berasal dari perusahaan induknya di luar negeri yang memiliki hubungan istimewa, dengan beban bunga tahun berjalan Rp5,4 miliar. Staf pajak junior langsung menyimpulkan bahwa seluruh biaya bunga Rp5,4 miliar otomatis menjadi Non-Deductible Expense karena rasio DER melewati batas ketentuan.',
    questionText:
      'Apa kekeliruan utama dalam kesimpulan staf pajak junior tersebut menurut prinsip perpajakan dan kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Beban bunga tidak pernah dibatasi oleh rasio DER apabila pemberi pinjaman merupakan perusahaan induk.',
      },
      {
        key: 'B',
        text: 'Rasio DER tinggi dan adanya hubungan istimewa tidak membuat seluruh bunga otomatis non-deductible; wajib diuji aturan pembatasan proporsional biaya pinjaman, pengecualian sektor/kondisi tertentu, serta kewajaran suku bunga.',
      },
      {
        key: 'C',
        text: 'Utang dari pihak berelasi luar negeri dikategorikan sebagai tambahan modal sehingga rasio DER menjadi 0:1.',
      },
      {
        key: 'D',
        text: 'Bunga kepada pihak berelasi selalu diperbolehkan penuh sebagai pengurang selama perusahaan mengalami laba komersial.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Sesuai catatan istilah Hubungan Istimewa dan DER dalam Kamus UKP C: Hubungan istimewa tidak otomatis berarti transaksi salah melainkan harus diuji kewajarannya; dan jangan menyimpulkan biaya bunga otomatis seluruhnya tidak deductible hanya dari rasio DER tanpa memeriksa aturan pembatasan proporsional dan daftar pengecualiannya.',
    keyTerms: ['DER', 'Hubungan Istimewa', 'Non-Deductible Expense'],
  },
  {
    id: 's9',
    number: 9,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Angsuran PPh Pasal 25 & Kondisi Khusus',
    caseTitle: 'Penghitungan Angsuran Bulanan Saat Ada Penghasilan Tidak Teratur',
    scenario:
      'Pada tahun pajak 2024, PT Sentral Otomasi memiliki total PPh Terutang Rp600.000.000 dan Kredit Pajak PPh 22/23 sebesar Rp120.000.000. Namun, dari PKP tahun 2024 tersebut terdapat keuntungan penjualan tanah pabrik (penghasilan tidak teratur/insidentil) yang menyumbang PPh terutang sebesar Rp180.000.000. Staf pajak menghitung angsuran PPh Pasal 25 tahun 2025 langsung sebesar 1/12 × (Rp600 jt - Rp120 jt) = Rp40.000.000 per bulan.',
    questionText:
      'Apakah pendekatan staf pajak yang memukul rata angsuran sebesar 1/12 pajak tahun sebelumnya tersebut sudah tepat?',
    options: [
      {
        key: 'A',
        text: 'Sudah tepat karena PPh Pasal 25 dalam segala kondisi selalu dihitung tepat 1/12 dari PPh kurang bayar tahun sebelumnya.',
      },
      {
        key: 'B',
        text: 'Tidak tepat; besaran angsuran PPh Pasal 25 tidak selalu 1/12 pajak tahun sebelumnya dalam semua kondisi—penghasilan tidak teratur dan kondisi khusus (seperti kompensasi rugi) harus dikeluarkan dari dasar penghitungan angsuran.',
      },
      {
        key: 'C',
        text: 'Tidak tepat karena PPh Pasal 25 hanya dibayar satu kali di akhir tahun bersamaan dengan SPT Tahunan.',
      },
      {
        key: 'D',
        text: 'Tidak tepat karena kredit pajak PPh 22/23 tidak boleh mengurangi dasar penghitungan PPh Pasal 25.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Berdasarkan catatan PPh Pasal 25 dalam Kamus UKP C, besaran angsuran PPh Pasal 25 tidak selalu sama dengan 1/12 pajak tahun sebelumnya dalam semua kondisi. Jika tahun sebelumnya terdapat penghasilan tidak teratur atau kompensasi kerugian fiskal yang habis, dasar penghitungan PPh 25 harus disesuaikan agar mencerminkan penghasilan teratur tahun berjalan (pada kasus ini dasar PPh teratur = Rp600 jt - Rp180 jt - Rp120 jt = Rp300 jt → Rp25 jt/bulan).',
    keyTerms: ['PPh Pasal 25', 'Kredit Pajak', 'PPh Terutang'],
    requiresCalculator: true,
  },
  {
    id: 's10',
    number: 10,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Deductible vs Non-Deductible Expense',
    caseTitle: 'Menelaah Beban Pajak Ditanggung Perusahaan dan Biaya Operasional',
    scenario:
      'PT Agraria Mandiri membukukan beberapa beban dalam laporan laba rugi komersial: (1) Gaji karyawan bagian produksi Rp500.000.000; (2) PPh Badan tahun sebelumnya yang dibayar dan dicatat sebagai beban oleh perusahaan sebesar Rp250.000.000; dan (3) Biaya perjalanan dinas pemasaran dengan bukti tiket dan hotel yang lengkap sebesar Rp90.000.000.',
    questionText:
      'Manakah di antara ketiga beban tersebut yang tergolong Non-Deductible Expense dan wajib dikoreksi positif dalam SPT Tahunan PPh Badan?',
    options: [
      { key: 'A', text: 'Hanya gaji karyawan bagian produksi sebesar Rp500.000.000.' },
      { key: 'B', text: 'Hanya PPh Badan yang dibebankan perusahaan sebesar Rp250.000.000.' },
      { key: 'C', text: 'Biaya perjalanan dinas pemasaran dan gaji karyawan produksi.' },
      { key: 'D', text: 'Ketiga pos tersebut seluruhnya tergolong Non-Deductible Expense.' },
    ],
    correctKey: 'B',
    explanation:
      'Sesuai contoh praktik dalam Kamus UKP C: Pajak penghasilan badan yang ditanggung/dibebankan perusahaan adalah Non-Deductible Expense sehingga tidak boleh mengurangi penghasilan bruto (dikoreksi positif Rp250.000.000). Sementara biaya gaji dan perjalanan dinas yang berkaitan langsung dengan kegiatan mendapatkan, menagih, dan memelihara penghasilan (3M) serta didukung bukti memadai merupakan Deductible Expense.',
    keyTerms: ['Deductible Expense', 'Non-Deductible Expense', 'Koreksi Fiskal Positif'],
  },

  // ======================== 2. PAJAK INTERNASIONAL (10 SOAL BELAJAR) ========================
  {
    id: 's11',
    number: 11,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'SPLN & Penentuan BUT (PE)',
    caseTitle: 'Proyek Konstruksi Perusahaan Asing di Kalimantan',
    scenario:
      'Apex Engineering Ltd., badan usaha yang berkedudukan di Negara X (mitra P3B dengan Indonesia), memenangkan kontrak proyek instalasi pembangkit listrik di Kalimantan Timur. Apex Engineering mengirimkan tim insinyur dan menyewa kantor lapangan sementara di lokasi proyek selama 8 bulan berturut-turut. Dalam P3B Indonesia–Negara X, ambang batas waktu proyek konstruksi yang membentuk Permanent Establishment (PE/BUT) adalah lebih dari 6 bulan.',
    questionText:
      'Bagaimana status perpajakan Apex Engineering Ltd. atas laba usaha proyek konstruksi di Kalimantan Timur tersebut?',
    options: [
      {
        key: 'A',
        text: 'Tetap diperlakukan sebagai SPLN non-BUT karena belum mendirikan PT di Indonesia.',
      },
      {
        key: 'B',
        text: 'Aktivitas proyek tersebut dianggap sekadar aktivitas persiapan dan penunjang.',
      },
      {
        key: 'C',
        text: 'Kehadiran proyek yang melampaui ambang batas waktu P3B menimbulkan Bentuk Usaha Tetap (BUT/PE), sehingga Indonesia memiliki hak pemajakan atas laba usaha yang diatribusikan ke BUT tersebut.',
      },
      {
        key: 'D',
        text: 'Seluruh hak pemajakan laba usaha proyek menjadi milik Negara X berdasarkan prinsip Tax Residence.',
      },
    ],
    correctKey: 'C',
    explanation:
      'Apabila perusahaan asing menjalankan proyek konstruksi di Indonesia melebihi jangka waktu yang ditentukan dalam UU domestik dan P3B (lebih dari 6 bulan), maka terbentuklah BUT/PE. Indonesia berhak memajaki laba usaha yang diatribusikan ke BUT tersebut.',
    keyTerms: ['BUT', 'PE', 'SPLN', 'P3B'],
  },
  {
    id: 's12',
    number: 12,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'P3B, SKD/CoR, Treaty Shopping & Beneficial Owner',
    caseTitle: 'Penggunaan Entitas Perantara untuk Royalti Lintas Negara',
    scenario:
      'PT Tekno Indonesia membayar royalti lisensi paten sebesar Rp2.000.000.000 kepada Orion Holding B.V. di Negara M (tarif royalti P3B Indonesia–Negara M adalah 10%, tarif domestik PPh 26 adalah 20%). Orion Holding B.V. menyerahkan CoR/SKD yang sah dari Negara M. Namun secara substansi, Orion Holding B.V. tidak mengendalikan paten dan wajib meneruskan 96% royalti dalam 3 hari kepada induknya di Negara Z (non-mitra P3B).',
    questionText:
      'Berdasarkan prinsip anti-penghindaran pajak internasional, apakah tarif P3B 10% dapat diterapkan atas pembayaran royalti tersebut?',
    options: [
      {
        key: 'A',
        text: 'Ya, tarif P3B 10% wajib diterapkan karena CoR/SKD telah diserahkan.',
      },
      {
        key: 'B',
        text: 'Tidak, karena struktur ini terindikasi Treaty Shopping dan Orion Holding B.V. bukan Beneficial Owner (BO), sehingga tarif domestik PPh Pasal 26 (20%) berlaku.',
      },
      {
        key: 'C',
        text: 'Tarif yang berlaku adalah 0% karena royalti langsung diteruskan ke Negara Z.',
      },
      {
        key: 'D',
        text: 'Pemotongan menggunakan tarif PPh Pasal 23 sebesar 15%.',
      },
    ],
    correctKey: 'B',
    explanation:
      'SKD/CoR saja tidak cukup untuk menerapkan tarif P3B apabila penerima bukan Beneficial Owner (BO) yang sesungguhnya dan struktur transaksi merupakan Treaty Shopping (entitas perantara tanpa substansi ekonomi). Oleh karena itu, manfaat P3B ditolak dan berlaku PPh Pasal 26 sebesar 20% = Rp400.000.000.',
    keyTerms: ['CoR / SKD', 'Treaty Shopping', 'Beneficial Owner', 'P3B', 'PPh Pasal 26'],
    requiresCalculator: true,
  },
  {
    id: 's13',
    number: 13,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Dual Residence & Tie-Breaker Rule',
    caseTitle: 'Penentuan Domisili Pajak Ekspatriat di Dua Negara',
    scenario:
      'Tuan Kenji (warga negara Jepang) ditugaskan ke Jakarta selama 240 hari dalam satu tahun kalender sehingga memenuhi kriteria Tax Resident menurut hukum domestik Indonesia. Di saat yang sama, berdasarkan hukum domestik Jepang, Tuan Kenji juga dianggap penduduk pajak Jepang karena keluarganya tetap tinggal di Tokyo.',
    questionText:
      'Manakah urutan kriteria yang lazim dianalisis dalam Tie-Breaker Rule pada P3B untuk menyelesaikan status dual residence orang pribadi tersebut?',
    options: [
      {
        key: 'A',
        text: 'Lokasi rekening bank terbesar → kewarganegaraan → lama tinggal di hotel → lokasi kantor pusat.',
      },
      {
        key: 'B',
        text: 'Tempat tinggal tetap → pusat kepentingan vital → tempat kebiasaan tinggal → kewarganegaraan → prosedur persetujuan antarotoritas.',
      },
      {
        key: 'C',
        text: 'Kewarganegaraan langsung menentukan negara domisili tanpa memeriksa kriteria lain.',
      },
      {
        key: 'D',
        text: 'Menjumlahkan tarif pajak kedua negara dan membagi dua pajak terutangnya secara prorata.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Ketika terjadi dual residence pada orang pribadi, P3B menerapkan Tie-Breaker Rule secara bertahap: tempat tinggal tetap (permanent home), pusat kepentingan vital, tempat kebiasaan tinggal, kewarganegaraan, dan prosedur persetujuan antarotoritas sesuai bunyi P3B terkait.',
    keyTerms: ['Tie-Breaker Rule', 'Tax Residence', 'P3B'],
  },
  {
    id: 's14',
    number: 14,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Transfer Pricing, ALP & TP Doc',
    caseTitle: 'Uji Kewajaran Margin Distributor Afiliasi',
    scenario:
      'PT Indo Distribusi adalah anak perusahaan dari Global Tech Pte. Ltd. di Singapura dan membeli seluruh produk elektronik dari induknya untuk dijual kembali di Indonesia. Operating margin PT Indo Distribusi hanya 0,8%, padahal distributor independen yang sebanding memperoleh margin 4,5%–6,5%. Perusahaan beralasan harga beli ditetapkan oleh induk untuk mempercepat penetrasi pasar.',
    questionText:
      'Bagaimana evaluasi yang tepat atas transaksi afiliasi PT Indo Distribusi berdasarkan ketentuan Transfer Pricing dan PMK 172 Tahun 2023?',
    options: [
      {
        key: 'A',
        text: 'Transaksi afiliasi lintas negara dilarang sehingga seluruh pembelian tidak dapat menjadi HPP.',
      },
      {
        key: 'B',
        text: 'Transaksi afiliasi diperbolehkan sepanjang memenuhi Arm’s Length Principle (ALP); karena margin berada jauh di bawah rentang kewajaran pembanding independen tanpa justifikasi yang sah, otoritas pajak berwenang melakukan koreksi transfer pricing.',
      },
      {
        key: 'C',
        text: 'Selama ada perjanjian tertulis dengan induk, harga berapa pun dianggap wajar.',
      },
      {
        key: 'D',
        text: 'Cukup melaporkan transaksi di SPT Tahunan tanpa perlu menyusun TP Doc.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Transaksi afiliasi tidak dilarang, tetapi wajib memenuhi Prinsip Kewajaran dan Kelaziman Usaha (ALP) sebagaimana diatur dalam PMK 172 Tahun 2023 dan dibuktikan dalam TP Doc melalui analisis FAR dan analisis kesebandingan.',
    keyTerms: ['TP', 'ALP', 'TP Doc', 'Hubungan Istimewa'],
  },
  {
    id: 's15',
    number: 15,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'MAP vs APA / BAPA',
    caseTitle: 'Memilih Mekanisme Sengketa vs Kepastian Harga Transfer',
    scenario:
      'PT Automotif Nusantara menghadapi dua situasi: (1) Pemeriksa pajak menerbitkan koreksi harga transfer tahun 2022 yang menimbulkan pajak berganda antara Indonesia dan Jepang; (2) Untuk transaksi 2026–2030, perusahaan menginginkan kesepakatan metode harga transfer terlebih dahulu yang disetujui otoritas pajak Indonesia dan Jepang sekaligus.',
    questionText:
      'Mekanisme apa yang paling tepat ditempuh untuk Situasi (1) dan Situasi (2) secara berturut-turut?',
    options: [
      { key: 'A', text: 'Situasi (1) APA; Situasi (2) MAP.' },
      { key: 'B', text: 'Situasi (1) MAP; Situasi (2) BAPA.' },
      { key: 'C', text: 'Keduanya cukup diselesaikan dengan menyerahkan SKD/CoR.' },
      { key: 'D', text: 'Situasi (1) Tie-Breaker Rule; Situasi (2) CbCR.' },
    ],
    correctKey: 'B',
    explanation:
      'MAP (Mutual Agreement Procedure) menyelesaikan sengketa pemajakan yang tidak sesuai P3B (seperti pajak berganda akibat koreksi TP yang sudah terjadi), sedangkan BAPA (Bilateral Advance Pricing Agreement) menyepakati terlebih dahulu kriteria/metode harga transfer dengan melibatkan otoritas pajak dua negara.',
    keyTerms: ['MAP', 'APA / BAPA', 'P3B'],
  },
  {
    id: 's16',
    number: 16,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'CFC (Controlled Foreign Company)',
    caseTitle: 'Penahanan Penghasilan Pasif di Yurisdiksi Tarif Rendah',
    scenario:
      'PT Investama Jaya (SPDN Indonesia) memiliki 75% saham Starlight Ltd., entitas non-bursa di negara bertarif pajak 0%. Starlight Ltd. hanya menerima bunga obligasi dan dividen portofolio (penghasilan pasif) Rp8 miliar/tahun dan menahannya tanpa membagikan dividen selama 3 tahun.',
    questionText:
      'Aturan anti-penghindaran pajak apa yang relevan diterapkan DJP terhadap struktur tersebut?',
    options: [
      {
        key: 'A',
        text: 'Aturan CFC (Controlled Foreign Company), yang mengatribusikan penghasilan pasif tertentu sebagai deemed dividend kepada PT Investama Jaya.',
      },
      { key: 'B', text: 'Aturan Thin Capitalization (DER).' },
      { key: 'C', text: 'Aturan PPh Pasal 15.' },
      { key: 'D', text: 'Aturan Tie-Breaker Rule.' },
    ],
    correctKey: 'A',
    explanation:
      'CFC mencegah penundaan/pengalihan penghasilan pasif ke entitas luar negeri terkendali dengan mengatribusikan penghasilan tersebut melalui mekanisme deemed dividend kepada wajib pajak dalam negeri.',
    keyTerms: ['CFC', 'SPDN'],
  },
  {
    id: 's17',
    number: 17,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Thin Capitalization',
    caseTitle: 'Pembiayaan Dominan Utang dari Entitas Induk Asing',
    scenario:
      'Sebuah grup multinasional mendirikan anak perusahaan di Indonesia dengan modal disetor Rp5 miliar, namun menyuntikkan pinjaman afiliasi Rp150 miliar. Beban bunga yang sangat besar setiap tahun membuat laba kena pajak di Indonesia nyaris habis.',
    questionText:
      'Praktik apakah yang tercermin dari struktur pembiayaan tersebut dan apa tujuan pengaturannya di Indonesia?',
    options: [
      { key: 'A', text: 'Treaty Shopping; membatasi kepemilikan saham asing.' },
      {
        key: 'B',
        text: 'Thin Capitalization; membatasi pembiayaan utang berlebihan yang menggerus basis pajak melalui beban bunga.',
      },
      { key: 'C', text: 'AEOI; membuka data rekening bank luar negeri.' },
      { key: 'D', text: 'BAPA; menetapkan tarif pajak final atas utang modal.' },
    ],
    correctKey: 'B',
    explanation:
      'Thin Capitalization (Permodalan Tipis) adalah kondisi pembiayaan yang didominasi utang dibanding modal yang berisiko menggerus laba kena pajak lewat beban bunga.',
    keyTerms: ['Thin Capitalization', 'DER', 'WHT'],
  },
  {
    id: 's18',
    number: 18,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'CbCR & AEOI',
    caseTitle: 'Pemanfaatan Laporan per Negara dan Pertukaran Informasi Otomatis',
    scenario:
      'DJP menelaah Country-by-Country Report (CbCR) milik grup multinasional MegaCorp dan menemukan satu anak usaha di negara berpajak rendah mencatat laba tinggi dengan sedikit pegawai. Selain itu, melalui AEOI (standar CRS), DJP menerima informasi saldo rekening luar negeri milik pemegang saham individu yang belum dilaporkan di SPT.',
    questionText:
      'Pernyataan manakah yang paling tepat mengenai fungsi hukum CbCR dan AEOI?',
    options: [
      {
        key: 'A',
        text: 'CbCR otomatis menjadi bukti final pelanggaran transfer pricing tanpa analisis kesebandingan.',
      },
      {
        key: 'B',
        text: 'CbCR merupakan alat penilaian risiko penggerusan basis pajak (bukan otomatis bukti pelanggaran); AEOI meningkatkan transparansi untuk mendeteksi aset/penghasilan lintas negara yang tidak dilaporkan.',
      },
      {
        key: 'C',
        text: 'AEOI hanya berlaku antarbank swasta domestik.',
      },
      {
        key: 'D',
        text: 'Penyampaian CbCR otomatis menggugurkan kewajiban membuat Dokumen Induk dan Dokumen Lokal.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Sesuai Kamus UKP C, CbCR adalah alat penilaian risiko (bukan otomatis bukti pelanggaran), sementara AEOI (dengan standar CRS) merupakan pertukaran informasi keuangan otomatis antarotoritas negara.',
    keyTerms: ['CbCR', 'AEOI', 'TP Doc'],
  },
  {
    id: 's19',
    number: 19,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Tax Residence vs Kewarganegaraan',
    caseTitle: 'Warga Negara Indonesia yang Menjadi Tax Resident Luar Negeri',
    scenario:
      'Ibu Nadia adalah WNI yang telah pindah menetap permanen bersama keluarganya di Australia, memiliki rumah tetap di Sydney, bekerja penuh waktu di perusahaan Australia, dan hanya berkunjung ke Indonesia 15 hari dalam setahun. Ia masih menyimpan rekening tabungan di bank di Jakarta. Seorang rekan mengira Ibu Nadia tetap menjadi SPDN Indonesia semata-mata karena paspornya masih WNI dan masih punya rekening bank di Indonesia.',
    questionText:
      'Bagaimanakah prinsip penentuan Tax Residence dalam perpajakan internasional atas kondisi Ibu Nadia?',
    options: [
      {
        key: 'A',
        text: 'Benar, status kewarganegaraan dan keberadaan rekening bank otomatis menjadikan seseorang SPDN Indonesia.',
      },
      {
        key: 'B',
        text: 'Keliru; domisili pajak (Tax Residence) tidak selalu sama dengan kewarganegaraan atau tempat rekening bank, melainkan ditentukan berdasarkan kriteria hukum domestik dan/atau P3B.',
      },
      {
        key: 'C',
        text: 'WNI tidak pernah bisa menjadi Tax Resident negara lain selama masih memiliki KTP.',
      },
      {
        key: 'D',
        text: 'Status Tax Residence ditentukan setiap bulan berdasarkan saldo rekening bank terbesar.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Sesuai catatan pada istilah Tax Residence di Kamus UKP C: Domisili pajak tidak selalu sama dengan kewarganegaraan atau tempat rekening bank. Penentuan status subjek pajak mengikuti kriteria hukum domestik (seperti tempat tinggal, jangka waktu keberadaan, niat bertempat tinggal) dan ketentuan P3B yang relevan.',
    keyTerms: ['Tax Residence', 'SPDN', 'SPLN', 'P3B'],
  },
  {
    id: 's20',
    number: 20,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'P3B / DTA & Persyaratan Penerapan Tarif',
    caseTitle: 'Penerapan Otomatis Tarif P3B Berdasarkan Alamat Perusahaan',
    scenario:
      'PT Lintas Media membeli lisensi perangkat lunak dari SoftCloud Ltd. yang mencantumkan alamat kantor di London, Inggris pada invoice tagihannya. Bagian utang usaha PT Lintas Media langsung memotong PPh dengan tarif P3B Indonesia–Inggris hanya bermodalkan alamat London di invoice tersebut tanpa meminta dokumen apa pun.',
    questionText:
      'Mengapa tindakan bagian utang usaha tersebut berisiko menimbulkan koreksi pajak di kemudian hari?',
    options: [
      {
        key: 'A',
        text: 'Karena Inggris tidak termasuk dalam daftar negara yang boleh memakai mekanisme WHT.',
      },
      {
        key: 'B',
        text: 'Karena P3B tidak otomatis berlaku hanya karena penerima memiliki alamat di negara mitra; persyaratan administratif (SKD/CoR) dan substantif (termasuk Beneficial Owner) harus diperiksa terlebih dahulu.',
      },
      {
        key: 'C',
        text: 'Karena setiap pembelian dari luar negeri harus dipotong PPh Pasal 21 sebesar 5%.',
      },
      {
        key: 'D',
        text: 'Karena alamat pada invoice wajib diganti dengan NITKU sebelum transaksi dibayar.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Catatan penting pada istilah P3B dan SPLN dalam Kamus UKP C menegaskan bahwa P3B tidak otomatis berlaku hanya karena penerima penghasilan memiliki alamat di negara mitra. Pemotong wajib memverifikasi persyaratan administratif (SKD/CoR) dan substantif sebelum menerapkan tarif P3B.',
    keyTerms: ['P3B', 'DTA', 'CoR / SKD', 'SPLN'],
  },

  // ======================== 3. PPh POTONG / PUNGUT (7 SOAL BELAJAR) ========================
  {
    id: 's21',
    number: 21,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'Pemotong Pajak vs Pemungut Pajak',
    caseTitle: 'Identifikasi Peran Withholding Agent dan Tax Collector',
    scenario:
      'Pada bulan Maret 2026, PT Sukses Makmur melakukan dua transaksi: (1) Membayar jasa audit sistem informasi sebesar Rp150.000.000 kepada PT Konsultan Digital (WP Badan Dalam Negeri); dan (2) Mengimpor bahan baku mesin senilai Nilai Impor Rp800.000.000 di mana Bea dan Cukai memungut PPh Pasal 22 impor bersamaan dengan bea masuk.',
    questionText:
      'Bagaimanakah posisi dan mekanisme perpajakan yang benar atas kedua transaksi tersebut?',
    options: [
      {
        key: 'A',
        text: 'Pada transaksi (1) PT Sukses Makmur bertindak sebagai Pemungut PPh 22; pada transaksi (2) Bea Cukai bertindak sebagai Pemotong PPh 23.',
      },
      {
        key: 'B',
        text: 'Pada transaksi (1) PT Sukses Makmur bertindak sebagai Pemotong Pajak (Withholding Agent) atas PPh Pasal 23; pada transaksi (2) pihak yang ditunjuk peraturan bertindak sebagai Pemungut Pajak (Tax Collector) atas PPh Pasal 22 Impor.',
      },
      {
        key: 'C',
        text: 'Kedua transaksi merupakan pemotongan PPh Pasal 21.',
      },
      {
        key: 'D',
        text: 'Kedua pajak tersebut bersifat final sehingga tidak dapat dikreditkan.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Pemotong Pajak memotong pajak dari pembayaran penghasilan kepada penerima (PT Sukses Makmur memotong PPh 23 atas jasa), sedangkan Pemungut Pajak ditunjuk peraturan untuk memungut pajak pada transaksi tertentu seperti impor barang (PPh 22).',
    keyTerms: ['Pemotong Pajak', 'Pemungut Pajak', 'PPh Pasal 23', 'PPh Pasal 22'],
  },
  {
    id: 's22',
    number: 22,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 21 vs PPh Pasal 23',
    caseTitle: 'Imbalan Jasa Konsultasi kepada Orang Pribadi vs Badan',
    scenario:
      'PT Sejahtera Abadi menyewa dua konsultan: (1) Bapak Hendra Wijaya (Orang Pribadi dalam negeri) dengan imbalan bruto Rp60.000.000; dan (2) PT Solusi Fiskal Mandiri (Badan dalam negeri) dengan imbalan jasa Rp60.000.000. Staf keuangan berencana memotong PPh Pasal 23 tarif 2% atas kedua pembayaran tersebut.',
    questionText:
      'Apakah rencana pemotongan pajak oleh staf keuangan tersebut sudah tepat?',
    options: [
      {
        key: 'A',
        text: 'Sudah tepat karena seluruh jasa konsultasi otomatis menjadi objek PPh Pasal 23.',
      },
      {
        key: 'B',
        text: 'Kurang tepat; imbalan jasa kepada Orang Pribadi dalam negeri merupakan objek PPh Pasal 21, sedangkan kepada Badan dalam negeri merupakan objek PPh Pasal 23.',
      },
      {
        key: 'C',
        text: 'Kurang tepat; keduanya seharusnya dikenai PPh Final Pasal 4 ayat (2).',
      },
      {
        key: 'D',
        text: 'Kurang tepat; keduanya dikenai PPh Pasal 26.',
      },
    ],
    correctKey: 'B',
    explanation:
      'PPh Pasal 21 berlaku atas penghasilan pekerjaan, jasa, atau kegiatan yang diterima Orang Pribadi dalam negeri, sedangkan PPh Pasal 23 berlaku atas jasa tertentu yang diterima Wajib Pajak Badan dalam negeri atau BUT.',
    keyTerms: ['PPh Pasal 21', 'PPh Pasal 23', 'WHT'],
  },
  {
    id: 's23',
    number: 23,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 26 vs P3B',
    caseTitle: 'Pembayaran Jasa Teknis ke Luar Negeri Tanpa SKD Valid',
    scenario:
      'PT Global Manufaktur mendatangkan ahli mesin dari Jerman (TechServe GmbH, tidak memiliki BUT di Indonesia) untuk kalibrasi mesin pabrik selama 12 hari dengan nilai jasa bruto Rp500.000.000. Saat pembayaran dilakukan, TechServe GmbH belum menyerahkan SKD/CoR yang valid.',
    questionText:
      'Jenis pajak dan besaran pemotongan yang wajib dilakukan PT Global Manufaktur adalah:',
    options: [
      { key: 'A', text: 'PPh Pasal 23 sebesar 2% = Rp10.000.000.' },
      {
        key: 'B',
        text: 'PPh Pasal 26 tarif domestik 20% = Rp100.000.000 karena penerima adalah SPLN non-BUT dan SKD/CoR belum terpenuhi.',
      },
      { key: 'C', text: 'Dibebaskan dari pemotongan pajak (0%) otomatis.' },
      { key: 'D', text: 'PPh Pasal 21 tenaga ahli.' },
    ],
    correctKey: 'B',
    explanation:
      'Pembayaran kepada SPLN selain BUT dipotong PPh Pasal 26 sebesar 20% × Rp500.000.000 = Rp100.000.000 karena persyaratan administratif penerapan P3B (SKD/CoR) belum dipenuhi.',
    keyTerms: ['PPh Pasal 26', 'SKD', 'SPLN', 'P3B'],
    requiresCalculator: true,
  },
  {
    id: 's24',
    number: 24,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Final Pasal 4(2) vs PPh Pasal 23',
    caseTitle: 'Sewa Gudang dan Sewa Mesin Genset dalam Satu Bulan',
    scenario:
      'PT Logistik Prima menyewa dua aset dari PT Aset Jaya: (1) Sewa gudang Rp400.000.000/tahun; dan (2) Sewa tiga unit mesin genset Rp100.000.000/tahun. Tarif PPh 4(2) sewa bangunan 10% dan PPh 23 sewa harta selain tanah/bangunan 2%.',
    questionText:
      'Berapakah pajak yang dipotong atas masing-masing sewa dan bagian mana yang dapat dikreditkan oleh PT Aset Jaya?',
    options: [
      {
        key: 'A',
        text: 'Sewa gudang dipotong PPh Pasal 4(2) Final Rp40.000.000 (tidak dapat dikreditkan); sewa genset dipotong PPh Pasal 23 Rp2.000.000 (dapat menjadi kredit pajak).',
      },
      {
        key: 'B',
        text: 'Sewa gudang dipotong PPh 23 Rp8.000.000 dan sewa genset dipotong PPh 4(2) Rp10.000.000.',
      },
      {
        key: 'C',
        text: 'Keduanya dipotong PPh Final total Rp50.000.000 dan tidak dapat dikreditkan.',
      },
      {
        key: 'D',
        text: 'Keduanya dapat dikreditkan penuh terhadap PPh Badan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sewa tanah/bangunan dikenai PPh Pasal 4(2) Final 10% × Rp400 jt = Rp40.000.000 (tidak dapat dikreditkan), sedangkan sewa genset dikenai PPh Pasal 23 sebesar 2% × Rp100 jt = Rp2.000.000 (nonfinal, dapat menjadi kredit pajak).',
    keyTerms: ['PPh Pasal 4 ayat (2)', 'PPh Pasal 23', 'Kredit Pajak'],
    requiresCalculator: true,
  },
  {
    id: 's25',
    number: 25,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 15 Norma Penghitungan Khusus',
    caseTitle: 'Pemajakan Perusahaan Pelayaran Dalam Negeri',
    scenario:
      'PT Samudra Lintas Nusantara menjalankan usaha pelayaran kargo antarpulau di Indonesia dan membutuhkan acuan skema pemajakan khusus yang menyederhanakan penghitungan PPh pada sektor pelayaran atau penerbangan.',
    questionText:
      'Ketentuan PPh manakah yang mengatur penghitungan pajak dengan norma penghitungan khusus untuk sektor tersebut?',
    options: [
      { key: 'A', text: 'PPh Pasal 21 dengan tarif efektif rata-rata.' },
      { key: 'B', text: 'PPh Pasal 15 dengan norma penghitungan khusus.' },
      { key: 'C', text: 'PPh Pasal 22 atas kegiatan ekspor-impor pelabuhan.' },
      { key: 'D', text: 'Pasal 31E atas pengurangan tarif 50%.' },
    ],
    correctKey: 'B',
    explanation:
      'PPh Pasal 15 mengatur PPh dengan norma penghitungan khusus untuk wajib pajak atau kegiatan usaha tertentu seperti pelayaran dan penerbangan.',
    keyTerms: ['PPh Pasal 15'],
  },
  {
    id: 's26',
    number: 26,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'Bukti Potong (Bupot) vs Bukti Pungut',
    caseTitle: 'Audit Kelengkapan Dokumen Kredit Pajak Akhir Tahun',
    scenario:
      'Auditor internal PT Anugerah Niaga menemukan: (1) Potongan PPh 23 sebesar Rp18.000.000 hanya dilampiri mutasi rekening transfer bank tanpa Bukti Potong (Bupot); dan (2) Bukti Pungut PPh Pasal 22 Impor disamakan pencatatannya dengan Bupot PPh 23 tanpa identifikasi jenis pajak.',
    questionText:
      'Tindakan perbaikan apakah yang paling tepat dilakukan sebelum mengkreditkan pajak tersebut dalam SPT Tahunan?',
    options: [
      {
        key: 'A',
        text: 'Tetap mengkreditkan Rp18.000.000 cukup berdasar rekening koran.',
      },
      {
        key: 'B',
        text: 'Meminta penerbitan Bupot resmi PPh 23 serta memverifikasi identitas, masa pajak, DPP, tarif, dan nilai pajak; serta mengidentifikasi terpisah Bukti Pungut PPh 22 impor.',
      },
      { key: 'C', text: 'Mengubah Bukti Pungut PPh 22 menjadi BPE.' },
      { key: 'D', text: 'Menghapus seluruh kredit pajak.' },
    ],
    correctKey: 'B',
    explanation:
      'Bupot yang valid (lengkap identitas, masa pajak, DPP, tarif, dan nilai pajak) merupakan dasar pengkreditan PPh nonfinal yang dipotong pihak lain, sementara Bukti Pungut tidak boleh disamakan begitu saja dengan Bupot tanpa identifikasi jenis pajaknya.',
    keyTerms: ['Bukti Potong (Bupot)', 'Bukti Pungut', 'Kredit Pajak'],
  },
  {
    id: 's27',
    number: 27,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'WHT Saat Terutang atau Dibayarkan',
    caseTitle: 'Saat Kewajiban Pemotongan WHT atas Jasa Manajemen',
    scenario:
      'Pada 28 Desember 2025, PT Karya Jasa mengakui secara akrual dan mencatat utang biaya jasa manajemen Rp200.000.000 dari PT Mitra Kelola, namun pembayaran kas baru dilakukan pada 15 Januari 2026. Manajer keuangan mengira pemotongan PPh Pasal 23 selalu menunggu uang benar-benar ditransfer.',
    questionText:
      'Bagaimana prinsip umum kapan mekanisme Withholding Tax (PPh Pasal 23) digunakan menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Pemotongan hanya terjadi jika kontrak dibuat lebih dari 1 tahun.',
      },
      {
        key: 'B',
        text: 'PPh Pasal 23 digunakan saat membayar atau saat terutangnya penghasilan (tersedia untuk dibayarkan) sesuai ketentuan yang berlaku.',
      },
      {
        key: 'C',
        text: 'Pemotongan ditunda hingga akhir tahun buku dalam SPT Tahunan.',
      },
      {
        key: 'D',
        text: 'Jasa manajemen tidak termasuk objek PPh Pasal 23 melainkan PPh Pasal 15.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Sesuai penjelasan PPh Pasal 23 dan WHT dalam Kamus UKP C, pemotongan pajak dilakukan pada saat penghasilan dibayarkan, disediakan untuk dibayarkan, atau telah jatuh tempo pembayarannya (saat membayar atau terutangnya penghasilan sesuai ketentuan).',
    keyTerms: ['WHT', 'PPh Pasal 23', 'Pemotong Pajak'],
  },

  // ======================== 4. AKUNTANSI PERPAJAKAN (7 SOAL BELAJAR) ========================
  {
    id: 's28',
    number: 28,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Pajak Kini vs Pajak Tangguhan (PSAK 212)',
    caseTitle: 'Pemisahan Beban Pajak Kini dan Pajak Tangguhan',
    scenario:
      'Berdasarkan PSAK 212 (sebelumnya PSAK 46), PT Sentosa Abadi menghitung PKP tahun berjalan Rp2.000.000.000 (tarif 22%) sehingga pajak tahun berjalan Rp440.000.000. Selain itu, penyusutan fiskal lebih cepat dari komersial sehingga menimbulkan dampak pajak masa depan sebesar Rp55.000.000.',
    questionText:
      'Bagaimanakah pengakuan akuntansi perpajakan yang tepat atas kedua komponen tersebut?',
    options: [
      {
        key: 'A',
        text: 'Rp440.000.000 diakui sebagai Pajak Kini (Current Tax) dan Rp55.000.000 diakui sebagai Pajak Tangguhan berupa Liabilitas Pajak Tangguhan (DTL).',
      },
      { key: 'B', text: 'Rp440.000.000 diakui sebagai Pajak Tangguhan.' },
      { key: 'C', text: 'Rp55.000.000 diakui sebagai Aset Pajak Tangguhan (DTA).' },
      { key: 'D', text: 'Hanya Rp440.000.000 yang boleh dicatat.' },
    ],
    correctKey: 'A',
    explanation:
      'Pajak Kini (Rp440 jt) berasal dari PKP tahun berjalan. Karena penyusutan fiskal lebih cepat membuat nilai buku fiskal lebih rendah dari komersial, timbul Liabilitas Pajak Tangguhan (DTL) Rp55 juta.',
    keyTerms: ['PSAK 212', 'Pajak Kini', 'Pajak Tangguhan', 'DTL'],
    requiresCalculator: true,
  },
  {
    id: 's29',
    number: 29,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Temporary vs Permanent Difference (DTA)',
    caseTitle: 'Estimasi Beban Garansi vs Denda Pajak dalam Jurnal Tangguhan',
    scenario:
      'PT Elektronik Prima (tarif 22%) mencatat: (1) Cadangan estimasi beban garansi Rp300.000.000 yang baru deductible saat realisasi klaim; dan (2) Denda keterlambatan pajak Rp100.000.000. Laba kena pajak masa depan diyakini memadai.',
    questionText:
      'Berapakah DTA atau DTL yang timbul dari kedua pos tersebut pada akhir tahun?',
    options: [
      { key: 'A', text: 'Timbul DTA sebesar Rp88.000.000 dari kedua pos.' },
      {
        key: 'B',
        text: 'Timbul DTA sebesar Rp66.000.000 hanya dari cadangan garansi (Temporary Difference), sedangkan denda pajak adalah Permanent Difference yang tidak menimbulkan DTA/DTL.',
      },
      { key: 'C', text: 'Timbul DTL sebesar Rp66.000.000 dari cadangan garansi.' },
      { key: 'D', text: 'Tidak timbul pajak tangguhan sama sekali.' },
    ],
    correctKey: 'B',
    explanation:
      'Cadangan garansi (Rp300 jt) adalah Temporary Difference yang dapat dikurangkan di masa depan → DTA = 22% × Rp300 jt = Rp66.000.000. Denda pajak adalah Permanent Difference yang tidak pernah berbalik sehingga tidak menimbulkan DTA/DTL.',
    keyTerms: ['DTA', 'Temporary Difference', 'Permanent Difference'],
    requiresCalculator: true,
  },
  {
    id: 's30',
    number: 30,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Tax Base Aset vs DPP PPN',
    caseTitle: 'Menghitung DTL dari Nilai Tercatat dan Tax Base',
    scenario:
      'Pada 31 Desember 2025, mesin produksi PT Industri Baja memiliki nilai tercatat komersial Rp1.250.000.000 dan Tax Base fiskal Rp950.000.000 (DPP PPN saat beli Rp1.500.000.000). Tarif pajak saat pembalikan adalah 22%.',
    questionText:
      'Berapakah saldo Liabilitas Pajak Tangguhan (DTL) yang benar atas mesin tersebut?',
    options: [
      { key: 'A', text: 'Rp55.000.000' },
      { key: 'B', text: 'Rp66.000.000' },
      { key: 'C', text: 'Rp209.000.000' },
      { key: 'D', text: 'Rp300.000.000' },
    ],
    correctKey: 'B',
    explanation:
      'Tax Base (nilai sisa buku fiskal Rp950 jt) berbeda dari DPP PPN. Beda temporer kena pajak = Rp1.250 jt - Rp950 jt = Rp300 jt. DTL = 22% × Rp300 jt = Rp66.000.000.',
    keyTerms: ['Tax Base', 'DTL', 'Temporary Difference'],
    requiresCalculator: true,
  },
  {
    id: 's31',
    number: 31,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Effective Tax Rate (ETR)',
    caseTitle: 'Analisis Tarif Pajak Efektif vs Tarif Nominal 22%',
    scenario:
      'PT Karya Energi mencatat Laba Sebelum Pajak Rp5.000.000.000, Beban Pajak Kini Rp1.320.000.000, dan Manfaat Pajak Tangguhan Rp70.000.000 sehingga Beban Pajak Total Rp1.250.000.000.',
    questionText:
      'Berapakah Effective Tax Rate (ETR) PT Karya Energi dan mengapa menyimpang dari tarif nominal 22%?',
    options: [
      { key: 'A', text: 'ETR 26,4%; akibat kesalahan hitung koreksi fiskal.' },
      {
        key: 'B',
        text: 'ETR 25,0%; penyimpangan dari 22% dipengaruhi perbedaan permanen, PPh Final, dan pajak tangguhan.',
      },
      { key: 'C', text: 'ETR 27,8%; dihitung dari laba setelah pajak.' },
      { key: 'D', text: 'ETR selalu wajib sama dengan 22,0% menurut PSAK 212.' },
    ],
    correctKey: 'B',
    explanation:
      'ETR = Beban Pajak Total (Rp1.250 jt) / Laba Sebelum Pajak (Rp5.000 jt) = 25,0%. ETR dipengaruhi oleh beda permanen, pajak final, dan pajak tangguhan.',
    keyTerms: ['ETR', 'Permanent Difference', 'Pajak Kini', 'Pajak Tangguhan'],
    requiresCalculator: true,
  },
  {
    id: 's32',
    number: 32,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Jurnal Pajak, Akuisisi, Goodwill & Likuidasi',
    caseTitle: 'Restrukturisasi Korporasi, Goodwill, dan Pembubaran Entitas',
    scenario:
      'PT Holding Prima mengakuisisi aset bisnis PT Beta sehingga timbul Goodwill komersial, serta melikuidasi anak usaha PT Delta yang masih memiliki utang pajak kini.',
    questionText:
      'Manakah analisis akuntansi dan perpajakan yang paling tepat atas kedua aksi korporasi tersebut?',
    options: [
      {
        key: 'A',
        text: 'Akuisisi aset identik dengan akuisisi saham, dan likuidasi otomatis menghapus utang pajak.',
      },
      {
        key: 'B',
        text: 'Perlakuan akuntansi dan fiskal goodwill serta akuisisi saham vs aset berbeda; dan likuidasi tidak otomatis menghapus kewajiban pajak sebelum diselesaikan.',
      },
      {
        key: 'C',
        text: 'Goodwill komersial selalu diamortisasi penuh secara fiskal pada tahun akuisisi.',
      },
      {
        key: 'D',
        text: 'Semua akun pajak dibayar di muka dan utang pajak harus digabung menjadi satu akun.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Akuisisi saham vs akuisisi aset memiliki konsekuensi pajak berbeda, perlakuan akuntansi dan fiskal goodwill tidak selalu sama, dan pembubaran badan (likuidasi) tidak otomatis menghapus kewajiban pajak yang belum diselesaikan.',
    keyTerms: ['Goodwill', 'Akuisisi', 'Likuidasi', 'Jurnal Pajak'],
  },
  {
    id: 's33',
    number: 33,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'DTA atas Akumulasi Rugi Fiskal',
    caseTitle: 'Syarat Probabilitas Pengakuan Aset Pajak Tangguhan',
    scenario:
      'PT Rintisan Baru mengalami rugi fiskal Rp1.000.000.000 pada tahun 2025 (potensi DTA 22% = Rp220.000.000). Namun perusahaan belum memiliki kontrak penjualan yang pasti dan proyeksi keuangan menunjukkan kemungkinan besar perusahaan masih akan mengalami rugi fiskal selama 5 tahun ke depan hingga masa kompensasi habis.',
    questionText:
      'Bagaimana perlakuan pengakuan DTA atas akumulasi rugi fiskal tersebut menurut PSAK 212?',
    options: [
      {
        key: 'A',
        text: 'Wajib mengakui penuh DTA Rp220.000.000 tanpa memperhatikan prospek laba masa depan.',
      },
      {
        key: 'B',
        text: 'Pengakuan DTA harus mempertimbangkan probabilitas tersedianya laba kena pajak masa depan yang memadai; jika tidak memadai, DTA tidak boleh diakui sebesar bagian yang tidak mungkin dipulihkan.',
      },
      {
        key: 'C',
        text: 'Rugi fiskal langsung dicatat sebagai Liabilitas Pajak Tangguhan (DTL) Rp220.000.000.',
      },
      {
        key: 'D',
        text: 'Potensi DTA Rp220.000.000 langsung dikreditkan sebagai pembayaran PPh Pasal 25.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Sesuai definisi dan catatan DTA (Deferred Tax Asset) dalam Kamus UKP C: DTA dari akumulasi rugi fiskal hanya dapat diakui sepanjang terdapat probabilitas memadai bahwa laba kena pajak masa depan akan tersedia untuk memanfaatkan manfaat pajak tersebut.',
    keyTerms: ['DTA', 'Kompensasi Kerugian Fiskal', 'PSAK 212'],
  },
  {
    id: 's34',
    number: 34,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Merger / Penggabungan Badan Usaha',
    caseTitle: 'Nilai Buku vs Nilai Pasar dalam Penggabungan Usaha',
    scenario:
      'Dua perusahaan manufaktur, PT Baja Satu dan PT Baja Dua, berencana melakukan Merger (penggabungan badan usaha) menjadi satu entitas pada tahun 2026. Dalam rapat persiapan, salah satu konsultan berpendapat pengalihan aset saat merger otomatis selalu menggunakan nilai buku fiskal tanpa perlu persetujuan atau pemenuhan syarat aturan perpajakan.',
    questionText:
      'Bagaimana ketentuan yang tepat mengenai pengalihan aset dalam Merger menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Merger tidak memiliki konsekuensi pajak apa pun karena melibatkan sesama SPDN.',
      },
      {
        key: 'B',
        text: 'Perlakuan nilai buku atau nilai pasar untuk tujuan pajak dalam merger harus mengikuti persetujuan dan aturan perpajakan yang berlaku.',
      },
      {
        key: 'C',
        text: 'Merger selalu wajib menggunakan harga perolehan historis dikurangi 50%.',
      },
      {
        key: 'D',
        text: 'Merger dikategorikan sebagai transaksi ekspor-impor objek PPh Pasal 22.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Pada catatan Merger / Penggabungan di Kamus UKP C ditegaskan bahwa perlakuan nilai buku atau nilai pasar atas pengalihan aset untuk tujuan pajak dalam restrukturisasi merger harus mengikuti persetujuan dan aturan perpajakan yang berlaku.',
    keyTerms: ['Merger / Penggabungan', 'Goodwill'],
  },

  // ======================== 5. ADMINISTRASI & ISTILAH TERTUKAR (4 SOAL BELAJAR) ========================
  {
    id: 's35',
    number: 35,
    pool: 'study',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'NPWP, NIK, NITKU & Coretax DJP',
    caseTitle: 'Identitas Perpajakan Perusahaan Multi-Cabang dan Karyawan Baru',
    scenario:
      'PT retail Multi Niaga memiliki kantor pusat di Jakarta Selatan serta 4 gudang/gerai di Bandung, Semarang, Surabaya, dan Makassar. Perusahaan menggunakan Coretax DJP dan merekrut karyawan baru ber-KTP Indonesia.',
    questionText:
      'Bagaimana pengaturan identitas perpajakan yang tepat bagi lokasi usaha PT Multi Niaga dan karyawan barunya?',
    options: [
      {
        key: 'A',
        text: 'Cabang tidak perlu identitas lokasi, dan karyawan harus menunggu kartu NPWP fisik lama.',
      },
      {
        key: 'B',
        text: 'Lokasi tempat kegiatan usaha selain tempat kedudukan diidentifikasi menggunakan NITKU dalam sistem Coretax DJP, sedangkan karyawan orang pribadi menggunakan NIK yang telah dipadankan sebagai NPWP.',
      },
      {
        key: 'C',
        text: 'Karyawan menggunakan NITKU pribadi, cabang menggunakan NIK Direktur.',
      },
      {
        key: 'D',
        text: 'Coretax DJP hanya melayani pembayaran bea masuk impor.',
      },
    ],
    correctKey: 'B',
    explanation:
      'NITKU digunakan untuk mengidentifikasi lokasi atau cabang tempat kegiatan usaha, NIK yang dipadankan digunakan sebagai NPWP bagi orang pribadi, dan Coretax DJP mengintegrasikan layanan administrasi, pelaporan, dan pembayaran.',
    keyTerms: ['NITKU', 'NIK', 'NPWP', 'Coretax DJP'],
  },
  {
    id: 's36',
    number: 36,
    pool: 'study',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'NTPN, BPN vs BPE',
    caseTitle: 'Verifikasi Bukti Setor vs Bukti Lapor SPT Tahunan',
    scenario:
      'Setelah menyetor kurang bayar PPh Badan Rp185.000.000 dan menerima BPN yang memuat NTPN, staf keuangan PT Pilar Utama tidak menyampaikan SPT Tahunan secara elektronik karena menganggap BPN sama fungsinya dengan BPE.',
    questionText:
      'Kesalahan administratif apakah yang terjadi pada tindakan staf keuangan tersebut?',
    options: [
      { key: 'A', text: 'Tidak ada kesalahan; NTPN otomatis berarti SPT sudah terlaporkan.' },
      {
        key: 'B',
        text: 'BPN/NTPN hanyalah bukti pembayaran masuk ke kas negara, sedangkan BPE (Bukti Penerimaan Elektronik) adalah bukti penyampaian dan penerimaan SPT elektronik oleh sistem DJP.',
      },
      { key: 'C', text: 'BPE adalah bukti setor ke bank dan NTPN adalah bukti lapor SPT.' },
      { key: 'D', text: 'BPN hanya berlaku untuk PPh Final.' },
    ],
    correctKey: 'B',
    explanation:
      'BPN dan NTPN membuktikan penyetoran uang pajak telah masuk ke kas negara, sedangkan BPE membuktikan dokumen elektronik (SPT) telah diterima oleh sistem DJP. Keduanya memiliki fungsi berbeda dan saling melengkapi.',
    keyTerms: ['NTPN', 'BPN', 'BPE', 'SPT'],
  },
  {
    id: 's37',
    number: 37,
    pool: 'study',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Kontras Istilah Bermakna Ganda',
    caseTitle: 'Memo Konsultasi Lintas Divisi atas Istilah DTA, PKP, dan PE',
    scenario:
      'Dalam rapat tinjauan pajak PT Samudra Global: Manajer Akuntansi membahas "DTA Rp120 juta di neraca", Manajer Pajak Internasional membahas "DTA Indonesia–Singapura dan uji PE", dan Manajer Keuangan membahas "PKP Rp2 miliar untuk PPh Badan serta status PKP untuk Faktur Pajak".',
    questionText:
      'Interpretasi manakah yang paling tepat untuk meluruskan konteks istilah-istilah tersebut?',
    options: [
      {
        key: 'A',
        text: 'DTA selalu berarti Double Tax Agreement dan PKP selalu berarti Pengusaha Kena Pajak.',
      },
      {
        key: 'B',
        text: 'DTA dalam akuntansi adalah Deferred Tax Asset sedangkan dalam pajak internasional adalah Double Tax Agreement (P3B); PE adalah padanan Inggris untuk BUT; dan PKP dapat berarti Penghasilan Kena Pajak (PPh) atau Pengusaha Kena Pajak (PPN).',
      },
      {
        key: 'C',
        text: 'PE adalah Penghasilan Efektif dalam PSAK 212.',
      },
      {
        key: 'D',
        text: 'Status PKP PPh Badan otomatis mengukuhkan perusahaan sebagai PKP PPN.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Satu singkatan dapat memiliki arti berbeda menurut konteksnya: DTA (Deferred Tax Asset vs Double Tax Agreement), PKP (Penghasilan Kena Pajak vs Pengusaha Kena Pajak), dan PE (istilah Inggris untuk BUT).',
    keyTerms: ['DTA', 'PKP', 'BUT', 'PE', 'P3B'],
  },
  {
    id: 's38',
    number: 38,
    pool: 'study',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'SPT Masa vs SPT Tahunan & Rekonsiliasi',
    caseTitle: 'Konsistensi Angka SPT Tahunan dengan Bukti Potong dan Laporan Keuangan',
    scenario:
      'Menjelang batas akhir pelaporan April 2026, PT Karya Utama langsung menyalin angka laba rugi komersial ke formulir SPT Tahunan PPh Badan tanpa merekonsiliasi bukti potong PPh 23, angsuran PPh 25, maupun koreksi fiskal karena beranggapan hal tersebut cukup dilaporkan di SPT Masa.',
    questionText:
      'Kesalahan konseptual apa yang terjadi terkait fungsi SPT Tahunan PPh Badan?',
    options: [
      {
        key: 'A',
        text: 'SPT Tahunan PPh Badan cukup berisi angka laba komersial tanpa perlu rekonsiliasi fiskal.',
      },
      {
        key: 'B',
        text: 'SPT Tahunan PPh Badan melaporkan penghitungan, pembayaran, objek/nonobjek satu tahun pajak di mana laba fiskal, kredit pajak, PPh terutang, dan angsuran PPh 25 harus direkonsiliasi serta konsisten dengan laporan keuangan dan bupot.',
      },
      {
        key: 'C',
        text: 'SPT Masa dan SPT Tahunan memiliki fungsi yang persis sama sehingga cukup memilih salah satu.',
      },
      {
        key: 'D',
        text: 'Bukti potong PPh 23 tidak perlu direkonsiliasi dalam SPT Tahunan.',
      },
    ],
    correctKey: 'B',
    explanation:
      'SPT Tahunan PPh Badan berbeda dari SPT Masa; sebelum disampaikan, laba fiskal, kredit pajak, PPh terutang, dan angsuran PPh 25 wajib direkonsiliasi serta dipastikan konsistensinya dengan laporan keuangan dan bukti potong/pungut.',
    keyTerms: ['SPT Tahunan PPh Badan', 'SPT', 'Rekonsiliasi Fiskal'],
  },

  // ======================== 6. SINGKATAN & ISTILAH UKP C (12 SOAL BELAJAR) ========================
  {
    id: 's39',
    number: 39,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Kepanjangan & Arti SPDN / SPLN',
    caseTitle: 'Identifikasi Singkatan Subjek Pajak Dalam & Luar Negeri',
    scenario:
      'Dalam soal ujian UKP C sering muncul singkatan SPDN dan SPLN untuk membedakan cakupan pemajakan atas wajib pajak badan atau orang pribadi.',
    questionText:
      'Apakah kepanjangan yang tepat dari SPDN dan SPLN dalam ketentuan PPh?',
    options: [
      {
        key: 'A',
        text: 'SPDN = Surat Pajak Dalam Negeri; SPLN = Surat Pajak Luar Negeri.',
      },
      {
        key: 'B',
        text: 'SPDN = Subjek Pajak Dalam Negeri; SPLN = Subjek Pajak Luar Negeri.',
      },
      {
        key: 'C',
        text: 'SPDN = Sistem Pelaporan Dana Negara; SPLN = Sistem Pajak Lintas Negara.',
      },
      {
        key: 'D',
        text: 'SPDN = Sertifikat Pemotong Dalam Negeri; SPLN = Sertifikat Pungutan Luar Negeri.',
      },
    ],
    correctKey: 'B',
    explanation:
      'SPDN adalah Subjek Pajak Dalam Negeri (subjek pajak yang didirikan/bertempat kedudukan di Indonesia untuk badan) dan SPLN adalah Subjek Pajak Luar Negeri (yang tidak memenuhi kriteria SPDN namun memperoleh penghasilan dari Indonesia atau melalui BUT).',
    keyTerms: ['SPDN', 'SPLN'],
  },
  {
    id: 's40',
    number: 40,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan BUT & PE',
    caseTitle: 'Padanan Istilah Bentuk Usaha Tetap',
    scenario:
      'Seorang konsultan membaca naskah perjanjian pajak berbahasa Inggris yang menyebut istilah "PE" atas cabang proyek asing di Indonesia.',
    questionText:
      'Apakah kepanjangan bahasa Inggris dari PE dan padanannya dalam hukum pajak Indonesia?',
    options: [
      {
        key: 'A',
        text: 'PE = Permanent Enterprise, padanannya Perusahaan Ekspor.',
      },
      {
        key: 'B',
        text: 'PE = Permanent Establishment, padanannya Bentuk Usaha Tetap (BUT).',
      },
      {
        key: 'C',
        text: 'PE = Public Entity, padanannya Badan Usaha Milik Negara.',
      },
      {
        key: 'D',
        text: 'PE = Profit Exemption, padanannya Pengecualian Laba.',
      },
    ],
    correctKey: 'B',
    explanation:
      'PE adalah singkatan dari Permanent Establishment, yaitu istilah bahasa Inggris dalam konteks perjanjian pajak (P3B/DTA) untuk BUT (Bentuk Usaha Tetap).',
    keyTerms: ['BUT', 'PE'],
  },
  {
    id: 's41',
    number: 41,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan DER',
    caseTitle: 'Rasio Struktur Pembiayaan Perusahaan',
    scenario:
      'Saat menganalisis pembatasan biaya bunga pinjaman perusahaan yang memiliki utang besar terhadap pemegang saham, pemeriksa merujuk indikator DER.',
    questionText:
      'Apakah kepanjangan dan makna dari singkatan DER dalam konteks perpajakan?',
    options: [
      {
        key: 'A',
        text: 'Deferred Expense Ratio — rasio penundaan beban komersial.',
      },
      {
        key: 'B',
        text: 'Debt to Equity Ratio — perbandingan jumlah utang terhadap modal.',
      },
      {
        key: 'C',
        text: 'Direct Earning Rate — tingkat imbal hasil langsung atas aset.',
      },
      {
        key: 'D',
        text: 'Domestic Exchange Rule — aturan kurs pajak dalam negeri.',
      },
    ],
    correctKey: 'B',
    explanation:
      'DER adalah Debt to Equity Ratio (Rasio Utang terhadap Modal) yang digunakan untuk menguji struktur pembiayaan serta potensi pembatasan pengurangan biaya pinjaman.',
    keyTerms: ['DER', 'Thin Capitalization'],
  },
  {
    id: 's42',
    number: 42,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan P3B, DTA, CoR, dan SKD',
    caseTitle: 'Perjanjian Pajak vs Dokumen Pembuktian Domisili',
    scenario:
      'Dalam praktik transaksi lintas negara, terdapat singkatan P3B, DTA, CoR, dan SKD.',
    questionText:
      'Manakah pasangan kepanjangan yang seluruhnya benar?',
    options: [
      {
        key: 'A',
        text: 'P3B = Persetujuan Penghindaran Pajak Berganda; CoR = Certificate of Residence; SKD = Surat Keterangan Domisili.',
      },
      {
        key: 'B',
        text: 'P3B = Pajak Penghasilan Pemotong Bersama; CoR = Cost of Revenue; SKD = Surat Ketetapan Daerah.',
      },
      {
        key: 'C',
        text: 'DTA = Direct Tax Assessment; CoR = Certificate of Registration; SKD = Surat Kredit Dagang.',
      },
      {
        key: 'D',
        text: 'P3B = Perjanjian Pajak Pengusaha Baru; SKD = Sistem Keuangan Digital.',
      },
    ],
    correctKey: 'A',
    explanation:
      'P3B adalah Persetujuan Penghindaran Pajak Berganda (dalam bahasa Inggris: Double Tax Agreement / DTA), sedangkan CoR (Certificate of Residence) / SKD (Surat Keterangan Domisili) adalah dokumen bukti domisili pajak untuk mengajukan manfaat P3B.',
    keyTerms: ['P3B', 'DTA', 'CoR / SKD'],
  },
  {
    id: 's43',
    number: 43,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan TP, ALP, dan TP Doc',
    caseTitle: 'Istilah Kunci Harga Transfer (PMK 172 Tahun 2023)',
    scenario:
      'Ketika perusahaan menyusun dokumentasi transaksi dengan pihak berelasi sesuai PMK 172 Tahun 2023, istilah TP, ALP, dan TP Doc selalu digunakan.',
    questionText:
      'Apakah kepanjangan dari ALP dalam analisis Transfer Pricing?',
    options: [
      { key: 'A', text: 'Annual Loss Provision' },
      { key: 'B', text: "Arm's Length Principle (Prinsip Kewajaran dan Kelaziman Usaha)" },
      { key: 'C', text: 'Asset Liability Parity' },
      { key: 'D', text: 'Authorized Local Pricing' },
    ],
    correctKey: 'B',
    explanation:
      "ALP adalah Arm's Length Principle (Prinsip Kewajaran dan Kelaziman Usaha), standar utama untuk menguji apakah kondisi dan harga transaksi afiliasi sebanding dengan transaksi independen.",
    keyTerms: ['TP', 'ALP', 'TP Doc'],
  },
  {
    id: 's44',
    number: 44,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan MAP, APA, dan BAPA',
    caseTitle: 'Kepanjangan Instrumen Penyelesaian & Pencegahan Sengketa Lintas Negara',
    scenario:
      'Untuk menangani isu perpajakan internasional, otoritas pajak dan wajib pajak mengenal instrumen MAP, APA, dan BAPA.',
    questionText:
      'Apakah kepanjangan resmi dari MAP dan BAPA?',
    options: [
      {
        key: 'A',
        text: 'MAP = Mutual Agreement Procedure; BAPA = Bilateral Advance Pricing Agreement.',
      },
      {
        key: 'B',
        text: 'MAP = Multi-Asset Pricing; BAPA = Business Audit & Payment Agreement.',
      },
      {
        key: 'C',
        text: 'MAP = Mandatory Audit Protocol; BAPA = Basic Annual Profit Assessment.',
      },
      {
        key: 'D',
        text: 'MAP = Monthly Advance Payment; BAPA = Bilateral Asset Protection Act.',
      },
    ],
    correctKey: 'A',
    explanation:
      'MAP adalah Mutual Agreement Procedure (Prosedur Persetujuan Bersama), APA adalah Advance Pricing Agreement (Kesepakatan Harga Transfer), dan BAPA adalah Bilateral Advance Pricing Agreement (melibatkan otoritas dua negara).',
    keyTerms: ['MAP', 'APA / BAPA'],
  },
  {
    id: 's45',
    number: 45,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan CbCR, AEOI, dan CRS',
    caseTitle: 'Transparansi Pajak Grup Multinasional dan Rekening Keuangan',
    scenario:
      'Dalam kerja sama pajak global, otoritas pajak menggunakan CbCR dan AEOI (dengan standar CRS).',
    questionText:
      'Apakah kepanjangan dari CbCR dan AEOI?',
    options: [
      {
        key: 'A',
        text: 'CbCR = Country-by-Country Report; AEOI = Automatic Exchange of Information.',
      },
      {
        key: 'B',
        text: 'CbCR = Corporate Balance Credit Report; AEOI = Annual Export Output Index.',
      },
      {
        key: 'C',
        text: 'CbCR = Cross-border Cash Return; AEOI = Audit Entity Operational Inspection.',
      },
      {
        key: 'D',
        text: 'CbCR = Central Bank Currency Rate; AEOI = Automatic Electronic Order Invoice.',
      },
    ],
    correctKey: 'A',
    explanation:
      'CbCR adalah Country-by-Country Report (Laporan per Negara) dan AEOI adalah Automatic Exchange of Information (Pertukaran Informasi Otomatis antarotoritas negara dengan standar CRS).',
    keyTerms: ['CbCR', 'AEOI'],
  },
  {
    id: 's46',
    number: 46,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan CFC dan BO',
    caseTitle: 'Kepanjangan Instrumen Anti-Penghindaran Pajak Internasional',
    scenario:
      'Dua istilah anti-penghindaran pajak yang sering diuji bersama dalam UKP C adalah CFC dan BO.',
    questionText:
      'Apakah kepanjangan dan arti singkat dari CFC dan BO?',
    options: [
      {
        key: 'A',
        text: 'CFC = Controlled Foreign Company (Perusahaan Luar Negeri yang Dikendalikan); BO = Beneficial Owner (Pemilik Manfaat Sebenarnya).',
      },
      {
        key: 'B',
        text: 'CFC = Capital Flow Control; BO = Branch Office.',
      },
      {
        key: 'C',
        text: 'CFC = Corporate Fiscal Credit; BO = Business Operation.',
      },
      {
        key: 'D',
        text: 'CFC = Cross-border Financial Charge; BO = Bookkeeping Officer.',
      },
    ],
    correctKey: 'A',
    explanation:
      'CFC adalah Controlled Foreign Company (Perusahaan Luar Negeri yang Dikendalikan) dan BO adalah Beneficial Owner (Pemilik Manfaat Sebenarnya yang secara substansi menikmati dan mengendalikan penghasilan).',
    keyTerms: ['CFC', 'Beneficial Owner'],
  },
  {
    id: 's47',
    number: 47,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan WHT dan Bupot',
    caseTitle: 'Mekanisme Pemotongan di Sumber dan Dokumen Buktinya',
    scenario:
      'Pada mata ujian PPh Potong/Pungut, mahasiswa sering menjumpai istilah WHT dan Bupot.',
    questionText:
      'Apakah kepanjangan dan fungsi utama dari WHT dan Bupot?',
    options: [
      {
        key: 'A',
        text: 'WHT = Withholding Tax (pajak yang dipotong di sumber); Bupot = Bukti Potong (dokumen bukti pemotongan pajak dan dasar kredit pajak nonfinal).',
      },
      {
        key: 'B',
        text: 'WHT = Wealth Holding Tax; Bupot = Buku Potongan Harga.',
      },
      {
        key: 'C',
        text: 'WHT = Worldwide Holding Tariff; Bupot = Bukti Pungutan Otomatis.',
      },
      {
        key: 'D',
        text: 'WHT = Weighted Income Tax; Bupot = Bukti Pelaporan Tahunan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'WHT adalah Withholding Tax (mekanisme pemotongan pajak di sumber oleh pembayar penghasilan) dan Bupot adalah Bukti Potong (Withholding Tax Certificate).',
    keyTerms: ['WHT', 'Bukti Potong (Bupot)'],
  },
  {
    id: 's48',
    number: 48,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan DTA, DTL, ETR, dan PSAK 212',
    caseTitle: 'Istilah Akuntansi Pajak Penghasilan',
    scenario:
      'Dalam laporan keuangan sesuai PSAK 212 (penomoran baru dari PSAK 46), muncul singkatan DTA, DTL, dan ETR.',
    questionText:
      'Manakah kepanjangan yang benar untuk ketiga singkatan tersebut dalam konteks Akuntansi Perpajakan?',
    options: [
      {
        key: 'A',
        text: 'DTA = Deferred Tax Asset; DTL = Deferred Tax Liability; ETR = Effective Tax Rate.',
      },
      {
        key: 'B',
        text: 'DTA = Double Tax Agreement; DTL = Direct Tax Loss; ETR = Estimated Tax Return.',
      },
      {
        key: 'C',
        text: 'DTA = Domestic Tax Adjustment; DTL = Deferred Transaction Ledger; ETR = Equity Tax Ratio.',
      },
      {
        key: 'D',
        text: 'DTA = Deductible Tax Allowance; DTL = Domestic Tax Liability; ETR = Export Tariff Rate.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Dalam Akuntansi Perpajakan (PSAK 212): DTA = Deferred Tax Asset (Aset Pajak Tangguhan), DTL = Deferred Tax Liability (Liabilitas Pajak Tangguhan), dan ETR = Effective Tax Rate (Tarif Pajak Efektif).',
    keyTerms: ['DTA', 'DTL', 'ETR', 'PSAK 212'],
  },
  {
    id: 's49',
    number: 49,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan HPP / COGS dan Tax Base',
    caseTitle: 'Padanan Istilah Harga Pokok dan Dasar Pengenaan Aset',
    scenario:
      'Soal akuntansi perpajakan memadukan istilah HPP (COGS) dalam laporan laba rugi dan Tax Base pada perhitungan pajak tangguhan.',
    questionText:
      'Apakah kepanjangan dari HPP (COGS) dan arti dari Tax Base dalam akuntansi pajak tangguhan?',
    options: [
      {
        key: 'A',
        text: 'HPP = Harga Pokok Penjualan (Cost of Goods Sold); Tax Base = Dasar Pengenaan Pajak aset atau liabilitas untuk tujuan pajak penghasilan.',
      },
      {
        key: 'B',
        text: 'HPP = Hasil Pendapatan Perusahaan; Tax Base = Dasar Pengenaan Pajak (DPP) untuk PPN.',
      },
      {
        key: 'C',
        text: 'HPP = Harga Pembelian Persediaan; Tax Base = Saldo Kas Akhir Tahun.',
      },
      {
        key: 'D',
        text: 'HPP = Harga Penjualan Produk; Tax Base = Tarif Dasar PPh Badan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'HPP (Harga Pokok Penjualan / Cost of Goods Sold) adalah biaya persediaan atas barang yang terjual, sedangkan Tax Base adalah nilai yang dilekatkan pada aset atau liabilitas untuk tujuan pajak penghasilan (berbeda konteks dari DPP PPN).',
    keyTerms: ['HPP', 'Tax Base'],
  },
  {
    id: 's50',
    number: 50,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan Administrasi NPWP, NIK, NITKU, NTPN, BPE, BPN',
    caseTitle: 'Pemetaan Singkatan Administrasi Perpajakan DJP',
    scenario:
      'Pada sistem Coretax DJP, wajib pajak dan kuasa hukum berinteraksi dengan singkatan NITKU, NTPN, BPE, dan BPN.',
    questionText:
      'Manakah definisi yang tepat untuk NITKU, NTPN, BPE, dan BPN?',
    options: [
      {
        key: 'A',
        text: 'NITKU = Nomor Identitas Tempat Kegiatan Usaha; NTPN = Nomor Transaksi Penerimaan Negara; BPE = Bukti Penerimaan Elektronik; BPN = Bukti Penerimaan Negara.',
      },
      {
        key: 'B',
        text: 'NITKU = Nomor Induk Transaksi Keuangan Usaha; NTPN = Nomor Tanda Pelaporan Negara; BPE = Bukti Pembayaran Elektronik; BPN = Bukti Pajak Nasional.',
      },
      {
        key: 'C',
        text: 'NITKU = Nomor Identitas Tenaga Kerja Usaha; NTPN = Nomor Tagihan Pajak Negara; BPE = Berita Pajak Elektronik; BPN = Badan Pajak Negara.',
      },
      {
        key: 'D',
        text: 'NITKU = Nomor Izin Tempat Kegiatan Usaha; NTPN = Nilai Transaksi Pajak Negara; BPE = Bukti Pengajuan Elektronik; BPN = Bukti Potong Negara.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kepanjangan resmi sesuai Kamus UKP C: NITKU = Nomor Identitas Tempat Kegiatan Usaha, NTPN = Nomor Transaksi Penerimaan Negara, BPE = Bukti Penerimaan Elektronik (tanda terima SPT), dan BPN = Bukti Penerimaan Negara (bukti setoran/pembayaran).',
    keyTerms: ['NITKU', 'NTPN', 'BPE', 'BPN', 'Coretax DJP'],
  },
];
