import { Question } from '../types';

export const EXAM_SINGKATAN_PART3: Question[] = [
  {
    id: 'e101',
    number: 101,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'SPDN vs PKP (Status Subjek vs PPN)',
    caseTitle: 'Analisis Status Perpajakan Perusahaan Baru yang Belum PKP',
    scenario:
      'PT Baru Berdiri didirikan secara sah di Surabaya dengan omzet tahun pertama Rp600 juta dan belum dikukuhkan sebagai PKP.',
    questionText:
      'Dalam konteks PPh Badan (SPDN vs PKP), bagaimana status perpajakan PT tersebut menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Sudah berstatus SPDN (Subjek Pajak Dalam Negeri) karena didirikan di Indonesia sehingga wajib memenuhi kewajiban PPh Badan dan SPT Tahunan, meskipun belum berstatus PKP untuk PPN',
      },
      {
        key: 'B',
        text: 'Belum menjadi SPDN selama omzetnya masih di bawah ambang batas pengukuhan PKP Rp4,8 miliar',
      },
      {
        key: 'C',
        text: 'Otomatis berstatus SPLN sampai perusahaan mengajukan permohonan menjadi PKP PPN',
      },
      {
        key: 'D',
        text: 'Bebas dari kewajiban SPT Tahunan PPh Badan karena status SPDN identik dengan PKP PPN',
      },
    ],
    correctKey: 'A',
    explanation:
      'Badan yang didirikan atau bertempat kedudukan di Indonesia otomatis merupakan SPDN (Subjek Pajak Dalam Negeri) dengan kewajiban PPh dan SPT Tahunan PPh Badan. Status subjek pajak PPh berbeda dari status PKP (Pengusaha Kena Pajak) untuk kewajiban PPN.',
    keyTerms: ['SPDN', 'PKP (PPh)'],
  },
  {
    id: 'e102',
    number: 102,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'SPLN — Analisis Sumber Penghasilan dan Syarat P3B',
    caseTitle: 'Pembayaran Imbalan ke Perusahaan Luar Negeri Tanpa Kehadiran Fisik',
    scenario:
      'PT Karya membayar imbalan hak paten kepada korporasi di luar negeri yang tidak memiliki kantor cabang ataupun proyek di Indonesia.',
    questionText:
      'Langkah analisis manakah yang tepat sesuai konsep SPLN dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Penerima dikategorikan sebagai SPLN non-BUT; pemajakan dianalisis dari sumber penghasilan, pemotongan PPh Pasal 26, serta syarat administratif dan substantif P3B sebelum menerapkan tarif perjanjian',
      },
      {
        key: 'B',
        text: 'Penerima otomatis dianggap BUT sehingga PT Karya wajib membuatkan SPT Tahunan PPh Badan atas nama perusahaan asing tersebut',
      },
      {
        key: 'C',
        text: 'PT Karya cukup memotong PPh Pasal 23 tarif 2% lalu menyamakan perlakuannya dengan penyedia jasa dalam negeri',
      },
      {
        key: 'D',
        text: 'Karena penerima berstatus SPLN, tarif terendah dalam P3B langsung diterapkan tanpa perlu memeriksa CoR/SKD',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pihak luar negeri tanpa BUT yang memperoleh penghasilan bersumber dari Indonesia berstatus SPLN non-BUT dan menjadi objek PPh Pasal 26. Tarif P3B tidak boleh diterapkan secara otomatis sebelum syarat administratif (SKD/CoR) dan substantif (BO/anti-treaty abuse) diverifikasi.',
    keyTerms: ['SPLN', 'PPh Pasal 26', 'CoR / SKD'],
  },
  {
    id: 'e103',
    number: 103,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'BUT & PE — Sumber Hukum Analisis',
    caseTitle: 'Menentukan Kehadiran Usaha Perusahaan Konstruksi Asing di Indonesia',
    scenario:
      'Kontraktor teknik asing mengerjakan instalasi pabrik di Jawa Barat selama 7 bulan. Konsultan pajak diminta menentukan apakah timbul BUT/PE.',
    questionText:
      'Prinsip analisis hukum apakah yang wajib diterapkan terhadap istilah BUT/PE tersebut?',
    options: [
      {
        key: 'A',
        text: 'Definisi BUT dalam undang-undang domestik dan definisi Permanent Establishment (PE) dalam P3B negara terkait harus dibaca dan diuji bersama',
      },
      {
        key: 'B',
        text: 'Hanya menggunakan aturan domestik dan mengabaikan batas waktu proyek (time test) yang disepakati dalam P3B',
      },
      {
        key: 'C',
        text: 'Hanya memeriksa apakah kontraktor asing sudah memiliki akta pendirian PT Penanaman Modal Asing di Indonesia',
      },
      {
        key: 'D',
        text: 'Menghitung apakah proyek tersebut dikenai PPN impor barang modal melalui DJBC',
      },
    ],
    correctKey: 'A',
    explanation:
      'Dalam Kamus UKP C, BUT (Permanent Establishment / PE) menjadi dasar pemajakan atas laba usaha pihak luar negeri yang memiliki kehadiran usaha tertentu (kantor, proyek, agen). Definisi domestik dan definisi dalam P3B terkait wajib dibaca bersama.',
    keyTerms: ['BUT', 'P3B / DTA'],
  },
  {
    id: 'e104',
    number: 104,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Konsep Penghasilan dalam PPh',
    caseTitle: 'Menilai Jenis Penerimaan Sebagai Objek Reguler, Non-Objek, atau Final',
    scenario:
      'Dalam satu tahun buku, PT Bahari menerima: (1) pendapatan jasa logistik, (2) dividen yang dikecualikan dari objek PPh, dan (3) pendapatan sewa gudang.',
    questionText:
      'Berdasarkan konsep dasar istilah PPh di Kamus UKP C, pernyataan mana yang tepat mengenai perlakuan ketiga penerimaan tersebut?',
    options: [
      {
        key: 'A',
        text: 'Tidak semua kas masuk dikenai tarif PPh Badan umum; setiap penerimaan harus diklasifikasikan apakah merupakan objek PPh reguler, bukan objek pajak, atau dikenai PPh Final sesuai ketentuan khusus',
      },
      {
        key: 'B',
        text: 'Ketiganya wajib digabungkan sebagai Penghasilan Kena Pajak reguler lalu dikalikan tarif 22%',
      },
      {
        key: 'C',
        text: 'Hanya pendapatan jasa logistik yang dicatat dalam pembukuan komersial, sedangkan penerimaan final tidak dicatat di laporan keuangan',
      },
      {
        key: 'D',
        text: 'Dividen non-objek pajak dan sewa gudang final harus dikoreksi fiskal positif saat menyusun SPT Badan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Meskipun PPh memajaki tambahan kemampuan ekonomis, perlakuan pajaknya bergantung pada jenis penghasilan dan ketentuan khususnya—apakah masuk objek PPh reguler (jasa), bukan objek pajak (dividen pengecualian tertentu), atau dikenai PPh Final (sewa tanah/bangunan).',
    keyTerms: ['PPh', 'Koreksi Fiskal Negatif'],
  },
  {
    id: 'e105',
    number: 105,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Rekonsiliasi Sebelum Penyampaian SPT Tahunan PPh Badan',
    caseTitle: 'Verifikasi Konsistensi Angka Sebelum Lapor SPT Badan',
    scenario:
      'Sebuah perusahaan hendak mengirimkan SPT Tahunan PPh Badan lewat sistem DJP, namun total kredit pajak PPh 23 di SPT berbeda dengan rekap Bupot yang dimiliki.',
    questionText:
      'Mengacu pada definisi SPT Tahunan PPh Badan di Kamus UKP C, tindakan apa yang seharusnya dilakukan terlebih dahulu?',
    options: [
      {
        key: 'A',
        text: 'Merekonsiliasi angka laba fiskal, kredit pajak, PPh terutang, dan angsuran PPh 25 agar SPT konsisten dengan laporan keuangan dan bukti potong/pungut yang sah',
      },
      {
        key: 'B',
        text: 'Tetap mengirim SPT dengan angka perkiraan sementara karena Bupot tidak perlu cocok dengan SPT',
      },
      {
        key: 'C',
        text: 'Mengubah angka laba kotor di laporan keuangan komersial agar selisih kredit pajak tertutupi',
      },
      {
        key: 'D',
        text: 'Memasukkan selisih Bupot yang hilang sebagai beban biaya non-deductible di SPT Masa PPN',
      },
    ],
    correctKey: 'A',
    explanation:
      'SPT Tahunan PPh Badan melaporkan penghitungan dan pembayaran pajak selama satu tahun pajak. Sebelum disampaikan, laba fiskal, kredit pajak, PPh terutang, dan angsuran PPh 25 wajib direkonsiliasi serta konsisten dengan laporan keuangan dan Bupot/bukti pungut.',
    keyTerms: ['SPT Tahunan PPh Badan', 'Bupot & Bukti Pungut'],
  },
  {
    id: 'e106',
    number: 106,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Tahapan Menghasilkan PKP (Taxable Income)',
    caseTitle: 'Urutan Pembentukan Dasar Penerapan Tarif PPh Badan',
    scenario:
      'Pada kasus penghitungan PPh Badan diketahui angka laba komersial, daftar koreksi fiskal positif/negatif, dan sisa kompensasi rugi fiskal tahun sebelumnya.',
    questionText:
      'Urutan proses yang tepat untuk menghasilkan PKP (Penghasilan Kena Pajak) adalah:',
    options: [
      {
        key: 'A',
        text: 'Laba/rugi komersial disesuaikan melalui koreksi fiskal menghasilkan penghasilan neto fiskal, lalu dikurangi kompensasi rugi fiskal yang masih berlaku untuk menghasilkan PKP',
      },
      {
        key: 'B',
        text: 'Laba komersial langsung dikalikan tarif 22% baru kemudian dikurangi kompensasi rugi fiskal dan kredit pajak',
      },
      {
        key: 'C',
        text: 'Penjualan bruto dikurangi kredit pajak PPh 23 dan angsuran PPh 25 untuk memperoleh PKP',
      },
      {
        key: 'D',
        text: 'Penghasilan neto fiskal dikurangi total beban PPh Final lalu dikalikan rasio DER',
      },
    ],
    correctKey: 'A',
    explanation:
      'Dalam Kamus UKP C, PKP (Penghasilan Kena Pajak / Taxable Income) terbentuk setelah laba komersial disesuaikan dengan koreksi fiskal menjadi penghasilan neto fiskal dan dikurangi kompensasi kerugian fiskal yang diperkenankan.',
    keyTerms: ['PKP (PPh)', 'Koreksi Fiskal', 'Kompensasi Kerugian Fiskal'],
  },
  {
    id: 'e107',
    number: 107,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Fiscal Adjustment — Arah Koreksi Positif dan Negatif',
    caseTitle: 'Mengidentifikasi Pengaruh Koreksi Terhadap Laba Fiskal',
    scenario:
      'Dalam kertas kerja rekonsiliasi fiskal PT Sinar terdapat penyesuaian pada beberapa pos pendapatan dan beban yang berbeda perlakuan dengan SAK.',
    questionText:
      'Pernyataan manakah yang benar mengenai arah dampak Koreksi Fiskal (Fiscal Adjustment)?',
    options: [
      {
        key: 'A',
        text: 'Koreksi fiskal positif menambah laba fiskal (atau mengurangi rugi fiskal), sedangkan koreksi fiskal negatif mengurangi laba fiskal (atau menambah rugi fiskal)',
      },
      {
        key: 'B',
        text: 'Koreksi fiskal positif selalu mengurangi laba fiskal agar pajak lebih hemat, sedangkan koreksi negatif menambah laba fiskal',
      },
      {
        key: 'C',
        text: 'Koreksi fiskal positif hanya berlaku bagi pendapatan, sedangkan koreksi negatif hanya berlaku bagi biaya',
      },
      {
        key: 'D',
        text: 'Koreksi fiskal mengubah angka laba komersial yang sudah diaudit di laporan keuangan publikasi',
      },
    ],
    correctKey: 'A',
    explanation:
      'Koreksi Fiskal tidak mengubah pembukuan komersial, melainkan menyesuaikan laba/rugi komersial ke laba/rugi fiskal: koreksi positif menambah laba fiskal (mengurangi rugi fiskal), sedangkan koreksi negatif mengurangi laba fiskal (menambah rugi fiskal).',
    keyTerms: ['Koreksi Fiskal', 'Koreksi Fiskal Positif', 'Koreksi Fiskal Negatif'],
  },
  {
    id: 'e108',
    number: 108,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Positive Fiscal Adjustment — Contoh Kasus',
    caseTitle: 'Menentukan Pos yang Memicu Koreksi Fiskal Positif',
    scenario:
      'Staf pajak memeriksa empat pos di laporan laba rugi komersial PT Raya: (1) gaji karyawan, (2) sanksi administrasi denda pajak, (3) penghasilan bunga deposito final, (4) sewa gudang untuk usaha.',
    questionText:
      'Pos manakah yang memerlukan Koreksi Fiskal Positif (Positive Fiscal Adjustment) dalam penghitungan PKP?',
    options: [
      {
        key: 'A',
        text: 'Sanksi administrasi denda pajak, karena merupakan beban komersial yang non-deductible secara fiskal',
      },
      {
        key: 'B',
        text: 'Penghasilan bunga deposito yang telah dikenai PPh Final, karena harus dikeluarkan dari laba kena pajak reguler',
      },
      {
        key: 'C',
        text: 'Gaji karyawan tetap yang berkaitan langsung dengan kegiatan usaha dan memiliki daftar gaji lengkap',
      },
      {
        key: 'D',
        text: 'Beban sewa gudang operasional yang dibayarkan kepada pihak ketiga dengan bukti kontrak sah',
      },
    ],
    correctKey: 'A',
    explanation:
      'Denda pajak yang dibebankan sebagai biaya komersial tidak dapat dikurangkan secara fiskal (non-deductible), sehingga wajib dilakukan Koreksi Fiskal Positif untuk menambah laba fiskal. Sebaliknya, bunga deposito final memicu koreksi fiskal negatif.',
    keyTerms: ['Koreksi Fiskal Positif', 'Non-Deductible Expense'],
  },
  {
    id: 'e109',
    number: 109,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Negative Fiscal Adjustment — Miskonsepsi Pemula',
    caseTitle: 'Koreksi Fiskal Negatif dan Status Lebih/Kurang Bayar SPT',
    scenario:
      'Setelah mengeluarkan penghasilan sewa bangunan PPh Final melalui koreksi fiskal negatif Rp400 juta, laba kena pajak PT Graha turun dari Rp1,4 miliar menjadi Rp1 miliar.',
    questionText:
      'Kesimpulan manakah yang paling tepat mengenai dampak koreksi fiskal negatif tersebut?',
    options: [
      {
        key: 'A',
        text: 'Koreksi negatif menurunkan laba fiskal menjadi Rp1 miliar, tetapi perusahaan tidak otomatis mendapat pengembalian pajak karena tetap ada PPh terutang atas PKP Rp1 miliar tersebut',
      },
      {
        key: 'B',
        text: 'Setiap koreksi fiskal negatif otomatis menghasilkan status SPT Lebih Bayar dan pencairan dana dari DJP',
      },
      {
        key: 'C',
        text: 'Koreksi negatif berarti penghasilan sewa bangunan tersebut bebas pajak sepenuhnya tanpa pernah dipotong PPh Final',
      },
      {
        key: 'D',
        text: 'Koreksi negatif membatalkan seluruh kredit pajak PPh 23 yang dimiliki perusahaan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai catatan di Kamus UKP C, koreksi fiskal negatif mengurangi laba fiskal (misal mengeluarkan penghasilan yang sudah dikenai PPh Final), namun tidak berarti perusahaan otomatis mendapat pengembalian pajak.',
    keyTerms: ['Koreksi Fiskal Negatif', 'PPh Terutang'],
  },
  {
    id: 'e110',
    number: 110,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Deductible vs Non-Deductible Expense',
    caseTitle: 'Pengujian Biaya Usaha dalam Rekonsiliasi Fiskal',
    scenario:
      'Perusahaan mencatat dua beban: (X) gaji staf pemasaran dengan slip dan bukti potong PPh 21; (Y) PPh Badan perusahaan yang dibayarkan sendiri sebagai biaya di laporan laba rugi.',
    questionText:
      'Klasifikasi istilah yang paling akurat untuk beban X dan beban Y adalah:',
    options: [
      {
        key: 'A',
        text: 'Beban X adalah Deductible Expense (biaya 3M yang didukung bukti), sedangkan beban Y adalah Non-Deductible Expense karena PPh Badan bukan pengurang penghasilan bruto',
      },
      {
        key: 'B',
        text: 'Beban X dan beban Y sama-sama merupakan Deductible Expense selama dibayarkan dari rekening bank perusahaan',
      },
      {
        key: 'C',
        text: 'Beban X adalah Non-Deductible Expense jika karyawan sudah dipotong PPh 21, sedangkan beban Y deductible',
      },
      {
        key: 'D',
        text: 'Beban Y dikategorikan sebagai Kredit Pajak yang langsung mengurangi PPh Pasal 21 karyawan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Biaya gaji karyawan terkait kegiatan usaha dengan dokumen memadai umumnya merupakan Deductible Expense, sedangkan Pajak Penghasilan Badan yang ditanggung perusahaan adalah Non-Deductible Expense yang harus dikoreksi positif.',
    keyTerms: ['Deductible Expense', 'Non-Deductible Expense'],
  },
  {
    id: 'e111',
    number: 111,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Non-Deductible Expense — Dasar Rujukan',
    caseTitle: 'Menilai Daftar Pengeluaran yang Tidak Boleh Dikurangkan',
    scenario:
      'Seorang konsultan junior menyimpulkan semua pengeluaran perusahaan yang ada kuitansinya pasti boleh dikurangkan dari penghasilan bruto.',
    questionText:
      'Mengapa anggapan konsultan junior tersebut keliru menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Karena kelayakan biaya fiskal tidak hanya soal adanya kuitansi, melainkan harus memenuhi konsep 3M serta tidak termasuk dalam daftar Non-Deductible Expense menurut ketentuan PPh',
      },
      {
        key: 'B',
        text: 'Karena biaya operasional perusahaan baru boleh dikurangkan apabila sudah disetujui melalui APA bilateral',
      },
      {
        key: 'C',
        text: 'Karena hanya biaya pembelian persediaan (HPP) yang diperbolehkan menjadi pengurang penghasilan bruto',
      },
      {
        key: 'D',
        text: 'Karena seluruh beban operasional harus diamortisasi sebagai goodwill selama 10 tahun',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kamus UKP C menegaskan agar selalu memeriksa pembatasan khusus, persyaratan bukti, serta daftar biaya Non-Deductible Expense pada ketentuan yang berlaku; pengeluaran dengan kuitansi pun tetap tidak deductible bila termasuk pos yang dilarang dikurangkan.',
    keyTerms: ['Non-Deductible Expense', 'Deductible Expense'],
  },
  {
    id: 'e112',
    number: 112,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'COGS / HPP — Pengaruh Saldo Persediaan Akhir',
    caseTitle: 'Dampak Salah Catat Persediaan Akhir Terhadap HPP dan Laba',
    scenario:
      'Pada usaha perdagangan PT Niaga, terdapat kekeliruan pencatatan sehingga saldo persediaan akhir tercatat terlalu rendah Rp100 juta dari nilai seharusnya.',
    questionText:
      'Berdasarkan rumus HPP (COGS) dalam Kamus UKP C, apa akibat langsung dari kesalahan persediaan akhir yang terlalu rendah tersebut?',
    options: [
      {
        key: 'A',
        text: 'HPP (Cost of Goods Sold) menjadi lebih tinggi Rp100 juta dan laba kotor menjadi lebih rendah Rp100 juta',
      },
      {
        key: 'B',
        text: 'HPP menjadi lebih rendah Rp100 juta sehingga laba kotor meningkat Rp100 juta',
      },
      {
        key: 'C',
        text: 'Tidak memengaruhi HPP maupun laba kotor karena persediaan hanya pos neraca',
      },
      {
        key: 'D',
        text: 'Mengubah seluruh beban HPP menjadi koreksi fiskal positif permanen',
      },
    ],
    correctKey: 'A',
    explanation:
      'Karena HPP (COGS) = Persediaan Awal + Pembelian Bersih - Persediaan Akhir, maka apabila persediaan akhir dicatat terlalu rendah (understated), angka pengurangnya mengecil sehingga HPP tampak lebih tinggi dan laba kotor/laba usaha tampak lebih rendah.',
    keyTerms: ['HPP'],
  },
  {
    id: 'e113',
    number: 113,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Fiscal Depreciation vs Fiscal Amortization',
    caseTitle: 'Membedakan Penyusutan Fiskal dari Amortisasi Fiskal',
    scenario:
      'Perusahaan mengeluarkan uang pada awal tahun untuk membeli dua aset jangka panjang: (1) truk angkut logistik, dan (2) hak lisensi paten teknologi.',
    questionText:
      'Bagaimana alokasi biaya fiskal yang tepat untuk kedua aset tersebut menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Truk angkut dibebankan melalui Penyusutan Fiskal (Fiscal Depreciation) sebagai harta berwujud, sedangkan lisensi paten melalui Amortisasi Fiskal (Fiscal Amortization) sebagai harta tak berwujud',
      },
      {
        key: 'B',
        text: 'Keduanya dibebankan sekaligus sebagai biaya rutin bulan berjalan agar tidak perlu rekonsiliasi',
      },
      {
        key: 'C',
        text: 'Truk angkut diamortisasi karena bergerak di jalan raya, sedangkan lisensi paten disusutkan sebagai bangunan',
      },
      {
        key: 'D',
        text: 'Keduanya menjadi Non-Deductible Expense yang harus dikoreksi positif 100%',
      },
    ],
    correctKey: 'A',
    explanation:
      'Penyusutan Fiskal (Fiscal Depreciation) mengalokasikan harga perolehan harta berwujud dengan masa manfaat > 1 tahun, sedangkan Amortisasi Fiskal (Fiscal Amortization) membebankan secara bertahap pengeluaran harta tak berwujud atau hak tertentu (lisensi, software, paten).',
    keyTerms: ['Penyusutan Fiskal', 'Amortisasi Fiskal'],
  },
  {
    id: 'e114',
    number: 114,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Syarat Pengeluaran Harta Tak Berwujud Fiskal',
    caseTitle: 'Pengujian Kriteria Amortisasi Fiskal atas Software Perusahaan',
    scenario:
      'PT Digital membeli software akuntansi bernilai material yang memiliki masa manfaat beberapa tahun dan digunakan untuk operasional usaha.',
    questionText:
      'Hal apa yang menjadi fokus utama konsep Amortisasi Fiskal dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Memastikan pengeluaran memenuhi kriteria harta tak berwujud fiskal dan membebankannya bertahap sesuai kelompok masa manfaat yang berlaku',
      },
      {
        key: 'B',
        text: 'Mengakui seluruh biaya software sebagai DTL karena tidak berwujud fisik',
      },
      {
        key: 'C',
        text: 'Mengalihkan biaya software menjadi pajak dibayar di muka untuk mengurangi PPN terutang',
      },
      {
        key: 'D',
        text: 'Menghitung amortisasi menggunakan metode penilaian pasar bebas tanpa melihat kelompok masa manfaat fiskal',
      },
    ],
    correctKey: 'A',
    explanation:
      'Dalam Kamus UKP C, Amortisasi Fiskal (Fiscal Amortization) mengakui biaya fiskal atas aset tidak berwujud sepanjang masa manfaat dan kelompoknya, dengan catatan wajib memastikan pengeluaran tersebut memenuhi kriteria harta tak berwujud fiskal.',
    keyTerms: ['Amortisasi Fiskal'],
  },
  {
    id: 'e115',
    number: 115,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Tax Loss Carryforward — Pemeriksaan Tahun Asal dan Sisa Masa',
    caseTitle: 'Menguji Validitas Sisa Kompensasi Kerugian Fiskal',
    scenario:
      'Saat menyusun SPT Tahunan PPh Badan tahun pajak 2026, PT Maju ingin mengkompensasikan rugi fiskal dari tahun 2019 dan rugi fiskal dari tahun 2023.',
    questionText:
      'Berdasarkan konsep Kompensasi Kerugian Fiskal (Tax Loss Carryforward) di Kamus UKP C, langkah krusial apakah yang harus dilakukan?',
    options: [
      {
        key: 'A',
        text: 'Memeriksa tahun asal rugi, besaran rugi fiskal (termasuk hasil ketetapan jika ada), dan sisa masa pemanfaatan 5 tahun—sehingga rugi 2019 sudah kedaluwarsa di 2026 sedangkan rugi 2023 masih dapat dimanfaatkan',
      },
      {
        key: 'B',
        text: 'Menggabungkan seluruh rugi komersial sejak perusahaan berdiri tanpa batas waktu kedaluwarsa',
      },
      {
        key: 'C',
        text: 'Menggunakan rugi fiskal 2019 untuk mengurangi angsuran PPh 23 yang harus dipotong dari vendor',
      },
      {
        key: 'D',
        text: 'Mengkompensasikan rugi komersial tanpa menunggu hasil rekonsiliasi fiskal tahun rugi tersebut',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kompensasi Kerugian Fiskal (Tax Loss Carryforward) hanya dapat dimanfaatkan dalam jangka waktu yang diizinkan (5 tahun berturut-turut sejak tahun berikutnya). Karena itu wajib memeriksa tahun asal, besaran rugi fiskal, dan sisa masa pemanfaatannya.',
    keyTerms: ['Kompensasi Kerugian Fiskal', 'PKP (PPh)'],
  },
  {
    id: 'e116',
    number: 116,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Terutang vs Kredit Pajak vs Kurang/Lebih Bayar',
    caseTitle: 'Membedakan Tiga Angka Utama di Bagian Akhir SPT Badan',
    scenario:
      'Hasil perhitungan akhir SPT PPh Badan PT Cemerlang menunjukkan: (i) Tarif × PKP = Rp440 juta; (ii) PPh 22 + PPh 23 + angsuran PPh 25 = Rp390 juta; (iii) Selisih yang masih harus disetor = Rp50 juta.',
    questionText:
      'Penamaan istilah UKP C yang benar secara berurutan untuk (i), (ii), dan (iii) adalah:',
    options: [
      {
        key: 'A',
        text: '(i) PPh Terutang (Income Tax Payable), (ii) Kredit Pajak (Tax Credit), dan (iii) PPh Kurang Bayar',
      },
      {
        key: 'B',
        text: '(i) Kredit Pajak, (ii) Beban Pajak Tangguhan, dan (iii) Penghasilan Kena Pajak',
      },
      {
        key: 'C',
        text: '(i) PPh Pasal 25, (ii) PPh Final, dan (iii) Tax Base',
      },
      {
        key: 'D',
        text: '(i) Laba Komersial, (ii) Koreksi Fiskal Negatif, dan (iii) PPh Terutang',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kamus UKP C menekankan untuk selalu membedakan ketiganya: PPh Terutang (Income Tax Payable) adalah hasil penerapan tarif atas PKP; Kredit Pajak (Tax Credit) adalah pajak yang sudah dibayar/dipotong di muka; dan selisihnya adalah PPh Kurang Bayar atau Lebih Bayar.',
    keyTerms: ['PPh Terutang', 'Kredit Pajak'],
  },
  {
    id: 'e117',
    number: 117,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Fungsi Kredit Pajak Mencegah Pajak Berganda Domestik',
    caseTitle: 'Alasan Bukti Potong PPh 23 Mengurangi PPh Terutang Akhir Tahun',
    scenario:
      'PT Konsultan menerima pembayaran jasa Rp100 juta yang dipotong PPh 23 sebesar Rp2 juta oleh klien, dan tetap memasukkan pendapatan Rp100 juta tersebut dalam penghasilan bruto SPT Tahunan PPh Badan.',
    questionText:
      'Mengapa Rp2 juta pada Bupot PPh 23 diakui sebagai Kredit Pajak dalam SPT Tahunan?',
    options: [
      {
        key: 'A',
        text: 'Agar tidak terjadi pembayaran pajak dua kali atas penghasilan jasa yang sama, karena penghasilan Rp100 juta ikut dihitung dalam PKP PPh Badan yang bersifat nonfinal',
      },
      {
        key: 'B',
        text: 'Karena semua pajak potong/pungut termasuk PPh Final 4(2) wajib dikreditkan agar SPT menjadi lebih bayar',
      },
      {
        key: 'C',
        text: 'Sebagai hadiah pengurangan tarif 2% dari DJP karena perusahaan menyetor tepat waktu',
      },
      {
        key: 'D',
        text: 'Untuk menggantikan fungsi biaya gaji sebagai Deductible Expense dalam laporan laba rugi',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kredit Pajak (Tax Credit) mencegah pembayaran pajak dua kali atas kewajiban yang sama pada penghasilan nonfinal yang digunggungkan di SPT Tahunan—berbeda dari PPh Final yang penghasilannya dikeluarkan dari PKP reguler sehingga tidak dikreditkan.',
    keyTerms: ['Kredit Pajak', 'PPh Pasal 23'],
  },
  {
    id: 'e118',
    number: 118,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 25 — Kondisi Penghitungan Angsuran',
    caseTitle: 'Evaluasi Besaran Angsuran Bulanan PPh Pasal 25',
    scenario:
      'Tahun lalu PT Sukses memperoleh keuntungan penjualan tanah satu kali (penghasilan tidak teratur) yang sangat besar, di samping laba operasional rutin.',
    questionText:
      'Mengacu pada catatan PPh Pasal 25 dalam Kamus UKP C, pernyataan mana yang tepat mengenai angsuran PPh 25 tahun berjalan?',
    options: [
      {
        key: 'A',
        text: 'Angsuran PPh 25 tidak selalu otomatis 1/12 dari total pajak tahun lalu dalam semua kondisi—terdapat aturan dasar penghitungan khusus bila ada penghasilan tidak teratur, kompensasi rugi, atau kondisi tertentu',
      },
      {
        key: 'B',
        text: 'Angsuran PPh 25 selalu mutlak sebesar 1/12 dari total seluruh PPh Terutang tahun lalu tanpa pengecualian apa pun',
      },
      {
        key: 'C',
        text: 'PPh Pasal 25 adalah pajak final bulanan sehingga tidak perlu diperhitungkan sebagai kredit pajak di SPT Tahunan',
      },
      {
        key: 'D',
        text: 'PPh Pasal 25 hanya dibayar sekali pada bulan Desember sebelum laporan audit rampung',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 25 bertujuan mendistribusikan pembayaran PPh sepanjang tahun berjalan. Sesuai catatan di Kamus UKP C, besarannya tidak selalu 1/12 pajak tahun sebelumnya dalam semua kondisi (misalnya bila ada penghasilan tidak teratur, kompensasi rugi, atau WP tertentu seperti bank/BUMN).',
    keyTerms: ['PPh Pasal 25', 'Kredit Pajak'],
  },
  {
    id: 'e119',
    number: 119,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Pasal 31E vs PPh Final UMKM',
    caseTitle: 'Kesalahan Menganggap Pasal 31E Sama dengan PPh Final 0,5%',
    scenario:
      'Seorang pemula mengira perusahaan dengan peredaran bruto Rp15 miliar yang memakai fasilitas "Pasal 31E" cukup mengalikan 0,5% langsung dengan omzet Rp15 miliar.',
    questionText:
      'Koreksi konseptual apakah yang harus dijelaskan berdasarkan Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Pasal 31E adalah fasilitas pengurangan tarif PPh Badan (50% dari tarif 22% = 11%) yang dikenakan atas bagian Penghasilan Kena Pajak (PKP) secara proporsional—bukan PPh Final UMKM atas omzet bruto',
      },
      {
        key: 'B',
        text: 'Pasal 31E memang menghitung PPh dari omzet bruto karena perusahaan di bawah Rp50 miliar tidak perlu menghitung PKP',
      },
      {
        key: 'C',
        text: 'Pasal 31E berlaku bagi semua perusahaan multinasional termasuk yang omzetnya di atas Rp500 miliar',
      },
      {
        key: 'D',
        text: 'Pasal 31E hanya berlaku sebagai pengurang angsuran PPh Pasal 21 karyawan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kamus UKP C secara khusus mengingatkan: jangan menyamakan Pasal 31E dengan PPh Final UMKM! Pasal 31E memberikan pengurangan tarif 50% atas bagian PKP yang proporsional (4,8 miliar / omzet × PKP) bagi WP badan dalam negeri sampai batas peredaran bruto tertentu (Rp50 miliar).',
    keyTerms: ['Pasal 31E', 'PKP (PPh)'],
  },
  {
    id: 'e120',
    number: 120,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Related-Party Relationship — Pengujian Kewajaran',
    caseTitle: 'Analisis Transaksi Penjualan Jasa ke Perusahaan Afiliasi',
    scenario:
      'Dalam laporan keuangan terdapat penjualan jasa manajemen dari PT A ke PT B (keduanya dikendalikan pemegang saham yang sama).',
    questionText:
      'Bagaimana cara pandang konsultan pajak terhadap keberadaan Hubungan Istimewa tersebut?',
    options: [
      {
        key: 'A',
        text: 'Keberadaan Hubungan Istimewa tidak otomatis menjadikan transaksi melanggar hukum, tetapi memicu kewajiban menguji apakah harga dan kondisinya wajar sesuai transaksi independen',
      },
      {
        key: 'B',
        text: 'Semua pendapatan dari pihak berelasi otomatis dikeluarkan dari omzet menggunakan koreksi fiskal negatif',
      },
      {
        key: 'C',
        text: 'PT A dilarang melakukan transaksi jasa apa pun dengan PT B sejak adanya aturan TP',
      },
      {
        key: 'D',
        text: 'Transaksi pihak berelasi otomatis bebas dari pemotongan PPh Pasal 23',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Kamus UKP C, Hubungan Istimewa (Related-Party Relationship) tidak otomatis berarti transaksi salah atau terlarang; fungsinya adalah mengidentifikasi transaksi berelasi agar harga, pinjaman, jasa, royalti, atau marginnya diuji kewajarannya.',
    keyTerms: ['Hubungan Istimewa', 'TP & ALP'],
  },
  {
    id: 'e121',
    number: 121,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'DER — Pengecualian dan Analisis Pembatasan Biaya Pinjaman',
    caseTitle: 'Menghindari Kesimpulan Terburu-buru Saat Rasio Utang Tinggi',
    scenario:
      'Sebuah perusahaan pembiayaan memiliki rasio DER di atas 4:1. Auditor pajak pemula langsung menyatakan sebagian beban bunga wajib dikoreksi positif.',
    questionText:
      'Mengacu pada catatan istilah DER di Kamus UKP C, kekeliruan apa yang dilakukan auditor pemula tersebut?',
    options: [
      {
        key: 'A',
        text: 'Menyimpulkan bunga otomatis tidak deductible hanya dari angka DER tanpa memeriksa ketentuan pembatasan biaya pinjaman dan daftar pengecualian sektor usaha (seperti sektor keuangan/pembiayaan)',
      },
      {
        key: 'B',
        text: 'Seharusnya seluruh utang langsung dikonversi menjadi DTL tanpa menghitung rasio DER',
      },
      {
        key: 'C',
        text: 'DER hanya berlaku untuk menghitung penyusutan fiskal aset tetap dan tidak terkait beban bunga',
      },
      {
        key: 'D',
        text: 'Perusahaan seharusnya membebankan bunga pinjaman sebagai kredit pajak PPh Pasal 25',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kamus UKP C mencatat secara eksplisit pada entri DER (Debt to Equity Ratio): jangan menyimpulkan bunga otomatis tidak deductible hanya dari rasio tanpa memeriksa peraturan pembatasan biaya pinjaman dan pengecualiannya (misalnya pengecualian untuk lembaga keuangan/pembiayaan tertentu).',
    keyTerms: ['DER', 'Thin Capitalization'],
  },
  {
    id: 'e122',
    number: 122,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'P3B — Pembagian Hak Pemajakan dan Syarat Berlaku',
    caseTitle: 'Hak Pemajakan Negara Sumber vs Negara Domisili dalam P3B',
    scenario:
      'Dua negara menandatangani P3B untuk mencegah pengenaan pajak berganda atas dividen, bunga, royalti, dan laba usaha lintas negara.',
    questionText:
      'Pernyataan manakah yang paling tepat mengenai fungsi P3B?',
    options: [
      {
        key: 'A',
        text: 'Memberi kepastian pembagian hak pemajakan antara negara sumber dan negara domisili serta mengurangi pajak berganda sepanjang persyaratan administratif dan substantif perjanjian dipenuhi',
      },
      {
        key: 'B',
        text: 'Menciptakan jenis pajak baru di atas undang-undang domestik untuk menaikkan tarif PPh Pasal 26 di atas 20%',
      },
      {
        key: 'C',
        text: 'Menghapus kewajiban pemotongan WHT di negara sumber secara otomatis hanya dengan surat domisili tidak resmi',
      },
      {
        key: 'D',
        text: 'Mengatur standar akuntansi pengakuan DTA dan DTL pada laporan keuangan komersial',
      },
    ],
    correctKey: 'A',
    explanation:
      'P3B (Persetujuan Penghindaran Pajak Berganda) membagi hak pemajakan antara negara sumber dan negara domisili serta menyediakan mekanisme pengurangan pajak berganda. Penerapannya mensyaratkan pemenuhan syarat administratif (CoR/SKD) dan substantif (BO/anti-penyalahgunaan).',
    keyTerms: ['P3B / DTA', 'Tax Residence'],
  },
  {
    id: 'e123',
    number: 123,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'DTA — Identifikasi Konteks Kalimat',
    caseTitle: 'Menentukan Makna Singkatan DTA Dalam Dua Kasus Berbeda',
    scenario:
      'Kalimat (1): "Konsultan memeriksa pasal bunga dan royalti dalam DTA Indonesia–Belanda." Kalimat (2): "Pencadangan beban garansi menimbulkan DTA sebesar Rp55 juta di laporan posisi keuangan."',
    questionText:
      'Kepanjangan yang tepat untuk DTA pada Kalimat (1) dan Kalimat (2) berturut-turut adalah:',
    options: [
      {
        key: 'A',
        text: 'Kalimat (1) Double Tax Agreement (Persetujuan Pajak Berganda), dan Kalimat (2) Deferred Tax Asset (Aset Pajak Tangguhan)',
      },
      {
        key: 'B',
        text: 'Kalimat (1) Deferred Tax Asset, dan Kalimat (2) Double Tax Agreement',
      },
      {
        key: 'C',
        text: 'Keduanya berarti Domestic Tax Adjustment dalam rekonsiliasi SPT Badan',
      },
      {
        key: 'D',
        text: 'Kalimat (1) Direct Transfer Agreement, dan Kalimat (2) Debt Tax Allocation',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pada Bab 6 (Istilah yang Sering Tertukar), DTA dalam Pajak Internasional berarti Double Tax Agreement (padanan P3B), sedangkan dalam Akuntansi Perpajakan DTA berarti Deferred Tax Asset (Aset Pajak Tangguhan). Konteks kalimat wajib diperhatikan.',
    keyTerms: ['P3B / DTA', 'DTA & DTL'],
  },
  {
    id: 'e124',
    number: 124,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Tax Residence — Domisili Pajak vs Rekening Bank',
    caseTitle: 'Analisis Klaim Domisili Pajak Berdasarkan Lokasi Rekening Luar Negeri',
    scenario:
      'Seorang konsultan menelaah kasus wajib pajak orang pribadi yang bekerja penuh dan menetap di Jakarta, namun membuka rekening deposito di negara mitra P3B dan mengklaim dirinya berdomisili pajak di negara mitra tersebut.',
    questionText:
      'Mengacu pada konsep Tax Residence dalam Kamus UKP C, bagaimana penilaian klaim tersebut?',
    options: [
      {
        key: 'A',
        text: 'Klaim tersebut keliru, karena Tax Residence ditentukan berdasarkan kriteria penduduk dalam hukum domestik dan/atau P3B—bukan berdasarkan tempat rekening bank atau sekadar kewarganegaraan',
      },
      {
        key: 'B',
        text: 'Klaim tersebut otomatis benar karena uang penghasilannya disimpan di bank negara mitra P3B',
      },
      {
        key: 'C',
        text: 'Orang pribadi selalu berstatus Tax Residence di negara tempat lahirnya meskipun sudah tinggal menetap di negara lain 20 tahun',
      },
      {
        key: 'D',
        text: 'Domisili pajak orang pribadi selalu mengikuti nomor NITKU perusahaan tempat ia bekerja',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kamus UKP C menegaskan pada entri Tax Residence: domisili pajak adalah negara tempat seseorang atau badan dianggap sebagai penduduk menurut hukum domestik dan/atau P3B, dan tidak selalu sama dengan kewarganegaraan ataupun lokasi rekening bank.',
    keyTerms: ['Tax Residence', 'Tie-Breaker Rule'],
  },
  {
    id: 'e125',
    number: 125,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'P3B vs SKD/CoR — Perbedaan Perjanjian dan Dokumen Bukti',
    caseTitle: 'Membedakan Instrumen Perjanjian Negara dengan Dokumen Pembuktian Wajib Pajak',
    scenario:
      'Dalam soal ujian UKP C, peserta diminta menjelaskan hubungan antara istilah "P3B" dengan istilah "SKD / CoR".',
    questionText:
      'Manakah penjelasan pembedaan yang paling akurat menurut Bab 6 Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'P3B adalah perjanjian pajak antarnegara, sedangkan SKD/CoR adalah dokumen keterangan domisili yang membantu membuktikan penerima penghasilan adalah penduduk negara mitra untuk mengajukan manfaat P3B',
      },
      {
        key: 'B',
        text: 'SKD/CoR adalah undang-undang internasional yang menggantikan P3B apabila kedua negara belum menandatangani perjanjian pajak',
      },
      {
        key: 'C',
        text: 'P3B diterbitkan oleh bank di luar negeri setiap transaksi, sedangkan SKD disahkan oleh DPR kedua negara',
      },
      {
        key: 'D',
        text: 'Keduanya adalah istilah yang sama untuk bukti potong PPh Pasal 26 yang diserahkan kepada penerima asing',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bab 6 (Istilah yang Sering Tertukar) membedakan secara tegas: P3B adalah perjanjian antarnegara, sedangkan SKD/CoR (Surat Keterangan Domisili / Certificate of Residence) adalah dokumen pembuktian domisili penerima penghasilan untuk mengajukan manfaat P3B sesuai format DJP.',
    keyTerms: ['P3B / DTA', 'CoR / SKD'],
  },
  {
    id: 'e126',
    number: 126,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'CoR/SKD Tidak Menghapus Uji Anti-Treaty Abuse',
    caseTitle: 'Penolakan Tarif P3B Meskipun SKD Lengkap Secara Formal',
    scenario:
      'PT Nusa membayar bunga pinjaman kepada perusahaan X di negara mitra P3B. Perusahaan X menyerahkan SKD/CoR yang valid, tetapi terbukti hanya meneruskan bunga tersebut kepada pihak ketiga di negara non-treaty.',
    questionText:
      'Mengapa pemotong pajak tetap tidak boleh langsung menerapkan tarif rendah P3B?',
    options: [
      {
        key: 'A',
        text: 'Karena SKD/CoR saja tidak selalu cukup; syarat substantif Beneficial Owner (BO) dan ketentuan anti-treaty abuse harus terpenuhi agar tarif P3B berhak digunakan',
      },
      {
        key: 'B',
        text: 'Karena pembayaran bunga ke luar negeri tidak pernah diatur di dalam pasal mana pun dalam P3B',
      },
      {
        key: 'C',
        text: 'Karena tarif P3B hanya berlaku untuk transaksi jasa konsultan dan tidak mencakup pembayaran bunga',
      },
      {
        key: 'D',
        text: 'Karena setiap peminjaman dana dari luar negeri wajib dikenai PPh Final Pasal 4(2) sebesar 10%',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan kunci entri SKD di Kamus UKP C: "SKD saja tidak selalu cukup; syarat beneficial owner dan anti-treaty abuse dapat relevan." Jika penerima hanya conduit tanpa kendali substansial, manfaat P3B dapat ditolak dan berlaku tarif domestik PPh Pasal 26.',
    keyTerms: ['CoR / SKD', 'Treaty Shopping & BO'],
  },
  {
    id: 'e127',
    number: 127,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'WHT vs PPh Pasal 23',
    caseTitle: 'Hubungan Konsep Withholding Tax dengan Pasal Spesifik di Indonesia',
    scenario:
      'Klien asing bertanya apakah di Indonesia perusahaan cukup melaporkan satu jenis pajak bernama "WHT" tanpa membedakan jenis transaksinya.',
    questionText:
      'Bagaimana penjelasan yang benar mengenai perbedaan WHT dan PPh Pasal 23 menurut Bab 6 Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'WHT (Withholding Tax) adalah konsep umum pemotongan pajak di sumber oleh pembayar, sedangkan PPh Pasal 23 adalah salah satu jenis pajak spesifik di Indonesia yang dipotong dengan mekanisme WHT tersebut',
      },
      {
        key: 'B',
        text: 'WHT hanya merujuk pada pemotongan PPh Pasal 26 untuk luar negeri, sedangkan transaksi domestik tidak menggunakan mekanisme WHT',
      },
      {
        key: 'C',
        text: 'PPh Pasal 23 lebih luas cakupannya daripada WHT karena mencakup PPN dan Bea Masuk impor',
      },
      {
        key: 'D',
        text: 'WHT berarti pajak yang dibayar sendiri tiap bulan melalui angsuran PPh Pasal 25 tanpa pemotongan pihak lain',
      },
    ],
    correctKey: 'A',
    explanation:
      'WHT adalah konsep umum pemotongan pajak di sumber (payung mekanismenya), sedangkan PPh Pasal 21, 23, 26, dan 4(2) tertentu adalah pasal-pasal spesifik yang menerapkan mekanisme pemotongan tersebut. Karena itu, pasal dan sifat final/nonfinalnya wajib ditentukan.',
    keyTerms: ['WHT', 'PPh Pasal 23'],
  },
  {
    id: 'e128',
    number: 128,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PE — Aktivitas Inti vs Persiapan/Penunjang',
    caseTitle: 'Menguji Keberadaan Permanent Establishment atas Gudang Logistik Asing',
    scenario:
      'Sebuah perusahaan ritel e-commerce asing mempertanyakan apakah fasilitasnya di Indonesia memicu status PE (Permanent Establishment) atau masuk pengecualian.',
    questionText:
      'Langkah analisis apa yang disyaratkan Kamus UKP C sebelum menyimpulkan adanya pengecualian PE?',
    options: [
      {
        key: 'A',
        text: 'Memeriksa apakah aktivitas di Indonesia benar-benar hanya bersifat persiapan atau penunjang (preparatory or auxiliary) sesuai ketentuan peraturan domestik dan teks P3B terkait—bukan aktivitas inti bisnisnya',
      },
      {
        key: 'B',
        text: 'Menyatakan bebas PE secara otomatis selama perusahaan asing belum mencetak faktur dalam mata uang rupiah',
      },
      {
        key: 'C',
        text: 'Menganggap setiap sewa gudang di luar negeri pasti bebas pajak sepanjang kontraknya kurang dari 10 tahun',
      },
      {
        key: 'D',
        text: 'Langsung mengganti status PE menjadi SKD agar terbebas dari PPh Badan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pada entri PE (Permanent Establishment), Kamus UKP C menekankan bahwa pengecualian atas aktivitas persiapan atau penunjang tidak berlaku otomatis melainkan harus diperiksa cermat menurut peraturan domestik dan rumusan P3B terkait.',
    keyTerms: ['BUT', 'P3B / DTA'],
  },
  {
    id: 'e129',
    number: 129,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Tie-Breaker Rule — Dual Residence',
    caseTitle: 'Menentukan Negara Domisili Ketika Kriteria Rumah Tetap Sama Kuat',
    scenario:
      'Dalam kasus dual residence, individu memiliki tempat tinggal tetap (permanent home) baik di Indonesia maupun di negara mitra P3B.',
    questionText:
      'Sesuai prinsip Tie-Breaker Rule pada Kamus UKP C, langkah penentuan berikutnya mempertimbangkan aspek apa?',
    options: [
      {
        key: 'A',
        text: 'Mengikuti urutan kriteria dalam teks P3B terkait: misalnya pusat kepentingan vital (center of vital interests), lalu tempat kebiasaan tinggal, kewarganegaraan, dan jika masih buntu melalui prosedur persetujuan antarotoritas',
      },
      {
        key: 'B',
        text: 'Langsung menggunakan negara tempat rekening bank dengan saldo terbesar berada',
      },
      {
        key: 'C',
        text: 'Meminta individu menandatangani surat pernyataan memilih negara dengan tarif pajak penghasilan terendah',
      },
      {
        key: 'D',
        text: 'Membatalkan status P3B sehingga kedua negara memajaki penghasilan global tanpa kredit pajak',
      },
    ],
    correctKey: 'A',
    explanation:
      'Tie-Breaker Rule bekerja secara berjenjang mengikuti teks P3B terkait: tempat tinggal tetap -> pusat kepentingan vital (ekonomi dan pribadi) -> tempat kebiasaan tinggal -> kewarganegaraan -> prosedur persetujuan antarotoritas (MAP).',
    keyTerms: ['Tie-Breaker Rule', 'Tax Residence'],
  },
  {
    id: 'e130',
    number: 130,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'MAP vs Banding Pengadilan Pajak',
    caseTitle: 'Karakteristik Prosedur Persetujuan Bersama (MAP)',
    scenario:
      'Wajib pajak menghadapi pengenaan pajak berganda lintas negara akibat koreksi otoritas pajak dan mempertanyakan apakah MAP sama dengan banding di Pengadilan Pajak.',
    questionText:
      'Jawaban konsultan pajak yang paling tepat sesuai Kamus UKP C adalah:',
    options: [
      {
        key: 'A',
        text: 'Tidak sama; MAP adalah mekanisme perundingan antarotoritas berwenang kedua negara berdasarkan P3B, bukan banding pengadilan, dan hasilnya bergantung pada ketentuan perjanjian serta proses otoritas',
      },
      {
        key: 'B',
        text: 'Sama persis; MAP adalah sidang terbuka di Pengadilan Pajak dengan majelis hakim internasional',
      },
      {
        key: 'C',
        text: 'MAP hanya berlaku untuk menyepakati margin harga transfer sebelum transaksi afiliasi dimulai',
      },
      {
        key: 'D',
        text: 'MAP otomatis memenangkan keberatan wajib pajak dalam waktu 7 hari sejak permohonan diajukan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai entri MAP (Mutual Agreement Procedure) di Kamus UKP C, MAP memungkinkan otoritas pajak negara mitra berunding menyelesaikan pemajakan yang tidak sesuai P3B. MAP bukan banding pengadilan, melainkan komunikasi antarotoritas berwenang.',
    keyTerms: ['MAP', 'P3B / DTA'],
  },
  {
    id: 'e131',
    number: 131,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'APA — Pencegahan Sengketa Harga Transfer',
    caseTitle: 'Kapan Wajib Pajak Mengajukan Kesepakatan Harga Transfer (APA)',
    scenario:
      'Sebuah anak perusahaan distribusi multinasional di Indonesia ingin kepastian hukum sebelum melakukan transaksi afiliasi bernilai besar selama 5 tahun ke depan.',
    questionText:
      'Instrumen manakah yang tepat diajukan dan apa dasar pengaturannya yang disebut dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'APA (Advance Pricing Agreement / Kesepakatan Harga Transfer), yang di Indonesia diatur antara lain dalam PMK 172 Tahun 2023 untuk menyepakati metode/kriteria harga transfer lebih dahulu',
      },
      {
        key: 'B',
        text: 'CbCR (Country-by-Country Report), karena laporan tersebut berfungsi mengikat DJP agar tidak melakukan pemeriksaan TP',
      },
      {
        key: 'C',
        text: 'MAP (Mutual Agreement Procedure), karena MAP dibuat khusus untuk menyepakati harga sebelum transaksi terjadi',
      },
      {
        key: 'D',
        text: 'SKD (Surat Keterangan Domisili), karena SKD menjamin harga transfer selalu dianggap wajar',
      },
    ],
    correctKey: 'A',
    explanation:
      'APA (Advance Pricing Agreement) memberi kepastian metode atau kriteria kewajaran harga transfer sebelum atau selama transaksi afiliasi berjalan (berbeda dari MAP yang menyelesaikan sengketa setelah pemajakan tidak sesuai P3B terjadi). Pengaturan APA di Indonesia terdapat antara lain dalam PMK 172 Tahun 2023.',
    keyTerms: ['APA / BAPA', 'TP & ALP'],
  },
  {
    id: 'e132',
    number: 132,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'BAPA vs Unilateral APA',
    caseTitle: 'Meminimalkan Risiko Koreksi Ganda di Dua Negara',
    scenario:
      'Induk usaha di Jepang dan anak usaha di Indonesia melakukan transaksi manufaktur kontrak rutin. Keduanya ingin agar metode marginnya disetujui oleh otoritas pajak Jepang dan DJP sekaligus.',
    questionText:
      'Jenis kesepakatan apakah yang menjawab kebutuhan tersebut dan apa kepanjangannya?',
    options: [
      {
        key: 'A',
        text: 'BAPA (Bilateral Advance Pricing Agreement), karena melibatkan otoritas pajak dua yurisdiksi guna mengurangi risiko perbedaan penilaian harga transfer antarnegara',
      },
      {
        key: 'B',
        text: 'Unilateral APA, karena hanya disetujui oleh satu otoritas pajak saja sudah otomatis mengikat otoritas negara mitra',
      },
      {
        key: 'C',
        text: 'AEOI (Automatic Exchange of Information), karena berisi pertukaran data rekening bank kedua negara',
      },
      {
        key: 'D',
        text: 'Bupot Unifikasi, karena menjadi bukti pemotongan pajak antarnegara afiliasi',
      },
    ],
    correctKey: 'A',
    explanation:
      'BAPA (Bilateral Advance Pricing Agreement) melibatkan otoritas pajak dua negara (bilateral), sehingga sangat efektif mengurangi risiko perbedaan penilaian harga transfer dan pajak berganda antara dua yurisdiksi, berbeda dari APA unilateral yang hanya dengan satu otoritas.',
    keyTerms: ['APA / BAPA'],
  },
  {
    id: 'e133',
    number: 133,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'TP — Cakupan Transaksi dan Prinsip Dasar',
    caseTitle: 'Jenis Transaksi yang Masuk Cakupan Pengujian Transfer Pricing',
    scenario:
      'Auditor menelaah seluruh transaksi antara PT Indonesia dan entitas induknya di luar negeri sepanjang tahun buku.',
    questionText:
      'Manakah cakupan transaksi TP (Transfer Pricing) yang tepat menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Tidak hanya jual beli barang, tetapi juga mencakup transaksi jasa, pinjaman, royalti, serta pengalihan aset tidak berwujud antar pihak yang mempunyai hubungan istimewa',
      },
      {
        key: 'B',
        text: 'Hanya berlaku untuk impor barang berwujud saja dan tidak mencakup jasa, royalti, maupun pinjaman berelasi',
      },
      {
        key: 'C',
        text: 'Hanya berlaku apabila nilai transaksinya dibayarkan dalam mata uang asing dan tidak berlaku dalam rupiah',
      },
      {
        key: 'D',
        text: 'Hanya berlaku bagi perusahaan yang mengalami kerugian fiskal tiga tahun berturut-turut',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pada entri TP (Transfer Pricing) di Kamus UKP C, pengujian transfer pricing berlaku saat terdapat transaksi barang, jasa, pinjaman, royalti, maupun aset tidak berwujud antar pihak yang mempunyai hubungan istimewa agar memenuhi prinsip kewajaran.',
    keyTerms: ['TP & ALP', 'Hubungan Istimewa'],
  },
  {
    id: 'e134',
    number: 134,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: "ALP — Penerapan Arm's Length Principle",
    caseTitle: 'Cara Kerja Pengujian Margin Distributor Afiliasi',
    scenario:
      'PT Distribusi Afiliasi memperoleh margin operasi 1,5% dari transaksi beli barang dari induknya di luar negeri. Konsultan menerapkan ALP untuk menguji margin tersebut.',
    questionText:
      'Bagaimana prinsip pengujian ALP bekerja menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Membandingkan margin dan kondisi transaksi PT Distribusi Afiliasi dengan perusahaan distributor independen yang sebanding setelah melakukan analisis kesebandingan (comparability analysis)',
      },
      {
        key: 'B',
        text: 'Menggunakan tarif rata-rata pajak badan global 15% tanpa melihat transaksi independen pembanding',
      },
      {
        key: 'C',
        text: 'Menetapkan margin wajib 10% untuk semua perusahaan tanpa memperhatikan fungsi, aset, dan risiko',
      },
      {
        key: 'D',
        text: 'Menghapus seluruh beban pembelian dari induk perusahaan jika margin lebih kecil dari 5%',
      },
    ],
    correctKey: 'A',
    explanation:
      "ALP (Arm's Length Principle / Prinsip Kewajaran dan Kelaziman Usaha) menyatakan kondisi dan harga transaksi pihak berelasi seharusnya sebanding dengan transaksi pihak independen dalam keadaan sebanding. Margin afiliasi diuji melawan perusahaan pembanding independen setelah analisis kesebandingan.",
    keyTerms: ['TP & ALP', 'TP Doc & CbCR'],
  },
  {
    id: 'e135',
    number: 135,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'TP Doc — Analisis Fungsi, Aset, dan Risiko (FAR)',
    caseTitle: 'Komponen Teknis di Dalam Dokumentasi Harga Transfer',
    scenario:
      'Tim pajak sedang menyusun Dokumen Induk dan Dokumen Lokal dalam kerangka TP Doc sesuai peraturan terbaru.',
    questionText:
      'Komponen analisis apa yang menjadi inti pembuktian kewajaran dalam TP Doc menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Penjelasan transaksi afiliasi, analisis fungsi-aset-risiko (FAR), analisis kesebandingan, serta pemilihan dan penerapan metode penentuan harga transfer',
      },
      {
        key: 'B',
        text: 'Rekapitulasi Bupot PPh 21 karyawan tetap, bukti setoran NTPN bulanan, dan faktur PPN masukan domestik',
      },
      {
        key: 'C',
        text: 'Pengakuan beban pajak tangguhan (DTL) dan aset pajak tangguhan (DTA) berdasarkan PSAK 212',
      },
      {
        key: 'D',
        text: 'Daftar nomor rekening luar negeri direksi yang dipertukarkan lewat AEOI dan CRS',
      },
    ],
    correctKey: 'A',
    explanation:
      'TP Doc (Dokumentasi Penentuan Harga Transfer) membuktikan bahwa transaksi afiliasi memenuhi ALP melalui uraian transaksi afiliasi, analisis fungsi-aset-risiko (FAR), analisis kesebandingan, dan metode TP, disertai pemeriksaan ambang batas dan tenggat pada peraturan terbaru.',
    keyTerms: ['TP Doc & CbCR', 'TP & ALP'],
  },
  {
    id: 'e136',
    number: 136,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'CbCR — Data Agregat dan Batas Penggunaannya',
    caseTitle: 'Membaca Laporan per Negara Grup Multinasional dengan Tepat',
    scenario:
      'Otoritas pajak menelaah CbCR sebuah grup multinasional yang menunjukkan satu entitas anak di yurisdiksi bertarif rendah mencatat laba besar dengan jumlah pegawai sedikit.',
    questionText:
      'Bagaimana seharusnya posisi CbCR ditempatkan dalam penegakan kepatuhan pajak?',
    options: [
      {
        key: 'A',
        text: 'CbCR berfungsi sebagai alat penilaian risiko awal bagi otoritas pajak terhadap potensi penggerusan basis pajak dan pengalihan laba, bukan otomatis bukti pelanggaran tanpa pengujian kesebandingan lebih lanjut',
      },
      {
        key: 'B',
        text: 'CbCR langsung menjadi surat ketetapan pajak kurang bayar tanpa memerlukan pemeriksaan atau analisis harga transfer',
      },
      {
        key: 'C',
        text: 'CbCR hanya berisi data karyawan per departemen dan tidak mencantumkan alokasi laba maupun pajak dibayar',
      },
      {
        key: 'D',
        text: 'CbCR dibuat khusus untuk menggantikan SPT Tahunan PPh Badan tiap entitas di Indonesia',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Kamus UKP C, CbCR (Country-by-Country Report) menyajikan alokasi penghasilan, laba, pajak dibayar/terutang, dan indikator aktivitas ekonomi per yurisdiksi. Catatan tegasnya: CbCR adalah alat penilaian risiko, bukan otomatis bukti pelanggaran.',
    keyTerms: ['TP Doc & CbCR'],
  },
  {
    id: 'e137',
    number: 137,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'AEOI & CRS — Transparansi Keuangan Lintas Negara',
    caseTitle: 'Bagaimana Otoritas Mendeteksi Rekening Luar Negeri yang Tidak Dilaporkan',
    scenario:
      'Seorang wajib pajak tidak melaporkan kepemilikan saldo investasi dan rekening bank di yurisdiksi luar negeri dalam SPT Tahunannya.',
    questionText:
      'Mekanisme internasional manakah yang memungkinkan DJP menerima data rekening tersebut secara berkala tanpa harus mengirim permintaan kasus satu per satu?',
    options: [
      {
        key: 'A',
        text: 'AEOI (Automatic Exchange of Information) menggunakan standar pertukaran informasi rekening keuangan seperti CRS (Common Reporting Standard)',
      },
      {
        key: 'B',
        text: 'BAPA (Bilateral Advance Pricing Agreement) antara bank sentral dan perusahaan multinasional',
      },
      {
        key: 'C',
        text: 'Tie-Breaker Rule yang otomatis memindahkan seluruh saldo rekening luar negeri ke kas negara',
      },
      {
        key: 'D',
        text: 'Merger dan Akuisisi lintas batas antara bank dalam negeri dan bank asing',
      },
    ],
    correctKey: 'A',
    explanation:
      'AEOI (Automatic Exchange of Information) adalah pertukaran data perpajakan secara otomatis antarotoritas negara berdasarkan standar internasional seperti CRS (Common Reporting Standard) untuk meningkatkan transparansi dan mendeteksi aset/penghasilan lintas negara yang belum dilaporkan.',
    keyTerms: ['AEOI'],
  },
  {
    id: 'e138',
    number: 138,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'CFC & Deemed Dividend — Anti-Tax Deferral',
    caseTitle: 'Mengatasi Penahanan Laba Pasif di Entitas Anak Luar Negeri',
    scenario:
      'PT Indo mengendalikan penuh sebuah perusahaan di yurisdiksi pajak rendah yang hanya menampung penghasilan bunga dan dividen tanpa dibagikan ke Indonesia selama bertahun-tahun.',
    questionText:
      'Konsep anti-penghindaran pajak apakah yang berlaku dalam situasi ini menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Aturan CFC (Controlled Foreign Company), yang dapat mengatribusikan penghasilan pasif tertentu entitas terkendali sebagai deemed dividend kepada wajib pajak dalam negeri sesuai ketentuan domestik',
      },
      {
        key: 'B',
        text: 'Aturan PPh Pasal 15 tentang norma penghitungan khusus pelayaran dan penerbangan luar negeri',
      },
      {
        key: 'C',
        text: 'Aturan Tie-Breaker Rule untuk membagi dua status kewarganegaraan perusahaan',
      },
      {
        key: 'D',
        text: 'Aturan PSAK 212 yang menghapus kewajiban pajak kini apabila dividen belum ditransfer tunai',
      },
    ],
    correctKey: 'A',
    explanation:
      'Aturan CFC (Controlled Foreign Company) mencegah penundaan atau pengalihan penghasilan pasif ke entitas luar negeri yang dikendalikan untuk menunda pajak, antara lain melalui mekanisme penetapan saat diperolehnya dividen (deemed dividend) sesuai ketentuan Indonesia.',
    keyTerms: ['CFC'],
  },
  {
    id: 'e139',
    number: 139,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Thin Capitalization vs DER',
    caseTitle: 'Kaitan Konsep Permodalan Tipis dengan Pengurangan Beban Bunga',
    scenario:
      'Pemegang saham lebih memilih menyuntikkan dana berupa utang berbunga besar daripada setoran modal ekuitas ke perusahaan anak di Indonesia.',
    questionText:
      'Mengapa praktik "Thin Capitalization" menjadi perhatian dalam perpajakan internasional dan UKP C?',
    options: [
      {
        key: 'A',
        text: 'Karena pembiayaan yang didominasi utang dibandingkan modal menimbulkan beban bunga tinggi yang berisiko menggerus basis pajak (laba kena pajak), sehingga dibatasi melalui aturan rasio DER atau pembatasan biaya pinjaman',
      },
      {
        key: 'B',
        text: 'Karena pembayaran dividen kepada pemegang saham merupakan biaya deductible sehingga mengurangi PKP lebih cepat',
      },
      {
        key: 'C',
        text: 'Karena Thin Capitalization berarti perusahaan memiliki modal ekuitas terlalu besar tanpa utang sama sekali',
      },
      {
        key: 'D',
        text: 'Karena bunga pinjaman bank selalu bersifat non-deductible meski rasio utang terhadap modal sangat kecil',
      },
    ],
    correctKey: 'A',
    explanation:
      'Thin Capitalization (Permodalan Tipis) terjadi saat struktur pendanaan didominasi utang dibanding modal untuk menggerus laba kena pajak lewat beban bunga. Di Indonesia hal ini diuji terkait rasio utang terhadap modal (DER) dan aturan pembatasan biaya pinjaman.',
    keyTerms: ['Thin Capitalization', 'DER'],
  },
  {
    id: 'e140',
    number: 140,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Treaty Shopping — Pengaturan Struktur Perantara',
    caseTitle: 'Mendeteksi Ciri Utama Penyalahgunaan Pemanfaatan P3B',
    scenario:
      'Sebuah grup investasi mendirikan perusahaan perantara tanpa pegawai aktif dan tanpa kegiatan usaha riil di Negara Mitra Y semata-mata untuk mengklaim tarif P3B 5% atas dividen dari Indonesia.',
    questionText:
      'Istilah dan tiga pengujian yang relevan untuk menangkal skema tersebut adalah:',
    options: [
      {
        key: 'A',
        text: 'Treaty Shopping; dicegah melalui uji tujuan utama (principal purpose test), uji Beneficial Owner (BO), dan ketentuan anti-penyalahgunaan P3B sesuai aturan',
      },
      {
        key: 'B',
        text: 'Tax Base Shopping; dicegah dengan menghitung ulang nilai penyusutan fiskal perusahaan di Indonesia',
      },
      {
        key: 'C',
        text: 'Dual Residence; diselesaikan dengan membandingkan kewarganegaraan pemegang saham di paspor',
      },
      {
        key: 'D',
        text: 'Withholding Credit Shopping; diselesaikan dengan menerbitkan Bupot PPh Pasal 22 impor',
      },
    ],
    correctKey: 'A',
    explanation:
      'Skema mendirikan entitas perantara tanpa substansi ekonomi semata-mata guna meraih manfaat tarif P3B disebut Treaty Shopping (Penyalahgunaan Pemanfaatan P3B). Pencegahannya menggunakan uji tujuan utama, Beneficial Owner, dan ketentuan anti-penyalahgunaan perjanjian.',
    keyTerms: ['Treaty Shopping & BO', 'P3B / DTA'],
  },
  {
    id: 'e141',
    number: 141,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Beneficial Owner (BO) — Dasar Pembuktian Substantif',
    caseTitle: 'Parameter Analisis Status Pemilik Manfaat Sebenarnya',
    scenario:
      'Untuk menguji apakah penerima pembayaran royalti dari Indonesia benar-benar memenuhi syarat BO pada P3B, konsultan menelaah profil penerima di luar negeri.',
    questionText:
      'Dasar analisis manakah yang dipakai untuk menentukan status BO menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Berdasarkan fakta, kontrak, risiko yang ditanggung, dan substansi transaksi—apakah penerima benar-benar memiliki hak menikmati serta mengendalikan penghasilan dan bukan sekadar penerima formal',
      },
      {
        key: 'B',
        text: 'Cukup melihat kop surat dan alamat kantor pos penerima di negara mitra P3B',
      },
      {
        key: 'C',
        text: 'Hanya melihat apakah perusahaan penerima baru berdiri lebih dari satu bulan di negara mitra',
      },
      {
        key: 'D',
        text: 'Berdasarkan apakah bank pengirim di Indonesia bersedia mentransfer dana dalam mata uang dolar AS',
      },
    ],
    correctKey: 'A',
    explanation:
      'Entri BO (Beneficial Owner / Pemilik Manfaat Sebenarnya) di Kamus UKP C menegaskan bahwa pengujian tidak berhenti pada formalitas atau SKD saja, melainkan dilakukan berdasarkan fakta, kontrak, risiko, dan substansi transaksi.',
    keyTerms: ['Treaty Shopping & BO', 'CoR / SKD'],
  },
  {
    id: 'e142',
    number: 142,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Pemotong (Withholding Agent) vs Pemungut (Tax Collector)',
    caseTitle: 'Mengklasifikasikan Peran Pihak yang Menahan dan Menyetor Pajak',
    scenario:
      'Dalam satu pekan, dua peristiwa terjadi: (1) PT A memotong pajak saat membayar honorarium konsultan lokal; (2) Direktorat Jenderal Bea dan Cukai (atau instansi ditunjuk) memungut pajak saat PT A mengimpor bahan baku.',
    questionText:
      'Bagaimana penamaan peran yang tepat untuk PT A (peristiwa 1) dan pihak yang ditunjuk peraturan (peristiwa 2)?',
    options: [
      {
        key: 'A',
        text: 'PT A bertindak sebagai Pemotong Pajak (Withholding Agent), sedangkan pihak yang ditunjuk pada peristiwa 2 bertindak sebagai Pemungut Pajak (Tax Collector)',
      },
      {
        key: 'B',
        text: 'PT A bertindak sebagai Tax Collector, sedangkan bea cukai bertindak sebagai Withholding Agent',
      },
      {
        key: 'C',
        text: 'Keduanya bertindak sebagai Subjek Pajak Luar Negeri karena terkait bahan baku impor',
      },
      {
        key: 'D',
        text: 'Keduanya bertindak sebagai Beneficial Owner atas objek pajak yang disetorkan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pemotong Pajak (Withholding Agent) memotong pajak dari pembayaran penghasilan kepada penerima (misal PPh 23 atas jasa), sedangkan Pemungut Pajak (Tax Collector) ditunjuk oleh peraturan untuk memungut pajak dari transaksi tertentu (misal PPh 22 atas impor atau pembelian instansi tertentu).',
    keyTerms: ['Pemotong & Pemungut', 'PPh Pasal 22', 'PPh Pasal 23'],
  },
  {
    id: 'e143',
    number: 143,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 21 — Subjek dan Rekonsiliasi Tahunan',
    caseTitle: 'Identifikasi Objek Income Tax Article 21 dan Kewajiban Akhir Tahun',
    scenario:
      'Seorang karyawan tetap dan seorang pembicara seminar independen (orang pribadi dalam negeri) menerima imbalan dari PT Mitra.',
    questionText:
      'Atas pembayaran kepada kedua orang pribadi dalam negeri tersebut, aturan pemotongan yang berlaku dan catatan teknisnya di Kamus UKP C adalah:',
    options: [
      {
        key: 'A',
        text: 'Keduanya dipotong PPh Pasal 21 (Income Tax Article 21), dengan memperhatikan ketentuan tarif efektif (TER) dan rekonsiliasi tahunan bagi pegawai sesuai ketentuan yang berlaku',
      },
      {
        key: 'B',
        text: 'Karyawan tetap dipotong PPh Pasal 21, sedangkan pembicara orang pribadi dalam negeri dipotong PPh Pasal 23 tarif 2%',
      },
      {
        key: 'C',
        text: 'Pembicara seminar dipotong PPh Pasal 26 karena tidak memiliki kontrak kerja pegawai tetap',
      },
      {
        key: 'D',
        text: 'Gaji karyawan tidak perlu dipotong oleh perusahaan karena seluruh karyawan cukup menghitung sendiri saat lapor SPT Tahunan',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 21 (Income Tax Article 21) berlaku atas penghasilan sehubungan dengan pekerjaan, jasa, atau kegiatan yang diterima orang pribadi dalam negeri (baik karyawan maupun tenaga ahli/pembicara orang pribadi). Gunakan ketentuan TER dan rekonsiliasi tahunan yang berlaku.',
    keyTerms: ['PPh Pasal 21'],
  },
  {
    id: 'e144',
    number: 144,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 22 — Sifat Kredit atau Final',
    caseTitle: 'Menelaah Implikasi PPh Pasal 22 pada Akhir Tahun Pajak',
    scenario:
      'Dalam satu tahun, sebuah perusahaan memiliki bukti pungut PPh Pasal 22 atas kegiatan impor barang modal dan juga bertransaksi pada komoditas tertentu yang aturan PPh 22-nya bersifat final.',
    questionText:
      'Prinsip penanganan yang tepat sesuai catatan PPh Pasal 22 di Kamus UKP C adalah:',
    options: [
      {
        key: 'A',
        text: 'Memeriksa ketentuan khusus setiap transaksi PPh 22 karena sifat kredit pajak atau final bergantung pada jenis transaksinya (tidak bisa disamaratakan)',
      },
      {
        key: 'B',
        text: 'Menganggap semua PPh Pasal 22 selalu bersifat nonfinal dan langsung dikreditkan seluruhnya',
      },
      {
        key: 'C',
        text: 'Menganggap semua PPh Pasal 22 selalu bersifat final seperti PPh Pasal 4(2) sewa gedung',
      },
      {
        key: 'D',
        text: 'Menggolongkan seluruh pungutan PPh Pasal 22 sebagai beban gaji deductible di laporan laba rugi',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan entri PPh Pasal 22 di Kamus UKP C menegaskan bahwa sifat kredit atau final bergantung pada jenis transaksi dan ketentuan khususnya—misalnya PPh 22 impor bersifat kredit pajak, sedangkan PPh 22 atas penjualan BBM tertentu kepada penyalur bersifat final.',
    keyTerms: ['PPh Pasal 22', 'Bupot & Bukti Pungut'],
  },
  {
    id: 'e145',
    number: 145,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 23 — Pembedaan Jenis Sewa',
    caseTitle: 'Sewa Kendaraan/Alat Berat vs Sewa Tanah/Bangunan',
    scenario:
      'PT Logistik menyewa lima unit truk pengangkut dan satu gedung kantor milik dua vendor berbentuk PT dalam negeri.',
    questionText:
      'Berdasarkan cakupan objek di Kamus UKP C, bagaimana pemotongan WHT yang benar atas kedua transaksi sewa tersebut?',
    options: [
      {
        key: 'A',
        text: 'Sewa truk (sewa selain tanah/bangunan) dipotong PPh Pasal 23 (nonfinal/kredit pajak), sedangkan sewa gedung kantor (tanah/bangunan) dipotong PPh Pasal 4 ayat (2) Final',
      },
      {
        key: 'B',
        text: 'Keduanya dipotong PPh Pasal 23 karena pemilik kedua aset sama-sama berbentuk PT dalam negeri',
      },
      {
        key: 'C',
        text: 'Keduanya dipotong PPh Pasal 4 ayat (2) Final agar tidak perlu menerbitkan bukti potong',
      },
      {
        key: 'D',
        text: 'Sewa truk dipotong PPh Pasal 15 pelayaran/angkutan, sedangkan sewa gedung dipotong PPh Pasal 22',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 23 mencakup sewa sehubungan dengan penggunaan harta selain tanah dan/atau bangunan (bersifat kredit pajak), sedangkan sewa tanah dan/atau bangunan dikenai PPh Final Pasal 4 ayat (2).',
    keyTerms: ['PPh Pasal 23', 'PPh Pasal 4 ayat (2)'],
  },
  {
    id: 'e146',
    number: 146,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 26 — Penerima BUT vs Non-BUT',
    caseTitle: 'Membedakan Pemotongan Jasa ke BUT di Indonesia vs ke SPLN Tanpa BUT',
    scenario:
      'PT Konstruksi membayar imbalan jasa teknik kepada dua entitas asing: (1) Entitas X yang telah berstatus BUT terdaftar di Jakarta, dan (2) Entitas Y di luar negeri yang tidak memiliki BUT di Indonesia.',
    questionText:
      'Bagaimana penerapan PPh Pasal 26 dan PPh Pasal 23 yang tepat menurut definisi di Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Pembayaran jasa kepada BUT Entitas X mengikuti mekanisme pemotongan PPh Pasal 23 (sama dengan WP dalam negeri), sedangkan pembayaran ke Entitas Y (SPLN selain BUT) dikenai PPh Pasal 26 dengan memperhatikan P3B',
      },
      {
        key: 'B',
        text: 'Keduanya wajib dipotong PPh Pasal 26 tarif 20% karena sama-sama berasal dari negara asing',
      },
      {
        key: 'C',
        text: 'Keduanya bebas dari pemotongan PPh apa pun di Indonesia',
      },
      {
        key: 'D',
        text: 'Pembayaran ke BUT Entitas X dipotong PPh Pasal 26, sedangkan pembayaran ke Entitas Y dipotong PPh Pasal 21',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kamus UKP C secara eksplisit menyatakan bahwa PPh Pasal 23 berlaku atas penghasilan tertentu yang diterima WP dalam negeri atau BUT, sedangkan PPh Pasal 26 berlaku atas penghasilan bersumber dari Indonesia yang diterima WP luar negeri selain BUT.',
    keyTerms: ['PPh Pasal 26', 'PPh Pasal 23', 'BUT'],
  },
  {
    id: 'e147',
    number: 147,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Final vs Nonfinal (Bab 6)',
    caseTitle: 'Menguji Dampak Sifat Final di Rekonsiliasi SPT Badan',
    scenario:
      'Sebuah perusahaan jasa memiliki pendapatan usaha nonfinal Rp5 miliar dan pendapatan sewa gedung Rp500 juta yang telah dipotong PPh Final Pasal 4(2) sebesar Rp50 juta.',
    questionText:
      'Berdasarkan perbedaan PPh Final vs Nonfinal di Bab 6 Kamus UKP C, perlakuan yang benar pada SPT Tahunan PPh Badan adalah:',
    options: [
      {
        key: 'A',
        text: 'Penghasilan sewa Rp500 juta (beserta biaya terkaitnya) dikeluarkan dari penghitungan PKP reguler melalui koreksi fiskal, dan PPh Final Rp50 juta tidak dapat dikreditkan terhadap PPh Badan nonfinal',
      },
      {
        key: 'B',
        text: 'Penghasilan sewa Rp500 juta tetap dihitung ke dalam PKP reguler lalu Rp50 juta dikreditkan penuh sebagai pengurang PPh Terutang Badan',
      },
      {
        key: 'C',
        text: 'PPh Final Rp50 juta diakui sebagai DTA (Aset Pajak Tangguhan) di neraca PSAK 212',
      },
      {
        key: 'D',
        text: 'Pendapatan sewa tersebut dilaporkan dalam SPT Masa PPh Pasal 22 impor',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Final diselesaikan dengan mekanisme final sehingga tidak digabungkan dalam penghitungan PKP PPh Badan nonfinal dan tidak menjadi kredit pajak. Berbeda dari PPh nonfinal (seperti PPh 23) yang penghasilannya masuk PKP dan bukti potongnya dapat dikreditkan.',
    keyTerms: ['PPh Pasal 4 ayat (2)', 'Kredit Pajak'],
  },
  {
    id: 'e148',
    number: 148,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 15 — Sektor dan Skema Pemajakan Khusus',
    caseTitle: 'Identifikasi Sektor yang Menggunakan Norma Penghitungan Khusus Pasal 15',
    scenario:
      'Dalam kajian kasus lintas sektor, tim pajak menghadapi entitas yang bergerak di bidang jasa pelayaran laut komersial maupun penerbangan tertentu.',
    questionText:
      'Catatan penting apakah yang ditekankan Kamus UKP C terkait PPh Pasal 15 pada sektor tersebut?',
    options: [
      {
        key: 'A',
        text: 'Memastikan sektor, subjek (dalam negeri atau luar negeri), dan skema pemajakan khusus (norma penghitungan khusus serta sifat final/nonfinalnya) telah diidentifikasi dengan tepat sesuai peraturan pelaksanaan Pasal 15',
      },
      {
        key: 'B',
        text: 'Menghitung PPh Pasal 15 hanya untuk gaji awak kapal dan bukan atas peredaran bruto usaha pelayaran',
      },
      {
        key: 'C',
        text: 'Menyamakan seluruh perusahaan pelayaran dengan perusahaan dagang biasa agar tidak memakai norma khusus',
      },
      {
        key: 'D',
        text: 'Menggunakan PPh Pasal 15 untuk memotong biaya sewa gedung kantor pusat perusahaan manufaktur',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 15 menerapkan norma penghitungan khusus untuk sektor tertentu berkarakteristik khusus (seperti pelayaran atau penerbangan tertentu). Catatan kamus: pastikan sektor, subjek (DN vs LN), dan skema pemajakan yang tepat.',
    keyTerms: ['PPh Pasal 15'],
  },
  {
    id: 'e149',
    number: 149,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Verifikasi Unsur Bupot Sebelum Dikreditkan',
    caseTitle: 'Menghindari Kredit Pajak Cacat Akibat Salah Identitas pada Bupot',
    scenario:
      'Saat menerima Bupot PPh Pasal 23 dari klien, staf pajak PT Prima mendapati nama dan NPWP penerima yang tertera ternyata milik vendor lain, meskipun nilai potongan benar.',
    questionText:
      'Berdasarkan entri Bukti Potong (Bupot) di Kamus UKP C, langkah apa yang wajib ditempuh?',
    options: [
      {
        key: 'A',
        text: 'Meminta pembetulan/penerbitan ulang Bupot kepada pihak pemotong, karena keabsahan pengkreditan mensyaratkan ketepatan identitas, masa pajak, dasar pengenaan, tarif, dan nilai pajak',
      },
      {
        key: 'B',
        text: 'Tetap mengkreditkan Bupot tersebut di SPT Badan karena yang penting uang pajak sudah dipotong oleh klien',
      },
      {
        key: 'C',
        text: 'Mengubah nama di file PDF bukti potong secara manual tanpa menghubungi pemotong pajak',
      },
      {
        key: 'D',
        text: 'Mengganti jenis Bupot tersebut menjadi Bukti Penerimaan Elektronik (BPE) di Coretax',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bupot (Withholding Tax Certificate) menjadi dasar kredit pajak nonfinal sepanjang sah dan memenuhi syarat. Kamus UKP C mengingatkan agar selalu memeriksa identitas, masa pajak, dasar pengenaan, tarif, dan nilai pajak sebelum dikreditkan.',
    keyTerms: ['Bupot & Bukti Pungut', 'Kredit Pajak'],
  },
  {
    id: 'e150',
    number: 150,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Bukti Pungut vs Bukti Potong',
    caseTitle: 'Risiko Mengabaikan Identifikasi Jenis Pajak pada Bukti Pungut',
    scenario:
      'Perusahaan menerima beberapa bukti pungut PPh Pasal 22 dari transaksi sepanjang tahun namun langsung membukukan seluruhnya ke akun Uang Muka PPh yang dapat dikreditkan.',
    questionText:
      'Peringatan manakah yang disampaikan Kamus UKP C mengenai Bukti Pungut (Tax Collection Certificate)?',
    options: [
      {
        key: 'A',
        text: 'Jangan menyamakan semua bukti pungut dengan bukti potong; identifikasi jenis pajak dan ketentuan transaksinya untuk memastikan apakah pungutan tersebut memang diperbolehkan sebagai kredit pajak atau bersifat final',
      },
      {
        key: 'B',
        text: 'Bukti pungut hanya diterbitkan untuk transaksi ekspor sehingga tidak pernah masuk pembukuan pajak dalam negeri',
      },
      {
        key: 'C',
        text: 'Seluruh bukti pungut otomatis kedaluwarsa apabila tidak dikreditkan dalam bulan transaksi terjadi',
      },
      {
        key: 'D',
        text: 'Bukti pungut harus dicatat sebagai beban non-deductible di laporan laba rugi',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bukti Pungut (Tax Collection Certificate) membuktikan pungutan pajak oleh pemungut yang ditunjuk untuk mendukung pencatatan dan pengkreditan jika diperbolehkan. Karena ada pungutan yang bersifat final dan ada yang kredit, identifikasi jenis pajaknya adalah keharusan.',
    keyTerms: ['Bupot & Bukti Pungut', 'PPh Pasal 22'],
  },
  {
    id: 'e151',
    number: 151,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Current Tax vs Deferred Tax',
    caseTitle: 'Memisahkan Sumber Beban Pajak Kini dan Beban Pajak Tangguhan',
    scenario:
      'Di laporan laba rugi komersial PT Lestari disajikan dua baris pos di bawah laba sebelum pajak: "Pajak Kini: Rp440 juta" dan "Manfaat Pajak Tangguhan: (Rp33 juta)".',
    questionText:
      'Pernyataan yang benar mengenai perbedaan sumber kedua angka tersebut adalah:',
    options: [
      {
        key: 'A',
        text: 'Pajak Kini (Current Tax) Rp440 juta berasal dari perhitungan PKP menurut ketentuan pajak yang berlaku atas periode berjalan, sedangkan Pajak Tangguhan (Rp33 juta) mencerminkan dampak pajak masa depan dari perbedaan temporer',
      },
      {
        key: 'B',
        text: 'Pajak Kini dihitung dari estimasi perbedaan temporer penyusutan, sedangkan Pajak Tangguhan berasal dari PKP dikalikan tarif 22%',
      },
      {
        key: 'C',
        text: 'Manfaat Pajak Tangguhan sebesar Rp33 juta langsung dibayarkan tunai oleh DJP ke rekening bank PT Lestari',
      },
      {
        key: 'D',
        text: 'Pajak Kini tidak perlu dilaporkan dalam SPT Tahunan PPh Badan jika sudah ada Pajak Tangguhan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pajak Kini (Current Tax) berasal dari ketentuan pajak yang berlaku atas penghasilan kena pajak periode berjalan, bukan dari estimasi beda temporer. Sebaliknya, Pajak Tangguhan (Deferred Tax) mencerminkan konsekuensi pajak masa depan atas perbedaan temporer sesuai PSAK 212.',
    keyTerms: ['Pajak Kini & Tangguhan'],
  },
  {
    id: 'e152',
    number: 152,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Deferred Tax — Pengakuan Dampak Selisih Waktu Penyusutan',
    caseTitle: 'Kaitan Standar PSAK 212 dengan Beda Waktu Penyusutan',
    scenario:
      'Sebuah mesin disusutkan secara komersial Rp100 juta per tahun, sedangkan secara fiskal Rp200 juta per tahun pada tahun pertama.',
    questionText:
      'Konsep akuntansi perpajakan apakah yang muncul dari selisih waktu penyusutan tersebut menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Pajak Tangguhan (Deferred Tax) sesuai PSAK 212 (sebelumnya PSAK 46), tepatnya Liabilitas Pajak Tangguhan (DTL) karena penyusutan fiskal lebih cepat membuat nilai buku fiskal lebih rendah dari nilai tercatat komersial',
      },
      {
        key: 'B',
        text: 'Perbedaan Permanen (Permanent Difference) karena selisih penyusutan tidak akan pernah berbalik sampai kapan pun',
      },
      {
        key: 'C',
        text: 'Aset Pajak Tangguhan (DTA) karena perusahaan membayar pajak kini lebih besar pada tahun pertama',
      },
      {
        key: 'D',
        text: 'Goodwill karena harga perolehan mesin berbeda dengan dasar pengenaan pajaknya',
      },
    ],
    correctKey: 'A',
    explanation:
      'Jika penyusutan fiskal lebih cepat dari komersial, nilai buku fiskal (Tax Base) aset menjadi lebih rendah daripada nilai tercatat komersialnya, sehingga menimbulkan perbedaan temporer kena pajak dan pengakuan Liabilitas Pajak Tangguhan (DTL) sesuai PSAK 212.',
    keyTerms: ['Pajak Kini & Tangguhan', 'DTA & DTL'],
  },
  {
    id: 'e153',
    number: 153,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'DTA — Penilaian Probabilitas Laba Kena Pajak Masa Depan',
    caseTitle: 'Kapan Aset Pajak Tangguhan Tidak Boleh Diakui Penuh',
    scenario:
      'PT Terpuruk memiliki akumulasi rugi fiskal besar, namun proyeksi bisnis menunjukkan perusahaan kemungkinan besar terus merugi dan tidak akan memiliki laba kena pajak memadai sebelum masa kompensasi habis.',
    questionText:
      'Bagaimana perlakuan DTA atas akumulasi rugi fiskal tersebut menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'DTA tidak boleh diakui secara penuh apabila tidak terdapat probabilitas memadai bahwa laba kena pajak masa depan akan tersedia untuk memanfaatkan rugi fiskal tersebut',
      },
      {
        key: 'B',
        text: 'DTA wajib selalu diakui 100% tanpa peduli kondisi keuangan perusahaan di masa mendatang',
      },
      {
        key: 'C',
        text: 'Rugi fiskal langsung diklasifikasikan sebagai Liabilitas Pajak Tangguhan (DTL) untuk menambah beban pajak',
      },
      {
        key: 'D',
        text: 'Rugi fiskal langsung dikreditkan mengurangi utang PPh Pasal 21 karyawan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai definisi dan catatan DTA di Kamus UKP C, DTA atas perbedaan temporer deductible maupun akumulasi rugi fiskal hanya diakui sepanjang kriteria pengakuan terpenuhi, yaitu mempertimbangkan probabilitas tersedianya laba kena pajak masa depan yang memadai.',
    keyTerms: ['DTA & DTL', 'Kompensasi Kerugian Fiskal'],
  },
  {
    id: 'e154',
    number: 154,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'DTL — Tarif Saat Pembalikan',
    caseTitle: 'Mengukur DTL per Aset/Liabilitas dengan Tarif Berlaku Saat Pembalikan',
    scenario:
      'Sebuah perusahaan menelaah kertas kerja DTL atas perbedaan temporer kena pajak dari aset tetap yang akan berbalik pada tahun mendatang.',
    questionText:
      'Bagaimana prinsip pengukuran DTL yang tepat menurut catatan Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Analisis dilakukan per aset/liabilitas dan diukur menggunakan tarif pajak yang diharapkan berlaku pada periode saat perbedaan temporer tersebut berbalik',
      },
      {
        key: 'B',
        text: 'DTL diukur menggunakan rata-rata ETR perusahaan selama lima tahun terakhir',
      },
      {
        key: 'C',
        text: 'DTL hanya dihitung dari denda pajak yang tidak boleh dikurangkan dikalikan tarif PPN 11%',
      },
      {
        key: 'D',
        text: 'Nilai tercatat aset dan Tax Base digabung lalu dibagi dua untuk memperoleh saldo DTL',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kamus UKP C mencatat secara spesifik pada entri DTL (Deferred Tax Liability): analisis dilakukan per aset/liabilitas dan menggunakan tarif pajak yang diharapkan berlaku saat pembalikan.',
    keyTerms: ['DTA & DTL', 'Tax Base'],
  },
  {
    id: 'e155',
    number: 155,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Permanent Difference — Dampak ke ETR Tanpa Pajak Tangguhan',
    caseTitle: 'Fungsi Perbedaan Permanen dalam Analisis Laporan Keuangan',
    scenario:
      'Dalam catatan laporan keuangan terdapat biaya jamuan tanpa daftar nominatif serta pendapatan bunga deposito yang dikenai PPh Final.',
    questionText:
      'Apakah fungsi dan konsekuensi akuntansi dari pos "Permanent Difference" tersebut?',
    options: [
      {
        key: 'A',
        text: 'Menjelaskan mengapa beban pajak efektif (ETR) berbeda dari tarif pajak nominal tanpa menghasilkan pengakuan DTA maupun DTL',
      },
      {
        key: 'B',
        text: 'Menghasilkan saldo DTA atas biaya jamuan tanpa nominatif agar bisa dipulihkan tahun depan',
      },
      {
        key: 'C',
        text: 'Menghasilkan DTL atas pendapatan bunga deposito yang akan dibayar tahun depan ke DJP',
      },
      {
        key: 'D',
        text: 'Mengharuskan perusahaan mengubah laporan keuangan komersial agar identik dengan SPT Badan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Permanent Difference (Perbedaan Permanen) adalah perbedaan antara laba akuntansi dan laba fiskal yang tidak akan berbalik di masa mendatang. Fungsinya menjelaskan mengapa ETR berbeda dari tarif pajak nominal, dan tegasnya tidak pernah menimbulkan DTA atau DTL.',
    keyTerms: ['Temporary & Permanent Difference', 'ETR'],
  },
  {
    id: 'e156',
    number: 156,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Tax Base — Menentukan Beda Temporer Aset/Liabilitas',
    caseTitle: 'Perbandingan Carrying Amount vs Tax Base pada Neraca Fiskal',
    scenario:
      'Pada tanggal neraca, nilai tercatat komersial (carrying amount) mesin adalah Rp900 juta, sedangkan dasar pengenaan pajaknya (Tax Base) Rp700 juta.',
    questionText:
      'Informasi apa yang diperoleh dengan membandingkan kedua nilai tersebut?',
    options: [
      {
        key: 'A',
        text: 'Terdapat perbedaan temporer kena pajak sebesar Rp200 juta (nilai tercatat aset > Tax Base) yang menjadi dasar pengakuan Liabilitas Pajak Tangguhan (DTL)',
      },
      {
        key: 'B',
        text: 'Terdapat DPP PPN sebesar Rp200 juta yang wajib dibuatkan faktur pajak keluaran',
      },
      {
        key: 'C',
        text: 'Terdapat perbedaan permanen Rp200 juta yang dilarang dikurangkan selamanya',
      },
      {
        key: 'D',
        text: 'Terdapat goodwill sebesar Rp200 juta yang harus diamortisasi sebagai harta tak berwujud',
      },
    ],
    correctKey: 'A',
    explanation:
      'Tax Base (Dasar Pengenaan Pajak Aset/Liabilitas) dibandingkan dengan nilai tercatat komersial untuk menentukan apakah terdapat perbedaan temporer. Saat nilai tercatat aset Rp900 juta melebihi Tax Base Rp700 juta, muncul beda temporer kena pajak Rp200 juta yang membentuk DTL.',
    keyTerms: ['Tax Base', 'DTA & DTL'],
  },
  {
    id: 'e157',
    number: 157,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'ETR — Konsistensi Komponen dan Rekonsiliasi Tarif',
    caseTitle: 'Analisis Tarif Pajak Efektif dalam Catatan Atas Laporan Keuangan',
    scenario:
      'Analis keuangan meninjau bagian "Rekonsiliasi Tarif Pajak Efektif" di catatan laporan keuangan PT Global tahun 2026.',
    questionText:
      'Manakah pernyataan yang paling tepat mengenai ETR (Effective Tax Rate)?',
    options: [
      {
        key: 'A',
        text: 'ETR adalah rasio beban pajak terhadap laba sebelum pajak yang definisi dan komponennya harus ditetapkan konsisten; nilainya bisa menyimpang dari 22% akibat beda permanen, pajak final, dan pajak tangguhan',
      },
      {
        key: 'B',
        text: 'ETR selalu dihitung dengan membagi utang pajak akhir tahun terhadap total penjualan bruto',
      },
      {
        key: 'C',
        text: 'ETR adalah tarif tetap 22% yang tercantum dalam undang-undang PPh untuk semua badan usaha',
      },
      {
        key: 'D',
        text: 'ETR hanya menghitung angsuran PPh Pasal 25 tanpa memperhitungkan pajak tangguhan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai entri ETR (Effective Tax Rate) di Kamus UKP C, rasio beban pajak terhadap laba sebelum pajak ini membutuhkan konsistensi komponen dan menjelaskan penyimpangan dari tarif nominal akibat beda permanen, pajak final, dan pajak tangguhan.',
    keyTerms: ['ETR', 'Temporary & Permanent Difference'],
  },
  {
    id: 'e158',
    number: 158,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PSAK 212 — Rujukan Resmi Standar Akuntansi Pajak Penghasilan',
    caseTitle: 'Pembaruan Penomoran Standar Akuntansi Indonesia',
    scenario:
      'Dalam soal ujian UKP Tingkat C edisi 2026 tertulis rujukan standar akuntansi Indonesia bernama PSAK 212.',
    questionText:
      'Kaitan antara PSAK 212 dengan penomoran sebelumnya serta publikasi acuannya menurut Kamus UKP C adalah:',
    options: [
      {
        key: 'A',
        text: 'PSAK 212 adalah penomoran baru dari PSAK 46 tentang Pajak Penghasilan dalam SAK Indonesia yang diterbitkan Ikatan Akuntan Indonesia (IAI)',
      },
      {
        key: 'B',
        text: 'PSAK 212 adalah peraturan menteri keuangan baru pengganti PMK 172 Tahun 2023 tentang Transfer Pricing',
      },
      {
        key: 'C',
        text: 'PSAK 212 hanya mengatur akuntansi perusahaan nirlaba yang dikecualikan dari PPh Badan',
      },
      {
        key: 'D',
        text: 'PSAK 212 menggantikan fungsi SPT Tahunan PPh Badan sehingga perusahaan tidak perlu lapor ke DJP',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bagian 4 dan Bagian 8 Kamus UKP C menjelaskan bahwa PSAK 212 tentang Pajak Penghasilan adalah penomoran baru dari PSAK 46 dalam Standar Akuntansi Keuangan Indonesia yang diterbitkan IAI.',
    keyTerms: ['Pajak Kini & Tangguhan', 'DTA & DTL'],
  },
  {
    id: 'e159',
    number: 159,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Jurnal Pajak — Pemisahan Akun Hak dan Kewajiban Pajak',
    caseTitle: 'Ketelitian Pembukuan Akun Pajak di Buku Besar',
    scenario:
      'Seorang akuntan baru mencatat potongan PPh 23 dari pelanggan, cicilan PPh 25 bulanan, beban PPh kini akhir tahun, dan liabilitas pajak tangguhan ke dalam satu akun tunggal bernama "Beban Pajak".',
    questionText:
      'Berdasarkan catatan Jurnal Pajak (Tax Journal Entries) di Kamus UKP C, mengapa praktik pencatatan tersebut keliru?',
    options: [
      {
        key: 'A',
        text: 'Karena dalam Jurnal Pajak wajib memisahkan akun pajak dibayar di muka (kredit pajak PPh 23/25), utang pajak, beban pajak kini, dan pajak tangguhan agar hak dan kewajiban pajak tercermin akurat di laporan keuangan',
      },
      {
        key: 'B',
        text: 'Karena PPh 23 dan PPh 25 tidak boleh dicatat sama sekali di buku besar sampai perusahaan diperiksa oleh DJP',
      },
      {
        key: 'C',
        text: 'Karena pajak tangguhan harus dicatat sebagai utang bank jangka panjang',
      },
      {
        key: 'D',
        text: 'Karena semua kredit pajak seharusnya langsung mengurangi akun pendapatan penjualan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan entri Jurnal Pajak di Kamus UKP C secara eksplisit menekankan: pisahkan akun pajak dibayar di muka (seperti PPh 23 dipotong atau angsuran PPh 25), utang pajak, beban pajak kini, dan pajak tangguhan agar hak dan kewajiban pajak tercermin tepat dalam buku besar.',
    keyTerms: ['Pajak Kini & Tangguhan', 'Kredit Pajak'],
  },
  {
    id: 'e160',
    number: 160,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Akuisisi Saham vs Akuisisi Aset & Nilai Buku Merger',
    caseTitle: 'Konsekuensi Pajak pada Restrukturisasi Usaha (Bab 4)',
    scenario:
      'PT Induk berencana mengambil alih kendali PT Target (Akuisisi), lalu mempertimbangkan menggabungkan kedua badan usaha menjadi satu entitas (Merger) atau membubarkan satu anak usaha (Likuidasi).',
    questionText:
      'Pernyataan manakah yang paling tepat sesuai catatan pada istilah Akuisisi, Merger, dan Likuidasi di Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Akuisisi saham vs akuisisi aset memiliki konsekuensi pajak yang berbeda; nilai buku atau nilai pasar pada Merger mengikuti persetujuan/aturan pajak; dan pembubaran lewat Likuidasi tidak otomatis menghapus kewajiban pajak yang belum diselesaikan',
      },
      {
        key: 'B',
        text: 'Akuisisi saham dan akuisisi aset selalu dikenai perlakuan pajak yang identik, sementara Merger otomatis bebas persetujuan DJP',
      },
      {
        key: 'C',
        text: 'Dalam Likuidasi, sisa kas dibagikan kepada pemegang saham terlebih dahulu sebelum melunasi utang pajak negara',
      },
      {
        key: 'D',
        text: 'Merger selalu menghasilkan goodwill fiskal yang otomatis boleh diamortisasi tanpa aturan pajak khusus',
      },
    ],
    correctKey: 'A',
    explanation:
      'Semua catatan penting Bab 4 Kamus UKP C dirangkum di sini: akuisisi saham berbeda konsekuensi pajaknya dari akuisisi aset; pengalihan aset pada merger (nilai buku vs nilai pasar) wajib mengikuti persetujuan dan aturan pajak; dan pembubaran badan lewat likuidasi tidak otomatis menghapus kewajiban pajak yang belum dilunasi.',
    keyTerms: ['Restrukturisasi & Goodwill'],
  },
  {
    id: 'e161',
    number: 161,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Integrasi NIK-NPWP, NITKU, dan Pemadanan Data',
    caseTitle: 'Membedakan Identitas Wajib Pajak Orang Pribadi dan Identitas Lokasi Usaha',
    scenario:
      'Pada sistem Coretax DJP, karyawan PT Sejahtera memakai identitas kependudukan untuk administrasi pajak, sementara perusahaan memiliki kantor pusat di Jakarta dan cabang operasional di Medan.',
    questionText:
      'Penggunaan singkatan administrasi yang benar untuk karyawan dan cabang Medan berturut-turut adalah:',
    options: [
      {
        key: 'A',
        text: 'NIK (Nomor Induk Kependudukan) yang telah dipadankan digunakan sebagai NPWP bagi karyawan orang pribadi, dan NITKU (Nomor Identitas Tempat Kegiatan Usaha) mengidentifikasi lokasi cabang di Medan',
      },
      {
        key: 'B',
        text: 'NITKU digunakan sebagai pengganti KTP karyawan, sedangkan NIK digunakan untuk cabang di Medan',
      },
      {
        key: 'C',
        text: 'NTPN digunakan sebagai identitas lokasi cabang, dan BPE digunakan sebagai NPWP karyawan',
      },
      {
        key: 'D',
        text: 'Baik karyawan maupun cabang Medan cukup menggunakan satu nomor BPN yang sama',
      },
    ],
    correctKey: 'A',
    explanation:
      'NIK (Nomor Induk Kependudukan) digunakan sebagai NPWP bagi wajib pajak orang pribadi sesuai ketentuan integrasi/pemadanan, sedangkan NITKU (Nomor Identitas Tempat Kegiatan Usaha) digunakan untuk mengidentifikasi lokasi atau unit tempat kegiatan usaha/cabang wajib pajak.',
    keyTerms: ['NPWP, NIK & NITKU'],
  },
  {
    id: 'e162',
    number: 162,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Peta Belajar, Tax Haven, dan Rujukan Resmi UKP C',
    caseTitle: 'Keterkaitan Tax Haven, Coretax, NTPN/BPN/BPE, dan Rujukan Primer UKP C',
    scenario:
      'Di Bagian 7 dan 8 Kamus UKP C, peserta diingatkan mengenai topik Tax Haven, sistem Coretax DJP, dokumen BPN/NTPN vs BPE, serta cara menggunakan bahan belajar mandiri.',
    questionText:
      'Manakah pernyataan yang paling tepat mengenai rujukan belajar dan fungsi administrasi yang tercantum pada bagian akhir Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'BPN yang memuat NTPN memvalidasi penyetoran kas negara (berbeda dari BPE sebagai tanda terima pelaporan SPT di Coretax DJP), dan untuk persiapan UKP C peserta tetap harus merujuk ketentuan primer (UU, PP, PMK 172/2023, PER DJP, P3B, dan PSAK 212)',
      },
      {
        key: 'B',
        text: 'Kamus Istilah menggantikan seluruh undang-undang dan peraturan pajak sehingga peserta dilarang membaca PMK atau P3B asli',
      },
      {
        key: 'C',
        text: 'Tax Haven adalah sistem administrasi terintegrasi milik DJP yang menggantikan aplikasi pelaporan SPT elektronik',
      },
      {
        key: 'D',
        text: 'BPE (Bukti Penerimaan Elektronik) menjadi bukti sah telah disetornya uang pajak ke kas negara tanpa memerlukan NTPN',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bagian 5, 7, dan 8 Kamus UKP C menegaskan: (1) BPN & NTPN adalah bukti penyetoran kas negara sedangkan BPE adalah bukti penyampaian SPT elektronik di Coretax DJP; (2) kamus ini adalah bahan belajar konseptual yang tidak menggantikan ketentuan primer (UU, PP, PMK termasuk PMK 172/2023, PER DJP, P3B, dan PSAK 212).',
    keyTerms: ['NTPN, BPN, BPE & Coretax'],
  },
];
