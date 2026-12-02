import { Question } from '../types';

export const EXAM_QUESTIONS: Question[] = [
  // ======================== 1. PPh BADAN & SPT (10 SOAL UJIAN) ========================
  {
    id: 'e1',
    number: 1,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'SPDN & Cakupan Penghasilan Luar Negeri',
    caseTitle: 'Kantor Cabang Pemasaran di Kuala Lumpur Milik PT Indonesia',
    scenario:
      'PT Khatulistiwa Trading didirikan dan berkedudukan di Surabaya. Pada tahun 2025, perusahaan membuka kantor pemasaran di Kuala Lumpur (Malaysia) yang menghasilkan laba bersih Rp600.000.000, selain laba usaha dari Indonesia sebesar Rp1.900.000.000. Di Malaysia, atas laba cabang tersebut telah dipotong pajak oleh otoritas setempat. Dalam penyusunan SPT Tahunan PPh Badan, staf akuntansi hanya memasukkan laba Indonesia Rp1.900.000.000 karena menganggap laba cabang Malaysia bukan penghasilan dalam negeri.',
    questionText:
      'Bagaimana perlakuan yang benar atas laba cabang Malaysia dalam penghitungan PPh Badan PT Khatulistiwa Trading?',
    options: [
      {
        key: 'A',
        text: 'Laba cabang Malaysia tidak perlu dimasukkan ke SPT Tahunan PPh Badan karena sudah dipajaki di luar negeri.',
      },
      {
        key: 'B',
        text: 'Sebagai SPDN, PT Khatulistiwa Trading wajib menggabungkan penghasilan dari dalam dan luar negeri (total Rp2.500.000.000) dalam SPT Tahunan PPh Badan, lalu memperhitungkan kredit pajak luar negeri sesuai ketentuan.',
      },
      {
        key: 'C',
        text: 'Laba cabang Malaysia dikenai PPh Final Pasal 4 ayat (2) secara terpisah di Indonesia.',
      },
      {
        key: 'D',
        text: 'PT Khatulistiwa Trading berubah status menjadi SPLN karena memiliki kegiatan usaha di Malaysia.',
      },
    ],
    correctKey: 'B',
    explanation:
      'PT yang didirikan/bertempat kedudukan di Indonesia adalah SPDN (Subjek Pajak Dalam Negeri), sehingga kewajiban pajaknya mencakup penghasilan dari dalam maupun luar negeri (Rp1.900 jt + Rp600 jt = Rp2.500 jt). Pajak yang dibayar di luar negeri diperhitungkan melalui mekanisme kredit pajak sesuai ketentuan.',
    keyTerms: ['SPDN', 'SPT Tahunan PPh Badan', 'Kredit Pajak'],
    requiresCalculator: true,
  },
  {
    id: 'e2',
    number: 2,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Koreksi Fiskal Positif & Negatif',
    caseTitle: 'Rekonsiliasi Fiskal PT Pelita Energi',
    scenario:
      'PT Pelita Energi mencatat Laba Sebelum Pajak Komersial tahun 2025 sebesar Rp3.600.000.000. Penelaahan akun laba rugi menemukan: (1) Sumbangan sosial non-fiskal yang tidak memenuhi syarat pengurang sebesar Rp150.000.000; (2) Beban PPh Badan yang dibayar perusahaan dan dicatat sebagai biaya komersial sebesar Rp250.000.000; (3) Pendapatan bunga deposito bank yang telah dikenai PPh Final Pasal 4(2) sebesar Rp180.000.000; dan (4) Selisih penyusutan fiskal yang lebih besar Rp70.000.000 dibandingkan penyusutan komersial.',
    questionText:
      'Berapakah Penghasilan Kena Pajak (PKP) PT Pelita Energi setelah rekonsiliasi fiskal?',
    options: [
      { key: 'A', text: 'Rp3.750.000.000' },
      { key: 'B', text: 'Rp3.890.000.000' },
      { key: 'C', text: 'Rp4.000.000.000' },
      { key: 'D', text: 'Rp3.610.000.000' },
    ],
    correctKey: 'A',
    explanation:
      'Perhitungan PKP PT Pelita Energi:\n• Laba Komersial = Rp3.600.000.000\n• Koreksi Fiskal Positif: Sumbangan non-fiskal (+Rp150 jt) + Beban PPh Badan (+Rp250 jt) = +Rp400.000.000\n• Koreksi Fiskal Negatif: Bunga deposito PPh Final (-Rp180 jt) + Selisih lebih penyusutan fiskal (-Rp70 jt) = -Rp250.000.000\n• PKP = Rp3.600.000.000 + Rp400.000.000 - Rp250.000.000 = Rp3.750.000.000.',
    keyTerms: ['Koreksi Fiskal Positif', 'Koreksi Fiskal Negatif', 'Non-Deductible Expense', 'PKP'],
    requiresCalculator: true,
  },
  {
    id: 'e3',
    number: 3,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Fasilitas Pengurangan Tarif Pasal 31E',
    caseTitle: 'PPh Badan Terutang PT Mitra Sembako',
    scenario:
      'PT Mitra Sembako (WP Badan Dalam Negeri) membukukan peredaran bruto tahun 2025 sebesar Rp24.000.000.000 dan Penghasilan Kena Pajak (PKP) sebesar Rp2.500.000.000. Perusahaan memilih penghitungan tarif umum PPh Badan 22% dan berhak memanfaatkan fasilitas Pasal 31E UU PPh.',
    questionText:
      'Berapakah PPh Badan Terutang PT Mitra Sembako untuk tahun pajak 2025?',
    options: [
      { key: 'A', text: 'Rp495.000.000' },
      { key: 'B', text: 'Rp275.000.000' },
      { key: 'C', text: 'Rp550.000.000' },
      { key: 'D', text: 'Rp440.000.000' },
    ],
    correctKey: 'A',
    explanation:
      'Formula Pasal 31E untuk peredaran bruto Rp24 miliar (antara Rp4,8 M dan Rp50 M):\n1. Bagian PKP mendapat fasilitas = (Rp4,8 M / Rp24 M) × Rp2.500.000.000 = 0,2 × Rp2.500.000.000 = Rp500.000.000.\n   PPh tarif fasilitas (11%) = 11% × Rp500.000.000 = Rp55.000.000.\n2. Bagian PKP tanpa fasilitas = Rp2.500.000.000 - Rp500.000.000 = Rp2.000.000.000.\n   PPh tarif normal (22%) = 22% × Rp2.000.000.000 = Rp440.000.000.\n3. Total PPh Terutang = Rp55.000.000 + Rp440.000.000 = Rp495.000.000.',
    keyTerms: ['Pasal 31E', 'PPh Terutang', 'PKP'],
    requiresCalculator: true,
  },
  {
    id: 'e4',
    number: 4,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'HPP & Rekonsiliasi Persediaan',
    caseTitle: 'Penghitungan HPP dan Laba Kotor PT Surya Tekstil',
    scenario:
      'Data persediaan PT Surya Tekstil tahun 2025 menunjukkan: Persediaan awal barang jadi Rp820.000.000, Biaya produksi / barang siap dijual tambahan selama tahun berjalan Rp5.400.000.000, Retur pembelian/penyesuaian produksi Rp120.000.000 (mengurangi biaya perolehan bersih), dan Persediaan akhir hasil stock opname fisik Rp700.000.000. Penjualan bersih tercatat Rp7.500.000.000.',
    questionText:
      'Berapakah Harga Pokok Penjualan (HPP) dan Laba Kotor PT Surya Tekstil tahun 2025?',
    options: [
      { key: 'A', text: 'HPP Rp5.400.000.000 dan Laba Kotor Rp2.100.000.000.' },
      { key: 'B', text: 'HPP Rp5.520.000.000 dan Laba Kotor Rp1.980.000.000.' },
      { key: 'C', text: 'HPP Rp5.280.000.000 dan Laba Kotor Rp2.220.000.000.' },
      { key: 'D', text: 'HPP Rp6.100.000.000 dan Laba Kotor Rp1.400.000.000.' },
    ],
    correctKey: 'A',
    explanation:
      'Perhitungan:\n• Biaya produksi/pembelian bersih = Rp5.400.000.000 - Rp120.000.000 = Rp5.280.000.000.\n• HPP = Persediaan Awal (Rp820 jt) + Biaya Bersih (Rp5.280 jt) - Persediaan Akhir (Rp700 jt) = Rp5.400.000.000.\n• Laba Kotor = Penjualan Bersih (Rp7.500 jt) - HPP (Rp5.400 jt) = Rp2.100.000.000.',
    keyTerms: ['HPP'],
    requiresCalculator: true,
  },
  {
    id: 'e5',
    number: 5,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Kompensasi Kerugian Fiskal & PPh Terutang',
    caseTitle: 'Pemanfaatan Rugi Fiskal yang Hampir Kedaluwarsa',
    scenario:
      'PT Lembah Hijau (omzet 2025 di atas Rp50 M, tarif PPh Badan 22%) memiliki catatan fiskal: Tahun 2020 rugi fiskal Rp600.000.000; Tahun 2021 rugi fiskal Rp450.000.000; Tahun 2022–2024 berturut-turut mencatat laba fiskal total Rp500.000.000 (seluruhnya telah dikompensasikan terhadap rugi tahun 2020). Pada Tahun 2025, perusahaan memperoleh penghasilan neto fiskal sebesar Rp750.000.000.',
    questionText:
      'Berapakah PKP dan PPh Badan Terutang PT Lembah Hijau untuk Tahun Pajak 2025?',
    options: [
      { key: 'A', text: 'PKP Rp200.000.000 dan PPh Terutang Rp44.000.000.' },
      { key: 'B', text: 'PKP Rp300.000.000 dan PPh Terutang Rp66.000.000.' },
      { key: 'C', text: 'PKP Rp750.000.000 dan PPh Terutang Rp165.000.000.' },
      { key: 'D', text: 'PKP Rp100.000.000 dan PPh Terutang Rp22.000.000.' },
    ],
    correctKey: 'A',
    explanation:
      'Penelusuran Kompensasi Rugi Fiskal:\n• Rugi 2020 (Rp600 jt, masa 2021–2025): sudah terpakai Rp500 jt pada 2022–2024 → sisa Rp100 jt dipakai pada 2025 (tahun ke-5).\n• Rugi 2021 (Rp450 jt, masa 2022–2026): seluruh Rp450 jt dipakai pada 2025.\n• Total kompensasi tahun 2025 = Rp100 jt + Rp450 jt = Rp550 jt.\n• PKP 2025 = Rp750 jt - Rp550 jt = Rp200.000.000.\n• PPh Terutang (22%) = 22% × Rp200.000.000 = Rp44.000.000.',
    keyTerms: ['Kompensasi Kerugian Fiskal', 'PKP', 'PPh Terutang'],
    requiresCalculator: true,
  },
  {
    id: 'e6',
    number: 6,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Kredit Pajak & Posisi Lebih/Kurang Bayar',
    caseTitle: 'Analisis Posisi Lebih Bayar pada SPT Tahunan PT Merpati',
    scenario:
      'Pada tahun 2025, PT Merpati mencatat PPh Badan Terutang atas PKP reguler sebesar Rp520.000.000. Kredit pajak dan angsuran selama 2025 terdiri dari: (1) Bupot PPh Pasal 23 jasa logistik Rp95.000.000; (2) Bukti Pungut PPh Pasal 22 Impor Rp165.000.000; (3) Angsuran PPh Pasal 25 yang telah disetor Rp320.000.000; dan (4) PPh Final Pasal 4(2) atas penjualan tanah Rp110.000.000.',
    questionText:
      'Bagaimana posisi akhir pelunasan PPh Badan PT Merpati dalam SPT Tahunan Tahun Pajak 2025?',
    options: [
      { key: 'A', text: 'Lebih Bayar sebesar Rp60.000.000.' },
      { key: 'B', text: 'Lebih Bayar sebesar Rp170.000.000.' },
      { key: 'C', text: 'Kurang Bayar sebesar Rp60.000.000.' },
      { key: 'D', text: 'Kurang Bayar sebesar Rp260.000.000.' },
    ],
    correctKey: 'A',
    explanation:
      'Total Kredit Pajak nonfinal & PPh 25 = PPh 23 (Rp95 jt) + PPh 22 (Rp165 jt) + PPh 25 (Rp320 jt) = Rp580.000.000. (PPh Final Rp110 jt tidak dikreditkan).\nKarena Kredit Pajak (Rp580 jt) melebihi PPh Terutang (Rp520 jt), maka SPT Tahunan berada pada posisi Lebih Bayar sebesar Rp60.000.000.',
    keyTerms: ['PPh Terutang', 'Kredit Pajak', 'PPh Pasal 25'],
    requiresCalculator: true,
  },
  {
    id: 'e7',
    number: 7,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Amortisasi Fiskal & Deductible Expense',
    caseTitle: 'Pengeluaran Perolehan Hak Merek Dagang Selama 8 Tahun',
    scenario:
      'Awal Januari 2025, PT Rasa Nusantara membeli hak eksklusif merek dagang senilai Rp800.000.000 dengan masa manfaat hukum 8 tahun (Kelompok 2 harta tak berwujud fiskal, metode garis lurus). Secara komersial, bagian akuntansi menganggap nilai tersebut kecil dan membebankan seluruh Rp800.000.000 sebagai beban pemasaran sekaligus di tahun 2025.',
    questionText:
      'Berapakah beban amortisasi fiskal yang diperkenankan pada tahun 2025 dan koreksi fiskal yang harus dibuat?',
    options: [
      {
        key: 'A',
        text: 'Amortisasi fiskal Rp100.000.000; perlu Koreksi Fiskal Positif sebesar Rp700.000.000.',
      },
      {
        key: 'B',
        text: 'Amortisasi fiskal Rp200.000.000; perlu Koreksi Fiskal Negatif sebesar Rp600.000.000.',
      },
      {
        key: 'C',
        text: 'Seluruh Rp800.000.000 merupakan Deductible Expense penuh di tahun 2025.',
      },
      {
        key: 'D',
        text: 'Hak merek dagang tidak dapat diamortisasi sehingga dikoreksi positif Rp800.000.000.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pengeluaran memperoleh hak/harta tak berwujud yang memiliki masa manfaat lebih dari 1 tahun wajib diamortisasi bertahap (Amortisasi Fiskal = Rp800 jt / 8 tahun = Rp100.000.000/tahun). Karena komersial membebankan Rp800 jt sekaligus, selisih Rp700.000.000 dikoreksi fiskal positif.',
    keyTerms: ['Amortisasi Fiskal', 'Koreksi Fiskal Positif'],
    requiresCalculator: true,
  },
  {
    id: 'e8',
    number: 8,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Angsuran PPh Pasal 25 & Kondisi Khusus',
    caseTitle: 'Penentuan Angsuran Bulanan PPh 25 Tahun Berikutnya',
    scenario:
      'Pada SPT Tahunan PPh Badan Tahun Pajak 2025 (disampaikan April 2026), PT Orbit Jaya melaporkan PPh Terutang atas penghasilan teratur sebesar Rp720.000.000 (tidak ada penghasilan tidak teratur maupun rugi kompensasi). Kredit pajak tahun 2025 yang dipotong pihak lain (PPh 22 & PPh 23) adalah Rp180.000.000, sementara angsuran PPh 25 yang telah dibayar sepanjang 2025 adalah Rp480.000.000.',
    questionText:
      'Berapakah dasar penghitungan dan besaran angsuran PPh Pasal 25 per bulan untuk masa pajak setelah penyampaian SPT (tahun 2026)?',
    options: [
      { key: 'A', text: 'Rp45.000.000 per bulan.' },
      { key: 'B', text: 'Rp5.000.000 per bulan.' },
      { key: 'C', text: 'Rp60.000.000 per bulan.' },
      { key: 'D', text: 'Rp20.000.000 per bulan.' },
    ],
    correctKey: 'A',
    explanation:
      'Dasar penghitungan angsuran PPh Pasal 25 = PPh Terutang teratur (Rp720 jt) dikurangi Kredit Pajak yang dipotong/dipungut pihak lain (Rp180 jt) = Rp540.000.000. (Angsuran PPh 25 tahun lalu Rp480 jt tidak menjadi pengurang dalam formula dasar angsuran tahun berikutnya). Angsuran per bulan = Rp540.000.000 / 12 = Rp45.000.000.',
    keyTerms: ['PPh Pasal 25', 'Kredit Pajak', 'PPh Terutang'],
    requiresCalculator: true,
  },
  {
    id: 'e9',
    number: 9,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Hubungan Istimewa & DER',
    caseTitle: 'Transaksi Pinjaman & Penjualan Antar Entitas Satu Grup',
    scenario:
      'PT Bintang Kimia menjual bahan baku kimia kepada PT Langit Plastik (keduanya dimiliki 85% oleh induk usaha yang sama) dengan harga 30% lebih rendah daripada harga jual ke pelanggan independen untuk barang dan volume identik. Di sisi lain, PT Bintang Kimia juga memiliki pinjaman dari bank independen dan pihak berelasi dengan rasio DER 3:1.',
    questionText:
      'Pernyataan manakah yang paling tepat mengenai aspek Hubungan Istimewa pada kedua transaksi tersebut?',
    options: [
      {
        key: 'A',
        text: 'Hubungan istimewa hanya terjadi jika kedua perusahaan berada di negara yang berbeda.',
      },
      {
        key: 'B',
        text: 'Antara PT Bintang Kimia dan PT Langit Plastik terdapat Hubungan Istimewa karena pengendalian bersama; harga jual yang 30% di bawah harga wajar berpotensi dikoreksi karena tidak mencerminkan kewajaran, sementara adanya hubungan istimewa tidak otomatis menjadikan transaksi terlarang.',
      },
      {
        key: 'C',
        text: 'Seluruh penjualan kepada pihak yang memiliki hubungan istimewa otomatis tidak diakui sebagai objek PPh.',
      },
      {
        key: 'D',
        text: 'Beban bunga dari bank independen otomatis non-deductible karena PT Bintang Kimia punya transaksi afiliasi.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Hubungan istimewa timbul karena kepemilikan/pengendalian bersama antara dua pihak. Transaksi afiliasi tidak dilarang, namun harus diuji kewajaran harga dan kondisinya. Penjualan 30% di bawah harga pasar kepada pihak berelasi tanpa alasan komersial yang wajar berisiko dikoreksi.',
    keyTerms: ['Hubungan Istimewa', 'DER', 'ALP'],
  },
  {
    id: 'e10',
    number: 10,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Objek PPh & Tambahan Kemampuan Ekonomis',
    caseTitle: 'Klasifikasi Penerimaan Jasa, Sewa, dan Pengembalian Pokok Pinjaman',
    scenario:
      'Selama tahun 2025, PT Prima Konsultindo menerima tiga arus kas masuk: (1) Fee jasa manajemen dari klien sebesar Rp900.000.000; (2) Pelunasan pokok piutang pinjaman karyawan tanpa bunga sebesar Rp100.000.000; dan (3) Pendapatan sewa ruang kantor milik perusahaan sebesar Rp240.000.000 yang telah dipotong PPh Pasal 4(2) Final.',
    questionText:
      'Bagaimanakah perlakuan ketiga penerimaan kas tersebut dalam penghitungan PKP PPh Badan reguler PT Prima Konsultindo?',
    options: [
      {
        key: 'A',
        text: 'Fee jasa Rp900 jt masuk penghitungan PPh Badan reguler; pelunasan pokok piutang bukan tambahan kemampuan ekonomis (bukan penghasilan); pendapatan sewa Rp240 jt dikeluarkan dari PKP reguler karena dikenai PPh Final.',
      },
      {
        key: 'B',
        text: 'Seluruh kas masuk Rp1.240.000.000 digabungkan ke dalam PKP PPh Badan reguler.',
      },
      {
        key: 'C',
        text: 'Hanya pendapatan sewa ruang kantor Rp240 jt yang dihitung dengan tarif 22%.',
      },
      {
        key: 'D',
        text: 'Pelunasan pokok piutang dikoreksi positif sebagai penghasilan jasa.',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh dikenakan atas penghasilan (tambahan kemampuan ekonomis). Pelunasan pokok piutang bukan penghasilan; fee jasa Rp900 jt adalah penghasilan usaha reguler; dan sewa tanah/bangunan Rp240 jt dikenai PPh Final sehingga tidak digabungkan ke PKP reguler (dikoreksi negatif bila sudah masuk laba komersial).',
    keyTerms: ['PPh', 'Koreksi Fiskal Negatif', 'PPh Pasal 4 ayat (2)'],
  },

  // ======================== 2. PAJAK INTERNASIONAL (10 SOAL UJIAN) ========================
  {
    id: 'e11',
    number: 11,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'BUT / PE Aktivitas Persiapan vs Agen Tetap',
    caseTitle: 'Gudang Pameran vs Agen Penandatangan Kontrak di Jakarta',
    scenario:
      'Dua perusahaan asing asal Negara Y (mitra P3B) memiliki aktivitas di Jakarta: (1) Firma Alpha hanya menyewa ruangan kecil untuk memajang sampel produk dan mengumpulkan informasi pasar (tanpa transaksi penjualan); (2) Firma Beta menunjuk perwakilan tetap di Jakarta yang memiliki wewenang rutin menegosiasikan dan menandatangani kontrak penjualan atas nama Firma Beta.',
    questionText:
      'Berdasarkan prinsip PE/BUT dalam hukum domestik dan P3B, manakah kesimpulan yang paling tepat?',
    options: [
      {
        key: 'A',
        text: 'Baik Firma Alpha maupun Firma Beta tidak membentuk BUT karena tidak mendirikan PT.',
      },
      {
        key: 'B',
        text: 'Aktivitas Firma Alpha berpotensi masuk pengecualian kegiatan persiapan atau penunjang (bukan BUT) sepanjang syarat P3B terpenuhi; sedangkan Firma Beta membentuk BUT agen karena memiliki wewenang menyimpulkan kontrak secara rutin.',
      },
      {
        key: 'C',
        text: 'Firma Alpha otomatis menjadi BUT karena menyewa ruangan fisik di Jakarta, sedangkan Firma Beta bukan BUT.',
      },
      {
        key: 'D',
        text: 'Keduanya dikenai PPh Pasal 15 dengan norma penghitungan khusus.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Sesuai catatan BUT/PE dalam Kamus UKP C, pengecualian aktivitas persiapan atau penunjang harus diperiksa menurut peraturan dan P3B (Firma Alpha), sedangkan kehadiran agen dependen yang secara rutin menandatangani kontrak atas nama pihak luar negeri memenuhi kriteria BUT/PE (Firma Beta).',
    keyTerms: ['PE', 'BUT', 'P3B'],
  },
  {
    id: 'e12',
    number: 12,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'P3B, SKD/CoR, Beneficial Owner & WHT',
    caseTitle: 'Pembayaran Dividen ke Induk di Negara Mitra dengan Substansi Nyata',
    scenario:
      'PT Nusantara Manufaktur membagikan dividen Rp4.000.000.000 kepada pemegang saham mayoritasnya, Pacific Ventures Pte. Ltd. yang didirikan di Singapura dan menjalankan kegiatan investasi aktif dengan direksi, staf penuh waktu, serta kantor operasional di Singapura. Pacific Ventures menikmati langsung dividen tersebut tanpa kewajiban meneruskannya ke pihak lain, dan menyerahkan SKD/CoR yang valid sesuai ketentuan DJP (tarif dividen P3B Indonesia–Singapura 10% untuk penyertaan signifikan, sedangkan tarif domestik PPh 26 adalah 20%).',
    questionText:
      'Berapakah WHT (PPh Pasal 26) yang tepat dipotong oleh PT Nusantara Manufaktur atas dividen tersebut?',
    options: [
      { key: 'A', text: 'Rp400.000.000 (menggunakan tarif P3B 10%).' },
      { key: 'B', text: 'Rp800.000.000 (wajib tarif domestik 20%).' },
      { key: 'C', text: 'Rp600.000.000 (menggunakan tarif PPh Pasal 23 sebesar 15%).' },
      { key: 'D', text: 'Rp0 karena dividen antar badan hukum selalu bebas pajak.' },
    ],
    correctKey: 'A',
    explanation:
      'Karena Pacific Ventures Pte. Ltd. menyerahkan SKD/CoR yang sah secara administratif dan memenuhi syarat substantif sebagai Beneficial Owner (memiliki substansi ekonomi serta hak menikmati/mengendalikan penghasilan tanpa skema Treaty Shopping), maka tarif P3B 10% dapat diterapkan: 10% × Rp4.000.000.000 = Rp400.000.000.',
    keyTerms: ['P3B', 'CoR / SKD', 'Beneficial Owner', 'WHT', 'PPh Pasal 26'],
    requiresCalculator: true,
  },
  {
    id: 'e13',
    number: 13,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Tie-Breaker Rule & Tempat Rekening Bank',
    caseTitle: 'Konflik Domisili Pajak Konsultan Ekspatriat',
    scenario:
      'Nona Elena memenuhi kriteria penduduk pajak domestik di Negara A sekaligus di Negara B pada tahun yang sama. Ia memiliki apartemen tetap hanya di Negara A tempat suami dan anak-anaknya tinggal serta menjadi pusat kegiatan usahanya. Namun, sebagian besar simpanan valasnya ditempatkan di rekening bank di Negara B.',
    questionText:
      'Berdasarkan Tie-Breaker Rule dalam P3B antara Negara A dan Negara B, di negara manakah Nona Elena ditetapkan sebagai Tax Resident untuk tujuan penerapan P3B?',
    options: [
      {
        key: 'A',
        text: 'Negara B, karena tempat rekening bank terbesar menentukan domisili pajak.',
      },
      {
        key: 'B',
        text: 'Negara A, berdasarkan kriteria tempat tinggal tetap (permanent home) dan pusat kepentingan vital (keluarga & ekonomi) yang berada di Negara A.',
      },
      {
        key: 'C',
        text: 'Keduanya secara bersamaan sehingga tidak dapat menerapkan P3B.',
      },
      {
        key: 'D',
        text: 'Ditentukan oleh negara tempat ia membuka paspor pertama kali.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Dalam Tie-Breaker Rule, tempat tinggal tetap dan pusat kepentingan vital (hubungan pribadi/keluarga dan ekonomi) menjadi penentu utama. Seperti diingatkan pada catatan Tax Residence di Kamus UKP C, domisili pajak tidak ditentukan oleh tempat rekening bank.',
    keyTerms: ['Tie-Breaker Rule', 'Tax Residence', 'P3B'],
  },
  {
    id: 'e14',
    number: 14,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Transfer Pricing, ALP & TP Doc',
    caseTitle: 'Pembayaran Biaya Jasa Intra-Grup Tanpa Bukti Manfaat Ekonomis',
    scenario:
      'PT Sinar Plastik membayar management fee sebesar Rp3,5 miliar kepada induk usahanya di luar negeri. Ketika dilakukan pemeriksaan pajak, PT Sinar Plastik tidak memiliki dokumen TP Doc, tidak dapat menunjukkan bukti penyerahan jasa secara nyata maupun manfaat ekonomis yang diperoleh, serta tidak ada analisis kesebandingan dengan pihak independen.',
    questionText:
      'Apa dasar utama koreksi yang dapat dilakukan otoritas pajak atas pembayaran management fee tersebut?',
    options: [
      {
        key: 'A',
        text: 'Karena transaksi jasa intra-grup tidak memenuhi Arm’s Length Principle (ALP) dan pembuktian kewajaran dalam TP Doc sesuai PMK 172 Tahun 2023.',
      },
      {
        key: 'B',
        text: 'Karena seluruh jasa dari luar negeri dilarang menjadi biaya fiskal di Indonesia.',
      },
      {
        key: 'C',
        text: 'Karena management fee ke luar negeri merupakan objek PPh Pasal 22.',
      },
      {
        key: 'D',
        text: 'Karena perusahaan tidak menyampaikan CbCR di awal tahun.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Transaksi jasa antar pihak berelasi wajib memenuhi prinsip kewajaran dan kelaziman usaha (ALP) sebagaimana diatur dalam PMK 172 Tahun 2023, serta dibuktikan melalui TP Doc (keberadaan jasa, manfaat ekonomis, dan kesebandingan harga/biaya).',
    keyTerms: ['TP', 'ALP', 'TP Doc', 'Hubungan Istimewa'],
  },
  {
    id: 'e15',
    number: 15,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'MAP vs Banding Pengadilan',
    caseTitle: 'Karakteristik Prosedur Persetujuan Bersama (MAP)',
    scenario:
      'Akibat penyesuaian harga transfer oleh otoritas pajak negara mitra, sebuah grup usaha mengajukan permohonan Mutual Agreement Procedure (MAP) ke otoritas berwenang. Manajemen mengira MAP adalah sidang banding di Pengadilan Pajak dan otoritas kedua negara wajib memutus persis sesuai keinginan wajib pajak.',
    questionText:
      'Manakah pernyataan yang akurat mengenai sifat dan proses MAP menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'MAP merupakan upaya banding di pengadilan pajak domestik.',
      },
      {
        key: 'B',
        text: 'MAP bukan banding pengadilan, melainkan perundingan antarotoritas pajak negara mitra dalam kerangka P3B sesuai prosedur dan tenggat, dan hasilnya bergantung pada ketentuan perjanjian serta proses otoritas.',
      },
      {
        key: 'C',
        text: 'MAP hanya berlaku untuk menentukan tarif PPN atas ekspor jasa.',
      },
      {
        key: 'D',
        text: 'MAP diajukan sebelum transaksi afiliasi terjadi untuk menyepakati margin masa depan.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Sesuai catatan MAP di Kamus UKP C: MAP bukanlah banding pengadilan, melainkan prosedur komunikasi/perundingan antarotoritas berwenang dalam P3B untuk menyelesaikan pemajakan yang tidak sesuai P3B, dengan hasil yang bergantung pada perjanjian dan proses antarotoritas.',
    keyTerms: ['MAP', 'P3B'],
  },
  {
    id: 'e16',
    number: 16,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'APA Unilateral vs Bilateral (BAPA)',
    caseTitle: 'Kepastian Metode Harga Transfer untuk Kontrak 5 Tahun Mendatang',
    scenario:
      'PT Elektronik Indo ingin memperoleh kepastian metode harga transfer untuk penjualan komponen manufaktur ke perusahaan afiliasinya di Korea Selatan selama periode 2026–2030. Agar terhindar dari risiko perbedaan penilaian antara DJP di Indonesia dan otoritas pajak Korea Selatan, perusahaan menginginkan kesepakatan yang mengikat kedua otoritas pajak tersebut.',
    questionText:
      'Skema apakah yang paling sesuai dengan kebutuhan PT Elektronik Indo?',
    options: [
      { key: 'A', text: 'Unilateral APA (hanya melibatkan DJP).' },
      { key: 'B', text: 'BAPA (Bilateral Advance Pricing Agreement) yang melibatkan otoritas pajak kedua negara.' },
      { key: 'C', text: 'CFC (Controlled Foreign Company).' },
      { key: 'D', text: 'AEOI (Automatic Exchange of Information).' },
    ],
    correctKey: 'B',
    explanation:
      'BAPA (Bilateral Advance Pricing Agreement) adalah APA yang melibatkan otoritas pajak dua negara sehingga secara efektif mengurangi risiko perbedaan penilaian harga transfer antara dua yurisdiksi (berbeda dari APA unilateral yang hanya dengan satu otoritas).',
    keyTerms: ['APA / BAPA', 'TP'],
  },
  {
    id: 'e17',
    number: 17,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'CFC & Deemed Dividend vs Penghasilan Aktif',
    caseTitle: 'Anak Perusahaan di Luar Negeri dengan Penghasilan Pasif Terakumulasi',
    scenario:
      'PT Karya Kapital (SPDN) menguasai 90% saham Ocean Passive Ltd. di yurisdiksi berpajak rendah. Ocean Passive Ltd. tidak memiliki kegiatan operasional aktif, namun memperoleh laba bersih dari bunga pinjaman dan royalti paten sebesar Rp10 miliar pada tahun berjalan dan memutuskan menahan seluruh laba tersebut sebagai laba ditahan.',
    questionText:
      'Konsekuensi perpajakan apa yang dapat timbul di Indonesia berdasarkan ketentuan CFC?',
    options: [
      {
        key: 'A',
        text: 'Tidak ada konsekuensi pajak di Indonesia sampai kas dividen benar-benar ditransfer ke rekening PT Karya Kapital.',
      },
      {
        key: 'B',
        text: 'Penghasilan pasif tersebut dapat diatribusikan kepada PT Karya Kapital sebagai deemed dividend (dividen yang dianggap diperoleh) sesuai ketentuan CFC Indonesia.',
      },
      {
        key: 'C',
        text: 'Ocean Passive Ltd. otomatis dipotong PPh Pasal 21 oleh PT Karya Kapital.',
      },
      {
        key: 'D',
        text: 'Laba tersebut dikategorikan sebagai PPh Pasal 4 ayat (2) Final di luar negeri.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Aturan CFC mencegah penundaan pajak atas penghasilan pasif yang ditahan di entitas luar negeri terkendali dengan mengatribusikannya melalui mekanisme deemed dividend kepada wajib pajak dalam negeri sesuai aturan domestik.',
    keyTerms: ['CFC', 'SPDN'],
  },
  {
    id: 'e18',
    number: 18,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Thin Capitalization vs Penambahan Ekuitas',
    caseTitle: 'Dampak Penggerusan Basis Pajak oleh Pembiayaan Utang Berlebihan',
    scenario:
      'Grup usaha properti menyusun skema pendanaan anak perusahaan di Indonesia dengan ekuitas Rp2 miliar dan utang pemegang saham afiliasi Rp120 miliar. Setiap tahun perusahaan mencatat rugi fiskal karena beban bunga utang sangat material.',
    questionText:
      'Mengapa praktik Thin Capitalization diawasi ketat oleh otoritas pajak?',
    options: [
      {
        key: 'A',
        text: 'Karena dividen dapat dikurangkan dari penghasilan bruto sedangkan bunga tidak.',
      },
      {
        key: 'B',
        text: 'Karena pembebanan biaya bunga yang berlebihan atas dominasi utang dapat menggerus basis laba kena pajak di negara sumber (berbeda dari dividen yang bukan biaya pengurang).',
      },
      {
        key: 'C',
        text: 'Karena perusahaan dengan modal kecil dilarang menyetor SPT Tahunan.',
      },
      {
        key: 'D',
        text: 'Karena bunga pinjaman afiliasi selalu dikenai PPN 11%.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Dalam pembiayaan utang, bunga pada prinsipnya bersifat deductible (mengurangi laba kena pajak), sedangkan dividen atas modal tidak mengurangi laba kena pajak. Oleh karena itu, Thin Capitalization (pembiayaan utang berlebih dibanding modal) berisiko menggerus basis pajak.',
    keyTerms: ['Thin Capitalization', 'DER'],
  },
  {
    id: 'e19',
    number: 19,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Treaty Shopping & Uji Tujuan Utama',
    caseTitle: 'Pendirian Perusahaan Cangkang (Conduit) untuk Menghindari Tarif PPh 26',
    scenario:
      'Investor dari Negara P (yang tidak memiliki P3B dengan Indonesia) mendirikan perusahaan cangkang di Negara Q (yang punya tarif bunga 5% dalam P3B dengan Indonesia) hanya beberapa minggu sebelum memberikan pinjaman ke PT Indonesia. Perusahaan di Negara Q tidak memiliki staf maupun kantor nyata dan seluruh bunga diteruskan ke Negara P.',
    questionText:
      'Konsep anti-penghindaran apakah yang paling tepat menggambarkan kasus pendirian entitas di Negara Q tersebut?',
    options: [
      { key: 'A', text: 'Bilateral Advance Pricing Agreement (BAPA).' },
      { key: 'B', text: 'Treaty Shopping (penyalahgunaan pemanfaatan P3B).' },
      { key: 'C', text: 'Country-by-Country Report (CbCR).' },
      { key: 'D', text: 'Tie-Breaker Rule.' },
    ],
    correctKey: 'B',
    explanation:
      'Treaty Shopping adalah pengaturan transaksi atau struktur melalui negara tertentu semata-mata untuk memperoleh tarif/manfaat P3B yang sebenarnya tidak dimaksudkan bagi pihak tersebut (diuji dengan uji tujuan utama, Beneficial Owner, dan ketentuan anti-penyalahgunaan).',
    keyTerms: ['Treaty Shopping', 'Beneficial Owner', 'P3B'],
  },
  {
    id: 'e20',
    number: 20,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'AEOI & CRS',
    caseTitle: 'Pertukaran Data Rekening Keuangan Luar Negeri Secara Otomatis',
    scenario:
      'Seorang wajib pajak dalam negeri membuka rekening investasi di Swiss dan Hong Kong yang menghasilkan bunga signifikan, namun tidak pernah mencantumkannya pada daftar harta dan penghasilan di SPT Tahunan. Pada tahun 2026, DJP mengirimkan imbauan klarifikasi atas data rekening luar negeri tersebut.',
    questionText:
      'Melalui mekanisme dan standar internasional apakah DJP memperoleh data rekening keuangan lintas negara tersebut secara rutin tanpa harus meminta kasus per kasus?',
    options: [
      { key: 'A', text: 'MAP (Mutual Agreement Procedure).' },
      { key: 'B', text: 'AEOI (Automatic Exchange of Information) dengan standar CRS.' },
      { key: 'C', text: 'BAPA (Bilateral Advance Pricing Agreement).' },
      { key: 'D', text: 'DER (Debt to Equity Ratio).' },
    ],
    correctKey: 'B',
    explanation:
      'AEOI (Automatic Exchange of Information) menggunakan standar pelaporan bersama (CRS) memungkinkan pertukaran data rekening keuangan secara otomatis antarotoritas negara mitra untuk meningkatkan transparansi dan mendeteksi aset/penghasilan lintas negara yang belum dilaporkan.',
    keyTerms: ['AEOI'],
  },

  // ======================== 3. PPh POTONG / PUNGUT (7 SOAL UJIAN) ========================
  {
    id: 'e21',
    number: 21,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'Pemungut Pajak PPh Pasal 22',
    caseTitle: 'Pembelian Barang oleh Instansi Pemerintah / Pihak yang Ditunjuk',
    scenario:
      'PT Alat Kantor Jaya menjual perlengkapan komputer senilai Rp120.000.000 (belum termasuk PPN) kepada sebuah instansi pemerintah yang ditunjuk sebagai pemungut pajak. Bendahara instansi memungut PPh atas transaksi pembelian barang tersebut dan menerbitkan bukti pungut.',
    questionText:
      'Jenis PPh dan peran instansi pemerintah dalam transaksi pembelian barang tersebut adalah:',
    options: [
      { key: 'A', text: 'PPh Pasal 23 dan instansi bertindak sebagai Pemotong Pajak.' },
      {
        key: 'B',
        text: 'PPh Pasal 22 dan instansi bertindak sebagai Pemungut Pajak (Tax Collector).',
      },
      { key: 'C', text: 'PPh Pasal 21 dan instansi bertindak sebagai Pemotong Pajak.' },
      { key: 'D', text: 'PPh Pasal 26 karena transaksi melibatkan sektor publik.' },
    ],
    correctKey: 'B',
    explanation:
      'Instansi tertentu yang ditunjuk oleh peraturan untuk memungut pajak atas transaksi pembelian barang atau kegiatan impor bertindak sebagai Pemungut Pajak (Tax Collector) untuk objek PPh Pasal 22.',
    keyTerms: ['Pemungut Pajak', 'PPh Pasal 22', 'Bukti Pungut'],
  },
  {
    id: 'e22',
    number: 22,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 21 Karyawan & Rekonsiliasi Tahunan',
    caseTitle: 'Pemotongan Pajak Gaji dan Bonus Karyawan Tetap',
    scenario:
      'PT Medika Sentosa membayar gaji bulanan, tunjangan, dan bonus tahunan kepada 120 karyawan tetapnya (orang pribadi dalam negeri). Pada masa Januari–November, perusahaan menggunakan tarif efektif (TER) sesuai ketentuan yang berlaku, lalu pada masa pajak terakhir (Desember) melakukan penghitungan ulang setahun penuh.',
    questionText:
      'Jenis pemotongan pajak dan mekanisme penyesuaian akhir tahun yang dilakukan PT Medika Sentosa adalah:',
    options: [
      {
        key: 'A',
        text: 'PPh Pasal 21 dengan mekanisme tarif efektif bulanan serta rekonsiliasi tahunan pada masa pajak terakhir.',
      },
      { key: 'B', text: 'PPh Pasal 23 atas jasa tenaga kerja karyawan tetap.' },
      { key: 'C', text: 'PPh Pasal 15 dengan norma penghitungan khusus.' },
      { key: 'D', text: 'PPh Pasal 4 ayat (2) Final atas seluruh penghasilan pegawai.' },
    ],
    correctKey: 'A',
    explanation:
      'Penghasilan sehubungan dengan pekerjaan yang diterima orang pribadi dalam negeri merupakan objek PPh Pasal 21. Sesuai catatan PPh Pasal 21 dalam Kamus UKP C, pemotongan menggunakan ketentuan tarif efektif/rate dan dilakukan rekonsiliasi tahunan yang berlaku.',
    keyTerms: ['PPh Pasal 21', 'Pemotong Pajak'],
  },
  {
    id: 'e23',
    number: 23,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 23 vs PPh Pasal 26 atas Royalti',
    caseTitle: 'Pembayaran Royalti ke Pemberi Lisensi Dalam Negeri vs Luar Negeri',
    scenario:
      'PT Media Cipta membayar royalti penggunaan hak cipta masing-masing sebesar Rp300.000.000 kepada dua pihak: (1) PT Kreasi Lokal (SPDN di Bandung); dan (2) Creative Studio Co. (SPLN non-BUT di Negara K, tanpa menyerahkan SKD/CoR). Tarif PPh 23 royalti 15% dan tarif domestik PPh 26 adalah 20%.',
    questionText:
      'Berapakah pemotongan PPh yang benar untuk masing-masing penerima royalti tersebut?',
    options: [
      {
        key: 'A',
        text: 'PT Kreasi Lokal dipotong PPh Pasal 23 sebesar Rp45.000.000; Creative Studio Co. dipotong PPh Pasal 26 sebesar Rp60.000.000.',
      },
      {
        key: 'B',
        text: 'Keduanya dipotong PPh Pasal 23 sebesar 15% = Rp45.000.000.',
      },
      {
        key: 'C',
        text: 'PT Kreasi Lokal dipotong PPh Pasal 21; Creative Studio Co. dipotong PPh Pasal 4 ayat (2).',
      },
      {
        key: 'D',
        text: 'PT Kreasi Lokal dipotong PPh Pasal 23 Rp6.000.000 (2%); Creative Studio Co. bebas pajak.',
      },
    ],
    correctKey: 'A',
    explanation:
      '• Royalti kepada SPDN/BUT dalam negeri (PT Kreasi Lokal) dipotong PPh Pasal 23 sebesar 15% × Rp300.000.000 = Rp45.000.000.\n• Royalti kepada SPLN non-BUT tanpa SKD (Creative Studio Co.) dipotong PPh Pasal 26 tarif domestik 20% × Rp300.000.000 = Rp60.000.000.',
    keyTerms: ['PPh Pasal 23', 'PPh Pasal 26', 'SKD', 'SPLN'],
    requiresCalculator: true,
  },
  {
    id: 'e24',
    number: 24,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Final Pasal 4(2) & Pemisahan Laba Fiskal',
    caseTitle: 'Perlakuan Sewa Ruko bagi Pemberi Sewa Badan',
    scenario:
      'PT Properti Sentosa memiliki gedung ruko yang disewakan kepada penyewa korporasi dengan tarif sewa Rp500.000.000 setahun (dipotong PPh Final 10% = Rp50.000.000). Selain itu, PT Properti Sentosa juga memperoleh pendapatan jasa pengelolaan gedung sebesar Rp200.000.000 (dipotong PPh 23 2% = Rp4.000.000).',
    questionText:
      'Dalam penyusunan SPT Tahunan PPh Badan PT Properti Sentosa, bagaimanakah perlakuan yang tepat atas kedua penghasilan dan bukti potong tersebut?',
    options: [
      {
        key: 'A',
        text: 'Pendapatan sewa ruko Rp500 jt dikoreksi fiskal negatif (karena Final) dan PPh Rp50 jt tidak dikreditkan; pendapatan jasa Rp200 jt masuk penghitungan PKP reguler dan bupot PPh 23 Rp4 jt dapat menjadi kredit pajak.',
      },
      {
        key: 'B',
        text: 'Seluruh pendapatan Rp700 jt masuk PKP reguler dan seluruh Rp54 jt dikreditkan.',
      },
      {
        key: 'C',
        text: 'Pendapatan jasa Rp200 jt dikoreksi negatif karena berasal dari gedung yang sama.',
      },
      {
        key: 'D',
        text: 'PPh Final Rp50 jt dikreditkan untuk mengurangi PPh Terutang dari jasa Rp200 jt.',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 4 ayat (2) bersifat final sehingga penghasilan sewa bangunan dikeluarkan dari penghitungan PPh reguler (koreksi negatif) dan pajaknya (Rp50 jt) tidak menjadi kredit pajak. Sebaliknya, jasa pengelolaan merupakan objek nonfinal (PPh 23) sehingga masuk PKP reguler dan bupot Rp4 jt dapat dikreditkan.',
    keyTerms: ['PPh Pasal 4 ayat (2)', 'PPh Pasal 23', 'Koreksi Fiskal Negatif', 'Kredit Pajak'],
    requiresCalculator: true,
  },
  {
    id: 'e25',
    number: 25,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 15 Sektor Penerbangan / Pelayaran',
    caseTitle: 'Identifikasi Sektor Khusus yang Menggunakan Norma PPh Pasal 15',
    scenario:
      'PT Dirgantara Charter adalah perusahaan penerbangan dalam negeri yang melayani carter pesawat udara antarbandara domestik. Bagian pajak diminta memastikan ketentuan PPh dengan norma penghitungan khusus yang berlaku untuk sektor usaha tersebut.',
    questionText:
      'Pasal PPh manakah yang menjadi dasar pemajakan norma penghitungan khusus tersebut?',
    options: [
      { key: 'A', text: 'PPh Pasal 15.' },
      { key: 'B', text: 'PPh Pasal 22.' },
      { key: 'C', text: 'PPh Pasal 25.' },
      { key: 'D', text: 'PPh Pasal 26.' },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 15 mengatur PPh dengan norma penghitungan khusus untuk wajib pajak atau kegiatan usaha sektor tertentu seperti pelayaran dan penerbangan tertentu guna menyederhanakan penghitungan pajaknya.',
    keyTerms: ['PPh Pasal 15'],
  },
  {
    id: 'e26',
    number: 26,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'Validasi Unsur Bukti Potong (Bupot)',
    caseTitle: 'Kesalahan Identitas dan Masa Pajak pada Bukti Potong PPh 23',
    scenario:
      'PT Desain Kreatif menerima Bukti Potong PPh Pasal 23 dari klien atas jasa desain bulan November 2025. Namun setelah diperiksa, tertera NPWP yang salah satu digit dan nilai DPP yang tercantum lebih kecil dari tagihan sebenarnya.',
    questionText:
      'Apa langkah yang harus dilakukan PT Desain Kreatif terhadap Bupot tersebut menurut praktik administrasi perpajakan?',
    options: [
      {
        key: 'A',
        text: 'Mengedit sendiri angka DPP pada PDF bupot sebelum diunggah ke SPT.',
      },
      {
        key: 'B',
        text: 'Meminta pemotong pajak melakukan pembetulan Bupot karena keabsahan identitas, masa pajak, DPP, tarif, dan nilai pajak wajib diverifikasi agar sah menjadi dasar kredit pajak.',
      },
      {
        key: 'C',
        text: 'Menggantinya dengan Bukti Penerimaan Elektronik (BPE) milik klien.',
      },
      {
        key: 'D',
        text: 'Mengkreditkan saja selisihnya tanpa dokumen apa pun.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Sesuai catatan pada Bukti Potong (Bupot) di Kamus UKP C, penerima penghasilan wajib memeriksa identitas, masa pajak, dasar pengenaan, tarif, dan nilai pajak agar Bupot sah sebagai dasar pengkreditan pajak dalam SPT Tahunan.',
    keyTerms: ['Bukti Potong (Bupot)', 'Kredit Pajak'],
  },
  {
    id: 'e27',
    number: 27,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'Konsep Umum WHT vs Jenis Pasal Spesifik',
    caseTitle: 'Klasifikasi WHT dalam Kontrak Komersial Multi-Jasa',
    scenario:
      'Dalam draf kontrak dengan vendor asing dan vendor lokal, bagian legal menuliskan klausul: "Seluruh pembayaran dikenai WHT sesuai ketentuan Indonesia." Staf pajak diminta menjelaskan kepada direksi bahwa penulisan "WHT" saja tidak cukup operasional.',
    questionText:
      'Mengapa penyebutan istilah WHT saja perlu dirinci lebih lanjut dalam implementasi perpajakan?',
    options: [
      {
        key: 'A',
        text: 'Karena WHT hanyalah konsep umum pemotongan di sumber, sedangkan pasal (PPh 21/23/26/4(2)), tarif, dan sifat final/nonfinal harus ditentukan secara spesifik sesuai jenis transaksi dan status penerima.',
      },
      {
        key: 'B',
        text: 'Karena WHT selalu bermakna PPh Pasal 22 impor.',
      },
      {
        key: 'C',
        text: 'Karena WHT adalah singkatan dari Wealth Holding Tax yang sudah dihapus.',
      },
      {
        key: 'D',
        text: 'Karena WHT hanya berlaku jika penerima tidak memiliki NPWP.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai catatan WHT vs PPh 23 di Kamus UKP C: WHT (Withholding Tax) adalah konsep umum pemotongan pajak di sumber, sehingga dalam praktik harus selalu ditentukan pasal spesifiknya (misal PPh 21, 23, 26, atau 4(2)) serta sifat final atau nonfinalnya.',
    keyTerms: ['WHT', 'PPh Pasal 23', 'PPh Pasal 26'],
  },

  // ======================== 4. AKUNTANSI PERPAJAKAN (7 SOAL UJIAN) ========================
  {
    id: 'e28',
    number: 28,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Pajak Kini vs Estimasi Beda Temporer',
    caseTitle: 'Sumber Penghitungan Beban Pajak Kini Menurut PSAK 212',
    scenario:
      'Dalam penyusunan laporan keuangan 2025 sesuai PSAK 212, seorang analis keuangan mengira Beban Pajak Kini (Current Tax) dihitung dari 22% × Laba Sebelum Pajak Komersial, kemudian selisihnya terhadap utang SPT diabaikan.',
    questionText:
      'Manakah penjelasan yang benar mengenai penentuan Pajak Kini dan Pajak Tangguhan menurut PSAK 212?',
    options: [
      {
        key: 'A',
        text: 'Pajak Kini berasal dari penghitungan PKP berdasarkan ketentuan pajak yang berlaku (bukan langsung 22% laba komersial dan bukan estimasi beda temporer), sedangkan dampak beda temporer diakui terpisah sebagai Pajak Tangguhan.',
      },
      {
        key: 'B',
        text: 'Pajak Kini sama persis dengan 22% dari laba komersial tanpa rekonsiliasi fiskal.',
      },
      {
        key: 'C',
        text: 'Pajak Kini dan Pajak Tangguhan tidak perlu dipisahkan dalam jurnal maupun pengungkapan PSAK 212.',
      },
      {
        key: 'D',
        text: 'Beda permanen diakui sebagai aset pajak tangguhan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada Pajak Kini di Kamus UKP C menegaskan bahwa Pajak Kini berasal dari ketentuan pajak yang berlaku (atas PKP/rugi pajak periode berjalan), bukan estimasi beda temporer. Beda temporer memunculkan Pajak Tangguhan (DTA/DTL) secara terpisah.',
    keyTerms: ['Pajak Kini', 'Pajak Tangguhan', 'PSAK 212', 'Rekonsiliasi Fiskal'],
  },
  {
    id: 'e29',
    number: 29,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Tax Base & Perhitungan DTA dari Liabilitas',
    caseTitle: 'Kewajiban Imbalan Kerja yang Belum Dapat Dikurangkan Fiskal',
    scenario:
      'Pada 31 Desember 2025, PT Sejahtera Bersama mencatat liabilitas estimasi imbalan kerja karyawan di neraca komersial sebesar Rp500.000.000. Untuk tujuan pajak, biaya imbalan kerja tersebut baru dapat dikurangkan ketika dibayarkan secara tunai di masa depan sehingga Tax Base liabilitas tersebut adalah Rp0. Tarif pajak yang berlaku adalah 22% dan perusahaan diproyeksikan terus mencetak laba kena pajak memadai.',
    questionText:
      'Aset atau Liabilitas Pajak Tangguhan berapakah yang timbul dari perbedaan temporer liabilitas tersebut?',
    options: [
      { key: 'A', text: 'Aset Pajak Tangguhan (DTA) sebesar Rp110.000.000.' },
      { key: 'B', text: 'Liabilitas Pajak Tangguhan (DTL) sebesar Rp110.000.000.' },
      { key: 'C', text: 'Tidak ada pajak tangguhan karena imbalan kerja adalah beda permanen.' },
      { key: 'D', text: 'Aset Pajak Tangguhan (DTA) sebesar Rp500.000.000.' },
    ],
    correctKey: 'A',
    explanation:
      'Untuk liabilitas, ketika Nilai Tercatat (Rp500 jt) > Tax Base (Rp0) karena beban baru deductible saat dibayar di masa depan, timbul perbedaan temporer dapat dikurangkan (deductible temporary difference) sebesar Rp500.000.000. Dengan tarif 22%, timbul DTA = 22% × Rp500.000.000 = Rp110.000.000.',
    keyTerms: ['DTA', 'Tax Base', 'Temporary Difference', 'PSAK 212'],
    requiresCalculator: true,
  },
  {
    id: 'e30',
    number: 30,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'DTL dari Penyusutan Fiskal Lebih Cepat',
    caseTitle: 'Perbandingan Nilai Buku Komersial vs Fiskal Kendaraan Operasional',
    scenario:
      'PT Transportasi Cepat membeli armada truk senilai Rp2.000.000.000 pada awal 2025. Secara komersial disusutkan 10 tahun garis lurus (Rp200 juta/tahun → nilai buku akhir 2025 = Rp1.800 juta). Secara fiskal masuk kelompok 2 dengan penyusutan saldo menurun atau garis lurus 8 tahun sehingga penyusutan fiskal 2025 adalah Rp500 juta (Tax Base akhir 2025 = Rp1.500 juta). Tarif pajak yang berlaku saat pembalikan adalah 22%.',
    questionText:
      'Berapakah pajak tangguhan yang harus diakui pada akhir tahun 2025 atas armada truk tersebut?',
    options: [
      { key: 'A', text: 'Liabilitas Pajak Tangguhan (DTL) sebesar Rp66.000.000.' },
      { key: 'B', text: 'Aset Pajak Tangguhan (DTA) sebesar Rp66.000.000.' },
      { key: 'C', text: 'Liabilitas Pajak Tangguhan (DTL) sebesar Rp110.000.000.' },
      { key: 'D', text: 'Liabilitas Pajak Tangguhan (DTL) sebesar Rp300.000.000.' },
    ],
    correctKey: 'A',
    explanation:
      'Nilai tercatat komersial aset (Rp1.800 jt) lebih besar daripada Tax Base fiskal (Rp1.500 jt), sehingga timbul perbedaan temporer kena pajak sebesar Rp300.000.000 (karena penyusutan fiskal di awal lebih cepat, di masa depan penyusutan fiskal akan lebih kecil). DTL = 22% × Rp300.000.000 = Rp66.000.000.',
    keyTerms: ['DTL', 'Tax Base', 'Penyusutan Fiskal', 'Temporary Difference'],
    requiresCalculator: true,
  },
  {
    id: 'e31',
    number: 31,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Effective Tax Rate (ETR) dengan Penghasilan Final',
    caseTitle: 'Dampak Penghasilan PPh Final Terhadap ETR Laporan Keuangan',
    scenario:
      'PT Properti Utama mencatat Laba Sebelum Pajak Komersial tahun 2025 sebesar Rp4.000.000.000. Dari jumlah tersebut, Rp1.000.000.000 berasal dari keuntungan sewa gedung (telah dikenai PPh Final 10% yang dicatat di pos pajak final/tersendiri di luar beban pajak kini reguler, atau beban pajak total PSAK 212 atas laba reguler hanya Rp660.000.000 dengan pajak tangguhan Rp20.000.000 sehingga Beban Pajak Penghasilan Total di laporan laba rugi = Rp680.000.000).',
    questionText:
      'Berapakah Effective Tax Rate (ETR) atas Beban Pajak Penghasilan Total (Rp680 jt) terhadap Laba Sebelum Pajak (Rp4.000 jt) tersebut?',
    options: [
      { key: 'A', text: '17,0%' },
      { key: 'B', text: '22,0%' },
      { key: 'C', text: '25,0%' },
      { key: 'D', text: '16,5%' },
    ],
    correctKey: 'A',
    explanation:
      'ETR = Beban Pajak Total / Laba Sebelum Pajak = Rp680.000.000 / Rp4.000.000.000 = 0,17 atau 17,0%. ETR dapat lebih rendah dari tarif nominal 22% antara lain karena adanya penghasilan yang dikenai PPh Final yang dikeluarkan dari PKP reguler serta perbedaan permanen/tangguhan.',
    keyTerms: ['ETR', 'PPh Pasal 4 ayat (2)', 'Permanent Difference'],
    requiresCalculator: true,
  },
  {
    id: 'e32',
    number: 32,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Jurnal Pajak & Pemisahan Akun',
    caseTitle: 'Pencatatan Pembayaran PPh 25 dan Bupot PPh 23 Sepanjang Tahun',
    scenario:
      'Sepanjang tahun 2025, PT Karya Mandiri membayar angsuran PPh Pasal 25 setiap bulan dan menerima bukti potong PPh Pasal 23 dari klien. Pada akhir tahun, staf akuntansi langsung mencatat seluruh pembayaran angsuran PPh 25 dan potongan PPh 23 sebagai Beban Pajak Kini di laporan laba rugi tanpa melalui akun Pajak Dibayar di Muka.',
    questionText:
      'Apa kekeliruan pencatatan Jurnal Pajak yang dilakukan staf akuntansi tersebut?',
    options: [
      {
        key: 'A',
        text: 'Dalam Jurnal Pajak, pembayaran angsuran PPh 25 dan bupot PPh 23 nonfinal seharusnya dicatat terlebih dahulu sebagai akun Pajak Dibayar di Muka (aset), lalu dikompensasikan terhadap Utang Pajak Kini di akhir tahun; akun pajak dibayar di muka, utang pajak, beban pajak kini, dan pajak tangguhan harus dipisahkan.',
      },
      {
        key: 'B',
        text: 'PPh 25 dan PPh 23 harus dicatat sebagai pengurang pendapatan penjualan.',
      },
      {
        key: 'C',
        text: 'PPh 25 dan PPh 23 seharusnya langsung dicatat ke dalam akun Goodwill.',
      },
      {
        key: 'D',
        text: 'Tidak ada kekeliruan karena seluruh pajak merupakan beban operasional.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai catatan Jurnal Pajak dalam Kamus UKP C: Pisahkan akun pajak dibayar di muka, utang pajak, beban pajak kini, dan pajak tangguhan agar hak dan kewajiban pajak tercermin akurat dalam buku besar dan laporan keuangan.',
    keyTerms: ['Jurnal Pajak', 'Pajak Kini', 'Kredit Pajak'],
  },
  {
    id: 'e33',
    number: 33,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Akuisisi Saham vs Akuisisi Aset & Goodwill',
    caseTitle: 'Pengambilalihan Kendali Bisnis dengan Harga di Atas Nilai Wajar Aset Neto',
    scenario:
      'PT Induk Maju membeli 80% saham PT Target Jaya dengan imbalan Rp50 miliar (padahal 80% nilai wajar aset neto teridentifikasi PT Target Jaya adalah Rp42 miliar). Pada saat yang sama, PT Induk Maju membandingkan opsi alternatif berupa akuisisi aset langsung.',
    questionText:
      'Manakah pernyataan yang tepat mengenai Goodwill dan perbedaan konsekuensi pajak antara akuisisi saham vs akuisisi aset?',
    options: [
      {
        key: 'A',
        text: 'Selisih imbalan di atas nilai wajar aset neto teridentifikasi dalam kombinasi bisnis diakui sebagai Goodwill secara akuntansi; perlakuan akuntansi dan fiskal goodwill tidak selalu sama, dan akuisisi saham vs akuisisi aset memiliki konsekuensi pajak yang berbeda.',
      },
      {
        key: 'B',
        text: 'Goodwill hanya timbul jika perusahaan mengalami likuidasi.',
      },
      {
        key: 'C',
        text: 'Akuisisi saham dan akuisisi aset selalu menghasilkan kewajiban PPN dan PPh yang persis sama.',
      },
      {
        key: 'D',
        text: 'Goodwill harus langsung dibebankan seluruhnya ke laba ditahan sebagai koreksi negatif.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Goodwill adalah aset tidak berwujud yang timbul dalam kombinasi bisnis ketika imbalan melebihi nilai wajar aset neto teridentifikasi. Namun perlakuan akuntansi dan fiskal goodwill tidak selalu sama, dan akuisisi saham vs akuisisi aset menimbulkan konsekuensi pajak yang berbeda.',
    keyTerms: ['Goodwill', 'Akuisisi'],
  },
  {
    id: 'e34',
    number: 34,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Likuidasi Badan Usaha & Kewajiban Pajak',
    caseTitle: 'Distribusi Sisa Hasil Likuidasi Sebelum Utang Pajak Lunas',
    scenario:
      'PT Kertas Lama memutuskan berhenti beroperasi dan masuk proses Likuidasi. Likuidator menjual seluruh mesin dan gedung perusahaan, melunasi utang bank, lalu segera membagikan seluruh sisa kas kepada para pemegang saham sebelum melunasi ketetapan utang PPh Badan yang masih terutang.',
    questionText:
      'Bagaimana penilaian hukum dan akuntansi perpajakan atas langkah likuidator tersebut?',
    options: [
      {
        key: 'A',
        text: 'Sah secara hukum karena setelah penjualan aset perusahaan otomatis bubar dan utang pajak gugur.',
      },
      {
        key: 'B',
        text: 'Keliru; dalam likuidasi, penyelesaian seluruh kewajiban termasuk kewajiban pajak harus didahulukan sebelum distribusi sisa aset kepada pemilik, dan pembubaran badan tidak otomatis menghapus kewajiban pajak yang belum diselesaikan.',
      },
      {
        key: 'C',
        text: 'Utang pajak PT Kertas Lama otomatis berpindah menjadi PPh Pasal 21 milik bank.',
      },
      {
        key: 'D',
        text: 'Likuidasi hanya memerlukan pencatatan aset pajak tangguhan.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Sesuai catatan Likuidasi dalam Kamus UKP C: Pembubaran badan tidak otomatis menghapus kewajiban pajak yang belum diselesaikan. Penyelesaian utang pajak harus diselesaikan dalam proses likuidasi sebelum distribusi sisa hasil likuidasi kepada pemilik.',
    keyTerms: ['Likuidasi'],
  },

  // ======================== 5. ADMINISTRASI & ISTILAH TERTUKAR (4 SOAL UJIAN) ========================
  {
    id: 'e35',
    number: 35,
    pool: 'exam',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'DPP PPN vs Tax Base PSAK 212',
    caseTitle: 'Membedakan Dasar Pengenaan Pajak Transaksi vs Aset',
    scenario:
      'Dalam rapat komite audit, akuntan pajak menyebut nilai "Tax Base mesin sebesar Rp400 juta" ketika menghitung DTL akhir tahun. Seorang staf penjualan mengira angka Rp400 juta itu adalah DPP PPN atas penjualan mesin.',
    questionText:
      'Apa perbedaan utama antara DPP dan Tax Base dalam materi UKP C?',
    options: [
      {
        key: 'A',
        text: 'DPP digunakan untuk dasar pengenaan pajak transaksi tertentu seperti PPN, sedangkan Tax Base adalah dasar pengenaan pajak aset atau liabilitas dalam akuntansi pajak tangguhan (PSAK 212).',
      },
      { key: 'B', text: 'DPP dan Tax Base adalah dua nama untuk hal yang sama persis.' },
      {
        key: 'C',
        text: 'DPP hanya dipakai dalam Pajak Internasional, sedangkan Tax Base hanya untuk PPh 21.',
      },
      { key: 'D', text: 'Tax Base selalu bernilai 11% dari harga jual aset.' },
    ],
    correctKey: 'A',
    explanation:
      'Berdasarkan Bagian 6 (Istilah yang Sering Tertukar) Kamus UKP C: DPP digunakan untuk dasar pengenaan pajak transaksi tertentu (seperti PPN atau PPh pot/put), sedangkan Tax Base adalah dasar pengenaan pajak aset/liabilitas dalam akuntansi pajak tangguhan.',
    keyTerms: ['Tax Base', 'DTL', 'PSAK 212'],
  },
  {
    id: 'e36',
    number: 36,
    pool: 'exam',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'P3B vs SKD/CoR',
    caseTitle: 'Kesalahan Penyebutan Dokumen Domisili Sebagai Perjanjian Pajak',
    scenario:
      'Seorang asisten pajak menulis memo: "Karena vendor luar negeri belum mengirimkan P3B mereka kepada kami, kami tidak bisa memotong pajak dengan tarif treaty." Padahal negara vendor tersebut sudah memiliki perjanjian pajak yang berlaku dengan Indonesia.',
    questionText:
      'Istilah apakah yang seharusnya diminta oleh asisten pajak dari vendor luar negeri tersebut?',
    options: [
      {
        key: 'A',
        text: 'SKD (Surat Keterangan Domisili) / CoR (Certificate of Residence), karena P3B adalah perjanjian antarnegara sedangkan SKD/CoR adalah dokumen yang membuktikan domisili penerima penghasilan.',
      },
      { key: 'B', text: 'NITKU milik vendor luar negeri.' },
      { key: 'C', text: 'BPE (Bukti Penerimaan Elektronik) dari bank asing.' },
      { key: 'D', text: 'CbCR milik pribadi karyawan vendor.' },
    ],
    correctKey: 'A',
    explanation:
      'P3B adalah perjanjian antarnegara, sedangkan dokumen yang diminta dari penerima penghasilan luar negeri untuk membuktikan domisili pajaknya guna mengajukan manfaat P3B adalah SKD (Surat Keterangan Domisili) / CoR (Certificate of Residence).',
    keyTerms: ['P3B', 'CoR / SKD'],
  },
  {
    id: 'e37',
    number: 37,
    pool: 'exam',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Pemadanan NIK-NPWP & NITKU pada Coretax',
    caseTitle: 'Pendaftaran Cabang Pabrik Baru dan Karyawan Baru di Coretax DJP',
    scenario:
      'PT Kencana Tekstil membuka pabrik baru di Kawasan Industri Cikarang (berbeda alamat dengan kantor pusat di Jakarta Pusat) dan menerima 50 operator mesin baru ber-KTP Indonesia.',
    questionText:
      'Identitas administrasi perpajakan apakah yang relevan digunakan untuk pabrik Cikarang dan para operator baru tersebut dalam sistem Coretax DJP?',
    options: [
      {
        key: 'A',
        text: 'Pabrik Cikarang diidentifikasi dengan NITKU, sedangkan operator baru orang pribadi menggunakan NIK yang telah dipadankan sebagai NPWP.',
      },
      {
        key: 'B',
        text: 'Pabrik Cikarang menggunakan NIK direktur dan operator baru menggunakan NITKU.',
      },
      {
        key: 'C',
        text: 'Keduanya cukup menggunakan nomor BPN pembayaran bulan lalu.',
      },
      {
        key: 'D',
        text: 'Pabrik Cikarang harus didaftarkan sebagai BUT terpisah.',
      },
    ],
    correctKey: 'A',
    explanation:
      'NITKU mengidentifikasi lokasi/unit tempat kegiatan usaha selain tempat kedudukan (pabrik Cikarang), sedangkan NIK yang telah dipadankan digunakan sebagai NPWP bagi wajib pajak orang pribadi di Coretax DJP.',
    keyTerms: ['NITKU', 'NIK', 'NPWP', 'Coretax DJP'],
  },
  {
    id: 'e38',
    number: 38,
    pool: 'exam',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Validasi NTPN, BPN & Arsip Pelaporan BPE',
    caseTitle: 'Penelusuran Pembayaran Pajak yang Belum Tervalidasi',
    scenario:
      'PT Sinar Timur menyetor PPh Pasal 25 masa Juni sebesar Rp35.000.000 melalui kanal pembayaran, namun saat diperiksa di arsip, hanya terdapat struk internal tanpa nomor NTPN dan tanpa BPN. Selain itu, saat lapor SPT Masa, sistem menerbitkan BPE.',
    questionText:
      'Apa fungsi masing-masing nomor/dokumen NTPN, BPN, dan BPE dalam tertib administrasi pajak?',
    options: [
      {
        key: 'A',
        text: 'NTPN/BPN menjadi referensi validasi dan bukti pembayaran pajak yang telah masuk ke kas negara, sedangkan BPE membuktikan pelaporan SPT elektronik telah diterima sistem DJP.',
      },
      {
        key: 'B',
        text: 'BPE membuktikan uang sudah masuk kas negara sehingga NTPN tidak diperlukan.',
      },
      {
        key: 'C',
        text: 'BPN adalah bukti potong PPh Pasal 23 dari pihak ketiga.',
      },
      {
        key: 'D',
        text: 'NTPN adalah nomor identitas cabang usaha pengganti NPWP.',
      },
    ],
    correctKey: 'A',
    explanation:
      'NTPN (Nomor Transaksi Penerimaan Negara) pada BPN (Bukti Penerimaan Negara) memvalidasi bahwa setoran uang pajak sudah masuk ke kas negara, sedangkan BPE (Bukti Penerimaan Elektronik) membuktikan bahwa SPT elektronik telah diterima oleh sistem DJP.',
    keyTerms: ['NTPN', 'BPN', 'BPE'],
  },

  // ======================== 6. SINGKATAN & ISTILAH UKP C (12 SOAL UJIAN) ========================
  {
    id: 'e39',
    number: 39,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan BUT, PE, dan Istilah Domestik vs Treaty',
    caseTitle: 'Penggunaan Istilah BUT dan PE dalam Analisis Pajak',
    scenario:
      'Dalam soal ujian Pajak Internasional, kandidat diminta membedakan penggunaan istilah BUT dan PE secara tepat.',
    questionText:
      'Manakah pernyataan yang paling tepat membedakan istilah BUT dan PE?',
    options: [
      {
        key: 'A',
        text: 'BUT adalah istilah dalam hukum pajak Indonesia (Bentuk Usaha Tetap), sedangkan PE (Permanent Establishment) adalah istilah bahasa Inggris yang digunakan dalam konteks perjanjian pajak (P3B).',
      },
      {
        key: 'B',
        text: 'BUT berlaku untuk perusahaan jasa, sedangkan PE hanya untuk perusahaan dagang.',
      },
      {
        key: 'C',
        text: 'BUT adalah singkatan dari Badan Usaha Terpadu, sedangkan PE adalah Private Entity.',
      },
      {
        key: 'D',
        text: 'BUT dan PE tidak ada hubungannya satu sama lain.',
      },
    ],
    correctKey: 'A',
    explanation:
      'BUT (Bentuk Usaha Tetap) adalah istilah dalam hukum pajak domestik Indonesia, sedangkan PE (Permanent Establishment) adalah istilah bahasa Inggris dalam konteks perjanjian pajak (P3B). Keduanya merujuk pada konsep kehadiran usaha pihak asing yang harus dianalisis dengan membaca hukum domestik dan P3B secara bersama.',
    keyTerms: ['BUT', 'PE', 'P3B'],
  },
  {
    id: 'e40',
    number: 40,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Makna Ganda Singkatan PKP',
    caseTitle: 'Disambiguasi Singkatan PKP Berdasarkan Konteks',
    scenario:
      'Singkatan "PKP" muncul di dalam dua kalimat berbeda pada soal UKP C: Kalimat (1) "Tarif PPh Badan 22% dikalikan dengan PKP setelah kompensasi rugi fiskal"; Kalimat (2) "Perusahaan yang telah dikukuhkan sebagai PKP wajib memungut PPN."',
    questionText:
      'Apakah arti singkatan PKP pada Kalimat (1) dan Kalimat (2) secara berurutan?',
    options: [
      {
        key: 'A',
        text: 'Kalimat (1) Penghasilan Kena Pajak; Kalimat (2) Pengusaha Kena Pajak.',
      },
      {
        key: 'B',
        text: 'Kalimat (1) Pengusaha Kena Pajak; Kalimat (2) Penghasilan Kena Pajak.',
      },
      {
        key: 'C',
        text: 'Keduanya berarti Pajak Keuangan Perusahaan.',
      },
      {
        key: 'D',
        text: 'Kalimat (1) Pemotong Kena Pajak; Kalimat (2) Penanggung Kewajiban Pajak.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai peringatan di Pengantar & Bagian 6 Kamus UKP C: Dalam konteks PPh, PKP berarti Penghasilan Kena Pajak (Taxable Income), sedangkan dalam konteks PPN, PKP berarti Pengusaha Kena Pajak.',
    keyTerms: ['PKP'],
  },
  {
    id: 'e41',
    number: 41,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Makna Ganda Singkatan DTA',
    caseTitle: 'Konteks DTA di Pajak Internasional vs Akuntansi Pajak',
    scenario:
      'Seorang peserta UKP C menemukan singkatan "DTA" pada mata ujian Pajak Internasional dan menemukan lagi singkatan "DTA" pada mata ujian Akuntansi Perpajakan.',
    questionText:
      'Apakah kepanjangan yang benar dari DTA pada kedua mata ujian tersebut secara berturut-turut?',
    options: [
      {
        key: 'A',
        text: 'Pajak Internasional: Double Tax Agreement; Akuntansi Perpajakan: Deferred Tax Asset.',
      },
      {
        key: 'B',
        text: 'Pajak Internasional: Deferred Tax Asset; Akuntansi Perpajakan: Double Tax Agreement.',
      },
      {
        key: 'C',
        text: 'Pajak Internasional: Domestic Tax Authority; Akuntansi Perpajakan: Direct Tax Adjustment.',
      },
      {
        key: 'D',
        text: 'Pajak Internasional: Dual Territory Act; Akuntansi Perpajakan: Daily Tax Accounting.',
      },
    ],
    correctKey: 'A',
    explanation:
      'DTA memiliki dua makna berbeda menurut bidangnya: dalam Pajak Internasional berarti Double Tax Agreement (P3B), sedangkan dalam Akuntansi Perpajakan (PSAK 212) berarti Deferred Tax Asset (Aset Pajak Tangguhan).',
    keyTerms: ['DTA', 'P3B'],
  },
  {
    id: 'e42',
    number: 42,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Padanan Bahasa Inggris Istilah PPh Badan',
    caseTitle: 'Istilah Bahasa Inggris untuk Koreksi Fiskal dan Kompensasi Rugi',
    scenario:
      'Banyak literatur dan soal studi kasus UKP C menggunakan padanan istilah bahasa Inggris untuk proses rekonsiliasi SPT Badan.',
    questionText:
      'Manakah pasangan istilah Indonesia–Inggris yang sepenuhnya benar menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Koreksi Fiskal = Fiscal Adjustment; Kompensasi Kerugian Fiskal = Tax Loss Carryforward; PPh Terutang = Income Tax Payable.',
      },
      {
        key: 'B',
        text: 'Koreksi Fiskal = Fiscal Penalty; Kompensasi Kerugian Fiskal = Tax Credit Refund; PPh Terutang = Deferred Tax.',
      },
      {
        key: 'C',
        text: 'Koreksi Fiskal = Tax Avoidance; Kompensasi Kerugian Fiskal = Thin Capitalization; PPh Terutang = Tax Base.',
      },
      {
        key: 'D',
        text: 'Koreksi Fiskal = Withholding Tax; Kompensasi Kerugian Fiskal = Fiscal Depreciation; PPh Terutang = ETR.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Berdasarkan Bab 1 Kamus UKP C: Koreksi Fiskal = Fiscal Adjustment, Kompensasi Kerugian Fiskal = Tax Loss Carryforward, PPh Terutang = Income Tax Payable, dan Kredit Pajak = Tax Credit.',
    keyTerms: ['Koreksi Fiskal', 'Kompensasi Kerugian Fiskal', 'PPh Terutang'],
  },
  {
    id: 'e43',
    number: 43,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Pemotong vs Pemungut dalam Bahasa Inggris',
    caseTitle: 'Kepanjangan Withholding Agent dan Tax Collector',
    scenario:
      'Dalam dokumen teknis PPh Potong/Pungut, istilah Pemotong Pajak dan Pemungut Pajak dipadankan dengan terminologi bahasa Inggris.',
    questionText:
      'Apakah padanan bahasa Inggris yang tepat untuk Pemotong Pajak dan Pemungut Pajak?',
    options: [
      {
        key: 'A',
        text: 'Pemotong Pajak = Withholding Agent; Pemungut Pajak = Tax Collector.',
      },
      {
        key: 'B',
        text: 'Pemotong Pajak = Tax Collector; Pemungut Pajak = Withholding Agent.',
      },
      {
        key: 'C',
        text: 'Pemotong Pajak = Beneficial Owner; Pemungut Pajak = Tax Resident.',
      },
      {
        key: 'D',
        text: 'Pemotong Pajak = Fiscal Auditor; Pemungut Pajak = Tax Payer.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Dalam Kamus UKP C Bab 3: Pemotong Pajak dipadankan dengan Withholding Agent, sedangkan Pemungut Pajak dipadankan dengan Tax Collector. Demikian pula Bukti Potong = Withholding Tax Certificate dan Bukti Pungut = Tax Collection Certificate.',
    keyTerms: ['Pemotong Pajak', 'Pemungut Pajak'],
  },
  {
    id: 'e44',
    number: 44,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan PPh Pasal 4(2) & Pasal 31E',
    caseTitle: 'Identifikasi Sifat Final dan Fasilitas Tarif PPh Badan',
    scenario:
      'Pada lembar soal perhitungan PPh Badan dan Pot/Put, tertulis referensi "Pasal 4(2)" dan "Pasal 31E".',
    questionText:
      'Apakah makna yang tepat dari kedua ketentuan tersebut?',
    options: [
      {
        key: 'A',
        text: 'Pasal 4(2) adalah PPh yang bersifat final (Final Income Tax); Pasal 31E adalah fasilitas pengurangan tarif PPh Badan bagi wajib pajak badan dalam negeri sampai batas peredaran bruto tertentu.',
      },
      {
        key: 'B',
        text: 'Pasal 4(2) adalah fasilitas pengurangan tarif 50% UMKM; Pasal 31E adalah PPh Final sewa bangunan.',
      },
      {
        key: 'C',
        text: 'Pasal 4(2) dan Pasal 31E merupakan ketentuan yang identik dan dapat saling menggantikan.',
      },
      {
        key: 'D',
        text: 'Pasal 31E adalah tarif PPh Pasal 21 untuk karyawan tetap.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pasal 4 ayat (2) adalah PPh Final atas jenis penghasilan tertentu (tidak digabungkan dengan PPh nonfinal), sedangkan Pasal 31E adalah fasilitas pengurangan tarif PPh Badan bagi badan dalam negeri yang memenuhi batas peredaran bruto (jangan disamakan dengan PPh Final UMKM).',
    keyTerms: ['PPh Pasal 4 ayat (2)', 'Pasal 31E'],
  },
  {
    id: 'e45',
    number: 45,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan TP Doc (Master File, Local File, CbCR)',
    caseTitle: 'Struktur Tiga Dokumen dalam Transfer Pricing Documentation',
    scenario:
      'Dalam PMK 172 Tahun 2023 dan Kamus UKP C, wajib pajak tertentu diwajibkan menyiapkan TP Doc.',
    questionText:
      'Apakah tiga komponen dokumen yang tercakup dalam praktik penyusunan TP Doc?',
    options: [
      {
        key: 'A',
        text: 'Dokumen Induk (Master File), Dokumen Lokal (Local File), dan Laporan per Negara (CbCR).',
      },
      {
        key: 'B',
        text: 'SPT Masa, SPT Tahunan, dan BPE.',
      },
      {
        key: 'C',
        text: 'SKD/CoR, BPN, dan NTPN.',
      },
      {
        key: 'D',
        text: 'Laporan Laba Rugi, Neraca, dan Bukti Potong PPh 21.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai contoh praktik pada TP Doc di Kamus UKP C: Perusahaan menyiapkan dokumen induk, dokumen lokal, atau laporan per negara (CbCR) sesuai kriteria ambang batas dan tenggat yang berlaku.',
    keyTerms: ['TP Doc', 'CbCR'],
  },
  {
    id: 'e46',
    number: 46,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan CRS dalam AEOI',
    caseTitle: 'Standar Pertukaran Informasi Rekening Keuangan',
    scenario:
      'Dalam penjelasan istilah AEOI (Automatic Exchange of Information) di Kamus UKP C, disebutkan adanya standar pelaporan internasional berinisial "CRS".',
    questionText:
      'Apa peran CRS dalam kerangka AEOI menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'CRS merupakan salah satu standar pertukaran informasi rekening keuangan lintas negara secara otomatis.',
      },
      {
        key: 'B',
        text: 'CRS adalah singkatan dari Corporate Revenue Summary untuk menghitung HPP.',
      },
      {
        key: 'C',
        text: 'CRS adalah tarif PPh Pasal 15 untuk perusahaan pelayaran.',
      },
      {
        key: 'D',
        text: 'CRS adalah nama formulir pelaporan SPT Tahunan Orang Pribadi.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai catatan AEOI di Kamus UKP C: CRS (Common Reporting Standard) merupakan salah satu standar pertukaran informasi rekening keuangan secara otomatis antarotoritas negara.',
    keyTerms: ['AEOI'],
  },
  {
    id: 'e47',
    number: 47,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PSAK 212 vs PSAK 46',
    caseTitle: 'Pembaruan Penomoran Standar Akuntansi Pajak Penghasilan',
    scenario:
      'Dalam soal Akuntansi Perpajakan edisi 2026, referensi standar akuntansi keuangan Indonesia untuk pajak penghasilan menggunakan nomor "PSAK 212".',
    questionText:
      'Standar apakah yang sebelumnya dikenal sebelum penomoran baru menjadi PSAK 212?',
    options: [
      { key: 'A', text: 'PSAK 46 tentang Pajak Penghasilan.' },
      { key: 'B', text: 'PSAK 24 tentang Imbalan Kerja.' },
      { key: 'C', text: 'PSAK 72 tentang Pendapatan Kontrak.' },
      { key: 'D', text: 'PSAK 16 tentang Aset Tetap.' },
    ],
    correctKey: 'A',
    explanation:
      'PSAK 212 adalah penomoran baru SAK Indonesia atas PSAK 46 tentang Pajak Penghasilan (mengatur pengakuan, pengukuran, penyajian, dan pengungkapan pajak kini dan pajak tangguhan).',
    keyTerms: ['PSAK 212', 'Pajak Kini', 'Pajak Tangguhan'],
  },
  {
    id: 'e48',
    number: 48,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan DTL vs Temporary/Permanent Difference',
    caseTitle: 'Hubungan Singkatan DTL dengan Jenis Perbedaan Akuntansi-Fiskal',
    scenario:
      'Seorang kandidat UKP C menganalisis perbedaan antara laba akuntansi dan laba fiskal yang menghasilkan DTL.',
    questionText:
      'Apakah kepanjangan DTL dan jenis perbedaan manakah yang dapat menimbulkannya?',
    options: [
      {
        key: 'A',
        text: 'DTL = Deferred Tax Liability (Liabilitas Pajak Tangguhan); hanya timbul dari Temporary Difference (perbedaan temporer kena pajak), bukan dari Permanent Difference.',
      },
      {
        key: 'B',
        text: 'DTL = Direct Tax Loss; timbul dari Permanent Difference seperti denda pajak.',
      },
      {
        key: 'C',
        text: 'DTL = Deferred Tax Ledger; timbul dari pendapatan PPh Final.',
      },
      {
        key: 'D',
        text: 'DTL = Domestic Tax Liability; merupakan istilah lain untuk angsuran PPh Pasal 25.',
      },
    ],
    correctKey: 'A',
    explanation:
      'DTL (Deferred Tax Liability / Liabilitas Pajak Tangguhan) timbul dari perbedaan temporer kena pajak (Temporary Difference), sedangkan Permanent Difference (seperti denda pajak) tidak pernah berbalik sehingga tidak menimbulkan DTA maupun DTL.',
    keyTerms: ['DTL', 'Temporary Difference', 'Permanent Difference'],
  },
  {
    id: 'e49',
    number: 49,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Singkatan NIK, NPWP, SPT, dan Coretax DJP',
    caseTitle: 'Kepanjangan Sistem Administrasi Terintegrasi DJP',
    scenario:
      'Dalam Bab 5 Kamus UKP C dijelaskan transformasi administrasi perpajakan melalui sistem yang disebut "Coretax DJP" beserta integrasi "NIK" dan "NPWP".',
    questionText:
      'Apakah kepanjangan resmi dari Coretax DJP, NIK, dan SPT?',
    options: [
      {
        key: 'A',
        text: 'Coretax DJP = Sistem Inti Administrasi Perpajakan; NIK = Nomor Induk Kependudukan; SPT = Surat Pemberitahuan.',
      },
      {
        key: 'B',
        text: 'Coretax DJP = Core Transfer Pricing Tax; NIK = Nomor Identitas Keuangan; SPT = Surat Penetapan Tarif.',
      },
      {
        key: 'C',
        text: 'Coretax DJP = Central Online Revenue Tax; NIK = Nomor Izin Kerja; SPT = Surat Perintah Tagih.',
      },
      {
        key: 'D',
        text: 'Coretax DJP = Corporate Tax System; NIK = Nomor Induk Korporasi; SPT = Sistem Pelaporan Terpadu.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Bab 5 Kamus UKP C: Coretax DJP adalah Sistem Inti Administrasi Perpajakan, NIK adalah Nomor Induk Kependudukan (digunakan sebagai NPWP orang pribadi sesuai integrasi), dan SPT adalah Surat Pemberitahuan.',
    keyTerms: ['Coretax DJP', 'NIK', 'NPWP', 'SPT'],
  },
  {
    id: 'e50',
    number: 50,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Kontras Istilah APA vs MAP',
    caseTitle: 'Membedakan Fungsi APA dan MAP dalam Satu Soal Singkatan',
    scenario:
      'Kedua singkatan tiga huruf ini (MAP dan APA) sama-sama melibatkan otoritas pajak dalam konteks lintas negara di Bab 2 Kamus UKP C.',
    questionText:
      'Pernyataan manakah yang paling akurat membedakan APA dan MAP?',
    options: [
      {
        key: 'A',
        text: 'APA (Advance Pricing Agreement) menyepakati terlebih dahulu metode/kriteria harga transfer sebelum atau selama transaksi, sedangkan MAP (Mutual Agreement Procedure) menyelesaikan sengketa penerapan P3B yang menimbulkan pemajakan tidak sesuai perjanjian.',
      },
      {
        key: 'B',
        text: 'APA adalah prosedur sengketa pengadilan, sedangkan MAP adalah kesepakatan tarif PPh 21.',
      },
      {
        key: 'C',
        text: 'APA hanya untuk PPN ekspor, sedangkan MAP untuk pemotongan PPh Pasal 22.',
      },
      {
        key: 'D',
        text: 'APA dan MAP adalah singkatan yang sama untuk laporan per negara multinasional.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai tabel Bagian 6 (Istilah yang Sering Tertukar) Kamus UKP C: MAP menyelesaikan persoalan penerapan P3B yang dapat menimbulkan pemajakan tidak sesuai perjanjian, sedangkan APA menyepakati terlebih dahulu metode/kriteria harga transfer.',
    keyTerms: ['APA / BAPA', 'MAP', 'P3B'],
  },
];
