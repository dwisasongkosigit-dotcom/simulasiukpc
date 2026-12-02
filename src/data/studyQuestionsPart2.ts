import { Question } from '../types';

export const STUDY_QUESTIONS_PART2: Question[] = [
  // ======================== 1. PPh BADAN & SPT (+10 SOAL -> TOTAL 20) ========================
  {
    id: 's51',
    number: 51,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Konsep Dasar Laba Komersial vs Laba Fiskal',
    caseTitle: 'Mengapa Laba Akuntansi Harus Dikoreksi Fiskal Sebelum Dihitung Pajaknya',
    scenario:
      'PT Pemula Jaya baru pertama kali menyusun laporan laba rugi untuk keperluan pinjaman bank dan sekaligus menghitung PPh Badan tahun 2025. Direktur perusahaan bingung mengapa Laba Sebelum Pajak di laporan keuangan (Rp1.000.000.000) tidak bisa langsung dikalikan tarif pajak 22% menjadi Rp220.000.000, melainkan harus melewati proses Koreksi Fiskal terlebih dahulu.',
    questionText:
      'Apa alasan konseptual paling mendasar mengapa Laba Komersial harus disesuaikan melalui Koreksi Fiskal?',
    options: [
      {
        key: 'A',
        text: 'Karena akuntansi komersial disusun menurut standar akuntansi (PSAK) untuk menyajikan kinerja bisnis, sedangkan penghasilan kena pajak harus mengikuti aturan perpajakan (UU PPh) yang mengatur mana penghasilan objek/final dan mana biaya yang boleh/tidak boleh dikurangkan.',
      },
      {
        key: 'B',
        text: 'Karena koreksi fiskal wajib dilakukan agar perusahaan selalu membayar pajak lebih kecil daripada laba komersial.',
      },
      {
        key: 'C',
        text: 'Karena kantor pajak melarang perusahaan menyusun laporan keuangan berdasarkan standar akuntansi.',
      },
      {
        key: 'D',
        text: 'Karena tarif PPh Badan selalu berubah setiap bulan mengikuti saldo kas perusahaan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pemahaman Dasar (Dari Nol): Laporan keuangan komersial dibuat mengikuti PSAK (Standar Akuntansi Keuangan) agar investor/bank melihat kondisi ekonomi sebenarnya. Namun, aturan pajak (fiskal) punya aturan sendiri mengenai penghasilan apa yang dikenai pajak dan biaya apa yang boleh mengurangi pajak (3M). Karena itu, jembatan untuk mengubah Laba Komersial menjadi Penghasilan Kena Pajak (PKP) disebut Koreksi Fiskal (Rekonsiliasi Fiskal).',
    keyTerms: ['Koreksi Fiskal', 'Rekonsiliasi Fiskal', 'PKP'],
  },
  {
    id: 's52',
    number: 52,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Koreksi Fiskal Positif atas Pengeluaran Pribadi Pemilik',
    caseTitle: 'Biaya Liburan Keluarga Direktur Utama Dibebankan ke Perusahaan',
    scenario:
      'PT Mebel Indah memperoleh laba sebelum pajak komersial sebesar Rp800.000.000. Saat diperiksa pembukuannya, ternyata terdapat biaya perjalanan wisata keluarga pemegang saham pengendali ke Eropa sebesar Rp150.000.000 yang dicatat sebagai "Biaya Perjalanan Dinas". Pengeluaran tersebut sama sekali tidak berkaitan dengan kegiatan usaha mencari atau memelihara penghasilan perusahaan.',
    questionText:
      'Bagaimana perlakuan biaya wisata keluarga tersebut saat menghitung PKP dan berapakah PKP PT Mebel Indah?',
    options: [
      {
        key: 'A',
        text: 'Merupakan Non-Deductible Expense sehingga dilakukan Koreksi Fiskal Positif +Rp150.000.000; PKP menjadi Rp950.000.000.',
      },
      {
        key: 'B',
        text: 'Merupakan Deductible Expense karena yang berangkat adalah pemegang saham perusahaan; PKP tetap Rp800.000.000.',
      },
      {
        key: 'C',
        text: 'Dilakukan Koreksi Fiskal Negatif -Rp150.000.000 sehingga PKP menjadi Rp650.000.000.',
      },
      {
        key: 'D',
        text: 'Dikenai PPh Pasal 22 atas perjalanan luar negeri.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Logika Dasar: Biaya yang boleh dikurangkan (Deductible Expense) hanyalah biaya untuk mendapatkan, menagih, dan memelihara penghasilan usaha (3M). Biaya kepentingan pribadi pemegang saham/pengurus tidak boleh mengurangi pajak perusahaan (Non-Deductible Expense). Karena biaya ini telanjur mengurangi laba komersial, kita harus menambahkannya kembali (Koreksi Fiskal Positif): Rp800.000.000 + Rp150.000.000 = Rp950.000.000.',
    keyTerms: ['Non-Deductible Expense', 'Koreksi Fiskal Positif', 'PKP'],
    requiresCalculator: true,
  },
  {
    id: 's53',
    number: 53,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Pasal 31E untuk Peredaran Bruto di Bawah Rp4,8 Miliar',
    caseTitle: 'Seluruh PKP Mendapat Pengurangan Tarif 50% (Pasal 31E)',
    scenario:
      'PT Kuliner Nusantara (memilih menggunakan tarif umum PPh Badan, bukan skema PPh Final UMKM) mencatat peredaran bruto tahun 2025 sebesar Rp3.600.000.000 (di bawah batas Rp4,8 miliar) dan Penghasilan Kena Pajak (PKP) sebesar Rp400.000.000. Tarif PPh Badan normal adalah 22%.',
    questionText:
      'Berapakah PPh Badan Terutang PT Kuliner Nusantara dengan fasilitas Pasal 31E?',
    options: [
      { key: 'A', text: 'Rp44.000.000 (seluruh PKP mendapat tarif 11%)' },
      { key: 'B', text: 'Rp88.000.000 (seluruh PKP dikenai tarif 22%)' },
      { key: 'C', text: 'Rp18.000.000 (0,5% dari peredaran bruto)' },
      { key: 'D', text: 'Rp22.000.000 (hanya setengah PKP yang kena 11%)' },
    ],
    correctKey: 'A',
    explanation:
      'Logika Pasal 31E dari Nol:\n• Jika omzet (peredaran bruto) badan dalam negeri ≤ Rp4,8 miliar, maka SELURUH PKP mendapat fasilitas pengurangan tarif 50% dari tarif normal (50% × 22% = 11%).\n• PPh Terutang = 11% × Rp400.000.000 = Rp44.000.000.\n(Ingat: jangan menyamakan fasilitas Pasal 31E yang dihitung dari PKP dengan PPh Final UMKM yang dihitung dari omzet!).',
    keyTerms: ['Pasal 31E', 'PPh Terutang', 'PKP'],
    requiresCalculator: true,
  },
  {
    id: 's54',
    number: 54,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Batas Omzet Pasal 31E di Atas Rp50 Miliar',
    caseTitle: 'Perusahaan dengan Peredaran Bruto Rp65 Miliar',
    scenario:
      'PT Raksasa Logistik membukukan peredaran bruto tahun 2025 sebesar Rp65.000.000.000 dan Penghasilan Kena Pajak (PKP) sebesar Rp4.000.000.000. Staf pajak magang menghitung sebagian PKP dengan tarif 11% (fasilitas Pasal 31E) dengan alasan "perusahaan mana pun tetap mendapat porsi Rp4,8 miliar pertama dengan tarif diskon."',
    questionText:
      'Apakah pendapat staf magang tersebut benar, dan berapakah PPh Terutang yang sebenarnya?',
    options: [
      {
        key: 'A',
        text: 'Keliru; fasilitas Pasal 31E hanya berlaku bagi badan dengan peredaran bruto sampai dengan Rp50 miliar. Karena omzet Rp65 miliar melebihi Rp50 miliar, seluruh PKP dikenai tarif 22% = Rp880.000.000.',
      },
      {
        key: 'B',
        text: 'Benar; bagian proporsional 4,8/65 tetap mendapat tarif 11%.',
      },
      {
        key: 'C',
        text: 'Keliru; perusahaan dengan omzet di atas Rp50 miliar dikenai tarif 25%.',
      },
      {
        key: 'D',
        text: 'Benar; perusahaan bisa memecah omzet secara manual agar di bawah Rp50 miliar.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Tiga Zona Omzet Pasal 31E yang wajib hafal:\n1. Omzet ≤ Rp4,8 M → 100% PKP kena tarif 11%.\n2. Omzet > Rp4,8 M s.d. Rp50 M → Proporsional (4,8M / Omzet × PKP) kena 11%, sisanya 22%.\n3. Omzet > Rp50 M → TIDAK mendapat fasilitas Pasal 31E sama sekali; 100% PKP kena 22%.\nJadi PPh Terutang = 22% × Rp4.000.000.000 = Rp880.000.000.',
    keyTerms: ['Pasal 31E', 'PPh Terutang'],
    requiresCalculator: true,
  },
  {
    id: 's55',
    number: 55,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Koreksi Fiskal Negatif atas Penghasilan Bukan Objek / Final',
    caseTitle: 'Memahami Makna Koreksi Negatif — Tidak Selalu Berarti Restitusi',
    scenario:
      'PT Angkasa Raya membukukan Laba Komersial Rp1.200.000.000, yang di dalamnya termasuk pendapatan sewa ruko Rp200.000.000 (sudah dipotong PPh Final) dan tidak ada koreksi positif. Setelah dilakukan Koreksi Fiskal Negatif -Rp200.000.000, PKP turun menjadi Rp1.000.000.000 dan PPh Terutang (asumsi tarif 22%) menjadi Rp220.000.000. Perusahaan belum memiliki kredit pajak apa pun. Seorang staf mengira adanya Koreksi Fiskal Negatif otomatis membuat perusahaan mendapat pengembalian pajak (lebih bayar) dari negara.',
    questionText:
      'Mengapa anggapan staf tersebut keliru?',
    options: [
      {
        key: 'A',
        text: 'Koreksi Fiskal Negatif hanya menurunkan laba fiskal/PKP agar penghasilan final tidak dipajaki dua kali; posisi kurang atau lebih bayar tetap ditentukan dengan membandingkan PPh Terutang (Rp220 juta) terhadap Kredit Pajak/Angsuran (Rp0), sehingga perusahaan tetap kurang bayar Rp220 juta.',
      },
      {
        key: 'B',
        text: 'Karena setiap koreksi negatif wajib diubah menjadi koreksi positif di akhir tahun.',
      },
      {
        key: 'C',
        text: 'Karena PPh Final Rp200 juta otomatis ditransfer kembali oleh bank ke perusahaan.',
      },
      {
        key: 'D',
        text: 'Karena koreksi negatif hanya berlaku jika perusahaan mengalami kerugian komersial.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan penting Kamus UKP C: "Tidak semua koreksi negatif berarti perusahaan mendapat pengembalian pajak." Koreksi negatif sekadar mengeluarkan penghasilan final/non-objek dari dasar perhitungan pajak reguler (PKP turun dari Rp1,2 M ke Rp1 M). Untuk tahu lebih bayar atau kurang bayar, bandingkan PPh Terutang dengan Kredit Pajaknya!',
    keyTerms: ['Koreksi Fiskal Negatif', 'PPh Terutang', 'Kredit Pajak'],
  },
  {
    id: 's56',
    number: 56,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Kedaluwarsa Kompensasi Kerugian Fiskal (Lebih dari 5 Tahun)',
    caseTitle: 'Rugi Fiskal Tahun 2019 yang Masih Tersisa di Tahun 2025',
    scenario:
      'PT Merak Jaya (omzet di atas Rp50 M) memiliki catatan rugi fiskal Tahun Pajak 2019 sebesar Rp1.000.000.000. Selama tahun 2020–2024 (5 tahun masa kompensasi: 2020, 2021, 2022, 2023, 2024), perusahaan hanya mampu menyerap rugi tersebut sebesar Rp700.000.000 sehingga masih tersisa Rp300.000.000. Pada tahun 2025, PT Merak Jaya memperoleh laba neto fiskal sebesar Rp500.000.000.',
    questionText:
      'Berapakah PKP PT Merak Jaya untuk Tahun Pajak 2025?',
    options: [
      {
        key: 'A',
        text: 'Rp500.000.000, karena masa kompensasi rugi fiskal tahun 2019 (5 tahun berturut-turut: 2020–2024) sudah berakhir sehingga sisa Rp300.000.000 hangus.',
      },
      {
        key: 'B',
        text: 'Rp200.000.000, karena sisa rugi tahun berapa pun boleh dipakai tanpa batas waktu.',
      },
      {
        key: 'C',
        text: 'Rp0, karena perusahaan pernah mengalami rugi besar di tahun 2019.',
      },
      {
        key: 'D',
        text: 'Rp300.000.000, karena sisa rugi hanya boleh dipakai setengahnya.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Aturan Kompensasi Kerugian Fiskal (Tax Loss Carryforward): Rugi fiskal suatu tahun hanya dapat dikompensasikan ke laba fiskal selama maksimal 5 tahun berturut-turut berikutnya. Rugi tahun 2019 hanya berlaku untuk tahun 2020, 2021, 2022, 2023, dan 2024. Sisa Rp300 juta tidak bisa lagi dipakai di tahun 2025, sehingga PKP 2025 tetap Rp500.000.000.',
    keyTerms: ['Kompensasi Kerugian Fiskal', 'PKP'],
  },
  {
    id: 's57',
    number: 57,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Perbedaan PPh Terutang, Kredit Pajak, dan Kurang Bayar',
    caseTitle: 'Memahami Tiga Angka Penting di Akhir SPT Tahunan',
    scenario:
      'Seorang pemilik usaha membaca ringkasan SPT Tahunan PPh Badan PT Bintang Pagi: PKP = Rp1.000.000.000 (tarif 22%), PPh Terutang = Rp220.000.000, Kredit Pajak (PPh 22 & 23) + Angsuran PPh 25 = Rp175.000.000, sehingga Kurang Bayar = Rp45.000.000. Pemilik usaha bingung mengapa ia harus membayar Rp45 juta padahal PPh Terutang tertulis Rp220 juta.',
    questionText:
      'Penjelasan manakah yang paling tepat untuk membedakan PPh Terutang, Kredit Pajak, dan Kurang Bayar?',
    options: [
      {
        key: 'A',
        text: 'PPh Terutang (Rp220 juta) adalah total kewajiban pajak setahun penuh atas PKP; Kredit Pajak & PPh 25 (Rp175 juta) adalah cicilan/potongan pajak yang sudah dibayar di muka sepanjang tahun; sehingga Kurang Bayar (Rp45 juta) adalah sisa pajak yang masih harus dilunasi saat lapor SPT.',
      },
      {
        key: 'B',
        text: 'Perusahaan harus membayar Rp220 juta ditambah Rp45 juta sekaligus kepada DJP.',
      },
      {
        key: 'C',
        text: 'Kredit Pajak adalah denda karena telat menyetor PPh Terutang.',
      },
      {
        key: 'D',
        text: 'PPh Terutang selalu harus sama dengan Rp45 juta agar tidak diperiksa.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bayangkan seperti membayar tagihan makan malam sebesar Rp220 ribu (PPh Terutang). Karena Anda sudah bayar uang muka/DP Rp175 ribu di awal (Kredit Pajak + Angsuran PPh 25), maka di kasir Anda cukup melunasi sisanya sebesar Rp45 ribu (PPh Kurang Bayar / PPh 29).',
    keyTerms: ['PPh Terutang', 'Kredit Pajak', 'PPh Pasal 25', 'SPT Tahunan PPh Badan'],
  },
  {
    id: 's58',
    number: 58,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Penyusutan Fiskal — Pengakuan Bertahap Aset Tetap',
    caseTitle: 'Membeli Mesin Pabrik Rp900 Juta Tidak Boleh Langsung Dibiayakan Sekaligus',
    scenario:
      'Pada Januari 2025, PT Roti Hangat membeli oven industri baru senilai Rp900.000.000 (masa manfaat lebih dari 1 tahun, masuk Kelompok 2 fiskal 8 tahun garis lurus). Agar pajak tahun 2025 langsung kecil, pemilik meminta akuntan membebankan seluruh Rp900.000.000 sebagai "Biaya Pembelian Alat" di tahun 2025.',
    questionText:
      'Mengapa permintaan pemilik tersebut melanggar prinsip Penyusutan Fiskal, dan berapa biaya penyusutan fiskal yang benar untuk tahun 2025?',
    options: [
      {
        key: 'A',
        text: 'Harta berwujud dengan masa manfaat > 1 tahun tidak boleh dibebankan sekaligus, melainkan dialokasikan bertahap melalui Penyusutan Fiskal: Rp900.000.000 / 8 tahun = Rp112.500.000 per tahun.',
      },
      {
        key: 'B',
        text: 'Boleh dibebankan sekaligus asalkan dibayar secara tunai tanpa utang bank.',
      },
      {
        key: 'C',
        text: 'Oven industri disusutkan 100% di tahun pertama lalu 0% di tahun berikutnya.',
      },
      {
        key: 'D',
        text: 'Biaya penyusutan aset tetap selalu termasuk Non-Deductible Expense.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Aturan Dasar Penyusutan Fiskal: Pengeluaran untuk memperoleh harta berwujud yang mempunyai masa manfaat lebih dari 1 tahun tidak boleh dibebankan sekaligus dalam 1 tahun, melainkan diakui secara bertahap sebagai biaya penyusutan sesuai kelompok masa manfaatnya (Rp900 jt / 8 = Rp112.500.000).',
    keyTerms: ['Penyusutan Fiskal', 'Deductible Expense'],
    requiresCalculator: true,
  },
  {
    id: 's59',
    number: 59,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'HPP Manufaktur vs Usaha Dagang',
    caseTitle: 'Pengaruh Saldo Persediaan Akhir Terhadap Laba Kena Pajak',
    scenario:
      'PT Sepatu Lokal memiliki Biaya Produksi tahun 2025 sebesar Rp2.000.000.000, Persediaan Awal barang jadi Rp300.000.000, dan Penjualan Rp3.000.000.000. Jika Persediaan Akhir dicatat Rp500.000.000, HPP adalah Rp1.800.000.000. Namun staf gudang salah menaikkan nilai Persediaan Akhir menjadi Rp700.000.000.',
    questionText:
      'Apa akibat kesalahan menaikkan saldo Persediaan Akhir sebesar Rp200.000.000 tersebut terhadap HPP dan Laba Kotor?',
    options: [
      {
        key: 'A',
        text: 'HPP menjadi terlalu rendah Rp200.000.000 (menjadi Rp1.600.000.000), sehingga Laba Kotor dan PKP menjadi terlalu tinggi Rp200.000.000.',
      },
      {
        key: 'B',
        text: 'HPP menjadi terlalu tinggi Rp200.000.000 sehingga laba turun.',
      },
      {
        key: 'C',
        text: 'Tidak memengaruhi HPP maupun laba karena persediaan akhir hanya ada di neraca.',
      },
      {
        key: 'D',
        text: 'Menyebabkan penjualan ikut turun sebesar Rp200.000.000.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Rumus HPP = Persediaan Awal + Pembelian/Biaya Produksi - Persediaan Akhir. Perhatikan tanda MINUS di depan Persediaan Akhir! Semakin besar Persediaan Akhir (Rp700 jt vs Rp500 jt), semakin kecil HPP (Rp300 + Rp2.000 - Rp700 = Rp1.600 jt), sehingga Laba Kotor = Rp3.000 - Rp1.600 = Rp1.400 jt (naik Rp200 jt).',
    keyTerms: ['HPP'],
    requiresCalculator: true,
  },
  {
    id: 's60',
    number: 60,
    pool: 'study',
    category: 'PPh Badan & SPT',
    subtopic: 'Hubungan Istimewa Tidak Otomatis Salah',
    caseTitle: 'Audit Transaksi Sewa Gudang dengan Perusahaan Saudara',
    scenario:
      'PT Logistik Barat menyewa gudang dari PT Gudang Timur (keduanya dimiliki pemegang saham yang sama, sehingga ada Hubungan Istimewa). Namun, tarif sewa yang dibayarkan PT Logistik Barat per meter persegi sama persis dengan tarif sewa yang dibayarkan penyewa pihak ketiga independen di kawasan industri yang sama.',
    questionText:
      'Apakah transaksi sewa antar pihak berelasi tersebut otomatis melanggar hukum pajak dan harus dikoreksi seluruhnya?',
    options: [
      {
        key: 'A',
        text: 'Tidak; hubungan istimewa tidak otomatis berarti transaksi salah atau dilarang—sepanjang harga dan kondisi transaksinya wajar (sebanding dengan pihak independen), transaksi tersebut sah secara fiskal.',
      },
      {
        key: 'B',
        text: 'Ya, setiap transaksi dengan perusahaan saudara otomatis Non-Deductible Expense.',
      },
      {
        key: 'C',
        text: 'Ya, karena PPh Final atas sewa bangunan dilarang jika penyewanya punya hubungan istimewa.',
      },
      {
        key: 'D',
        text: 'Transaksi harus diubah menjadi akuisisi saham sebelum disetujui DJP.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pelajaran Penting Kamus UKP C: "Hubungan istimewa tidak otomatis berarti transaksi salah; transaksi perlu diuji kewajarannya." Selama harga dan syarat transaksi sama wajarnya dengan pihak independen (Arm’s Length), transaksi tetap sah.',
    keyTerms: ['Hubungan Istimewa', 'ALP'],
  },

  // ======================== 2. PAJAK INTERNASIONAL (+10 SOAL -> TOTAL 20) ========================
  {
    id: 's61',
    number: 61,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Konsep Dasar Negara Sumber vs Negara Domisili',
    caseTitle: 'Mengapa Bisa Terjadi Pajak Berganda Lintas Negara dan Peran P3B',
    scenario:
      'PT Indonesia membayar bunga pinjaman kepada Bank Asia yang berdomisili pajak di Singapura. Indonesia sebagai negara tempat penghasilan berasal (negara sumber) ingin memajaki bunga tersebut, sementara Singapura sebagai negara tempat Bank Asia berkedudukan (negara domisili) juga mengenakan pajak atas penghasilan global banknya.',
    questionText:
      'Bagaimana peran utama P3B (Persetujuan Penghindaran Pajak Berganda) dalam situasi benturan hak pemajakan antara dua negara tersebut?',
    options: [
      {
        key: 'A',
        text: 'P3B membagi hak pemajakan antara negara sumber dan negara domisili (misalnya membatasi tarif pemotongan di negara sumber dan mengatur metode kredit/pembebasan di negara domisili) untuk mencegah pengenaan pajak berganda.',
      },
      {
        key: 'B',
        text: 'P3B menghapus hak kedua negara untuk memungut pajak sama sekali (tarif 0% di semua negara).',
      },
      {
        key: 'C',
        text: 'P3B mewajibkan bank Singapura pindah domisili ke Indonesia.',
      },
      {
        key: 'D',
        text: 'P3B menggantikan fungsi SPT Tahunan PPh Badan di Indonesia.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pemahaman Dasar Pajak Internasional: Pajak berganda terjadi saat Negara Sumber (tempat asal uang) dan Negara Domisili (tempat tinggal penerima) sama-sama memajaki penghasilan yang sama. P3B/DTA hadir sebagai perjanjian antarnegara untuk membagi hak pemajakan secara adil dan mencegah pajak berganda.',
    keyTerms: ['P3B', 'DTA', 'Tax Residence'],
  },
  {
    id: 's62',
    number: 62,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Pemajakan Laba Usaha BUT vs Tidak Adanya BUT',
    caseTitle: 'Perusahaan Konsultan Asing Menjual Jasa Tanpa Kehadiran Fisik maupun BUT',
    scenario:
      'ConsultPro Pte. Ltd. (berdomisili di Singapura, mitra P3B dengan Indonesia) memberikan jasa konsultasi strategi pemasaran secara daring (online) dari kantornya di Singapura kepada PT Indonesia selama 10 hari, tanpa mengirim staf ke Indonesia dan tanpa memiliki kantor/agen/BUT di Indonesia.',
    questionText:
      'Mengapa analisis keberadaan BUT/PE sangat krusial sebelum mengenakan pajak atas laba usaha ConsultPro Pte. Ltd. dalam konteks P3B?',
    options: [
      {
        key: 'A',
        text: 'Karena berdasarkan prinsip P3B pada umumnya, laba usaha perusahaan asing baru dapat dipajaki oleh negara sumber (Indonesia) apabila perusahaan asing tersebut menjalankan usaha melalui BUT/PE di Indonesia.',
      },
      {
        key: 'B',
        text: 'Karena perusahaan yang tidak memiliki BUT wajib menyetor angsuran PPh Pasal 25 setiap bulan.',
      },
      {
        key: 'C',
        text: 'Karena ketiadaan BUT otomatis membuat transaksi dikenai PPh Pasal 15.',
      },
      {
        key: 'D',
        text: 'Karena jika tidak ada BUT, PT Indonesia yang berubah menjadi SPLN.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Fungsi utama konsep BUT/PE (Permanent Establishment): Menjadi dasar/ambang batas pemajakan di Indonesia atas laba usaha pihak luar negeri. Jika suatu perusahaan asing dari negara mitra P3B hanya memperoleh laba usaha tanpa membentuk BUT di Indonesia (dan syarat P3B seperti SKD terpenuhi), hak pemajakan atas laba usaha umumnya berada di negara domisili.',
    keyTerms: ['BUT', 'PE', 'P3B', 'CoR / SKD'],
  },
  {
    id: 's63',
    number: 63,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Membaca Definisi Domestik dan P3B Secara Bersama',
    caseTitle: 'Konflik Jangka Waktu Proyek Konstruksi Antara UU Domestik dan P3B',
    scenario:
      'Perusahaan teknik dari Negara Mitra menjalankan proyek pengawasan konstruksi di Jawa Tengah selama 4 bulan. Menurut ketentuan P3B Indonesia–Negara Mitra, proyek konstruksi baru membentuk BUT jika berlangsung lebih dari 6 bulan. Konsultan junior hanya membaca aturan domestik tanpa memeriksa teks P3B terkait.',
    questionText:
      'Prinsip analisis manakah yang ditekankan Kamus UKP C terkait definisi BUT domestik dan P3B?',
    options: [
      {
        key: 'A',
        text: 'Definisi domestik dan definisi dalam P3B harus dibaca bersama; apabila persyaratan P3B terpenuhi, ketentuan dalam P3B mengikat untuk menentukan terbentuk tidaknya BUT.',
      },
      {
        key: 'B',
        text: 'Teks P3B boleh diabaikan seluruhnya karena UU domestik selalu berlaku tanpa pengecualian.',
      },
      {
        key: 'C',
        text: 'Proyek di bawah 6 bulan langsung dikenai PPh Pasal 21 oleh Pemda.',
      },
      {
        key: 'D',
        text: 'Jangka waktu proyek tidak pernah menjadi kriteria penentuan BUT.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan penting pada istilah BUT di Kamus UKP C: "Definisi domestik dan definisi dalam P3B harus dibaca bersama." Sebagai perjanjian khusus antarnegara (lex specialis), ketentuan jangka waktu BUT dalam P3B akan berlaku apabila penerima memenuhi syarat pemanfaatan P3B.',
    keyTerms: ['BUT', 'PE', 'P3B'],
  },
  {
    id: 's64',
    number: 64,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Fungsi CoR / SKD dalam Pemotongan WHT',
    caseTitle: 'Kapan Tepatnya SKD/CoR Harus Diperiksa oleh Pemotong Pajak',
    scenario:
      'PT Nusantara harus membayar bunga pinjaman kepada bank di Belanda pada tanggal 20 November 2026. Akuntan bertanya apakah dokumen SKD/CoR dari bank Belanda boleh diminta nanti saja pada bulan April tahun depan setelah SPT Tahunan dilaporkan.',
    questionText:
      'Kapan seharusnya CoR/SKD diperiksa dan digunakan menurut alur praktik perpajakan?',
    options: [
      {
        key: 'A',
        text: 'Sebelum atau pada saat melakukan pemotongan pajak atas pembayaran kepada wajib pajak luar negeri agar pemotong memiliki dasar sah menerapkan tarif P3B (dan melaporkannya tepat waktu).',
      },
      {
        key: 'B',
        text: 'Hanya diminta apabila perusahaan mengalami likuidasi.',
      },
      {
        key: 'C',
        text: 'Hanya diperlukan jika transaksi berupa pembelian barang berwujud melalui pelabuhan.',
      },
      {
        key: 'D',
        text: 'Tidak perlu diperiksa karena bank luar negeri otomatis bebas WHT.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai bagian "Kapan digunakan & Contoh praktik" pada CoR/SKD di Kamus UKP C: Pemotong pajak harus memeriksa SKD/CoR dan persyaratan terkait sebelum menerapkan tarif P3B pada saat pemotongan pajak atas pembayaran kepada pihak luar negeri.',
    keyTerms: ['CoR / SKD', 'WHT', 'P3B'],
  },
  {
    id: 's65',
    number: 65,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'APA Unilateral vs BAPA',
    caseTitle: 'Membedakan Kesepakatan Harga Transfer Satu Negara dan Dua Negara',
    scenario:
      'PT Induk di Negara A dan anak perusahaannya di Indonesia melakukan transaksi distribusi barang secara rutin. Jika hanya mengajukan APA unilateral ke DJP di Indonesia, mereka khawatir otoritas pajak Negara A memiliki penilaian harga wajar yang berbeda.',
    questionText:
      'Apa perbedaan utama antara APA unilateral dan BAPA (Bilateral APA)?',
    options: [
      {
        key: 'A',
        text: 'APA unilateral hanya disepakati antara wajib pajak dengan satu otoritas pajak (DJP), sedangkan BAPA melibatkan otoritas pajak dua negara sehingga mengurangi risiko perbedaan penilaian harga transfer antar dua yurisdiksi.',
      },
      {
        key: 'B',
        text: 'BAPA hanya berlaku untuk perusahaan UMKM dengan omzet di bawah Rp4,8 miliar.',
      },
      {
        key: 'C',
        text: 'APA unilateral berlaku selamanya, sedangkan BAPA hanya berlaku 1 hari.',
      },
      {
        key: 'D',
        text: 'BAPA adalah sengketa pengadilan untuk membatalkan P3B.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan BAPA di Kamus UKP C: "Bilateral berarti dua yurisdiksi; berbeda dari unilateral." Dengan BAPA, kedua negara sepakat atas metode/kriteria harga transfer sehingga risiko pajak berganda lintas negara dapat dicegah sejak awal.',
    keyTerms: ['APA / BAPA', 'TP'],
  },
  {
    id: 's66',
    number: 66,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Tujuan Utama & Analisis Kesebandingan ALP',
    caseTitle: 'Menguji Kewajaran Margin dengan Perusahaan Independen Pembanding',
    scenario:
      'PT Distribusi Afiliasi memperoleh laba kotor 12% dari penjualan barang yang dibeli dari induknya di luar negeri. Konsultan pajak mencari data 6 perusahaan distributor independen di Indonesia yang menjual jenis produk sejenis dan memiliki profil fungsi, aset, dan risiko (FAR) sebanding, lalu membandingkan marginnya.',
    questionText:
      'Proses membandingkan margin pihak afiliasi dengan perusahaan independen yang sebanding tersebut merupakan penerapan dari prinsip apa?',
    options: [
      {
        key: 'A',
        text: "Arm's Length Principle (ALP / Prinsip Kewajaran dan Kelaziman Usaha).",
      },
      { key: 'B', text: 'Tie-Breaker Rule.' },
      { key: 'C', text: 'Automatic Exchange of Information (AEOI).' },
      { key: 'D', text: 'Final Income Tax Article 4(2).' },
    ],
    correctKey: 'A',
    explanation:
      "Sesuai contoh praktik ALP di Kamus UKP C: Margin distributor afiliasi dibandingkan dengan perusahaan independen yang sebanding setelah analisis kesebandingan dan analisis fungsi-aset-risiko (FAR) berdasarkan Arm's Length Principle (PMK 172 Tahun 2023).",
    keyTerms: ['ALP', 'TP', 'TP Doc'],
  },
  {
    id: 's67',
    number: 67,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Isi Utama TP Doc (Transfer Pricing Documentation)',
    caseTitle: 'Elemen Pembuktian dalam Dokumentasi Penentuan Harga Transfer',
    scenario:
      'PT Industri Elektronik memiliki transaksi pembelian bahan baku senilai Rp80 miliar dari perusahaan afiliasi di Thailand. Konsultan meminta tim akuntansi menyiapkan TP Doc untuk membuktikan kewajaran transaksi tersebut.',
    questionText:
      'Unsur apa saja yang dijelaskan dalam TP Doc untuk membuktikan pemenuhan prinsip kewajaran?',
    options: [
      {
        key: 'A',
        text: 'Penjelasan transaksi afiliasi, analisis fungsi-aset-risiko (FAR), analisis kesebandingan, dan pemilihan metode penentuan harga transfer.',
      },
      {
        key: 'B',
        text: 'Hanya daftar gaji karyawan tetap dan bukti setor PPh Pasal 21.',
      },
      {
        key: 'C',
        text: 'Hanya fotokopi akta pendirian perusahaan dan nomor NITKU cabang.',
      },
      {
        key: 'D',
        text: 'Laporan saldo rekening pribadi seluruh pemegang saham luar negeri.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Berdasarkan definisi TP Doc dalam Kamus UKP C: TP Doc adalah dokumen yang menjelaskan transaksi afiliasi, analisis fungsi-aset-risiko, analisis kesebandingan, dan metode penentuan harga transfer untuk membuktikan transaksi telah memenuhi ALP.',
    keyTerms: ['TP Doc', 'ALP', 'TP'],
  },
  {
    id: 's68',
    number: 68,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Menguji Substansi Beneficial Owner (BO)',
    caseTitle: 'Faktor Penentu Apakah Penerima Royalti adalah Beneficial Owner',
    scenario:
      'Perusahaan A di Indonesia membayar bunga pinjaman ke Perusahaan B di Negara Mitra. Pemeriksa pajak menduga Perusahaan B hanya bertindak sebagai agen/perantara formal bagi Perusahaan C di negara bebas pajak.',
    questionText:
      'Berdasarkan catatan Beneficial Owner di Kamus UKP C, atas dasar apakah status BO diuji?',
    options: [
      {
        key: 'A',
        text: 'Berdasarkan fakta, kontrak, risiko yang ditanggung, kendali atas penghasilan, dan substansi transaksi (bukan sekadar status penerima formal di dokumen).',
      },
      {
        key: 'B',
        text: 'Cukup melihat apakah nama Perusahaan B tercantum pada kop surat invoice.',
      },
      {
        key: 'C',
        text: 'Cukup melihat apakah Perusahaan B memiliki rekening bank di Negara Mitra.',
      },
      {
        key: 'D',
        text: 'Otomatis dianggap BO apabila nilai kontraknya di atas Rp1 miliar.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan Beneficial Owner (BO) di Kamus UKP C: Analisis dilakukan berdasarkan fakta, kontrak, risiko, dan substansi transaksi. Jika penerima hanya meneruskan hampir seluruh penghasilan tanpa kendali substansial, status BO dapat ditolak.',
    keyTerms: ['Beneficial Owner', 'Treaty Shopping', 'P3B'],
  },
  {
    id: 's69',
    number: 69,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Penghasilan Pasif vs Aktif dalam Aturan CFC',
    caseTitle: 'Membedakan Anak Usaha Pabrik Nyata dengan Perusahaan Penampung Dividen',
    scenario:
      'PT Induk Indonesia memiliki dua anak perusahaan di luar negeri: (1) Anak Usaha X yang mengoperasikan pabrik tekstil nyata dengan 300 karyawan di Vietnam; dan (2) Anak Usaha Y di negara surga pajak tanpa karyawan yang semata-mata menahan penghasilan bunga dan dividen investasi pasif.',
    questionText:
      'Manakah entitas yang menjadi sasaran utama aturan anti-penghindaran CFC (deemed dividend)?',
    options: [
      {
        key: 'A',
        text: 'Anak Usaha Y, karena aturan CFC bertujuan mencegah penundaan atau pengalihan penghasilan pasif ke entitas luar negeri terkendali untuk menunda pajak di dalam negeri.',
      },
      {
        key: 'B',
        text: 'Anak Usaha X, karena setiap pabrik manufaktur di luar negeri otomatis kena deemed dividend.',
      },
      {
        key: 'C',
        text: 'Keduanya tidak pernah terkena aturan pajak Indonesia.',
      },
      {
        key: 'D',
        text: 'Keduanya otomatis dikenai PPh Pasal 22 Impor oleh Bea Cukai.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Fungsi/tujuan CFC: Mencegah penundaan atau pengalihan penghasilan pasif (bunga, dividen, royalti tertentu) ke entitas luar negeri terkendali untuk menunda pajak di Indonesia. Pabrik operasional aktif (Anak Usaha X) bukan target utama deemed dividend atas penghasilan pasif.',
    keyTerms: ['CFC', 'SPDN'],
  },
  {
    id: 's70',
    number: 70,
    pool: 'study',
    category: 'Pajak Internasional',
    subtopic: 'Keterbatasan DER dan Pengecualian Thin Capitalization',
    caseTitle: 'Menelaah Pengecualian Aturan Pembatasan Biaya Pinjaman',
    scenario:
      'Sebuah bank syariah dan lembaga pembiayaan infrastruktur di Indonesia memiliki rasio utang terhadap modal (DER) secara alami sangat tinggi karena sifat bisnis perbankan/pembiayaan menghimpun dana pihak ketiga. Staf baru menyamakan perusahaan sektor keuangan tersebut dengan perusahaan dagang biasa dalam pembatasan DER.',
    questionText:
      'Pelajaran apa yang ditekankan Kamus UKP C mengenai analisis DER dan Thin Capitalization?',
    options: [
      {
        key: 'A',
        text: 'Jangan menyimpulkan beban bunga otomatis tidak deductible hanya dari angka rasio DER tanpa memeriksa aturan rinci serta pengecualian sektor/wajib pajak tertentu dalam ketentuan yang berlaku.',
      },
      {
        key: 'B',
        text: 'Bank tidak boleh memiliki utang nasabah melebihi modal disetor.',
      },
      {
        key: 'C',
        text: 'Aturan DER hanya berlaku untuk pinjaman tanpa bunga.',
      },
      {
        key: 'D',
        text: 'Semua bunga bank otomatis menjadi PPh Final Pasal 4(2).',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada DER dan Thin Capitalization di Kamus UKP C: "Jangan menyimpulkan bunga otomatis tidak deductible hanya dari rasio tanpa memeriksa aturan dan pengecualian." Sektor tertentu (seperti perbankan/lembaga pembiayaan) memiliki karakteristik dan ketentuan pengecualian khusus.',
    keyTerms: ['DER', 'Thin Capitalization'],
  },

  // ======================== 3. PPh POTONG / PUNGUT (+9 SOAL -> TOTAL 16) ========================
  {
    id: 's71',
    number: 71,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'Logika Dasar Mekanisme Withholding Tax',
    caseTitle: 'Mengapa Negara Mewajibkan Perusahaan Memotong Pajak Pihak Lain',
    scenario:
      'Pemilik UMKM baru bertanya kepada konsultan pajaknya: "Mengapa saat saya membayar jasa konsultan PT ABC sebesar Rp50 juta, saya wajib memotong 2% (Rp1 juta) dan menyetorkannya ke kas negara, bukan membiarkan PT ABC menyetor sendiri?"',
    questionText:
      'Apakah tujuan utama mekanisme pemotongan di sumber (Withholding Tax / WHT)?',
    options: [
      {
        key: 'A',
        text: 'Memastikan pajak dipungut lebih awal pada saat penghasilan dibayarkan atau tersedia untuk dibayarkan sehingga meningkatkan kepatuhan dan mencegah pajak tidak terlaporkan.',
      },
      {
        key: 'B',
        text: 'Agar perusahaan pembayar mendapat diskon harga jasa sebesar 2% untuk dirinya sendiri.',
      },
      {
        key: 'C',
        text: 'Agar penerima jasa terbebas dari kewajiban menyampaikan SPT Tahunan selamanya.',
      },
      {
        key: 'D',
        text: 'Menggantikan fungsi pajak pertambahan nilai (PPN).',
      },
    ],
    correctKey: 'A',
    explanation:
      'Fungsi/tujuan WHT (Pajak yang dipotong di sumber): Memastikan pajak dipungut pada saat transaksi/pembayaran atau saat penghasilan tersedia untuk dibayarkan, lalu disetorkan oleh pemotong ke kas negara. Bagi penerima (jika nonfinal), bukti potongnya menjadi kredit pajak di akhir tahun.',
    keyTerms: ['WHT', 'Pemotong Pajak'],
  },
  {
    id: 's72',
    number: 72,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'Sifat Kredit vs Final pada PPh Pasal 22',
    caseTitle: 'Membedakan PPh 22 Impor dengan PPh 22 yang Bersifat Final',
    scenario:
      'PT Impor Mandiri membayar PPh Pasal 22 saat mengimpor barang dagangan di pelabuhan (Rp75.000.000). Di sisi lain, ada transaksi tertentu dalam ketentuan PPh Pasal 22 (misalnya penyerahan komoditas tertentu oleh agen/penyalur kepada pihak tertentu) yang oleh peraturan khusus ditetapkan bersifat final.',
    questionText:
      'Bagaimana prinsip mengenai sifat PPh Pasal 22 menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Sifat kredit (tidak final) atau final pada PPh Pasal 22 bergantung pada jenis transaksi dan ketentuan khususnya; untuk PPh 22 impor umumnya menjadi kredit pajak di muka.',
      },
      {
        key: 'B',
        text: 'Seluruh PPh Pasal 22 tanpa terkecuali selalu bersifat final.',
      },
      {
        key: 'C',
        text: 'PPh Pasal 22 tidak memerlukan bukti pungut untuk dikreditkan.',
      },
      {
        key: 'D',
        text: 'PPh Pasal 22 hanya dipungut atas jasa konsultasi orang pribadi.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan PPh Pasal 22 di Kamus UKP C: "Sifat kredit atau final bergantung pada jenis transaksi dan ketentuan khusus." Contoh praktiknya, importir membayar PPh 22 impor sebagai pungutan di muka (kredit pajak) yang dibuktikan dengan Bukti Pungut.',
    keyTerms: ['PPh Pasal 22', 'Bukti Pungut', 'Kredit Pajak'],
  },
  {
    id: 's73',
    number: 73,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 23 atas Jasa & Sewa Non-Bangunan',
    caseTitle: 'Menghitung Pemotongan PPh 23 atas Tiga Transaksi Vendor Dalam Negeri',
    scenario:
      'Pada bulan Mei 2026, PT Karya Cipta membayar tiga tagihan kepada vendor badan dalam negeri (belum termasuk PPN): (1) Jasa manajemen ke PT Konsulindo Rp100.000.000 (tarif 2%); (2) Sewa forklift/alat berat ke PT Alat Berat Rp50.000.000 (tarif 2%); dan (3) Pembelian ATK/kertas ke Toko Kertas Rp10.000.000.',
    questionText:
      'Berapakah total PPh Pasal 23 yang wajib dipotong oleh PT Karya Cipta atas ketiga transaksi tersebut?',
    options: [
      {
        key: 'A',
        text: 'Rp3.000.000 (hanya atas jasa manajemen Rp2.000.000 + sewa alat berat Rp1.000.000; pembelian barang ATK bukan objek PPh 23).',
      },
      { key: 'B', text: 'Rp3.200.000 (ketiganya dipotong 2%).' },
      { key: 'C', text: 'Rp2.000.000 (sewa alat berat masuk PPh Final 4(2)).' },
      { key: 'D', text: 'Rp15.000.000 (jasa manajemen dipotong 15%).' },
    ],
    correctKey: 'A',
    explanation:
      'Objek PPh Pasal 23 antara lain jasa tertentu dan sewa selain tanah/bangunan (tarif 2%). Pembelian barang dagangan biasa (ATK) bukan objek PPh 23:\n• Jasa manajemen = 2% × Rp100 jt = Rp2.000.000\n• Sewa forklift = 2% × Rp50 jt = Rp1.000.000\nTotal PPh 23 = Rp3.000.000.',
    keyTerms: ['PPh Pasal 23', 'Pemotong Pajak'],
    requiresCalculator: true,
  },
  {
    id: 's74',
    number: 74,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 21 atas Tenaga Ahli / Pekerja Lepas Orang Pribadi',
    caseTitle: 'Honorarium Pembicara Seminar Orang Pribadi Dalam Negeri',
    scenario:
      'PT Edukasi Bisnis mengundang seorang praktisi perpajakan (Ibu Clara, Orang Pribadi dalam negeri) sebagai pembicara seminar sehari dengan honorarium Rp20.000.000. Karena Ibu Clara bukan karyawan tetap, bendahara bingung apakah honorarium itu dipotong PPh 21 atau PPh 23.',
    questionText:
      'Pasal pemotongan manakah yang tepat untuk honorarium Ibu Clara tersebut?',
    options: [
      {
        key: 'A',
        text: 'PPh Pasal 21, karena mencakup penghasilan sehubungan dengan pekerjaan, jasa, atau kegiatan yang diterima orang pribadi dalam negeri (baik pegawai tetap maupun bukan pegawai/tenaga ahli).',
      },
      { key: 'B', text: 'PPh Pasal 23, karena bukan karyawan tetap.' },
      { key: 'C', text: 'PPh Pasal 26, karena kegiatan dilakukan hanya 1 hari.' },
      { key: 'D', text: 'Tidak ada pemotongan pajak karena sifatnya honorarium seminar.' },
    ],
    correctKey: 'A',
    explanation:
      'Kunci Membedakan PPh 21 vs PPh 23: Lihat SIAPA penerimanya. Jika penerimanya Orang Pribadi dalam negeri (karyawan, tenaga ahli, pembicara, freelancer) → PPh Pasal 21. Jika penerimanya Badan/PT dalam negeri atau BUT → PPh Pasal 23.',
    keyTerms: ['PPh Pasal 21', 'PPh Pasal 23'],
  },
  {
    id: 's75',
    number: 75,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 26 atas BUT vs SPLN Non-BUT',
    caseTitle: 'Pembayaran Jasa Teknik kepada Cabang Bank Asing yang Berstatus BUT di Jakarta',
    scenario:
      'PT Maju Jaya membayar biaya jasa konsultasi keuangan Rp100.000.000 kepada sebuah cabang perusahaan konsultan asing yang telah resmi terdaftar dan beroperasi sebagai BUT (Bentuk Usaha Tetap) di Jakarta. Staf pajak berencana memotong PPh Pasal 26 tarif 20% karena induknya berada di luar negeri.',
    questionText:
      'Apakah pemotongan PPh Pasal 26 atas pembayaran kepada BUT di Indonesia tersebut tepat?',
    options: [
      {
        key: 'A',
        text: 'Tidak tepat; PPh Pasal 26 berlaku atas penghasilan SPLN selain BUT. Penghasilan jasa tertentu yang diterima BUT di Indonesia dipotong PPh Pasal 23 (tarif 2% = Rp2.000.000).',
      },
      {
        key: 'B',
        text: 'Tepat; seluruh entitas yang namanya berbau asing wajib dipotong PPh Pasal 26 sebesar 20%.',
      },
      {
        key: 'C',
        text: 'Pembayaran kepada BUT selalu bebas dari pemotongan WHT jenis apa pun.',
      },
      {
        key: 'D',
        text: 'Harus dipotong PPh Pasal 21 karena dikelola oleh manajer asing.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Perhatikan definisi di Bab 3 Kamus UKP C:\n• PPh Pasal 23: dipotong atas penghasilan tertentu yang diterima wajib pajak dalam negeri ATAU BUT.\n• PPh Pasal 26: dipotong atas penghasilan yang diterima wajib pajak luar negeri SELAIN BUT.\nKarena penerima adalah BUT di Indonesia, berlaku PPh Pasal 23 (2% × Rp100 jt = Rp2.000.000).',
    keyTerms: ['PPh Pasal 23', 'PPh Pasal 26', 'BUT'],
    requiresCalculator: true,
  },
  {
    id: 's76',
    number: 76,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'Menghindari Pemotongan Ganda dengan Penentuan PPh Final',
    caseTitle: 'Bagaimana Penghasilan Bunga Deposito dan Sewa Bangunan Diselesaikan',
    scenario:
      'PT Retail Nusantara mendapatkan bunga deposito bank sebesar Rp50.000.000 yang telah dipotong PPh Final Pasal 4 ayat (2) sebesar 20% (Rp10.000.000) oleh bank. Direktur keuangan ingin memasukkan Rp50 juta tersebut ke PKP tarif 22% lalu mengkreditkan Rp10 jutanya agar seolah-olah bisa menghemat Rp1 juta (karena 22% vs 20% atau sebaliknya).',
    questionText:
      'Mengapa penghasilan objek PPh Final Pasal 4 ayat (2) tidak boleh digabungkan ke PPh reguler maupun dikreditkan?',
    options: [
      {
        key: 'A',
        text: 'Karena sifat PPh Final adalah penyelesaian pajaknya tuntas (final) pada saat pemotongan sesuai tarif khusus, sehingga penghasilannya dikeluarkan dari penghitungan PPh nonfinal (koreksi negatif) dan pajaknya tidak menjadi kredit pajak.',
      },
      {
        key: 'B',
        text: 'Karena bunga deposito bukan merupakan penghasilan perusahaan.',
      },
      {
        key: 'C',
        text: 'Karena pajak bank selalu lebih tinggi daripada tarif PPh Badan 22%.',
      },
      {
        key: 'D',
        text: 'Karena bank tidak menerbitkan NPWP.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Fungsi PPh Pasal 4 ayat (2) Final: Mengenakan pajak yang langsung selesai/tuntas pada objek tertentu sehingga tidak digabungkan lagi dengan penghitungan PPh Badan reguler dan tidak dapat dijadikan kredit pajak.',
    keyTerms: ['PPh Pasal 4 ayat (2)', 'Koreksi Fiskal Negatif', 'Kredit Pajak'],
  },
  {
    id: 's77',
    number: 77,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'Kewajiban Penerbitan Bukti Potong oleh Pemotong',
    caseTitle: 'Dampak Jika Pemotong Sudah Memotong Uang Tapi Tidak Menerbitkan Bupot',
    scenario:
      'PT Vendor Jasa menerima pembayaran tagihan jasa Rp100.000.000 yang hanya dibayar bersih Rp98.000.000 oleh PT Pembeli (dipotong PPh 23 sebesar Rp2.000.000). Namun hingga akhir tahun, PT Pembeli tidak pernah menyetor dan tidak menerbitkan Bukti Potong (Bupot).',
    questionText:
      'Apa fungsi krusial Bupot bagi PT Vendor Jasa dalam SPT Tahunan PPh Badannya?',
    options: [
      {
        key: 'A',
        text: 'Bupot menjadi bukti resmi bahwa pajak telah dipotong sekaligus syarat/dasar sah bagi penerima penghasilan untuk mengkreditkan Rp2.000.000 tersebut terhadap PPh Badannya.',
      },
      {
        key: 'B',
        text: 'Bupot tidak diperlukan karena PT Vendor Jasa cukup melampirkan fotokopi kontrak kerja.',
      },
      {
        key: 'C',
        text: 'Bupot berfungsi untuk membatalkan kewajiban PPN.',
      },
      {
        key: 'D',
        text: 'Tanpa Bupot, jasa PT Vendor Jasa otomatis menjadi penghasilan PPh Final.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Dalam mekanisme kredit pajak, tanpa Bukti Potong (Bupot) yang sah dari pemotong pajak, penerima penghasilan tidak memiliki dasar administratif untuk mengkreditkan potongan pajak tersebut di SPT Tahunannya.',
    keyTerms: ['Bukti Potong (Bupot)', 'Kredit Pajak', 'PPh Pasal 23'],
  },
  {
    id: 's78',
    number: 78,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 15 dan Kriteria Sektor Khusus',
    caseTitle: 'Mengapa Perusahaan Pelayaran Tidak Bisa Sembarangan Memakai Aturan Umum',
    scenario:
      'Sebuah perusahaan pelayaran nasional memperoleh pendapatan angkutan laut sebesar Rp10 miliar. Karena sifat operasional kapal laut yang lintas wilayah dengan biaya pelabuhan beragam, peraturan menetapkan skema norma penghitungan khusus.',
    questionText:
      'Hal apa yang wajib dipastikan konsultan sebelum menerapkan PPh Pasal 15 pada suatu perusahaan?',
    options: [
      {
        key: 'A',
        text: 'Memastikan sektor usaha, subjek pajak, dan jenis kegiatan usahanya memang secara khusus diatur dalam Pasal 15 beserta peraturan pelaksanaannya.',
      },
      {
        key: 'B',
        text: 'Memastikan perusahaan memiliki omzet di bawah Rp4,8 miliar saja.',
      },
      {
        key: 'C',
        text: 'Memastikan seluruh karyawan perusahaan berstatus SPLN.',
      },
      {
        key: 'D',
        text: 'Memastikan perusahaan sudah melakukan likuidasi.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada PPh Pasal 15 di Kamus UKP C: "Pastikan sektor, subjek, dan skema pemajakan yang tepat." Norma penghitungan khusus Pasal 15 hanya berlaku untuk sektor tertentu yang ditetapkan peraturan (misalnya pelayaran atau penerbangan tertentu).',
    keyTerms: ['PPh Pasal 15'],
  },
  {
    id: 's79',
    number: 79,
    pool: 'study',
    category: 'PPh Potong/Pungut',
    subtopic: 'Perbandingan Bukti Potong vs Bukti Pungut',
    caseTitle: 'Mengarsipkan Bukti Pungut PPh 22 dan Bupot PPh 23',
    scenario:
      'Divisi pajak PT Dagang Utama mengumpulkan dua tumpukan dokumen sepanjang 2025: (1) Dokumen atas pemotongan PPh 23 dari klien jasa perbaikan mesin; dan (2) Dokumen atas pemungutan PPh 22 oleh Bea Cukai saat impor suku cadang.',
    questionText:
      'Manakah penamaan dokumen yang benar untuk masing-masing tumpukan tersebut?',
    options: [
      {
        key: 'A',
        text: 'Tumpukan (1) adalah Bukti Potong (Bupot / Withholding Tax Certificate); Tumpukan (2) adalah Bukti Pungut (Tax Collection Certificate).',
      },
      {
        key: 'B',
        text: 'Keduanya disebut BPE (Bukti Penerimaan Elektronik).',
      },
      {
        key: 'C',
        text: 'Tumpukan (1) adalah Bukti Pungut; Tumpukan (2) adalah Bupot.',
      },
      {
        key: 'D',
        text: 'Keduanya disebut SKD (Surat Keterangan Domisili).',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bupot (Withholding Tax Certificate) diterbitkan atas pemotongan pajak (misal PPh 21/23/26), sedangkan Bukti Pungut (Tax Collection Certificate) diterbitkan atas pungutan pajak oleh pemungut yang ditunjuk (misal PPh 22 impor).',
    keyTerms: ['Bukti Potong (Bupot)', 'Bukti Pungut', 'PPh Pasal 22', 'PPh Pasal 23'],
  },

  // ======================== 4. AKUNTANSI PERPAJAKAN (+9 SOAL -> TOTAL 16) ========================
  {
    id: 's80',
    number: 80,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Logika Dasar Pajak Tangguhan (Mengapa Ada DTA & DTL)',
    caseTitle: 'Memahami Perbedaan Waktu Antara Akuntansi dan Pajak',
    scenario:
      'Pemula akuntansi pajak sering bertanya: "Kalau di tahun 2025 saya sudah bayar pajak sesuai SPT (Pajak Kini), kenapa laporan keuangan PSAK 212 masih menyuruh saya mencatat Aset Pajak Tangguhan (DTA) atau Liabilitas Pajak Tangguhan (DTL)?"',
    questionText:
      'Penjelasan manakah yang paling mudah dipahami dan tepat mengenai tujuan Pajak Tangguhan?',
    options: [
      {
        key: 'A',
        text: 'Karena sebagian pendapatan atau biaya hanya berbeda WAKTU pengakuannya antara akuntansi dan pajak (beda temporer). Akibatnya, jika hari ini kita bayar pajak lebih cepat/besar daripada versi akuntansi, kita punya "tabungan penghematan pajak" masa depan (DTA); sebaliknya jika hari ini bayar lebih lambat/kecil, kita punya "utang pajak" masa depan (DTL).',
      },
      {
        key: 'B',
        text: 'Karena perusahaan boleh memilih membayar pajak kini saja atau pajak tangguhan saja.',
      },
      {
        key: 'C',
        text: 'Karena denda pajak dan sumbangan non-fiskal akan berbalik menjadi pengurang pajak di masa depan.',
      },
      {
        key: 'D',
        text: 'Karena tarif PPh Badan selalu berubah menjadi 0% di tahun berikutnya.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Cara Sederhana Memahami PSAK 212:\n• Beda Temporer (Temporary Difference) itu ibarat "perbedaan waktu saja, total akhirnya sama".\n• Jika hari ini pajak lebih tinggi dari akuntansi (karena biaya seperti cadangan garansi belum boleh dikurangkan di pajak), nanti saat berbalik pajaknya jadi lebih kecil → timbul manfaat masa depan = Aset Pajak Tangguhan (DTA).\n• Jika hari ini pajak lebih rendah dari akuntansi (karena penyusutan fiskal lebih cepat), nanti saat berbalik pajaknya jadi lebih besar → timbul kewajiban masa depan = Liabilitas Pajak Tangguhan (DTL).',
    keyTerms: ['Pajak Tangguhan', 'DTA', 'DTL', 'Temporary Difference', 'PSAK 212'],
  },
  {
    id: 's81',
    number: 81,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Mengklasifikasikan Beda Temporer vs Beda Permanen',
    caseTitle: 'Menentukan Pos Mana yang Menimbulkan Pajak Tangguhan',
    scenario:
      'Pada akhir tahun 2025, PT Pelangi mencatat 4 pos perbedaan antara laba akuntansi dan laba fiskal: (1) Beban denda keterlambatan setor pajak Rp30 juta; (2) Pendapatan bunga deposito PPh Final Rp40 juta; (3) Penyisihan piutang ragu-ragu yang secara fiskal baru boleh dibiayakan saat benar-benar dihapusbukukan Rp100 juta; dan (4) Beban sumbangan tidak deductible Rp25 juta.',
    questionText:
      'Pos manakah yang merupakan Temporary Difference dan menimbulkan Pajak Tangguhan?',
    options: [
      {
        key: 'A',
        text: 'Hanya pos (3) Penyisihan piutang ragu-ragu Rp100 juta (menimbulkan DTA), sedangkan pos (1), (2), dan (4) merupakan Permanent Difference yang tidak menimbulkan DTA maupun DTL.',
      },
      { key: 'B', text: 'Keempat pos semuanya menimbulkan DTA.' },
      { key: 'C', text: 'Pos (1) denda pajak dan pos (4) sumbangan menimbulkan DTL.' },
      { key: 'D', text: 'Pos (2) bunga deposito menimbulkan DTA karena sifatnya final.' },
    ],
    correctKey: 'A',
    explanation:
      'Kunci Membedakan Permanen vs Temporer:\nTanyakan pada diri Anda: "Apakah selisih ini akan BERBALIK di tahun depan?"\n• Denda pajak (1), Bunga Deposito Final (2), dan Sumbangan Non-Deductible (4): sampai kapan pun tidak akan pernah berbalik → Permanent Difference (NOL pajak tangguhan).\n• Penyisihan piutang tak tertagih (3): hari ini belum diakui pajak, tetapi saat piutang benar-benar macet & memenuhi syarat penghapusan, ia akan diakui pajak → Temporary Difference → timbul DTA.',
    keyTerms: ['Temporary Difference', 'Permanent Difference', 'DTA'],
  },
  {
    id: 's82',
    number: 82,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Rumus Praktis Tax Base Aset: DTA atau DTL?',
    caseTitle: 'Membandingkan Nilai Tercatat Aset dengan Tax Base-nya',
    scenario:
      'Sebuah mesin memiliki Nilai Tercatat (Carrying Amount) komersial Rp600.000.000 dan Tax Base fiskal Rp750.000.000 (karena penyusutan komersial selama ini lebih cepat daripada penyusutan fiskal). Tarif pajak 22%.',
    questionText:
      'Apakah yang timbul dari kondisi Nilai Tercatat Aset (Rp600 jt) < Tax Base Aset (Rp750 jt), dan berapa nilainya?',
    options: [
      {
        key: 'A',
        text: 'Timbul Aset Pajak Tangguhan (DTA) sebesar Rp33.000.000 (22% × Rp150.000.000), karena di masa depan penyusutan fiskal yang tersisa (Rp750 jt) lebih besar daripada penyusutan komersial (Rp600 jt).',
      },
      {
        key: 'B',
        text: 'Timbul Liabilitas Pajak Tangguhan (DTL) sebesar Rp33.000.000.',
      },
      {
        key: 'C',
        text: 'Timbul DTA sebesar Rp150.000.000 tanpa dikalikan tarif pajak.',
      },
      {
        key: 'D',
        text: 'Tidak timbul pajak tangguhan karena aset masih digunakan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Hafalkan Logika Aset di Neraca:\n• Jika Nilai Tercatat Aset > Tax Base → sisa biaya fiskal di masa depan lebih sedikit → pajak masa depan lebih besar → DTL.\n• Jika Nilai Tercatat Aset < Tax Base → sisa biaya fiskal di masa depan lebih banyak (Rp750 jt vs Rp600 jt) → pengurang pajak masa depan lebih besar → DTA = 22% × (Rp750 jt - Rp600 jt) = Rp33.000.000.',
    keyTerms: ['Tax Base', 'DTA', 'Temporary Difference'],
    requiresCalculator: true,
  },
  {
    id: 's83',
    number: 83,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Pembalikan Beda Temporer Saat Klaim Garansi Terjadi',
    caseTitle: 'Apa yang Terjadi pada DTA Ketika Garansi Akhirnya Direalisasikan',
    scenario:
      'Pada tahun 2024, PT Gadget mencatat estimasi beban garansi Rp200.000.000 (belum deductible fiskal) sehingga mengakui DTA Rp44.000.000 (22% × Rp200 jt). Pada tahun 2025, klaim garansi sebesar Rp200.000.000 benar-benar terjadi dan dibayarkan tunai sehingga boleh dikurangkan dalam SPT Tahunan 2025 (koreksi negatif Rp200 juta).',
    questionText:
      'Bagaimanakah dampak realisasi garansi tahun 2025 tersebut terhadap saldo DTA dan Beban Pajak Tangguhan tahun 2025?',
    options: [
      {
        key: 'A',
        text: 'Beda temporer berbalik (reversing), sehingga saldo DTA Rp44.000.000 dipulihkan menjadi Rp0 dan dicatat sebagai Beban Pajak Tangguhan Rp44.000.000 (mengimbangi penghematan Pajak Kini tahun 2025).',
      },
      {
        key: 'B',
        text: 'Saldo DTA bertambah dua kali lipat menjadi Rp88.000.000.',
      },
      {
        key: 'C',
        text: 'DTA berubah menjadi Goodwill di neraca.',
      },
      {
        key: 'D',
        text: 'Tidak ada penyesuaian jurnal pajak tangguhan karena garansi sudah dibayar tunai.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Inilah bukti mengapa disebut "Beda Temporer": Pada 2024 Pajak Kini lebih besar (muncul DTA Rp44 jt). Pada 2025 saat garansi dibayar, Pajak Kini hemat Rp44 jt, dan tabungan DTA Rp44 jt tersebut habis terpakai/berbalik (DTA turun ke Rp0, muncul Beban Pajak Tangguhan Rp44 jt). Total beban pajak (Kini + Tangguhan) tetap sinkron dengan akuntansi!',
    keyTerms: ['DTA', 'Temporary Difference', 'Pajak Tangguhan'],
    requiresCalculator: true,
  },
  {
    id: 's84',
    number: 84,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Menghitung ETR dari Komponen Pajak Kini & Tangguhan',
    caseTitle: 'Menghitung Tarif Pajak Efektif Saat Ada Beban Pajak Tangguhan',
    scenario:
      'PT Lintas Usaha membukukan Laba Sebelum Pajak Komersial Rp2.000.000.000 pada tahun 2025. Beban Pajak Kini sebesar Rp460.000.000 dan Beban Pajak Tangguhan (penambahan DTL) sebesar Rp40.000.000.',
    questionText:
      'Berapakah Beban Pajak Total dan Effective Tax Rate (ETR) PT Lintas Usaha tahun 2025?',
    options: [
      { key: 'A', text: 'Beban Pajak Total Rp500.000.000 dan ETR 25,0%.' },
      { key: 'B', text: 'Beban Pajak Total Rp420.000.000 dan ETR 21,0%.' },
      { key: 'C', text: 'Beban Pajak Total Rp460.000.000 dan ETR 23,0%.' },
      { key: 'D', text: 'Beban Pajak Total Rp440.000.000 dan ETR 22,0%.' },
    ],
    correctKey: 'A',
    explanation:
      'Perhitungan ETR:\n• Beban Pajak Total = Beban Pajak Kini (Rp460 jt) + Beban Pajak Tangguhan (Rp40 jt) = Rp500.000.000.\n(Catatan: jika Pajak Tangguhan berupa Beban, ia menambah total beban pajak; jika berupa Manfaat, ia mengurangi).\n• ETR = Rp500.000.000 / Rp2.000.000.000 = 25,0%.',
    keyTerms: ['ETR', 'Pajak Kini', 'Pajak Tangguhan'],
    requiresCalculator: true,
  },
  {
    id: 's85',
    number: 85,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Jurnal Pajak Saat Pengakuan PPh Kini dan Kredit Pajak',
    caseTitle: 'Menjurnal Utang PPh Badan Setelah Mengompensasikan PPh 25 & PPh 23',
    scenario:
      'Di akhir tahun 2025, PT Cahaya mencatat: Beban PPh Kini = Rp300.000.000; saldo akun Pajak Dibayar di Muka (PPh 25 + PPh 23) = Rp220.000.000. Akuntan ingin menyusun jurnal penutup/pengakuan pajak kini akhir tahun.',
    questionText:
      'Bagaimanakah struktur pencatatan Jurnal Pajak yang tepat pada akhir tahun 2025?',
    options: [
      {
        key: 'A',
        text: 'Mendebit Beban Pajak Kini Rp300.000.000; mengkredit Pajak Dibayar di Muka Rp220.000.000; dan mengkredit Utang PPh Badan (PPh 29) sebesar selisihnya Rp80.000.000.',
      },
      {
        key: 'B',
        text: 'Mendebit Utang PPh Badan Rp300.000.000 dan mengkredit Kas Rp300.000.000.',
      },
      {
        key: 'C',
        text: 'Mendebit Beban Pajak Kini Rp80.000.000 saja dan membiarkan saldo Pajak Dibayar di Muka selamanya di neraca.',
      },
      {
        key: 'D',
        text: 'Mencatat Rp80.000.000 ke akun Goodwill.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Logika Jurnal Pajak Akhir Tahun:\n• Beban PPh tahun ini tetap penuh Rp300 juta (Debit Beban Pajak Kini Rp300 jt).\n• Kita tutup/pakai uang muka pajak yang sudah dikumpulkan sepanjang tahun (Kredit Pajak Dibayar di Muka Rp220 jt).\n• Sisa yang belum dibayar dicatat sebagai kewajiban (Kredit Utang Pajak Kini / PPh 29 Rp80 jt).',
    keyTerms: ['Jurnal Pajak', 'Pajak Kini', 'Kredit Pajak'],
    requiresCalculator: true,
  },
  {
    id: 's86',
    number: 86,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Tarif Pajak yang Berlaku Saat Pembalikan (PSAK 212)',
    caseTitle: 'Mengukur DTA/DTL dengan Tarif Masa Depan Saat Pembalikan',
    scenario:
      'Pada akhir tahun, PT Dinamika menghitung saldo DTL per aset tetap. Seorang staf menanyakan apakah pengukuran pajak tangguhan dilakukan secara agregat kasar tanpa melihat tarif yang diharapkan berlaku saat pembalikan.',
    questionText:
      'Bagaimana ketentuan pengukuran DTL/DTA menurut catatan Kamus UKP C dan PSAK 212?',
    options: [
      {
        key: 'A',
        text: 'Analisis dilakukan per aset/liabilitas dan diukur menggunakan tarif pajak yang diharapkan berlaku pada saat aset direalisasikan atau liabilitas diselesaikan (saat pembalikan).',
      },
      {
        key: 'B',
        text: 'Selalu diukur dengan tarif 10% meskipun tarif PPh Badan berlaku 22%.',
      },
      {
        key: 'C',
        text: 'Diukur menggunakan tarif PPN 11% agar seragam dengan DPP.',
      },
      {
        key: 'D',
        text: 'Tidak perlu diukur jika perusahaan sudah membayar angsuran PPh 25.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada DTL di Kamus UKP C: "Analisis dilakukan per aset/liabilitas dan tarif pajak yang diharapkan berlaku saat pembalikan." Prinsip ini memastikan nilai pajak tangguhan mencerminkan kewajiban/manfaat pajak masa depan secara akurat.',
    keyTerms: ['DTL', 'DTA', 'PSAK 212'],
  },
  {
    id: 's87',
    number: 87,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Menghitung Goodwill dalam Akuisisi Bisnis',
    caseTitle: 'Menentukan Nilai Goodwill Komersial Saat Akuisisi',
    scenario:
      'PT Induk membeli 100% bisnis PT Target dengan membayar imbalan kas sebesar Rp25.000.000.000. Setelah dilakukan penilaian wajar (fair value), total nilai wajar aset teridentifikasi PT Target adalah Rp28.000.000.000 dan total nilai wajar liabilitas yang diambil alih adalah Rp7.000.000.000 (sehingga nilai wajar aset neto = Rp21.000.000.000).',
    questionText:
      'Berapakah Goodwill akuntansi yang timbul dari kombinasi bisnis tersebut?',
    options: [
      {
        key: 'A',
        text: 'Rp4.000.000.000 (Imbalan Rp25 miliar dikurangi nilai wajar aset neto Rp21 miliar), dengan catatan perlakuan fiskal goodwill tetap harus mengacu ketentuan pajak.',
      },
      { key: 'B', text: 'Rp3.000.000.000 (Rp28 miliar dikurangi Rp25 miliar).' },
      { key: 'C', text: 'Rp18.000.000.000 (Rp25 miliar dikurangi Rp7 miliar).' },
      { key: 'D', text: 'Rp0 karena tidak boleh ada selisih dalam akuisisi.' },
    ],
    correctKey: 'A',
    explanation:
      'Rumus Goodwill Komersial = Imbalan yang Dialihkan - Nilai Wajar Aset Neto Teridentifikasi.\n• Nilai wajar aset neto = Rp28 M - Rp7 M = Rp21 M.\n• Goodwill = Rp25 M - Rp21 M = Rp4.000.000.000.\nIngat catatan Kamus UKP C: Perlakuan akuntansi dan fiskal goodwill tidak selalu sama.',
    keyTerms: ['Goodwill', 'Akuisisi'],
    requiresCalculator: true,
  },
  {
    id: 's88',
    number: 88,
    pool: 'study',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Rekonsiliasi Fiskal Bukan Sekadar Menyalin Laba Rugi',
    caseTitle: 'Syarat Dasar Setiap Koreksi pada Kertas Kerja Rekonsiliasi Fiskal',
    scenario:
      'Tim audit internal menemukan bahwa kertas kerja rekonsiliasi fiskal PT Cepat Saji mencantumkan koreksi negatif Rp250.000.000 dengan keterangan samar "penyesuaian lain-lain" tanpa dasar hukum atau rincian akun.',
    questionText:
      'Mengapa praktik tersebut tidak dapat diterima dalam penyusunan Rekonsiliasi Fiskal?',
    options: [
      {
        key: 'A',
        text: 'Karena rekonsiliasi fiskal bukan sekadar menyalin laba rugi atau menebak angka; setiap koreksi positif maupun negatif harus memiliki dasar ketentuan pajak dan rincian transaksi yang jelas.',
      },
      {
        key: 'B',
        text: 'Karena koreksi negatif tidak pernah diperbolehkan dalam rekonsiliasi fiskal.',
      },
      {
        key: 'C',
        text: 'Karena kertas kerja rekonsiliasi hanya dibuat oleh kantor pajak, bukan wajib pajak.',
      },
      {
        key: 'D',
        text: 'Karena semua penyesuaian harus dicatat sebagai Goodwill.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan penting pada Rekonsiliasi Fiskal di Kamus UKP C: "Rekonsiliasi fiskal bukan sekadar menyalin laba rugi; setiap koreksi harus punya dasar." Tanpa dasar hukum dan bukti transaksi, koreksi negatif berisiko dikoreksi kembali saat pemeriksaan.',
    keyTerms: ['Rekonsiliasi Fiskal', 'Koreksi Fiskal'],
  },

  // ======================== 5. ADMINISTRASI & ISTILAH TERTUKAR (+6 SOAL -> TOTAL 10) ========================
  {
    id: 's89',
    number: 89,
    pool: 'study',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Status Pemadanan NIK-NPWP bagi Orang Pribadi',
    caseTitle: 'Karyawan Baru Belum Memadankan NIK dalam Sistem DJP',
    scenario:
      'Tuan Budi baru lulus kuliah dan langsung diterima bekerja di PT Karya Maju. Ia menyerahkan KTP (NIK) ke bagian HRD. Namun ketika dicek di sistem administrasi perpajakan, status integrasi NIK Tuan Budi belum tervalidasi/terpadankan sebagai NPWP.',
    questionText:
      'Langkah administratif apa yang perlu diperhatikan terkait penggunaan NIK sebagai NPWP menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Perlu validasi status pemadanan dan format identitas sesuai sistem DJP (Coretax) agar NIK dapat berfungsi penuh sebagai NPWP orang pribadi dalam pelaporan dan pemotongan pajak.',
      },
      {
        key: 'B',
        text: 'Tuan Budi harus mendaftarkan NITKU pribadi karena tidak punya kartu NPWP lama.',
      },
      {
        key: 'C',
        text: 'NIK otomatis berlaku sebagai NPWP badan bagi perusahaan tempatnya bekerja.',
      },
      {
        key: 'D',
        text: 'Karyawan tidak perlu identitas pajak apa pun jika sudah punya rekening bank.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai catatan pada NIK di Kamus UKP C: Meskipun NIK digunakan sebagai NPWP bagi orang pribadi sesuai ketentuan integrasi, wajib dilakukan validasi status pemadanan dan format identitas sesuai sistem DJP.',
    keyTerms: ['NIK', 'NPWP', 'Coretax DJP'],
  },
  {
    id: 's90',
    number: 90,
    pool: 'study',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Kontras PPh Final vs PPh Nonfinal',
    caseTitle: 'Mengapa Bukti Potong PPh Final Tidak Mengurangi PPh Badan Terutang',
    scenario:
      'PT Konstruksi Baru memiliki dua proyek: Proyek A dikenai PPh Final Pasal 4(2) dengan potongan Rp60 juta; Proyek B dikenai PPh Pasal 23 nonfinal dengan potongan Rp25 juta. Di akhir tahun, staf akuntansi mengklaim total kredit pajak sebesar Rp85 juta.',
    questionText:
      'Bagaimana seharusnya memisahkan dampak PPh Final dan PPh Nonfinal tersebut?',
    options: [
      {
        key: 'A',
        text: 'PPh Nonfinal (Rp25 juta) dapat menjadi Kredit Pajak terhadap PPh Badan Terutang, sedangkan PPh Final (Rp60 juta) diselesaikan secara final dan tidak dikreditkan terhadap PPh nonfinal.',
      },
      {
        key: 'B',
        text: 'PPh Final (Rp60 juta) yang bisa dikreditkan, sedangkan PPh Nonfinal tidak.',
      },
      {
        key: 'C',
        text: 'Keduanya digabung menjadi Rp85 juta sebagai pengurang angsuran PPh 25.',
      },
      {
        key: 'D',
        text: 'Keduanya dicatat sebagai DTL dalam PSAK 212.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Bagian 6 (PPh Final vs Nonfinal) Kamus UKP C: PPh Final diselesaikan dengan mekanisme final sesuai ketentuan dan umumnya tidak dikreditkan terhadap PPh nonfinal. Hanya PPh nonfinal (seperti PPh 23) yang dapat menjadi kredit pajak.',
    keyTerms: ['PPh Pasal 4 ayat (2)', 'PPh Pasal 23', 'Kredit Pajak'],
  },
  {
    id: 's91',
    number: 91,
    pool: 'study',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Kontras WHT vs PPh 23',
    caseTitle: 'Memahami Hubungan Konsep Umum dan Jenis Pasal Spesifik',
    scenario:
      'Dalam diskusi tim pajak, seseorang berkata: "Semua transaksi pemotongan di Indonesia namanya PPh 23, bukan WHT." Rekan lainnya berkata: "WHT itu konsep umumnya, PPh 23 hanya salah satu jenisnya."',
    questionText:
      'Pendapat siapakah yang tepat menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Pendapat kedua yang tepat: WHT (Withholding Tax) adalah konsep umum pemotongan pajak di sumber, dan PPh 23 adalah salah satu jenis pajak di Indonesia yang menggunakan mekanisme tersebut (selain PPh 21, 26, dan 4(2)).',
      },
      {
        key: 'B',
        text: 'Pendapat pertama yang tepat: di Indonesia hanya ada PPh 23 dan tidak mengenal konsep WHT.',
      },
      {
        key: 'C',
        text: 'WHT adalah singkatan dari Wajib Hitung Tahunan.',
      },
      {
        key: 'D',
        text: 'PPh 23 hanya berlaku untuk pembayaran kepada SPLN di luar negeri.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bagian 6 Kamus UKP C (WHT vs PPh 23): WHT adalah konsep umum pemotongan pajak di sumber, sedangkan PPh 23 adalah salah satu jenis pajak yang dipotong dengan mekanisme tersebut.',
    keyTerms: ['WHT', 'PPh Pasal 23'],
  },
  {
    id: 's92',
    number: 92,
    pool: 'study',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Kontras MAP vs APA',
    caseTitle: 'Membedakan Penyelesaian Sengketa Masa Lalu vs Kesepakatan Masa Depan',
    scenario:
      'Direktur Pajak ingin membedakan kapan perusahaan mengajukan MAP dan kapan mengajukan APA.',
    questionText:
      'Manakah ringkasan paling tepat untuk membedakan MAP vs APA?',
    options: [
      {
        key: 'A',
        text: 'MAP menyelesaikan persoalan penerapan P3B yang menimbulkan pemajakan tidak sesuai perjanjian (remedial/sengketa), sedangkan APA menyepakati terlebih dahulu metode/kriteria harga transfer (preventif/kepastian).',
      },
      {
        key: 'B',
        text: 'MAP menyepakati tarif sewa bangunan, sedangkan APA mengurus NPWP cabang.',
      },
      {
        key: 'C',
        text: 'APA hanya diajukan setelah kalah di pengadilan pajak.',
      },
      {
        key: 'D',
        text: 'MAP dan APA sama-sama berarti pelaporan SPT elektronik.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bagian 6 Kamus UKP C: MAP menyelesaikan persoalan penerapan P3B yang menimbulkan pemajakan tidak sesuai perjanjian; APA menyepakati terlebih dahulu metode/kriteria harga transfer.',
    keyTerms: ['MAP', 'APA / BAPA'],
  },
  {
    id: 's93',
    number: 93,
    pool: 'study',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Kredit Pajak vs Biaya Pajak',
    caseTitle: 'Mengapa Kredit Pajak Tidak Boleh Dicatat Sebagai Biaya Pengurang Laba',
    scenario:
      'Saat menghitung PPh Badan, seorang pemilik toko meminta akuntannya memasukkan potongan PPh Pasal 23 sebesar Rp15.000.000 sebagai biaya operasional (Deductible Expense) sekaligus sebagai Kredit Pajak agar mendapat pengurangan ganda.',
    questionText:
      'Mengapa Kredit Pajak harus dibedakan tegas dari Biaya Pajak dalam laporan maupun SPT?',
    options: [
      {
        key: 'A',
        text: 'Karena Kredit Pajak adalah uang muka pajak yang mengurangi langsung PPh Terutang di bawah garis laba, bukan biaya pengurang penghasilan bruto (dan PPh sendiri pada prinsipnya adalah Non-Deductible Expense).',
      },
      {
        key: 'B',
        text: 'Karena Kredit Pajak harus dibiayakan dulu agar muncul DTL.',
      },
      {
        key: 'C',
        text: 'Karena Kredit Pajak hanya berlaku untuk PPh Final.',
      },
      {
        key: 'D',
        text: 'Karena PPh 23 tidak perlu dilaporkan dalam SPT Tahunan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada Kredit Pajak di halaman 21 Kamus UKP C: "Bedakan kredit pajak dari biaya pajak dan pajak final." Kredit pajak mengurangi PPh Terutang (sebagai pembayaran di muka), bukan mengurangi laba usaha seperti biaya operasional.',
    keyTerms: ['Kredit Pajak', 'Non-Deductible Expense', 'PPh Terutang'],
  },
  {
    id: 's94',
    number: 94,
    pool: 'study',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'BPN & NTPN sebagai Pasangan Bukti Pembayaran',
    caseTitle: 'Memastikan Data Setoran Pajak Sudah Masuk Kas Negara',
    scenario:
      'Kasir perusahaan menyetor PPh Pasal 25 melalui internet banking, lalu menyimpan screenshot layar konfirmasi perintah transfer biasa tanpa mengunduh Bukti Penerimaan Negara (BPN) dan tidak mengecek keberadaan nomor NTPN.',
    questionText:
      'Mengapa BPN dan NTPN wajib dipastikan dan diarsipkan setelah pembayaran pajak?',
    options: [
      {
        key: 'A',
        text: 'Karena NTPN (Nomor Transaksi Penerimaan Negara) dan BPN merupakan bukti validasi resmi bahwa dana setoran pajak benar-benar telah masuk dan tercatat di kas negara.',
      },
      {
        key: 'B',
        text: 'Karena NTPN adalah kode login akun Coretax DJP.',
      },
      {
        key: 'C',
        text: 'Karena tanpa BPN, tarif PPh Badan naik menjadi 30%.',
      },
      {
        key: 'D',
        text: 'Karena NTPN menggantikan kewajiban menyusun laporan keuangan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Bab 5 Kamus UKP C: NTPN adalah nomor referensi validasi pembayaran pajak yang telah masuk ke kas negara, dan BPN adalah dokumen bukti penerimaan negara yang tervalidasi. Pastikan data pembayaran dan NTPN sesuai.',
    keyTerms: ['NTPN', 'BPN'],
  },

  // ======================== 6. SINGKATAN & ISTILAH UKP C (+6 SOAL -> TOTAL 18) ========================
  {
    id: 's95',
    number: 95,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Istilah Inggris Koreksi Positif & Negatif',
    caseTitle: 'Padanan Bahasa Inggris untuk Penyesuaian Fiskal',
    scenario:
      'Pada bagian awal Bab 1 Kamus UKP C, Koreksi Fiskal Positif dan Koreksi Fiskal Negatif memiliki padanan istilah bahasa Inggris resmi.',
    questionText:
      'Apakah arti dan padanan bahasa Inggris yang tepat untuk Koreksi Fiskal Positif dan Negatif?',
    options: [
      {
        key: 'A',
        text: 'Koreksi Fiskal Positif = Positive Fiscal Adjustment (menambah laba fiskal / mengurangi rugi fiskal); Koreksi Fiskal Negatif = Negative Fiscal Adjustment (mengurangi laba fiskal / menambah rugi fiskal).',
      },
      {
        key: 'B',
        text: 'Koreksi Fiskal Positif berarti perusahaan pasti untung; Koreksi Fiskal Negatif berarti perusahaan pasti rugi.',
      },
      {
        key: 'C',
        text: 'Koreksi Fiskal Positif = Tax Credit; Koreksi Fiskal Negatif = Tax Payable.',
      },
      {
        key: 'D',
        text: 'Koreksi Fiskal Positif = Deferred Tax Asset; Koreksi Fiskal Negatif = Deferred Tax Liability.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Jangan bingung dengan kata "Positif" dan "Negatif": Positif artinya MENAMBAH laba fiskal (misal karena ada biaya yang dicoret/tidak boleh dikurangkan), sedangkan Negatif artinya MENGURANGI laba fiskal (misal karena penghasilan final dikeluarkan dari laba komersial).',
    keyTerms: ['Koreksi Fiskal Positif', 'Koreksi Fiskal Negatif'],
  },
  {
    id: 's96',
    number: 96,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Padanan Inggris Penyusutan & Amortisasi Fiskal',
    caseTitle: 'Membedakan Depreciation vs Amortization Secara Fiskal',
    scenario:
      'Dalam soal Akuntansi Perpajakan dan PPh Badan, aset tetap berwujud (seperti mesin) dibedakan dari aset tak berwujud (seperti lisensi atau hak paten).',
    questionText:
      'Apakah istilah yang tepat untuk pembebanan bertahap masing-masing jenis aset tersebut?',
    options: [
      {
        key: 'A',
        text: 'Aset berwujud menggunakan Penyusutan Fiskal (Fiscal Depreciation); aset tak berwujud menggunakan Amortisasi Fiskal (Fiscal Amortization).',
      },
      {
        key: 'B',
        text: 'Aset berwujud menggunakan Fiscal Amortization; aset tak berwujud menggunakan Fiscal Depreciation.',
      },
      {
        key: 'C',
        text: 'Keduanya disebut Goodwill.',
      },
      {
        key: 'D',
        text: 'Keduanya disebut Thin Capitalization.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Penyusutan Fiskal (Fiscal Depreciation) mengalokasikan harga perolehan harta berwujud (> 1 tahun), sedangkan Amortisasi Fiskal (Fiscal Amortization) membebankan secara bertahap pengeluaran untuk memperoleh harta tak berwujud atau hak tertentu.',
    keyTerms: ['Penyusutan Fiskal', 'Amortisasi Fiskal'],
  },
  {
    id: 's97',
    number: 97,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Pengertian Istilah Deductible vs Non-Deductible Expense',
    caseTitle: 'Mengartikan Istilah Biaya Fiskal yang Paling Sering Muncul di UKP',
    scenario:
      'Setiap soal rekonsiliasi fiskal UKP C hampir selalu menyebut istilah "Deductible Expense" dan "Non-Deductible Expense".',
    questionText:
      'Apakah arti sederhana dari kedua istilah tersebut bagi pemula?',
    options: [
      {
        key: 'A',
        text: 'Deductible Expense = biaya yang BOLEH dikurangkan untuk menghitung pajak (biaya usaha 3M yang sah); Non-Deductible Expense = pengeluaran yang TIDAK BOLEH menjadi pengurang penghasilan bruto menurut UU PPh.',
      },
      {
        key: 'B',
        text: 'Deductible Expense = biaya yang pasti dikoreksi positif; Non-Deductible Expense = biaya yang dikoreksi negatif.',
      },
      {
        key: 'C',
        text: 'Deductible Expense = pendapatan sewa final; Non-Deductible Expense = kredit pajak.',
      },
      {
        key: 'D',
        text: 'Deductible Expense = biaya tanpa bukti; Non-Deductible Expense = gaji karyawan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Ingat dengan mudah: "Deduct" = kurangkan! Jadi Deductible = boleh dikurangkan dari penghasilan bruto (tidak perlu dikoreksi positif). Non-Deductible = tidak boleh dikurangkan (jika sudah dicatat sebagai biaya di akuntansi, wajib dikoreksi positif).',
    keyTerms: ['Deductible Expense', 'Non-Deductible Expense'],
  },
  {
    id: 's98',
    number: 98,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Arti Istilah Treaty Shopping & Hubungan Istimewa',
    caseTitle: 'Padanan Istilah Penyalahgunaan P3B dan Pihak Berelasi',
    scenario:
      'Pada Bab 1 dan Bab 2 Kamus UKP C terdapat istilah "Related-Party Relationship" dan "Treaty Shopping".',
    questionText:
      'Apakah arti tepat dari kedua istilah tersebut?',
    options: [
      {
        key: 'A',
        text: 'Related-Party Relationship = Hubungan Istimewa antar pihak yang terhubung secara kepemilikan/pengendalian/keluarga; Treaty Shopping = Penyalahgunaan pemanfaatan P3B melalui struktur/entitas perantara di negara tertentu.',
      },
      {
        key: 'B',
        text: 'Related-Party Relationship = Akuisisi aset; Treaty Shopping = Pembelian barang bebas PPN.',
      },
      {
        key: 'C',
        text: 'Treaty Shopping = Hak memilih tarif pajak paling tinggi secara sukarela.',
      },
      {
        key: 'D',
        text: 'Related-Party Relationship = Hubungan antara pemotong pajak dan bank persepsi.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Related-Party Relationship adalah Hubungan Istimewa (yang transaksinya harus diuji kewajarannya), sedangkan Treaty Shopping adalah penyalahgunaan pemanfaatan P3B melalui negara perantara untuk menikmati tarif/fasilitas yang bukan haknya.',
    keyTerms: ['Hubungan Istimewa', 'Treaty Shopping'],
  },
  {
    id: 's99',
    number: 99,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Arti dan Fungsi Tie-Breaker Rule',
    caseTitle: 'Memahami Istilah Penentu Domisili Saat Terjadi Dual Residence',
    scenario:
      'Seorang pemula pajak internasional membaca istilah "Tie-Breaker Rule" di dalam naskah P3B.',
    questionText:
      'Apakah kepanjangan/arti Indonesia dan fungsi dari Tie-Breaker Rule?',
    options: [
      {
        key: 'A',
        text: 'Aturan Penentu Domisili dalam P3B yang berfungsi menentukan satu negara domisili ketika seseorang dianggap sebagai penduduk pajak di dua negara sekaligus (dual residence).',
      },
      {
        key: 'B',
        text: 'Aturan pembagian rata omzet grup multinasional dalam CbCR.',
      },
      {
        key: 'C',
        text: 'Aturan penentuan kurs tengah BI untuk pembayaran PPh Pasal 22 Impor.',
      },
      {
        key: 'D',
        text: 'Aturan pembubaran badan usaha dalam proses likuidasi.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sama seperti "tie-breaker" dalam pertandingan olahraga saat skor seri, Tie-Breaker Rule (Aturan Penentu Domisili) memecahkan kondisi "seri/ganda" ketika seseorang memenuhi syarat penduduk pajak di dua negara sekaligus agar jelas negara mana yang bertindak sebagai negara domisili dalam P3B.',
    keyTerms: ['Tie-Breaker Rule', 'Tax Residence', 'P3B'],
  },
  {
    id: 's100',
    number: 100,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Empat Mata Ujian Resmi dalam Peta Belajar UKP C',
    caseTitle: 'Memetakan Cakupan Mata Ujian Sertifikasi Konsultan Pajak Tingkat C',
    scenario:
      'Sesuai Bagian 7 & 8 (Peta Belajar & Rujukan Pengumuman USKP) dalam Kamus UKP C, seorang calon peserta ujian perlu mengetahui mata ujian inti Tingkat C.',
    questionText:
      'Empat mata ujian inti manakah yang menjadi cakupan utama UKP Tingkat C dalam panduan tersebut?',
    options: [
      {
        key: 'A',
        text: 'PPh Badan & SPT PPh Badan, Pajak Internasional, PPh Potong/Pungut, serta Akuntansi Perpajakan.',
      },
      {
        key: 'B',
        text: 'Hanya PBB Pedesaan, Bea Meterai, Pajak Daerah, dan Retribusi Parkir.',
      },
      {
        key: 'C',
        text: 'Hanya Hukum Pidana Umum, Kepailitan, dan Bea Keluar.',
      },
      {
        key: 'D',
        text: 'Hanya Akuntansi Sektor Publik dan Audit Sistem Informasi.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai halaman 1, 2, dan 23 Kamus Istilah UKP C (merujuk pengumuman & FAQ USKP Panitia Penyelenggara Sertifikasi Konsultan Pajak): 4 fokus mata ujian Tingkat C adalah PPh Badan & SPT PPh Badan, Pajak Internasional, PPh Potong/Pungut, serta Akuntansi Perpajakan (ditambah pemahaman istilah administrasi pendukung).',
    keyTerms: ['SPT Tahunan PPh Badan', 'P3B', 'WHT', 'PSAK 212'],
  },
];
