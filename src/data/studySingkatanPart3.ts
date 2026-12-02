import { Question } from '../types';

export const STUDY_SINGKATAN_PART3: Question[] = [
  {
    id: 's101',
    number: 101,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'SPDN — Subjek Pajak Dalam Negeri',
    caseTitle: 'Kriteria Dasar dan Cakupan Kewajiban Pajak SPDN',
    scenario:
      'Dalam Bab 1 Kamus UKP C dijelaskan singkatan "SPDN" sebagai dasar penentuan status perpajakan badan usaha di Indonesia.',
    questionText:
      'Apa kepanjangan SPDN dan konsekuensi utama status tersebut menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Subjek Pajak Dalam Negeri; badan yang didirikan atau bertempat kedudukan di Indonesia dan mencakup kewajiban pajak atas penghasilan dalam maupun luar negeri sesuai ketentuan',
      },
      {
        key: 'B',
        text: 'Surat Pemberitahuan Dana Nasional; laporan wajib untuk setiap rekening bank perusahaan di dalam negeri',
      },
      {
        key: 'C',
        text: 'Status Pengusaha Dalam Negeri; otomatis menjadikan badan sebagai Pengusaha Kena Pajak (PKP) untuk PPN',
      },
      {
        key: 'D',
        text: 'Subjek Pajak Daerah Nasional; hanya dikenai pajak atas penghasilan yang berasal dari satu provinsi pendirian',
      },
    ],
    correctKey: 'A',
    explanation:
      'SPDN adalah Subjek Pajak Dalam Negeri. Untuk badan, antara lain badan yang didirikan atau bertempat kedudukan di Indonesia, sehingga kewajiban pajaknya mencakup penghasilan dari dalam maupun luar negeri (worldwide income) sesuai ketentuan. Catatan penting di kamus: status subjek pajak (SPDN) berbeda dari status PKP untuk PPN.',
    keyTerms: ['SPDN', 'PKP (PPh)'],
  },
  {
    id: 's102',
    number: 102,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'SPLN — Subjek Pajak Luar Negeri',
    caseTitle: 'Pemajakan SPLN Saat Menerima Royalti dari Indonesia',
    scenario:
      'Sebuah PT di Indonesia membayarkan royalti kepada perusahaan teknologi di luar negeri yang tidak memiliki kantor maupun pendirian di Indonesia.',
    questionText:
      'Dalam terminologi UKP C, pihak penerima luar negeri tersebut berstatus SPLN. Apa kepanjangan SPLN dan mekanisme pemajakannya?',
    options: [
      {
        key: 'A',
        text: 'Subjek Pajak Luar Negeri; dianalisis sumber penghasilannya, pemotongan PPh Pasal 26, serta P3B jika persyaratan administratif dan substantif terpenuhi',
      },
      {
        key: 'B',
        text: 'Sistem Pelaporan Laba Negara; penghasilannya langsung digabung dengan SPT Tahunan PT Indonesia',
      },
      {
        key: 'C',
        text: 'Subjek Pajak Lintas Negara; otomatis bebas pajak di Indonesia cukup dengan mencantumkan alamat luar negeri di faktur',
      },
      {
        key: 'D',
        text: 'Surat Pemberitahuan Luar Negeri; wajib melaporkan seluruh penghasilan globalnya ke DJP Indonesia',
      },
    ],
    correctKey: 'A',
    explanation:
      'SPLN (Subjek Pajak Luar Negeri) adalah subjek pajak yang tidak memenuhi kriteria SPDN dan memperoleh penghasilan dari Indonesia atau menjalankan usaha melalui BUT di Indonesia. Saat membayar royalti ke SPLN non-BUT, dianalisis sumber penghasilan, PPh Pasal 26, dan P3B — dengan catatan tarif P3B tidak otomatis berlaku tanpa memeriksa syarat administratif dan substantif.',
    keyTerms: ['SPLN', 'PPh Pasal 26', 'P3B / DTA'],
  },
  {
    id: 's103',
    number: 103,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'BUT — Bentuk Usaha Tetap & PE',
    caseTitle: 'Padanan Inggris dan Prinsip Analisis Kehadiran Usaha Asing',
    scenario:
      'Sebuah korporasi teknik dari luar negeri menjalankan proyek konstruksi di Indonesia selama jangka waktu tertentu. Tim pajak menyebut istilah "BUT" dan "PE".',
    questionText:
      'Manakah pernyataan yang paling tepat mengenai singkatan BUT dan padanannya PE menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'BUT adalah Bentuk Usaha Tetap (bahasa Inggris: Permanent Establishment / PE), dan analisisnya harus membaca definisi hukum domestik bersama definisi dalam P3B',
      },
      {
        key: 'B',
        text: 'BUT adalah Badan Usaha Terpadu, sedangkan PE adalah Pajak Ekspor yang hanya berlaku di kepabeanan',
      },
      {
        key: 'C',
        text: 'BUT hanya berlaku bagi orang pribadi asing, sedangkan PE hanya berlaku bagi perusahaan multinasional',
      },
      {
        key: 'D',
        text: 'Jika kontrak proyek menyebut bukan BUT, maka ketentuan dalam P3B dan undang-undang domestik otomatis gugur',
      },
    ],
    correctKey: 'A',
    explanation:
      'BUT (Bentuk Usaha Tetap) memiliki padanan bahasa Inggris Permanent Establishment (PE). BUT menjadi dasar pemajakan di Indonesia atas laba usaha pihak luar negeri yang memiliki kehadiran usaha tertentu (kantor, proyek, agen, dll.). Dalam praktik UKP C, definisi domestik dan definisi dalam P3B wajib dibaca bersama.',
    keyTerms: ['BUT', 'P3B / DTA'],
  },
  {
    id: 's104',
    number: 104,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh — Pajak Penghasilan',
    caseTitle: 'Definisi Dasar Penghasilan dan Tiga Klasifikasi Penerimaan',
    scenario:
      'Seorang pemula belajar perpajakan menemukan singkatan paling dasar yaitu "PPh" di seluruh modul UKP Tingkat C.',
    questionText:
      'Berdasarkan Kamus UKP C, apa arti "penghasilan" sebagai objek PPh (Pajak Penghasilan) dan kapan istilah ini digunakan saat menelaah penerimaan?',
    options: [
      {
        key: 'A',
        text: 'Tambahan kemampuan ekonomis yang diterima atau diperoleh wajib pajak sesuai ketentuan; digunakan untuk menentukan apakah penerimaan adalah objek pajak reguler, bukan objek pajak, atau dikenai PPh Final',
      },
      {
        key: 'B',
        text: 'Seluruh arus kas masuk di rekening bank termasuk setoran modal pemilik dan pinjaman bank tanpa pengecualian',
      },
      {
        key: 'C',
        text: 'Hanya laba bersih setelah pajak yang dibagikan dalam Rapat Umum Pemegang Saham tahunan',
      },
      {
        key: 'D',
        text: 'Pungutan atas konsumsi barang mewah dan jasa kena pajak di dalam daerah pabean',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh adalah Pajak Penghasilan, yaitu pajak atas penghasilan berupa tambahan kemampuan ekonomis yang diterima atau diperoleh wajib pajak sesuai ketentuan. Dalam analisis transaksi, setiap penerimaan diuji apakah termasuk objek PPh reguler, bukan objek pajak, atau dikenai PPh Final.',
    keyTerms: ['PPh', 'PPh Pasal 4 ayat (2)'],
  },
  {
    id: 's105',
    number: 105,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'SPT Tahunan PPh Badan',
    caseTitle: 'Fungsi dan Syarat Konsistensi SPT Tahunan PPh Badan',
    scenario:
      'Menjelang akhir bulan keempat setelah tahun buku berakhir, divisi pajak menyiapkan "SPT Tahunan PPh Badan".',
    questionText:
      'Apa kepanjangan dan hal utama yang wajib dipastikan sebelum SPT Tahunan PPh Badan disampaikan ke DJP?',
    options: [
      {
        key: 'A',
        text: 'Surat Pemberitahuan Tahunan Pajak Penghasilan Badan; angka laba fiskal, kredit pajak, PPh terutang, dan angsuran PPh 25 harus konsisten dengan laporan keuangan dan bukti potong/pungut',
      },
      {
        key: 'B',
        text: 'Surat Pengesahan Tagihan Tahunan; hanya melaporkan total omzet bruto tanpa rekonsiliasi biaya',
      },
      {
        key: 'C',
        text: 'Sertifikat Pembayaran Terakhir Badan; digunakan menggantikan fungsi Bukti Penerimaan Negara (BPN)',
      },
      {
        key: 'D',
        text: 'Surat Penetapan Tarif Tahunan; diterbitkan oleh DJP untuk menentukan tarif khusus setiap perusahaan',
      },
    ],
    correctKey: 'A',
    explanation:
      'SPT Tahunan PPh Badan (Surat Pemberitahuan Tahunan Pajak Penghasilan Badan) adalah sarana pelaporan wajib pajak badan atas penghitungan dan pembayaran pajak selama satu tahun pajak. Sebelum disampaikan, angka SPT harus direkonsiliasi dan konsisten dengan laporan keuangan serta bukti potong/pungut.',
    keyTerms: ['SPT Tahunan PPh Badan', 'Kredit Pajak', 'PPh Pasal 25'],
  },
  {
    id: 's106',
    number: 106,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PKP — Penghasilan Kena Pajak vs Pengusaha Kena Pajak',
    caseTitle: 'Membedakan PKP (Taxable Income) di PPh Badan dari PKP di PPN',
    scenario:
      'Dalam dua bab berbeda, Anda melihat singkatan yang sama persis: "PKP". Di PPh Badan disebut "PKP (Taxable Income)".',
    questionText:
      'Bagaimana cara terbentuknya PKP dalam konteks PPh Badan dan apa bedanya dengan PKP dalam konteks PPN?',
    options: [
      {
        key: 'A',
        text: 'PKP PPh adalah Penghasilan Kena Pajak (laba komersial dikoreksi fiskal lalu dikurangi kompensasi rugi fiskal yang masih berlaku), sedangkan PKP PPN adalah Pengusaha Kena Pajak',
      },
      {
        key: 'B',
        text: 'PKP PPh adalah Penghasilan Kotor Perusahaan sebelum dikurangi biaya operasional, sedangkan PKP PPN adalah Pajak Keluaran Perusahaan',
      },
      {
        key: 'C',
        text: 'Keduanya bermakna sama yaitu setiap perusahaan yang omzetnya di atas Rp4,8 miliar wajib membayar PPN dan PPh',
      },
      {
        key: 'D',
        text: 'PKP PPh dihitung langsung dari laba komersial tanpa koreksi fiskal maupun kompensasi kerugian',
      },
    ],
    correctKey: 'A',
    explanation:
      'Singkatan PKP memiliki dua makna bergantung konteksnya: dalam PPh Badan, PKP adalah Penghasilan Kena Pajak (Taxable Income) yang diperoleh dari penghasilan neto fiskal dikurangi kompensasi kerugian fiskal; sedangkan dalam PPN, PKP berarti Pengusaha Kena Pajak.',
    keyTerms: ['PKP (PPh)', 'Koreksi Fiskal', 'Kompensasi Kerugian Fiskal'],
  },
  {
    id: 's107',
    number: 107,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Koreksi Fiskal — Fiscal Adjustment',
    caseTitle: 'Tujuan Menjembatani Akuntansi Komersial dan Aturan Pajak',
    scenario:
      'Laporan laba rugi PT Nusantara menunjukkan laba komersial Rp2 miliar, tetapi di dalamnya terdapat biaya entertainment tanpa daftar nominatif.',
    questionText:
      'Istilah teknis apakah yang digunakan untuk menyesuaikan laba komersial tersebut agar sesuai ketentuan pajak, dan apa padanan Inggrisnya?',
    options: [
      {
        key: 'A',
        text: 'Koreksi Fiskal (Fiscal Adjustment), yang bertujuan memisahkan perlakuan akuntansi komersial dari perlakuan pajak',
      },
      {
        key: 'B',
        text: 'Audit Investigasi (Tax Audit), yang hanya boleh dilakukan oleh pemeriksa pajak setelah terbit SKP',
      },
      {
        key: 'C',
        text: 'Penghapusan Buku (Write-Off), yang menghapus catatan biaya secara permanen dari pembukuan akuntansi',
      },
      {
        key: 'D',
        text: 'Kompensasi Kredit (Tax Offset), yang menukar kelebihan bayar PPN menjadi pengurang laba PPh Badan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Koreksi Fiskal (Fiscal Adjustment) adalah penyesuaian terhadap laba/rugi komersial agar sesuai ketentuan penghitungan penghasilan kena pajak ketika pengakuan, nilai, atau waktu pendapatan/biaya berbeda antara akuntansi dan fiskal. Koreksi positif menambah laba fiskal, sedangkan koreksi negatif mengurangi laba fiskal.',
    keyTerms: ['Koreksi Fiskal', 'Koreksi Fiskal Positif'],
  },
  {
    id: 's108',
    number: 108,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Koreksi Fiskal Positif — Positive Fiscal Adjustment',
    caseTitle: 'Dampak Denda Pajak dan Biaya Non-Deductible terhadap Laba Fiskal',
    scenario:
      'Perusahaan membukukan denda keterlambatan setor pajak sebagai beban administrasi dalam laporan laba rugi komersial.',
    questionText:
      'Apa pengertian dan arah dampak dari "Koreksi Fiskal Positif (Positive Fiscal Adjustment)" atas biaya denda pajak tersebut?',
    options: [
      {
        key: 'A',
        text: 'Koreksi yang menambah laba fiskal (atau mengurangi rugi fiskal) karena biaya komersial tersebut tidak deductible secara pajak',
      },
      {
        key: 'B',
        text: 'Koreksi yang mengurangi laba fiskal agar beban pajak perusahaan menjadi lebih kecil pada tahun berjalan',
      },
      {
        key: 'C',
        text: 'Penyesuaian yang hanya dilakukan jika perusahaan mencatat keuntungan luar biasa yang bebas pajak',
      },
      {
        key: 'D',
        text: 'Penambahan saldo kredit pajak PPh Pasal 23 di neraca perusahaan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Koreksi Fiskal Positif (Positive Fiscal Adjustment) menambah laba fiskal atau mengurangi rugi fiskal. Tujuannya mencegah biaya yang tidak boleh dikurangkan (seperti denda pajak atau biaya non-deductible lainnya) atau penghasilan yang belum masuk pembukuan mengurangi dasar pengenaan pajak.',
    keyTerms: ['Koreksi Fiskal Positif', 'Non-Deductible Expense'],
  },
  {
    id: 's109',
    number: 109,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Koreksi Fiskal Negatif — Negative Fiscal Adjustment',
    caseTitle: 'Mengeluarkan Penghasilan PPh Final dan Selisih Penyusutan Fiskal',
    scenario:
      'Dalam laporan laba rugi komersial PT Maju terdapat penghasilan bunga deposito yang sudah dipotong PPh Final, serta penyusutan fiskal aset lebih besar dari penyusutan komersial.',
    questionText:
      'Bagaimana arti "Koreksi Fiskal Negatif (Negative Fiscal Adjustment)" dan catatan penting yang perlu dipahami pemula?',
    options: [
      {
        key: 'A',
        text: 'Koreksi yang mengurangi laba fiskal (atau menambah rugi fiskal) untuk penghasilan final/non-objek atau biaya fiskal lebih besar; namun tidak semua koreksi negatif berarti perusahaan mendapat pengembalian pajak',
      },
      {
        key: 'B',
        text: 'Koreksi yang menambah laba fiskal dan otomatis mewajibkan perusahaan membayar sanksi administrasi',
      },
      {
        key: 'C',
        text: 'Setiap koreksi negatif pasti menghasilkan SPT Lebih Bayar yang langsung dicairkan oleh DJP menjadi uang tunai',
      },
      {
        key: 'D',
        text: 'Penyesuaian akuntansi untuk menurunkan nilai penjualan komersial agar masuk batas fasilitas Pasal 31E',
      },
    ],
    correctKey: 'A',
    explanation:
      'Koreksi Fiskal Negatif (Negative Fiscal Adjustment) mengurangi laba fiskal atau menambah rugi fiskal, misalnya saat mengeluarkan penghasilan yang telah dikenai PPh Final atau ketika penyusutan fiskal lebih besar dari komersial. Catatan kunci di kamus: tidak semua koreksi negatif berarti perusahaan mendapat pengembalian pajak (restitusi).',
    keyTerms: ['Koreksi Fiskal Negatif', 'PPh Pasal 4 ayat (2)'],
  },
  {
    id: 's110',
    number: 110,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Deductible Expense',
    caseTitle: 'Kriteria Biaya 3M yang Boleh Mengurangi Penghasilan Bruto',
    scenario:
      'Saat menelaah daftar beban usaha dalam rekonsiliasi fiskal, konsultan pajak memilah mana beban yang merupakan "Deductible Expense".',
    questionText:
      'Apa definisi Deductible Expense dan contoh praktiknya menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Biaya untuk mendapatkan, menagih, dan memelihara penghasilan yang dapat dikurangkan dari penghasilan bruto (contoh: gaji karyawan terkait usaha dengan dokumen memadai)',
      },
      {
        key: 'B',
        text: 'Semua pengeluaran kas perusahaan termasuk pembagian dividen kepada pemegang saham dan sumbangan pribadi direksi',
      },
      {
        key: 'C',
        text: 'Potongan harga penjualan yang wajib dicantumkan di faktur pajak keluaran agar mengurangi PPN terutang',
      },
      {
        key: 'D',
        text: 'Pajak penghasilan badan tahun sebelumnya yang dicicil melalui angsuran PPh Pasal 25',
      },
    ],
    correctKey: 'A',
    explanation:
      'Deductible Expense adalah biaya untuk mendapatkan, menagih, dan memelihara penghasilan (3M) yang dapat dikurangkan dari penghasilan bruto sesuai ketentuan PPh. Contoh utamanya adalah biaya gaji karyawan yang berkaitan dengan kegiatan usaha dan didukung bukti memadai, dengan tetap memperhatikan pembatasan khusus.',
    keyTerms: ['Deductible Expense', 'Koreksi Fiskal'],
  },
  {
    id: 's111',
    number: 111,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Non-Deductible Expense',
    caseTitle: 'Menelaah Pengeluaran yang Dilarang Mengurangi Basis Pajak',
    scenario:
      'Di laporan laba rugi komersial, akun "Beban Pajak Penghasilan Badan" sebesar Rp300 juta dicatat sebagai pengurang laba sebelum pajak.',
    questionText:
      'Mengapa beban PPh Badan tersebut digolongkan sebagai "Non-Deductible Expense" dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Karena pengeluaran tersebut dilarang menjadi pengurang penghasilan bruto menurut ketentuan PPh agar tidak menggerus dasar pengenaan pajak',
      },
      {
        key: 'B',
        text: 'Karena beban tersebut harus diamortisasi selama 4 tahun sebagai aset tak berwujud fiskal',
      },
      {
        key: 'C',
        text: 'Karena setiap pajak yang dibayar ke kas negara otomatis berubah menjadi DTA di neraca',
      },
      {
        key: 'D',
        text: 'Karena beban tersebut hanya boleh dikurangkan oleh wajib pajak orang pribadi melalui PTKP',
      },
    ],
    correctKey: 'A',
    explanation:
      'Non-Deductible Expense adalah pengeluaran yang tidak boleh menjadi pengurang penghasilan bruto menurut ketentuan PPh, guna mencegah pengeluaran tertentu mengurangi dasar pajak. PPh Badan yang ditanggung perusahaan bukan biaya pengurang dan wajib dikoreksi fiskal positif.',
    keyTerms: ['Non-Deductible Expense', 'Koreksi Fiskal Positif'],
  },
  {
    id: 's112',
    number: 112,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'HPP — Harga Pokok Penjualan / COGS',
    caseTitle: 'Peran Persediaan Akhir dan Rumus HPP dalam Rekonsiliasi SPT',
    scenario:
      'Dalam lampiran SPT Tahunan PPh Badan usaha dagang, tercantum pos "HPP" yang diistilahkan "COGS" dalam laporan keuangan internasional.',
    questionText:
      'Apa kepanjangan HPP / COGS serta rumus dasarnya yang memengaruhi laba kotor perusahaan dagang?',
    options: [
      {
        key: 'A',
        text: 'Harga Pokok Penjualan (Cost of Goods Sold); dihitung dari Persediaan Awal + Pembelian Bersih - Persediaan Akhir',
      },
      {
        key: 'B',
        text: 'Harga Penjualan Pokok (Cost of Gross Sales); dihitung dari Penjualan Bruto + Retur Penjualan + PPN Keluaran',
      },
      {
        key: 'C',
        text: 'Hasil Produksi Perusahaan; dihitung dari Saldo Kas Awal + Pinjaman Bank - Beban Bunga',
      },
      {
        key: 'D',
        text: 'Harta Perusahaan Produktif; nilai buku fiskal seluruh mesin pabrik sebelum penyusutan',
      },
    ],
    correctKey: 'A',
    explanation:
      'HPP (Harga Pokok Penjualan) atau COGS (Cost of Goods Sold) adalah biaya persediaan yang menjadi beban atas barang terjual. Rumus dasarnya: Persediaan Awal + Pembelian Bersih/Biaya Produksi - Persediaan Akhir = HPP. Kesalahan mencatat persediaan akhir langsung menggeser HPP dan laba kena pajak.',
    keyTerms: ['HPP'],
  },
  {
    id: 's113',
    number: 113,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Penyusutan Fiskal — Fiscal Depreciation',
    caseTitle: 'Alokasi Biaya Aset Tetap Berwujud Menurut Kelompok Pajak',
    scenario:
      'PT Karya membeli mesin produksi dengan masa manfaat ekonomis komersial 10 tahun, namun menurut aturan pajak masuk Kelompok 2 (8 tahun).',
    questionText:
      'Istilah apakah yang menggambarkan pengakuan biaya mesin secara bertahap menurut ketentuan pajak tersebut?',
    options: [
      {
        key: 'A',
        text: 'Penyusutan Fiskal (Fiscal Depreciation), yakni alokasi harga perolehan harta berwujud bermasa manfaat lebih dari satu tahun sesuai kelompok dan metode fiskal',
      },
      {
        key: 'B',
        text: 'Amortisasi Fiskal (Fiscal Amortization), karena semua mesin pabrik wajib diamortisasi sebagai hak paten',
      },
      {
        key: 'C',
        text: 'Kompensasi Kerugian Fiskal (Tax Loss Carryforward), karena selisih umur aset dianggap rugi usaha',
      },
      {
        key: 'D',
        text: 'Pembebanan Sekaligus (Expensing), karena seluruh harga beli mesin dibiayakan pada tahun pembelian',
      },
    ],
    correctKey: 'A',
    explanation:
      'Penyusutan Fiskal (Fiscal Depreciation) adalah alokasi harga perolehan harta berwujud yang mempunyai masa manfaat lebih dari 1 tahun sebagai biaya menurut ketentuan pajak. Jadwal penyusutan komersial dapat berbeda dari jadwal fiskal sehingga menimbulkan koreksi fiskal dan beda temporer.',
    keyTerms: ['Penyusutan Fiskal', 'Pajak Tangguhan'],
  },
  {
    id: 's114',
    number: 114,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Amortisasi Fiskal — Fiscal Amortization',
    caseTitle: 'Pembebanan Bertahap atas Lisensi, Software, dan Hak Tak Berwujud',
    scenario:
      'Perusahaan membeli lisensi perangkat lunak ERP dengan masa manfaat 4 tahun yang memenuhi syarat sebagai harta tak berwujud fiskal.',
    questionText:
      'Apa istilah yang tepat untuk pembebanan biaya lisensi tersebut secara fiskal beserta padanan bahasa Inggrisnya?',
    options: [
      {
        key: 'A',
        text: 'Amortisasi Fiskal (Fiscal Amortization), yaitu pembebanan secara bertahap atas pengeluaran memperoleh harta tak berwujud atau hak tertentu sesuai ketentuan pajak',
      },
      {
        key: 'B',
        text: 'Penyusutan Fiskal (Fiscal Depreciation), karena software hanya bisa disusutkan sebagai barang berwujud',
      },
      {
        key: 'C',
        text: 'Goodwill Impairment, karena semua pembelian lisensi dicatat sebagai penurunan nilai goodwill',
      },
      {
        key: 'D',
        text: 'Thin Capitalization, karena pembelian lisensi dibiayai melalui utang kepada pihak berelasi',
      },
    ],
    correctKey: 'A',
    explanation:
      'Amortisasi Fiskal (Fiscal Amortization) digunakan untuk membebankan secara bertahap biaya perolehan harta tak berwujud atau hak tertentu (seperti hak, lisensi, atau software yang memenuhi kriteria fiskal) sepanjang masa manfaat dan kelompoknya.',
    keyTerms: ['Amortisasi Fiskal'],
  },
  {
    id: 's115',
    number: 115,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Kompensasi Kerugian Fiskal — Tax Loss Carryforward',
    caseTitle: 'Membawa Rugi Fiskal Tahun Lalu untuk Mengurangi PKP Tahun Berjalan',
    scenario:
      'PT Sejahtera mengalami rugi fiskal pada tahun 2023 dan mulai mencetak laba fiskal di tahun 2025.',
    questionText:
      'Apa padanan bahasa Inggris dan tiga hal wajib yang harus diperiksa dalam mekanisme Kompensasi Kerugian Fiskal menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Tax Loss Carryforward; wajib memeriksa tahun asal rugi, besaran rugi fiskal yang diakui, dan sisa masa pemanfaatannya',
      },
      {
        key: 'B',
        text: 'Tax Credit Carryback; rugi tahun berjalan ditarik mundur untuk meminta pengembalian pajak 5 tahun lalu',
      },
      {
        key: 'C',
        text: 'Fiscal Loss Adjustment; rugi komersial langsung mengurangi utang PPh 21 karyawan tahun berjalan',
      },
      {
        key: 'D',
        text: 'Deferred Loss Liability; rugi fiskal menambah kewajiban PPh Terutang perusahaan di akhir tahun',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kompensasi Kerugian Fiskal (Tax Loss Carryforward) adalah pemanfaatan kerugian fiskal suatu tahun untuk mengurangi penghasilan kena pajak tahun berikutnya dalam jangka waktu yang diizinkan (5 tahun di UU PPh). Pemula harus selalu memeriksa tahun asal, besaran rugi fiskal, dan sisa masa pemanfaatannya.',
    keyTerms: ['Kompensasi Kerugian Fiskal', 'PKP (PPh)'],
  },
  {
    id: 's116',
    number: 116,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Terutang — Income Tax Payable',
    caseTitle: 'Membedakan PPh Terutang dari Kredit Pajak dan Kurang/Lebih Bayar',
    scenario:
      'Setelah mendapatkan PKP Rp1 miliar dan menerapkan tarif 22%, konsultan memperoleh angka Rp220 juta sebelum dikurangi bukti potong PPh 23 dan angsuran PPh 25.',
    questionText:
      'Dalam struktur SPT Badan, angka Rp220 juta tersebut disebut istilah apa dan apa padanan bahasa Inggrisnya di Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'PPh Terutang (Income Tax Payable), yaitu jumlah PPh hasil perkalian PKP dengan tarif/fasilitas yang berlaku sebelum dikurangi kredit pajak',
      },
      {
        key: 'B',
        text: 'PPh Kurang Bayar (Tax Shortfall), yang sudah memperhitungkan pengurangan angsuran PPh 25 dan PPh 22',
      },
      {
        key: 'C',
        text: 'Kredit Pajak (Tax Credit), yaitu uang muka pajak yang telah dipotong pihak ketiga',
      },
      {
        key: 'D',
        text: 'Tax Base, yaitu nilai buku fiskal dari seluruh aset tetap perusahaan pada akhir tahun',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Terutang (Income Tax Payable) adalah jumlah PPh yang dihitung atas Penghasilan Kena Pajak setelah menerapkan tarif dan fasilitas yang berlaku. Kamus UKP C menekankan: bedakan antara PPh Terutang (total pajak atas PKP), Kredit Pajak (pajak yang sudah dibayar/dipotong), dan Kurang/Lebih Bayar (selisih keduanya).',
    keyTerms: ['PPh Terutang', 'Kredit Pajak'],
  },
  {
    id: 's117',
    number: 117,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Kredit Pajak — Tax Credit',
    caseTitle: 'Mekanisme Pengkreditan Pajak Nonfinal vs Pengecualian PPh Final',
    scenario:
      'PT Sentosa memiliki bukti potong PPh Pasal 23 atas jasa manajemen dan bukti potong PPh Pasal 4(2) atas sewa gedung.',
    questionText:
      'Mengapa hanya bukti potong PPh Pasal 23 yang dapat diperlakukan sebagai "Kredit Pajak (Tax Credit)" dalam SPT Tahunan PPh Badan?',
    options: [
      {
        key: 'A',
        text: 'Karena Kredit Pajak menghindari pembayaran pajak dua kali untuk PPh nonfinal, sedangkan PPh Final umumnya tidak dapat dikreditkan terhadap PPh nonfinal',
      },
      {
        key: 'B',
        text: 'Karena PPh Pasal 4(2) bukan termasuk pajak penghasilan sehingga dicatat sebagai potongan penjualan',
      },
      {
        key: 'C',
        text: 'Karena PPh Pasal 23 adalah pajak atas penghasilan luar negeri sedangkan PPh Final adalah retribusi daerah',
      },
      {
        key: 'D',
        text: 'Karena bukti potong PPh Final tidak diterbitkan oleh pemotong pajak sehingga tidak punya nilai nominal',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kredit Pajak (Tax Credit) adalah pajak yang telah dibayar sendiri atau dipotong/dipungut pihak lain yang dapat diperhitungkan terhadap PPh terutang agar tidak terjadi pembayaran pajak dua kali. Tidak semua pemotongan bersifat kredit pajak: PPh Final pada umumnya tidak dikreditkan terhadap PPh nonfinal.',
    keyTerms: ['Kredit Pajak', 'PPh Pasal 23', 'PPh Pasal 4 ayat (2)'],
  },
  {
    id: 's118',
    number: 118,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 25 — Angsuran PPh',
    caseTitle: 'Tujuan Angsuran Bulanan PPh 25 dan Catatan Pengecualiannya',
    scenario:
      'Setiap bulan selama tahun berjalan, wajib pajak badan menyetorkan PPh Pasal 25 agar pelunasan pajak tidak menumpuk seluruhnya di akhir tahun.',
    questionText:
      'Apa fungsi utama PPh Pasal 25 dan catatan penting terkait perhitungannya dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Mendistribusikan pembayaran PPh sepanjang tahun berjalan; besarannya tidak selalu sama dengan 1/12 pajak tahun sebelumnya dalam semua kondisi (misalnya ada kompensasi rugi atau kondisi khusus)',
      },
      {
        key: 'B',
        text: 'Merupakan pajak final bulanan sebesar 0,5% omzet bagi seluruh perusahaan dengan omzet di atas Rp50 miliar',
      },
      {
        key: 'C',
        text: 'Merupakan pemotongan pajak yang dilakukan oleh bank atas bunga deposito perusahaan tiap bulan',
      },
      {
        key: 'D',
        text: 'Besarannya selalu mutlak 1/12 dari total pajak terutang tahun lalu tanpa pernah disesuaikan',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 25 adalah angsuran PPh dalam tahun berjalan yang dibayar sendiri oleh wajib pajak untuk mendistribusikan beban pembayaran sepanjang tahun. Catatan penting di kamus: besaran angsuran tidak selalu sama dengan 1/12 pajak tahun sebelumnya dalam semua kondisi (misal ada penghasilan tidak teratur, kompensasi rugi, atau wajib pajak tertentu).',
    keyTerms: ['PPh Pasal 25'],
  },
  {
    id: 's119',
    number: 119,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Pasal 31E — Fasilitas Pengurangan Tarif PPh Badan',
    caseTitle: 'Membedakan Fasilitas Tarif Pasal 31E dari PPh Final UMKM',
    scenario:
      'PT Usaha Berkembang memiliki peredaran bruto Rp12 miliar dan menghitung PPh Badan dengan pengurangan tarif 50% atas bagian PKP proporsional.',
    questionText:
      'Apa inti ketentuan "Pasal 31E" dan hal yang sering keliru disamakan oleh pemula menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Fasilitas pengurangan tarif PPh Badan secara proporsional bagi WP badan DN dengan peredaran bruto sampai batas tertentu (Rp50 miliar), dan jangan disamakan dengan PPh Final UMKM',
      },
      {
        key: 'B',
        text: 'Tarif pajak final 0,5% dari omzet bruto bulanan tanpa menghitung laba bersih atau koreksi fiskal',
      },
      {
        key: 'C',
        text: 'Pembebasan PPh Badan penuh bagi seluruh badan usaha yang baru berdiri di bawah lima tahun',
      },
      {
        key: 'D',
        text: 'Fasilitas pengkreditan pajak luar negeri yang hanya berlaku untuk perusahaan pelayaran dan penerbangan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pasal 31E adalah fasilitas pengurangan tarif sebesar 50% dari tarif umum PPh Badan bagi wajib pajak badan dalam negeri dengan peredaran bruto sampai batas tertentu (hingga Rp50 miliar), atas bagian PKP yang proporsional (Rp4,8 miliar / Omzet × PKP). Ini dihitung dari PKP, sehingga sangat berbeda dari PPh Final UMKM (0,5% × omzet).',
    keyTerms: ['Pasal 31E', 'PKP (PPh)'],
  },
  {
    id: 's120',
    number: 120,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Hubungan Istimewa — Related-Party Relationship',
    caseTitle: 'Status Hukum Transaksi Afiliasi Menurut Ketentuan Pajak',
    scenario:
      'PT Induk memiliki 80% saham PT Anak dan kedua perusahaan tersebut melakukan transaksi jual beli bahan baku serta pinjaman modal.',
    questionText:
      'Apa arti istilah "Hubungan Istimewa (Related-Party Relationship)" dan prinsip penilaiannya di UKP C?',
    options: [
      {
        key: 'A',
        text: 'Hubungan antar pihak yang memenuhi kriteria undang-undang pajak (seperti kepemilikan/penguasaan); transaksi afiliasi tidak otomatis salah, tetapi harga dan kondisinya perlu diuji kewajarannya',
      },
      {
        key: 'B',
        text: 'Semua transaksi antara induk dan anak perusahaan otomatis ilegal dan seluruh biayanya wajib dikoreksi positif',
      },
      {
        key: 'C',
        text: 'Hubungan bisnis antara dua perusahaan independen yang sama-sama membeli barang dari satu pemasok luar negeri',
      },
      {
        key: 'D',
        text: 'Fasilitas penggabungan SPT Tahunan induk dan anak menjadi satu nomor NPWP tunggal',
      },
    ],
    correctKey: 'A',
    explanation:
      'Hubungan Istimewa (Related-Party Relationship) mengidentifikasi transaksi antar pihak berelasi yang berpotensi tidak mencerminkan harga/kondisi wajar. Catatan penting di kamus: hubungan istimewa tidak otomatis berarti transaksi salah atau dilarang—transaksi tersebut cukup harus diuji kewajarannya (Arm’s Length Principle).',
    keyTerms: ['Hubungan Istimewa', 'TP & ALP'],
  },
  {
    id: 's121',
    number: 121,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'DER — Debt to Equity Ratio',
    caseTitle: 'Kepanjangan DER dan Kehati-hatian Analisis Biaya Pinjaman',
    scenario:
      'Sebuah perusahaan memiliki utang berelasi jauh lebih besar daripada ekuitasnya sehingga konsultan menghitung "DER".',
    questionText:
      'Apa kepanjangan dan fungsi DER, serta hal yang tidak boleh disimpulkan secara tergesa-gesa menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Debt to Equity Ratio (Rasio Utang terhadap Modal) untuk menguji struktur pembiayaan dan pembatasan biaya pinjaman; jangan menyimpulkan bunga otomatis non-deductible tanpa memeriksa aturan dan pengecualian',
      },
      {
        key: 'B',
        text: 'Deferred Earnings Ratio (Rasio Laba Tangguhan) untuk menghitung jumlah dividen yang boleh dibagikan ke luar negeri',
      },
      {
        key: 'C',
        text: 'Direct Expense Reduction; jika utang lebih tinggi dari modal maka seluruh beban operasional perusahaan ditolak fiskal',
      },
      {
        key: 'D',
        text: 'Domestic Effective Rate; rasio yang menggantikan tarif PPh Badan 22% bagi perusahaan terbuka',
      },
    ],
    correctKey: 'A',
    explanation:
      'DER adalah Debt to Equity Ratio (Rasio Utang terhadap Modal), digunakan untuk menguji struktur pendanaan dan potensi pembatasan pengurangan biaya pinjaman (terkait aturan Thin Capitalization). Kamus UKP C mengingatkan agar tidak menyimpulkan bunga otomatis tidak deductible hanya dari rasio sebelum memeriksa ketentuan dan pengecualian sektor usaha.',
    keyTerms: ['DER', 'Thin Capitalization'],
  },
  {
    id: 's122',
    number: 122,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'P3B — Persetujuan Penghindaran Pajak Berganda',
    caseTitle: 'Fungsi P3B dan Syarat Penerapannya pada Transaksi Lintas Negara',
    scenario:
      'PT Indonesia membayar dividen ke pemegang saham badan yang beralamat di Singapura dan langsung mengklaim tarif P3B tanpa memeriksa dokumen apa pun.',
    questionText:
      'Apa kepanjangan P3B dan kekeliruan utama dalam tindakan langsung menerapkan tarif P3B tersebut?',
    options: [
      {
        key: 'A',
        text: 'Persetujuan Penghindaran Pajak Berganda; P3B membagi hak pemajakan dan mengurangi pajak berganda, tetapi tidak otomatis berlaku hanya karena penerima memiliki alamat di negara mitra',
      },
      {
        key: 'B',
        text: 'Peraturan Pemungutan Pajak Bersama; P3B otomatis membatalkan seluruh undang-undang pajak domestik bagi perusahaan asing',
      },
      {
        key: 'C',
        text: 'Pedoman Pemeriksaan Pajak Badan; hanya digunakan oleh pemeriksa pajak saat menghitung pajak dalam negeri',
      },
      {
        key: 'D',
        text: 'Persetujuan Pembebasan Pajak Bisnis; menjamin penghasilan lintas negara selalu bebas pajak 0% di kedua negara',
      },
    ],
    correctKey: 'A',
    explanation:
      'P3B (Persetujuan Penghindaran Pajak Berganda) adalah perjanjian dua negara untuk membagi hak pemajakan dan mencegah pajak berganda. Tarif/fasilitas P3B tidak otomatis berlaku hanya karena alamat di negara mitra; harus dipenuhi syarat administratif (seperti SKD/CoR) dan syarat substantif (seperti Beneficial Owner & anti-treaty abuse).',
    keyTerms: ['P3B / DTA', 'CoR / SKD', 'Treaty Shopping & BO'],
  },
  {
    id: 's123',
    number: 123,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'DTA — Double Tax Agreement vs Deferred Tax Asset',
    caseTitle: 'Membaca Makna DTA Berdasarkan Bab Pajak Internasional vs Akuntansi',
    scenario:
      'Di lembar soal UKP C, singkatan "DTA" muncul pada pembahasan pasal royalti lintas negara sekaligus pada pembahasan rekonsiliasi PSAK 212.',
    questionText:
      'Bagaimana perbedaan arti singkatan DTA dalam kedua bidang tersebut menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Dalam Pajak Internasional, DTA adalah Double Tax Agreement (padanan Inggris P3B); sedangkan dalam Akuntansi Perpajakan, DTA adalah Deferred Tax Asset (Aset Pajak Tangguhan)',
      },
      {
        key: 'B',
        text: 'Dalam Pajak Internasional, DTA adalah Domestic Tax Authority; dalam Akuntansi Perpajakan, DTA adalah Direct Tax Adjustment',
      },
      {
        key: 'C',
        text: 'Keduanya sama-sama berarti Double Tax Avoidance yang digunakan untuk mengurangi pajak kini di neraca',
      },
      {
        key: 'D',
        text: 'Dalam Pajak Internasional DTA berarti Dokumen Tarif Asing, sedangkan di Akuntansi berarti Daftar Tagihan Aset',
      },
    ],
    correctKey: 'A',
    explanation:
      'DTA adalah contoh klasik singkatan bermakna ganda di UKP Tingkat C: di Pajak Internasional DTA = Double Tax Agreement (sama konsepnya dengan P3B), sedangkan di Akuntansi Perpajakan DTA = Deferred Tax Asset (Aset Pajak Tangguhan).',
    keyTerms: ['P3B / DTA', 'DTA & DTL'],
  },
  {
    id: 's124',
    number: 124,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Tax Residence — Domisili Pajak',
    caseTitle: 'Membedakan Domisili Pajak dari Kewarganegaraan dan Lokasi Rekening',
    scenario:
      'Seorang konsultan menganalisis status "Tax Residence" seorang ekspatriat yang berkewarganegaraan Australia, tinggal dan bekerja penuh di Jakarta, serta punya tabungan di Singapura.',
    questionText:
      'Apa arti istilah "Tax Residence" dan prinsip terpenting yang ditekankan Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Domisili Pajak, yakni negara tempat seseorang/badan dianggap penduduk untuk tujuan pajak menurut hukum domestik/P3B, dan tidak selalu sama dengan kewarganegaraan atau tempat rekening bank',
      },
      {
        key: 'B',
        text: 'Kewarganegaraan Resmi di paspor yang secara mutlak menentukan di negara mana seseorang harus membayar pajak penghasilan',
      },
      {
        key: 'C',
        text: 'Negara lokasi cabang bank tempat penghasilan ditransfer pertama kali oleh pemberi kerja',
      },
      {
        key: 'D',
        text: 'Lokasi gedung kantor pusat klien yang membayarkan imbalan jasa kepada wajib pajak',
      },
    ],
    correctKey: 'A',
    explanation:
      'Tax Residence (Domisili Pajak) adalah negara tempat orang pribadi atau badan dianggap sebagai penduduk untuk tujuan perpajakan berdasarkan hukum domestik dan/atau P3B. Catatan penting: domisili pajak tidak selalu sama dengan kewarganegaraan di paspor atau lokasi rekening bank.',
    keyTerms: ['Tax Residence', 'Tie-Breaker Rule'],
  },
  {
    id: 's125',
    number: 125,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'CoR — Certificate of Residence',
    caseTitle: 'Peran CoR dalam Pembuktian Status Penduduk Negara Mitra P3B',
    scenario:
      'Perusahaan pemberi lisensi di Jepang menyerahkan dokumen berjudul "CoR" kepada PT di Indonesia agar pemotongan royalti memakai tarif P3B Indonesia-Jepang.',
    questionText:
      'Apa kepanjangan CoR, arti, dan catatan administrasi DJP yang harus diperhatikan?',
    options: [
      {
        key: 'A',
        text: 'Certificate of Residence (Surat Keterangan Domisili); membuktikan status domisili pajak penerima sebagai penduduk negara mitra P3B, dengan format administrasi mengikuti ketentuan DJP yang berlaku',
      },
      {
        key: 'B',
        text: 'Certificate of Revenue; membuktikan total omzet tahunan perusahaan asing di negara asalnya',
      },
      {
        key: 'C',
        text: 'Contract of Royalty; perjanjian lisensi hak cipta yang ditandatangani kedua perusahaan tanpa pengesahan otoritas pajak',
      },
      {
        key: 'D',
        text: 'Confirmation of Remittance; bukti transfer devisa dari bank koresponden luar negeri',
      },
    ],
    correctKey: 'A',
    explanation:
      'CoR adalah Certificate of Residence (Surat Keterangan Domisili), dokumen resmi yang menunjukkan status domisili pajak seseorang atau badan di negara mitra P3B. Di Indonesia, istilah dokumen (SKD/Form DGT) dan format administrasinya harus mengikuti ketentuan DJP yang berlaku.',
    keyTerms: ['CoR / SKD', 'P3B / DTA'],
  },
  {
    id: 's126',
    number: 126,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'SKD — Surat Keterangan Domisili',
    caseTitle: 'Mengapa SKD Saja Tidak Selalu Cukup untuk Memperoleh Tarif P3B',
    scenario:
      'Sebelum memotong pajak atas pembayaran bunga ke perusahaan di negara mitra, staf pajak memeriksa kelengkapan dokumen "SKD" penerima bunga.',
    questionText:
      'Apa kepanjangan SKD dalam padanan Inggris dan mengapa SKD saja belum tentu cukup untuk menerapkan tarif P3B?',
    options: [
      {
        key: 'A',
        text: 'Surat Keterangan Domisili (Certificate of Domicile / Residence); SKD hanyalah persyaratan administratif sehingga syarat substantif seperti Beneficial Owner dan anti-treaty abuse tetap harus terpenuhi',
      },
      {
        key: 'B',
        text: 'Surat Keputusan Dividen; hanya berlaku jika bunga diganti menjadi pembagian dividen saham',
      },
      {
        key: 'C',
        text: 'Sistem Ketetapan Domestik; menggantikan fungsi NPWP bagi seluruh perusahaan asing tanpa P3B',
      },
      {
        key: 'D',
        text: 'SKD sudah mutlak menjamin pembebasan pajak tanpa perlu melihat substansi penerima penghasilan',
      },
    ],
    correctKey: 'A',
    explanation:
      'SKD (Surat Keterangan Domisili / Certificate of Domicile or Residence) merupakan salah satu persyaratan administratif untuk penerapan P3B. Namun SKD saja tidak selalu cukup: syarat Beneficial Owner (BO) dan ketentuan anti-treaty abuse juga relevan dan harus diuji.',
    keyTerms: ['CoR / SKD', 'Treaty Shopping & BO'],
  },
  {
    id: 's127',
    number: 127,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'WHT — Withholding Tax',
    caseTitle: 'Konsep Umum WHT vs Jenis Pasal Pajak Spesifik',
    scenario:
      'Dalam pembahasan Pajak Internasional dan Pot/Put di Kamus UKP C, istilah "WHT" berulang kali muncul.',
    questionText:
      'Apa kepanjangan WHT dan catatan penting agar tidak salah kaprah saat memakai istilah ini?',
    options: [
      {
        key: 'A',
        text: 'Withholding Tax (pajak yang dipotong di sumber oleh pihak pembayar); WHT adalah konsep umum sehingga pasal spesifiknya (PPh 21, 23, 26, atau 4(2)) dan sifat final/nonfinal tetap harus ditentukan',
      },
      {
        key: 'B',
        text: 'Worldwide Holding Tax; pajak atas kepemilikan saham induk perusahaan yang dibayar sendiri di akhir tahun tanpa pemotongan',
      },
      {
        key: 'C',
        text: 'WHT secara khusus hanya berarti PPh Pasal 23 dan tidak mencakup pemotongan kepada pihak luar negeri',
      },
      {
        key: 'D',
        text: 'Wealth Historical Tax; pajak kekayaan atas nilai historis tanah dan bangunan milik badan usaha',
      },
    ],
    correctKey: 'A',
    explanation:
      'WHT adalah Withholding Tax (pajak yang dipotong di sumber), yakni mekanisme ketika pihak pembayar memotong pajak dari penghasilan penerima lalu menyetorkannya ke negara. Karena WHT adalah payung konsep umum, dalam kasus nyata selalu tentukan pasal PPh spesifiknya dan apakah bersifat final atau nonfinal.',
    keyTerms: ['WHT', 'PPh Pasal 23', 'PPh Pasal 26'],
  },
  {
    id: 's128',
    number: 128,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PE — Permanent Establishment',
    caseTitle: 'Pengecualian Aktivitas Persiapan atau Penunjang pada Konsep PE',
    scenario:
      'Sebuah perusahaan asing hanya menyewa ruang pamer kecil sementara untuk survei pasar awal di Jakarta. Konsultan menguji apakah timbul "PE".',
    questionText:
      'Apa kepanjangan PE dan catatan penting terkait aktivitas persiapan atau penunjang dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Permanent Establishment (istilah Inggris untuk BUT); pengecualian aktivitas yang bersifat persiapan atau penunjang (preparatory or auxiliary) harus diperiksa menurut peraturan domestik dan teks P3B',
      },
      {
        key: 'B',
        text: 'Private Entity; setiap ruang pamer milik perusahaan swasta asing otomatis bebas dari aturan BUT',
      },
      {
        key: 'C',
        text: 'Public Enterprise; istilah yang hanya berlaku bagi BUMN yang membuka cabang di luar negeri',
      },
      {
        key: 'D',
        text: 'Permanent Exemption; pembebasan pajak tetap yang diberikan kepada semua kantor perwakilan dagang tanpa syarat',
      },
    ],
    correctKey: 'A',
    explanation:
      'PE (Permanent Establishment) adalah istilah bahasa Inggris untuk Bentuk Usaha Tetap (BUT). Kehadiran fisik perusahaan asing tidak otomatis selalu menjadi PE jika hanya menjalankan aktivitas persiapan atau penunjang yang dikecualikan—namun pengecualian tersebut harus diperiksa cermat menurut peraturan domestik dan P3B terkait.',
    keyTerms: ['BUT', 'P3B / DTA'],
  },
  {
    id: 's129',
    number: 129,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Tie-Breaker Rule — Aturan Penentu Domisili',
    caseTitle: 'Urutan Kriteria Penyelesaian Kasus Dual Residence Orang Pribadi',
    scenario:
      'Seorang direktur memenuhi syarat penduduk pajak di Indonesia dan sekaligus di negara mitra menurut hukum domestik masing-masing negara.',
    questionText:
      'Bagaimana mekanisme kerja "Tie-Breaker Rule" menurut Kamus UKP C untuk menyelesaikan kondisi dual residence tersebut?',
    options: [
      {
        key: 'A',
        text: 'Aturan dalam P3B untuk menentukan satu negara domisili secara berurutan (tempat tinggal tetap, pusat kepentingan vital, tempat kebiasaan tinggal, kewarganegaraan, lalu persetujuan antarotoritas sesuai teks P3B)',
      },
      {
        key: 'B',
        text: 'Aturan yang mengizinkan wajib pajak memilih sendiri setiap tahun negara mana yang tarif pajaknya lebih rendah',
      },
      {
        key: 'C',
        text: 'Ketentuan yang membagi pajak penghasilan orang pribadi sama rata 50%-50% tanpa memperhatikan tempat tinggal tetap',
      },
      {
        key: 'D',
        text: 'Prosedur pengadilan pidana pajak untuk membatalkan status kewarganegaraan ganda wajib pajak',
      },
    ],
    correctKey: 'A',
    explanation:
      'Tie-Breaker Rule (Aturan Penentu Domisili) digunakan saat terjadi dual residence individu. Kriteria dalam P3B diuji secara berjenjang: tempat tinggal tetap (permanent home), pusat kepentingan vital, tempat kebiasaan tinggal, kewarganegaraan, hingga persetujuan antarotoritas—dengan urutan mengikuti bunyi P3B terkait.',
    keyTerms: ['Tie-Breaker Rule', 'Tax Residence'],
  },
  {
    id: 's130',
    number: 130,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'MAP — Mutual Agreement Procedure',
    caseTitle: 'Penyelesaian Sengketa Pemajakan Lintas Negara di Luar Pengadilan',
    scenario:
      'Koreksi harga transfer di negara mitra mengakibatkan penghasilan yang sama dikenai pajak dua kali. Wajib pajak mengajukan "MAP".',
    questionText:
      'Apa kepanjangan MAP dan sifat prosedurnya yang ditekankan dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Mutual Agreement Procedure (Prosedur Persetujuan Bersama); memungkinkan otoritas pajak negara mitra berunding atas pemajakan yang tidak sesuai P3B, dan MAP bukan merupakan banding pengadilan',
      },
      {
        key: 'B',
        text: 'Mandatory Audit Process; pemeriksaan wajib oleh jaksa pajak internasional sebelum mengajukan keberatan di DJP',
      },
      {
        key: 'C',
        text: 'Monthly Advance Payment; pembayaran pajak di muka tiap bulan agar terhindar dari koreksi transfer pricing',
      },
      {
        key: 'D',
        text: 'Multilateral Arbitration Panel; pengadilan komersial swasta yang putusannya mengabaikan ketentuan P3B',
      },
    ],
    correctKey: 'A',
    explanation:
      'MAP adalah Mutual Agreement Procedure (Prosedur Persetujuan Bersama) dalam P3B yang memungkinkan otoritas pajak dua negara berunding menyelesaikan sengketa pemajakan yang tidak sesuai P3B (misalnya pajak berganda akibat koreksi TP). Catatan penting: MAP bukan banding pengadilan dan hasilnya bergantung pada ketentuan P3B serta proses antarotoritas.',
    keyTerms: ['MAP', 'P3B / DTA'],
  },
  {
    id: 's131',
    number: 131,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'APA — Advance Pricing Agreement',
    caseTitle: 'Kepastian Metode Harga Transfer Sebelum atau Selama Transaksi',
    scenario:
      'Agar tidak terjadi sengketa berulang atas margin distribusi barang afiliasi, perusahaan mengajukan "APA" sesuai PMK 172 Tahun 2023.',
    questionText:
      'Apa kepanjangan dan fungsi utama APA menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Advance Pricing Agreement (Kesepakatan Harga Transfer); memberi kepastian metode atau kriteria kewajaran harga transfer untuk transaksi afiliasi selama periode tertentu',
      },
      {
        key: 'B',
        text: 'Annual Profit Adjustment; koreksi laba tahunan sepihak yang dilakukan konsultan pajak tanpa persetujuan DJP',
      },
      {
        key: 'C',
        text: 'Automatic Penalty Assessment; penghitungan otomatis denda administrasi bagi wajib pajak yang lupa melampirkan TP Doc',
      },
      {
        key: 'D',
        text: 'Asset Purchase Agreement; kontrak jual beli aset tetap antar perusahaan dalam satu grup usaha',
      },
    ],
    correctKey: 'A',
    explanation:
      'APA adalah Advance Pricing Agreement (Kesepakatan Harga Transfer), yakni kesepakatan antara wajib pajak dan otoritas pajak (atau antarotoritas) mengenai kriteria penentuan harga transfer untuk periode tertentu guna memberi kepastian sebelum/selama transaksi dilakukan. Di Indonesia, APA diatur antara lain dalam PMK 172 Tahun 2023.',
    keyTerms: ['APA / BAPA', 'TP & ALP'],
  },
  {
    id: 's132',
    number: 132,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'BAPA — Bilateral Advance Pricing Agreement',
    caseTitle: 'Mengurangi Risiko Sengketa Harga Transfer di Dua Yurisdiksi',
    scenario:
      'Perusahaan induk di Negara A dan anak perusahaannya di Indonesia menginginkan kesepakatan metode harga transfer yang mengikat otoritas pajak kedua negara sekaligus.',
    questionText:
      'Apa kepanjangan "BAPA" dan perbedaannya dengan APA unilateral?',
    options: [
      {
        key: 'A',
        text: 'Bilateral Advance Pricing Agreement (Kesepakatan Harga Transfer Bilateral); melibatkan otoritas pajak dua yurisdiksi sehingga mengurangi risiko perbedaan penilaian antar negara, berbeda dari unilateral yang hanya satu otoritas',
      },
      {
        key: 'B',
        text: 'Business Asset Pricing Audit; pemeriksaan nilai aset oleh dua kantor akuntan publik sekaligus',
      },
      {
        key: 'C',
        text: 'Bank Account Payment Authorization; izin transfer dana dividen antar bank dua negara',
      },
      {
        key: 'D',
        text: 'Bilateral Tax Amnesty Agreement; perjanjian penghapusan sanksi pajak atas seluruh aset wajib pajak di luar negeri',
      },
    ],
    correctKey: 'A',
    explanation:
      'BAPA adalah Bilateral Advance Pricing Agreement (Kesepakatan Harga Transfer Bilateral). Kata "bilateral" berarti melibatkan otoritas pajak dua negara (dua yurisdiksi) untuk mencegah perbedaan penilaian harga transfer yang bisa memicu pajak berganda, berbeda dari APA unilateral yang hanya melibatkan satu otoritas pajak.',
    keyTerms: ['APA / BAPA', 'MAP'],
  },
  {
    id: 's133',
    number: 133,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'TP — Transfer Pricing',
    caseTitle: 'Pengertian Penentuan Harga Transfer dan Prinsip Transaksi Afiliasi',
    scenario:
      'Sebuah PT membeli bahan baku dan memakai lisensi merek dari perusahaan induknya di luar negeri. Di soal UKP C, praktik penetapan harganya disebut "TP".',
    questionText:
      'Apa kepanjangan TP dan prinsip mendasar mengenai boleh tidaknya transaksi afiliasi menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Transfer Pricing (Penentuan Harga Transfer); transaksi antara pihak berelasi tidak dilarang, namun harus memenuhi prinsip kewajaran dan kelaziman usaha',
      },
      {
        key: 'B',
        text: 'Tax Planning (Perencanaan Pajak); selalu ilegal dan otomatis dikenai sanksi pidana jika dilakukan dengan pihak luar negeri',
      },
      {
        key: 'C',
        text: 'Tariff Protection; kebijakan bea masuk untuk melarang impor barang dari induk perusahaan di luar negeri',
      },
      {
        key: 'D',
        text: 'Temporary Payment; pembayaran sementara atas jasa luar negeri sebelum faktur diterbitkan',
      },
    ],
    correctKey: 'A',
    explanation:
      'TP adalah Transfer Pricing (Penentuan Harga Transfer), yaitu penentuan harga atau imbalan dalam transaksi antara pihak yang mempunyai hubungan istimewa (barang, jasa, pinjaman, royalti, aset tak berwujud). Catatan utama: transaksi afiliasi tidak dilarang, asalkan memenuhi prinsip kewajaran dan kelaziman usaha.',
    keyTerms: ['TP & ALP', 'Hubungan Istimewa'],
  },
  {
    id: 's134',
    number: 134,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: "ALP — Arm's Length Principle",
    caseTitle: 'Standar Pengujian Kewajaran dan Kelaziman Usaha',
    scenario:
      'Untuk menguji apakah harga jual distributor afiliasi sudah wajar, konsultan membandingkan marginnya dengan perusahaan distributor independen yang sebanding menggunakan standar "ALP".',
    questionText:
      'Apa kepanjangan ALP beserta istilah Indonesianya dan acuan PMK-nya dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: "Arm's Length Principle (Prinsip Kewajaran dan Kelaziman Usaha); menguji agar harga/kondisi pihak berelasi sebanding dengan pihak independen, dan diatur antara lain dalam PMK 172 Tahun 2023",
      },
      {
        key: 'B',
        text: 'Annual Leverage Policy; batas maksimal rasio pinjaman bank terhadap modal kerja perusahaan terbuka',
      },
      {
        key: 'C',
        text: 'Adjusted Loss Principle; metode mengalokasikan rugi perusahaan induk kepada seluruh anak perusahaan di dunia',
      },
      {
        key: 'D',
        text: 'Average Local Pricing; kewajiban memakai harga rata-rata pasar lokal tanpa melakukan analisis kesebandingan',
      },
    ],
    correctKey: 'A',
    explanation:
      "ALP adalah Arm's Length Principle (Prinsip Kewajaran dan Kelaziman Usaha), standar utama untuk menguji kewajaran transaksi hubungan istimewa dengan membandingkannya terhadap transaksi independen yang sebanding. Di Indonesia, penerapan ALP diatur antara lain dalam PMK 172 Tahun 2023.",
    keyTerms: ['TP & ALP', 'TP Doc & CbCR'],
  },
  {
    id: 's135',
    number: 135,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'TP Doc — Transfer Pricing Documentation',
    caseTitle: 'Isi Inti dan Jenis Dokumen Pembuktian Harga Transfer',
    scenario:
      'Perusahaan yang memenuhi ambang batas transaksi afiliasi diminta menyiapkan "TP Doc" untuk membuktikan penerapan prinsip kewajaran.',
    questionText:
      'Apa kepanjangan TP Doc dan elemen analisis pokok yang dijelaskan di dalamnya menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Transfer Pricing Documentation (Dokumentasi Penentuan Harga Transfer); terdiri atas dokumen induk, dokumen lokal, atau laporan per negara yang menjelaskan transaksi afiliasi, analisis fungsi-aset-risiko, analisis kesebandingan, dan metode TP',
      },
      {
        key: 'B',
        text: 'Tax Payment Document; kumpulan bukti setor NTPN dan BPN atas pembayaran angsuran PPh Pasal 25 setiap bulan',
      },
      {
        key: 'C',
        text: 'Treaty Protocol Document; naskah asli P3B yang ditandatangani oleh menteri keuangan dua negara',
      },
      {
        key: 'D',
        text: 'Temporary Profit Documentation; laporan laba rugi sementara sebelum penutupan buku tahunan selesai',
      },
    ],
    correctKey: 'A',
    explanation:
      'TP Doc adalah Transfer Pricing Documentation (Dokumentasi Penentuan Harga Transfer), meliputi dokumen induk (Master File), dokumen lokal (Local File), atau laporan per negara (CbCR) yang memuat analisis transaksi afiliasi, fungsi-aset-risiko (FAR), kesebandingan, dan metode penentuan harga transfer.',
    keyTerms: ['TP Doc & CbCR', 'TP & ALP'],
  },
  {
    id: 's136',
    number: 136,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'CbCR — Country-by-Country Report',
    caseTitle: 'Fungsi Penilaian Risiko pada Laporan per Negara Grup Multinasional',
    scenario:
      'Grup usaha multinasional menyampaikan "CbCR" yang berisi data agregat penghasilan, laba, pajak dibayar/terutang, dan aktivitas ekonomi tiap yurisdiksi.',
    questionText:
      'Apa kepanjangan CbCR dan batasan interpretasinya yang ditekankan dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Country-by-Country Report (Laporan per Negara); berfungsi membantu otoritas menilai risiko penggerusan basis pajak dan pengalihan laba, dan merupakan alat penilaian risiko—bukan otomatis bukti pelanggaran',
      },
      {
        key: 'B',
        text: 'Corporate Balance Consolidation Report; laporan neraca komersial wajib untuk menghitung PPh 21 karyawan ekspatriat',
      },
      {
        key: 'C',
        text: 'Central Bank Currency Report; laporan transaksi valuta asing harian yang otomatis menjadi dasar denda TP',
      },
      {
        key: 'D',
        text: 'CbCR langsung menjadi bukti hukum mutlak bahwa perusahaan melakukan penggelapan pajak tanpa perlu analisis kesebandingan',
      },
    ],
    correctKey: 'A',
    explanation:
      'CbCR adalah Country-by-Country Report (Laporan per Negara) untuk grup usaha multinasional yang memenuhi kriteria. CbCR membantu otoritas pajak menilai risiko penggerusan basis pajak dan pengalihan laba (BEPS), namun bukan otomatis bukti pelanggaran transfer pricing.',
    keyTerms: ['TP Doc & CbCR'],
  },
  {
    id: 's137',
    number: 137,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'AEOI & CRS — Pertukaran Informasi Otomatis',
    caseTitle: 'Deteksi Aset dan Rekening Lintas Negara oleh Otoritas Pajak',
    scenario:
      'DJP menerima data saldo rekening keuangan milik wajib pajak Indonesia di bank luar negeri secara berkala melalui kerangka "AEOI" dengan standar "CRS".',
    questionText:
      'Apa kepanjangan AEOI dan peran CRS dalam mekanisme tersebut menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'AEOI adalah Automatic Exchange of Information (Pertukaran Informasi Otomatis), sedangkan CRS adalah salah satu standar pertukaran informasi rekening keuangan untuk mendeteksi aset/penghasilan lintas negara yang belum dilaporkan',
      },
      {
        key: 'B',
        text: 'AEOI adalah Annual Export-Import Order, sedangkan CRS adalah Customs Revenue System di pelabuhan',
      },
      {
        key: 'C',
        text: 'AEOI adalah Audit of Entity Income, sedangkan CRS adalah Corporate Risk Score untuk menentukan tarif PPh 25',
      },
      {
        key: 'D',
        text: 'AEOI hanya berlaku apabila wajib pajak secara sukarela mengirimkan surat permohonan pertukaran data pribadi',
      },
    ],
    correctKey: 'A',
    explanation:
      'AEOI (Automatic Exchange of Information / Pertukaran Informasi Otomatis) adalah pertukaran data perpajakan otomatis antarotoritas negara guna meningkatkan transparansi dan mendeteksi aset/penghasilan lintas negara yang tidak dilaporkan. CRS (Common Reporting Standard) merupakan standar pertukaran informasi rekening keuangan tersebut.',
    keyTerms: ['AEOI'],
  },
  {
    id: 's138',
    number: 138,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'CFC — Controlled Foreign Company',
    caseTitle: 'Mencegah Penundaan Pajak atas Penghasilan Pasif di Entitas Luar Negeri',
    scenario:
      'Wajib pajak badan Indonesia mengendalikan entitas di luar negeri yang menahan penghasilan pasif dan tidak membagikan dividen, sehingga diuji dengan aturan "CFC" dan konsep "deemed dividend".',
    questionText:
      'Apa kepanjangan CFC dan tujuan aturan anti-penghindaran ini menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Controlled Foreign Company (Perusahaan Luar Negeri yang Dikendalikan); mencegah penundaan atau pengalihan penghasilan pasif ke entitas luar negeri terkendali dengan mengatribusikan penghasilan tertentu (deemed dividend) ke WP dalam negeri',
      },
      {
        key: 'B',
        text: 'Certified Financial Consultant; konsultan luar negeri yang ditunjuk mengaudit laporan keuangan cabang di Indonesia',
      },
      {
        key: 'C',
        text: 'Cross-Border Freight Charge; biaya pengiriman logistik internasional yang dikenai PPh Pasal 15',
      },
      {
        key: 'D',
        text: 'Commercial Foreign Credit; pinjaman modal kerja dari bank asing yang bunganya bebas dari aturan PPh 26',
      },
    ],
    correctKey: 'A',
    explanation:
      'CFC adalah Controlled Foreign Company (Perusahaan Luar Negeri yang Dikendalikan). Aturan CFC mencegah penundaan atau pengalihan penghasilan pasif ke entitas luar negeri terkendali untuk menunda pajak, dengan mengatribusikan penghasilan tertentu (deemed dividend) kepada wajib pajak dalam negeri sesuai aturan domestik.',
    keyTerms: ['CFC'],
  },
  {
    id: 's139',
    number: 139,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Thin Capitalization — Permodalan Tipis',
    caseTitle: 'Risiko Penggerusan Basis Pajak Melalui Dominasi Utang Dibanding Modal',
    scenario:
      'Struktur pendanaan PT Delta sangat didominasi pinjaman berbunga tinggi dibanding modal disetor. Dalam literatur pajak internasional, kondisi ini dikenal sebagai "Thin Capitalization".',
    questionText:
      'Apa arti istilah Thin Capitalization dan tujuan pengaturannya dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Permodalan Tipis, yakni kondisi pembiayaan perusahaan yang didominasi utang dibanding modal; pengaturannya bertujuan membatasi penggerusan basis pajak melalui pembebanan biaya bunga berlebihan',
      },
      {
        key: 'B',
        text: 'Modal awal perusahaan rintisan yang belum mampu mencetak laba komersial selama tiga tahun pertama',
      },
      {
        key: 'C',
        text: 'Pengurangan modal dasar perseroan terbatas akibat pembagian saham bonus kepada karyawan',
      },
      {
        key: 'D',
        text: 'Kebijakan mewajibkan perusahaan asing menyetor seluruh modalnya dalam mata uang rupiah di bank BUMN',
      },
    ],
    correctKey: 'A',
    explanation:
      'Thin Capitalization (Permodalan Tipis) adalah kondisi pembiayaan yang didominasi utang dibandingkan modal, sehingga berisiko menggerus laba kena pajak lewat beban bunga yang deductible (berbeda dengan dividen atas modal yang tidak deductible). Pengaturannya membatasi pembebanan biaya pinjaman dengan memperhatikan ketentuan dan pengecualian di Indonesia.',
    keyTerms: ['Thin Capitalization', 'DER'],
  },
  {
    id: 's140',
    number: 140,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Treaty Shopping — Penyalahgunaan Pemanfaatan P3B',
    caseTitle: 'Penggunaan Entitas Perantara Tanpa Substansi Ekonomi untuk Mengklaim Tarif P3B',
    scenario:
      'Perusahaan di negara non-P3B mendirikan perusahaan cangkang (conduit) di negara mitra P3B hanya untuk menyalurkan royalti dari Indonesia dan mengklaim tarif P3B rendah.',
    questionText:
      'Praktik apakah yang digambarkan skenario tersebut dan alat uji apa yang digunakan untuk menangkalnya menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Treaty Shopping (Penyalahgunaan Pemanfaatan P3B), yang dicegah melalui uji tujuan utama (principal purpose test), uji Beneficial Owner, dan ketentuan anti-penyalahgunaan P3B',
      },
      {
        key: 'B',
        text: 'Tax Holiday Shopping, yaitu memindahkan pabrik antar kawasan industri di Indonesia untuk memperoleh insentif PPh Badan',
      },
      {
        key: 'C',
        text: 'Transfer Pricing Adjustment, yaitu membandingkan margin laba kotor distributor dengan perusahaan sejenis',
      },
      {
        key: 'D',
        text: 'Dual Residence Relief, yang diselesaikan menggunakan aturan kewarganegaraan pada Tie-Breaker Rule',
      },
    ],
    correctKey: 'A',
    explanation:
      'Treaty Shopping (Penyalahgunaan Pemanfaatan P3B) adalah pengaturan struktur transaksi melalui negara mitra semata-mata agar pihak yang sebenarnya tidak berhak dapat menikmati tarif/fasilitas P3B. Untuk mencegahnya, dilakukan uji tujuan utama, pengujian status Beneficial Owner (BO), dan ketentuan anti-treaty abuse.',
    keyTerms: ['Treaty Shopping & BO', 'CoR / SKD'],
  },
  {
    id: 's141',
    number: 141,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'BO — Beneficial Owner',
    caseTitle: 'Menguji Pemilik Manfaat Sebenarnya Atas Dividen, Bunga, dan Royalti',
    scenario:
      'Entitas di negara mitra yang menerima royalti dari Indonesia ternyata berkewajiban meneruskan hampir seluruh uang royalti itu kepada pihak ketiga dan tidak memiliki kendali substansial.',
    questionText:
      'Apa kepanjangan "BO" dan bagaimana status entitas penerima tersebut diuji menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Beneficial Owner (Pemilik Manfaat Sebenarnya); diuji berdasarkan fakta, kontrak, risiko, dan substansi transaksi apakah penerima benar-benar berhak menikmati dan mengendalikan manfaat penghasilan—bukan sekadar perantara formal',
      },
      {
        key: 'B',
        text: 'Business Operator; cukup dibuktikan dengan melampirkan akta pendirian perusahaan di negara mitra tanpa melihat kontrak penerusan dana',
      },
      {
        key: 'C',
        text: 'Branch Office; setiap kantor cabang perusahaan asing otomatis memenuhi status BO asalkan memiliki SKD',
      },
      {
        key: 'D',
        text: 'Book Owner; pemilik sah menurut daftar pemegang saham di bursa efek tanpa menilai kendali atas penghasilan',
      },
    ],
    correctKey: 'A',
    explanation:
      'BO adalah Beneficial Owner (Pemilik Manfaat Sebenarnya), yakni pihak yang secara substansi memiliki hak untuk menikmati dan mengendalikan manfaat penghasilan (dividen, bunga, royalti), bukan sekadar penerima formal atau perantara (conduit). Analisis BO wajib didasarkan pada fakta, kontrak, risiko, dan substansi transaksi.',
    keyTerms: ['Treaty Shopping & BO', 'P3B / DTA'],
  },
  {
    id: 's142',
    number: 142,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Pemotong Pajak vs Pemungut Pajak',
    caseTitle: 'Padanan Inggris dan Perbedaan Dasar Penunjukan Pemotong vs Pemungut',
    scenario:
      'Dalam Bab 3 PPh Potong/Pungut dijelaskan dua istilah yang serupa fungsinya tetapi berbeda dasar penunjukan dan jenis transaksinya: Pemotong Pajak dan Pemungut Pajak.',
    questionText:
      'Manakah pasangan padanan bahasa Inggris dan contoh transaksi yang tepat untuk kedua istilah tersebut?',
    options: [
      {
        key: 'A',
        text: 'Pemotong Pajak = Withholding Agent (contoh: PT memotong PPh 23 saat membayar jasa konsultan); Pemungut Pajak = Tax Collector (contoh: instansi/pihak tertentu ditunjuk memungut PPh 22 atas pembelian barang/impor)',
      },
      {
        key: 'B',
        text: 'Pemotong Pajak = Tax Collector (khusus PPh 22 impor); Pemungut Pajak = Withholding Agent (khusus PPh 21 karyawan)',
      },
      {
        key: 'C',
        text: 'Keduanya hanya berlaku pada transaksi dengan wajib pajak luar negeri dan tidak digunakan untuk transaksi domestik',
      },
      {
        key: 'D',
        text: 'Pemotong Pajak adalah kantor pelayanan pajak (DJP), sedangkan Pemungut Pajak adalah konsultan pajak terdaftar',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pemotong Pajak (Withholding Agent) memotong pajak saat membayar penghasilan kepada penerima (misal PPh 21, PPh 23, PPh 26). Pemungut Pajak (Tax Collector) adalah pihak yang ditunjuk peraturan untuk memungut pajak atas transaksi tertentu (misal instansi tertentu atau bea cukai atas PPh Pasal 22).',
    keyTerms: ['Pemotong & Pemungut', 'PPh Pasal 22', 'PPh Pasal 23'],
  },
  {
    id: 's143',
    number: 143,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 21 — Income Tax Article 21',
    caseTitle: 'Objek Penghasilan Orang Pribadi Dalam Negeri dan Tarif Efektif',
    scenario:
      'Perusahaan membayar gaji bulanan karyawan tetap dan imbalan tenaga ahli orang pribadi dalam negeri.',
    questionText:
      'Apa cakupan objek "PPh Pasal 21 (Income Tax Article 21)" dan catatan mekanisme perhitungannya di Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'PPh atas penghasilan sehubungan dengan pekerjaan, jasa, atau kegiatan yang diterima orang pribadi dalam negeri, menggunakan ketentuan tarif efektif (TER) dan rekonsiliasi tahunan yang berlaku',
      },
      {
        key: 'B',
        text: 'PPh atas imbalan jasa manajemen yang dibayarkan kepada PT (badan usaha) dalam negeri',
      },
      {
        key: 'C',
        text: 'PPh atas pembayaran royalti kepada perusahaan pemegang hak cipta di luar negeri',
      },
      {
        key: 'D',
        text: 'PPh atas kegiatan impor barang modal melalui pelabuhan laut',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 21 (Income Tax Article 21) dikenakan atas penghasilan sehubungan dengan pekerjaan, jasa, atau kegiatan yang diterima oleh orang pribadi dalam negeri melalui mekanisme pemotongan oleh pemberi kerja/pemberi penghasilan, dengan memperhatikan tarif efektif (TER) dan rekonsiliasi tahunan.',
    keyTerms: ['PPh Pasal 21'],
  },
  {
    id: 's144',
    number: 144,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 22 — Income Tax Article 22',
    caseTitle: 'Objek Pemungutan PPh 22 dan Sifat Kredit atau Finalnya',
    scenario:
      'Sebuah perusahaan manufaktur mengimpor bahan baku dari luar negeri dan membayar "PPh Pasal 22 impor" sebagai pungutan di muka.',
    questionText:
      'Bagaimana definisi "PPh Pasal 22 (Income Tax Article 22)" dan sifat pemajakannya menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'PPh yang dipungut pihak tertentu atas kegiatan impor, pembelian, atau transaksi lain yang ditentukan peraturan; sifatnya (kredit pajak atau final) bergantung pada jenis transaksi dan ketentuan khusus',
      },
      {
        key: 'B',
        text: 'PPh Pasal 22 selalu bersifat final sehingga tidak pernah boleh dikreditkan dalam SPT Tahunan PPh Badan importir',
      },
      {
        key: 'C',
        text: 'PPh atas gaji direksi perusahaan asing yang berkantor pusat di negara mitra P3B',
      },
      {
        key: 'D',
        text: 'Tarif umum PPh Badan sebesar 22% yang disetorkan sendiri oleh perusahaan setiap akhir tahun pajak',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 22 (Income Tax Article 22) dipungut oleh pihak tertentu yang ditunjuk (seperti DJBC atas impor atau instansi pemerintah/badan tertentu atas pembelian barang). Sifatnya bisa menjadi kredit pajak (seperti PPh 22 impor umum) atau bersifat final (pada komoditas/transaksi tertentu) tergantung aturan khususnya.',
    keyTerms: ['PPh Pasal 22', 'Bupot & Bukti Pungut'],
  },
  {
    id: 's145',
    number: 145,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 23 — Income Tax Article 23',
    caseTitle: 'Subjek Penerima dan Jenis Penghasilan Objek PPh 23',
    scenario:
      'PT Indojasa membayarkan imbalan jasa manajemen kepada PT Konsultan DN dan biaya sewa alat berat kepada perusahaan dalam negeri.',
    questionText:
      'Apa saja jenis penghasilan yang termasuk objek PPh Pasal 23 dan bagaimana kedudukan pajaknya bagi penerima?',
    options: [
      {
        key: 'A',
        text: 'Dividen tertentu, bunga, royalti, sewa selain tanah/bangunan, dan jasa tertentu yang diterima WP dalam negeri atau BUT; umumnya merupakan kredit pajak bagi penerima sepanjang memenuhi ketentuan',
      },
      {
        key: 'B',
        text: 'Sewa tanah dan bangunan serta gaji karyawan tetap orang pribadi dalam negeri',
      },
      {
        key: 'C',
        text: 'Semua penghasilan royalti yang dibayarkan kepada perusahaan luar negeri yang tidak memiliki BUT di Indonesia',
      },
      {
        key: 'D',
        text: 'Pungutan atas impor barang dari luar daerah pabean dan selalu bersifat final tidak dapat dikreditkan',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 23 dipotong atas dividen tertentu, bunga, royalti, sewa selain tanah/bangunan, dan jasa tertentu yang diterima wajib pajak dalam negeri atau BUT. Berbeda dari sewa tanah/bangunan yang masuk PPh 4(2) final, PPh 23 umumnya menjadi kredit pajak bagi penerima.',
    keyTerms: ['PPh Pasal 23', 'Kredit Pajak'],
  },
  {
    id: 's146',
    number: 146,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 26 — Income Tax Article 26',
    caseTitle: 'Pemotongan Atas Penghasilan SPLN Selain BUT dan Empat Hal Pemeriksaan',
    scenario:
      'Sebuah PT di Indonesia membayar jasa konsultasi dan royalti kepada perusahaan asing non-BUT di luar negeri.',
    questionText:
      'Apa ruang lingkup "PPh Pasal 26" dan empat aspek wajib yang harus diperiksa menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'PPh atas penghasilan bersumber dari Indonesia yang diterima SPLN selain BUT; wajib memeriksa status penerima, sumber penghasilan, ketentuan P3B, dan dokumen pendukung (seperti SKD/CoR)',
      },
      {
        key: 'B',
        text: 'PPh atas penghasilan BUT di Indonesia yang otomatis bebas pemotongan pajak karena disamakan dengan PPh 21',
      },
      {
        key: 'C',
        text: 'PPh atas penghasilan sewa gedung perkantoran antar dua perusahaan yang berkedudukan di Jakarta',
      },
      {
        key: 'D',
        text: 'Angsuran pajak bulanan yang disetorkan oleh importir setelah barang keluar dari pelabuhan',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 26 (Income Tax Article 26) memajaki penghasilan yang bersumber dari Indonesia dan diterima wajib pajak luar negeri selain BUT. Pemotong wajib memeriksa status penerima (SPLN non-BUT), sumber penghasilan, teks P3B terkait, serta dokumen pendukung seperti SKD dan status Beneficial Owner.',
    keyTerms: ['PPh Pasal 26', 'SPLN', 'CoR / SKD'],
  },
  {
    id: 's147',
    number: 147,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 4 ayat (2) — PPh Final',
    caseTitle: 'Sifat Final atas Sewa Tanah/Bangunan dan Larangan Penggabungan',
    scenario:
      'PT Properti memperoleh penghasilan sewa gedung perkantoran yang dipotong PPh Pasal 4 ayat (2) oleh penyewa.',
    questionText:
      'Bagaimana arti dan implikasi PPh Pasal 4 ayat (2) (Final Income Tax Article 4(2)) dalam penghitungan PPh Badan?',
    options: [
      {
        key: 'A',
        text: 'PPh bersifat final atas penghasilan tertentu sehingga penyelesaiannya selesai di situ—tidak digabungkan ke penghitungan PPh nonfinal dan tidak menjadi kredit pajak PPh Badan',
      },
      {
        key: 'B',
        text: 'Penghasilan sewa gedung tetap dijumlahkan ke PKP reguler lalu bukti potong Pasal 4(2) dikreditkan seperti PPh 23',
      },
      {
        key: 'C',
        text: 'Istilah PPh Final berarti tarifnya boleh dinegosiasikan antara penyewa dan pemilik gedung',
      },
      {
        key: 'D',
        text: 'Jika perusahaan mengalami rugi usaha, PPh Pasal 4 ayat (2) yang sudah dipotong dapat diminta kembali sebagai restitusi SPT Badan',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 4 ayat (2) bersifat final: penyelesaian pajaknya tidak digabungkan dengan penghitungan penghasilan kena pajak nonfinal (dalam rekonsiliasi fiskal, pendapatan final dan biayanya dikeluarkan) serta tidak dapat menjadi kredit pajak terhadap PPh terutang nonfinal.',
    keyTerms: ['PPh Pasal 4 ayat (2)', 'Koreksi Fiskal Negatif'],
  },
  {
    id: 's148',
    number: 148,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PPh Pasal 15 — Norma Penghitungan Khusus',
    caseTitle: 'Penyederhanaan Penghitungan Pajak pada Sektor Usaha Tertentu',
    scenario:
      'Sebuah perusahaan pelayaran dalam negeri dikenai PPh berdasarkan norma penghitungan khusus atas peredaran brutonya sesuai ketentuan perpajakan.',
    questionText:
      'Pasal PPh apakah yang mendasari skema norma khusus tersebut dan apa tujuannya menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'PPh Pasal 15 (Income Tax Article 15), yang menyederhanakan penghitungan pajak pada sektor tertentu berkarakteristik khusus seperti pelayaran atau penerbangan tertentu',
      },
      {
        key: 'B',
        text: 'PPh Pasal 25, yang mengatur cicilan pajak bulanan seluruh perusahaan dagang dan manufaktur',
      },
      {
        key: 'C',
        text: 'Pasal 31E, yang mengatur pengurangan tarif 50% atas laba kena pajak perusahaan omzet kecil-menengah',
      },
      {
        key: 'D',
        text: 'PPh Pasal 22, yang dipungut oleh bendahara instansi atas pengadaan barang elektronik',
      },
    ],
    correctKey: 'A',
    explanation:
      'PPh Pasal 15 (Income Tax Article 15) menggunakan norma penghitungan khusus bagi wajib pajak atau kegiatan usaha tertentu (seperti pelayaran atau penerbangan tertentu) untuk menyederhanakan penghitungan pajak pada sektor yang memiliki karakteristik khusus.',
    keyTerms: ['PPh Pasal 15'],
  },
  {
    id: 's149',
    number: 149,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Bupot — Bukti Potong (Withholding Tax Certificate)',
    caseTitle: 'Unsur Wajib yang Harus Diperiksa pada Dokumen Bupot',
    scenario:
      'Setelah menerima pembayaran jasa manajemen yang dipotong PPh 23, perusahaan menerima dokumen "Bupot" dari pemberi kerja/pemotong.',
    questionText:
      'Apa kepanjangan Bupot, fungsinya, dan lima komponen yang wajib diperiksa penerima pada Bupot?',
    options: [
      {
        key: 'A',
        text: 'Bukti Potong (Withholding Tax Certificate); berfungsi sebagai bukti pemotongan dan dasar kredit pajak nonfinal, serta wajib diperiksa identitas, masa pajak, dasar pengenaan, tarif, dan nilai pajaknya',
      },
      {
        key: 'B',
        text: 'Bukti Pembayaran Otomatis; diterbitkan oleh bank persepsi sebagai pengganti NTPN setelah wajib pajak setor sendiri',
      },
      {
        key: 'C',
        text: 'Beban Usaha Potensial; catatan internal perusahaan untuk memprediksi pengeluaran tahun depan',
      },
      {
        key: 'D',
        text: 'Dokumen yang otomatis menjadikan pajak terutang bersifat final meskipun berasal dari jasa PPh 23',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bupot adalah Bukti Potong (Withholding Tax Certificate), bukti bahwa pajak telah dipotong oleh pihak pemotong atas penghasilan penerima dan menjadi dasar pengkreditan bila jenis pajaknya nonfinal. Penerima wajib mengecek identitas, masa pajak, dasar pengenaan (DPP), tarif, dan nilai pajaknya.',
    keyTerms: ['Bupot & Bukti Pungut', 'Kredit Pajak'],
  },
  {
    id: 's150',
    number: 150,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Bukti Pungut — Tax Collection Certificate',
    caseTitle: 'Membedakan Bukti Pungut dari Bukti Potong dalam Administrasi Pajak',
    scenario:
      'Staf akuntansi mengarsipkan dokumen pungutan PPh Pasal 22 impor dan mencampurkannya begitu saja dengan tumpukan bukti potong PPh 23.',
    questionText:
      'Apa kepanjangan Inggris dan catatan penting mengenai "Bukti Pungut" dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Tax Collection Certificate; membuktikan pungutan pajak oleh pemungut yang ditunjuk, dan tidak boleh disamakan begitu saja dengan bukti potong—jenis pajaknya harus diidentifikasi karena ada yang kredit dan ada yang final',
      },
      {
        key: 'B',
        text: 'Tax Credit Certificate; seluruh dokumen bukti pungut pasti 100% bisa langsung dikreditkan mengurangi PPh Badan tanpa melihat jenis pajaknya',
      },
      {
        key: 'C',
        text: 'Bukti Penerimaan Elektronik (BPE) yang diterbitkan oleh sistem DJP sesaat setelah SPT Tahunan dilaporkan',
      },
      {
        key: 'D',
        text: 'Dokumen internal gudang saat menerima barang impor dari perusahaan pelayaran',
      },
    ],
    correctKey: 'A',
    explanation:
      'Bukti Pungut (Tax Collection Certificate) membuktikan pungutan pajak oleh pemungut yang ditunjuk (misalnya PPh 22 impor). Jangan menyamakan semua bukti pungut dengan bukti potong; identifikasi jenis pajak dan sifat kredit/finalnya terlebih dahulu.',
    keyTerms: ['Bupot & Bukti Pungut', 'PPh Pasal 22'],
  },
  {
    id: 's151',
    number: 151,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Pajak Kini — Current Tax',
    caseTitle: 'Sumber Penghitungan Beban Pajak Kini vs Estimasi Pajak Tangguhan',
    scenario:
      'Dalam laporan laba rugi dan neraca komersial sesuai standar akuntansi pajak penghasilan, disajikan akun "Beban Pajak Kini" dan "Utang Pajak Kini".',
    questionText:
      'Apa padanan Inggris dan definisi "Pajak Kini" serta perbedaannya dari estimasi beda temporer menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Current Tax; jumlah PPh terutang atau dapat dipulihkan atas laba kena pajak/rugi pajak satu periode berjalan, berasal dari ketentuan pajak yang berlaku—bukan estimasi beda temporer',
      },
      {
        key: 'B',
        text: 'Deferred Tax; estimasi dampak pajak masa depan akibat selisih penyusutan komersial dan fiskal',
      },
      {
        key: 'C',
        text: 'Effective Tax Rate; persentase total beban pajak dibandingkan dengan pendapatan usaha kotor',
      },
      {
        key: 'D',
        text: 'Pajak Kini hanya dihitung jika perusahaan tidak memiliki perbedaan temporer maupun permanen',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pajak Kini (Current Tax) adalah jumlah PPh terutang (atau dapat dipulihkan) atas laba kena pajak/rugi pajak untuk suatu periode berjalan. Pajak kini dihitung langsung dari PKP menurut peraturan pajak yang berlaku, bukan dari estimasi perbedaan temporer.',
    keyTerms: ['Pajak Kini & Tangguhan'],
  },
  {
    id: 's152',
    number: 152,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Pajak Tangguhan — Deferred Tax',
    caseTitle: 'Konsekuensi Pajak Masa Depan atas Perbedaan Temporer',
    scenario:
      'Penyusutan komersial dan penyusutan fiskal sebuah mesin berbeda dalam suatu tahun buku, sehingga muncul selisih waktu yang akan berbalik di masa depan.',
    questionText:
      'Istilah akuntansi perpajakan apakah yang mencerminkan dampak pajak masa depan dari perbedaan temporer tersebut, dan apa standar acuannya?',
    options: [
      {
        key: 'A',
        text: 'Pajak Tangguhan (Deferred Tax), yang mengacu pada PSAK 212 (sebelumnya PSAK 46) tentang Pajak Penghasilan',
      },
      {
        key: 'B',
        text: 'Pajak Kini (Current Tax), yang langsung disetorkan ke bank persepsi menggunakan kode billing pada masa pajak berjalan',
      },
      {
        key: 'C',
        text: 'Perbedaan Permanen (Permanent Difference), yang dicatat selamanya sebagai aset lancar di neraca',
      },
      {
        key: 'D',
        text: 'Angsuran PPh Pasal 25, karena perusahaan menunda pembayaran pajak terutang tahun berjalan ke tahun depan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Pajak Tangguhan (Deferred Tax) adalah dampak pajak masa depan atas perbedaan temporer antara nilai tercatat aset/liabilitas dan dasar pengenaan pajaknya (serta rugi fiskal/kredit pajak belum terpakai tertentu) sesuai standar PSAK 212 (sebelumnya PSAK 46).',
    keyTerms: ['Pajak Kini & Tangguhan', 'Temp & Perm Difference'],
  },
  {
    id: 's153',
    number: 153,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'DTA — Deferred Tax Asset',
    caseTitle: 'Tiga Sumber Timbulnya DTA dan Syarat Probabilitas Laba Masa Depan',
    scenario:
      'Dalam menyusun laporan keuangan berdasarkan PSAK 212, auditor memeriksa pengakuan "DTA (Aset Pajak Tangguhan)" atas beban garansi dan sisa rugi fiskal.',
    questionText:
      'Apa tiga sumber timbulnya DTA (Deferred Tax Asset) dan syarat pengakuan terpenting menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Timbul dari perbedaan temporer dapat dikurangkan (deductible), akumulasi rugi fiskal, atau kredit pajak belum digunakan; pengakuannya harus mempertimbangkan probabilitas tersedianya laba kena pajak masa depan yang memadai',
      },
      {
        key: 'B',
        text: 'Timbul dari beban denda pajak dan natura non-deductible, dan boleh diakui meski perusahaan dipastikan bangkrut terus-menerus',
      },
      {
        key: 'C',
        text: 'Timbul ketika penyusutan fiskal jauh lebih cepat daripada penyusutan komersial sehingga laba fiskal lebih kecil',
      },
      {
        key: 'D',
        text: 'Merupakan perjanjian penghindaran pajak berganda (Double Tax Agreement) yang dicatat sebagai aset tetap tak berwujud',
      },
    ],
    correctKey: 'A',
    explanation:
      'DTA (Deferred Tax Asset / Aset Pajak Tangguhan) mencatat manfaat pajak masa depan dari perbedaan temporer deductible, akumulasi rugi fiskal, atau kredit pajak yang belum digunakan. Catatan kritisnya: pengakuan DTA harus mempertimbangkan probabilitas tersedianya laba kena pajak masa depan agar manfaat pajak itu dapat direalisasikan.',
    keyTerms: ['DTA & DTL'],
  },
  {
    id: 's154',
    number: 154,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'DTL — Deferred Tax Liability',
    caseTitle: 'Kewajiban Pajak Masa Depan Akibat Nilai Tercatat Aset Melebihi Tax Base',
    scenario:
      'Metode penyusutan fiskal lebih cepat daripada komersial sehingga nilai tercatat aset komersial menjadi lebih tinggi dibanding nilai buku fiskalnya.',
    questionText:
      'Singkatan apakah yang mencatat kewajiban pajak masa depan dari kondisi tersebut dan bagaimana cara analisisnya?',
    options: [
      {
        key: 'A',
        text: 'DTL (Deferred Tax Liability / Liabilitas Pajak Tangguhan); analisisnya dilakukan per aset/liabilitas menggunakan tarif pajak yang diharapkan berlaku saat pembalikan',
      },
      {
        key: 'B',
        text: 'DTA (Deferred Tax Asset); karena penyusutan fiskal yang cepat memberi pengurangan pajak tambahan di masa depan',
      },
      {
        key: 'C',
        text: 'DER (Debt to Equity Ratio); karena selisih penyusutan menambah utang jangka panjang di neraca',
      },
      {
        key: 'D',
        text: 'ETR (Effective Tax Rate); mencatat utang bunga keterlambatan pembayaran SPT Tahunan ke DJP',
      },
    ],
    correctKey: 'A',
    explanation:
      'DTL (Deferred Tax Liability / Liabilitas Pajak Tangguhan) adalah jumlah PPh masa depan yang diperkirakan terutang akibat perbedaan temporer kena pajak (misalnya saat nilai tercatat aset komersial melebihi dasar pengenaan pajaknya/Tax Base). Pengukurannya menggunakan tarif pajak yang diharapkan berlaku saat pembalikan.',
    keyTerms: ['DTA & DTL', 'Tax Base'],
  },
  {
    id: 's155',
    number: 155,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Temporary Difference vs Permanent Difference',
    caseTitle: 'Perbedaan yang Berbalik (Beda Waktu) vs Tidak Pernah Berbalik (Beda Tetap)',
    scenario:
      'PT Mandiri memiliki dua koreksi fiskal positif: (1) pencadangan estimasi garansi yang baru deductible saat realisasi, dan (2) sanksi denda pajak.',
    questionText:
      'Bagaimana klasifikasi akuntansi perpajakan atas kedua pos tersebut menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Estimasi garansi adalah Temporary Difference (berbalik di masa depan dan menimbulkan DTA), sedangkan denda pajak adalah Permanent Difference (tidak pernah berbalik dan tidak menimbulkan DTA/DTL)',
      },
      {
        key: 'B',
        text: 'Keduanya merupakan Temporary Difference sehingga denda pajak juga membentuk DTA sebesar 22%',
      },
      {
        key: 'C',
        text: 'Keduanya merupakan Permanent Difference yang hanya memengaruhi Effective Tax Rate tanpa pajak tangguhan',
      },
      {
        key: 'D',
        text: 'Estimasi garansi menimbulkan DTL, sedangkan denda pajak menimbulkan koreksi fiskal negatif',
      },
    ],
    correctKey: 'A',
    explanation:
      'Temporary Difference (Perbedaan Temporer) hanya berbeda waktu pengakuan antara akuntansi dan fiskal sehingga akan berbalik pada periode mendatang dan membentuk DTA/DTL. Permanent Difference (Perbedaan Permanen) seperti denda pajak atau penghasilan PPh Final tidak akan berbalik, sehingga tidak menghasilkan DTA maupun DTL (hanya memengaruhi ETR).',
    keyTerms: ['Temporary & Permanent Difference', 'DTA & DTL'],
  },
  {
    id: 's156',
    number: 156,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Tax Base vs DPP',
    caseTitle: 'Membedakan Tax Base Neraca PSAK 212 dari DPP Transaksi PPN',
    scenario:
      'Di mata ujian Akuntansi Perpajakan muncul istilah "Tax Base", sedangkan di mata ujian transaksi faktur muncul istilah "DPP".',
    questionText:
      'Apa arti "Tax Base" dan perbedaan konteksnya dengan "DPP" menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Tax Base adalah Dasar Pengenaan Pajak suatu aset/liabilitas dalam neraca untuk menghitung beda temporer pajak tangguhan, sedangkan DPP umumnya dipakai sebagai Dasar Pengenaan Pajak transaksi tertentu seperti PPN atau PPh Pot/Put',
      },
      {
        key: 'B',
        text: 'Tax Base adalah tarif dasar 22% PPh Badan, sedangkan DPP adalah tarif 11% PPN barang mewah',
      },
      {
        key: 'C',
        text: 'Keduanya bermakna identik yaitu total omzet penjualan bruto dalam satu tahun buku komersial',
      },
      {
        key: 'D',
        text: 'Tax Base hanya dihitung oleh wajib pajak luar negeri (SPLN), sedangkan DPP hanya oleh WP dalam negeri',
      },
    ],
    correctKey: 'A',
    explanation:
      'Tax Base (Dasar Pengenaan Pajak Aset atau Liabilitas) adalah nilai yang dilekatkan pada aset atau liabilitas untuk tujuan pajak guna dibandingkan dengan nilai tercatat komersial saat menghitung pajak tangguhan. Kamus UKP C menegaskan bahwa Tax Base dalam akuntansi pajak tangguhan berbeda konteksnya dari DPP PPN/transaksi.',
    keyTerms: ['Tax Base'],
  },
  {
    id: 's157',
    number: 157,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'ETR — Effective Tax Rate',
    caseTitle: 'Cara Menghitung ETR dan Penyebab ETR Berbeda dari Tarif Nominal 22%',
    scenario:
      'Direktur keuangan bertanya mengapa ETR perusahaan tercatat 25%, padahal tarif PPh Badan statutori adalah 22%.',
    questionText:
      'Apa kepanjangan ETR, rumusnya, dan penyebab rasio ini tidak selalu sama dengan tarif PPh Badan nominal?',
    options: [
      {
        key: 'A',
        text: 'Effective Tax Rate (Tarif Pajak Efektif) = Beban Pajak Total dibagi Laba Sebelum Pajak; berbeda dari tarif nominal karena dipengaruhi perbedaan permanen, penghasilan pajak final, dan pajak tangguhan',
      },
      {
        key: 'B',
        text: 'Estimated Tax Return = Utang PPh 25 dibagi Total Aset Lancar; berbeda dari tarif nominal karena adanya depresiasi aset',
      },
      {
        key: 'C',
        text: 'Effective Tax Rate selalu harus sama persis 22% jika perusahaan sudah menyusun rekonsiliasi fiskal dengan benar',
      },
      {
        key: 'D',
        text: 'Extraordinary Tax Ratio = Denda Pajak dibagi Laba Setelah Pajak tahun sebelumnya',
      },
    ],
    correctKey: 'A',
    explanation:
      'ETR adalah Effective Tax Rate (Tarif Pajak Efektif), yakni rasio beban pajak total (pajak kini + beban/manfaat pajak tangguhan) terhadap laba sebelum pajak komersial. ETR tidak selalu sama dengan tarif nominal PPh Badan (22%) karena dipengaruhi perbedaan permanen (non-deductible expense), penghasilan PPh Final, fasilitas tarif, dan penyesuaian pajak tangguhan.',
    keyTerms: ['ETR', 'Temporary & Permanent Difference'],
  },
  {
    id: 's158',
    number: 158,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'PSAK 212 (sebelumnya PSAK 46)',
    caseTitle: 'Standar Akuntansi Keuangan Indonesia untuk Pajak Penghasilan',
    scenario:
      'Pada catatan atas laporan keuangan (CALK) tahun 2026, entitas mencantumkan rujukan "PSAK 212" sebagai pengganti penomoran lama.',
    questionText:
      'Apa judul dan ruang lingkup pengaturan PSAK 212 serta penomoran lamanya menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Pajak Penghasilan (sebelumnya PSAK 46); mengatur bagaimana entitas mengakui, mengukur, menyajikan, dan mengungkapkan pajak penghasilan (pajak kini dan pajak tangguhan) dalam laporan keuangan',
      },
      {
        key: 'B',
        text: 'Kombinasi Bisnis (sebelumnya PSAK 22); khusus mengatur penghitungan PPN masukan atas pembelian aset tetap',
      },
      {
        key: 'C',
        text: 'Pajak Pertambahan Nilai (sebelumnya PSAK 10); mengatur pembuatan e-Faktur dan pemadanan NITKU',
      },
      {
        key: 'D',
        text: 'Standar Pemeriksaan Pajak oleh DJP ketika terdapat selisih antara SPT Masa dan SPT Tahunan',
      },
    ],
    correctKey: 'A',
    explanation:
      'PSAK 212 tentang Pajak Penghasilan (penomoran baru dari PSAK 46 dalam SAK Indonesia) menetapkan bagaimana entitas mengakui, mengukur, menyajikan, dan mengungkapkan pajak kini dan pajak tangguhan (DTA/DTL) serta rekonsiliasi beban pajak dalam laporan keuangan.',
    keyTerms: ['Pajak Kini & Tangguhan', 'DTA & DTL'],
  },
  {
    id: 's159',
    number: 159,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Rekonsiliasi Fiskal & Jurnal Pajak',
    caseTitle: 'Memisahkan Akun Pajak Dibayar di Muka, Utang Pajak, Beban Kini & Tangguhan',
    scenario:
      'Pada penutupan tahun buku, tim akuntansi menyusun kertas kerja "Rekonsiliasi Fiskal" lalu membukukan "Jurnal Pajak (Tax Journal Entries)".',
    questionText:
      'Apa fungsi masing-masing istilah tersebut dan catatan penting dalam pencatatan Jurnal Pajak menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Rekonsiliasi Fiskal menjembatani laba komersial ke PKP dengan dasar koreksi yang jelas; Jurnal Pajak mencatat hak/kewajiban pajak dengan memisahkan akun pajak dibayar di muka, utang pajak, beban pajak kini, dan pajak tangguhan',
      },
      {
        key: 'B',
        text: 'Rekonsiliasi Fiskal cukup menyalin laba rugi komersial apa adanya, dan seluruh jenis pajak digabung dalam satu akun beban operasional',
      },
      {
        key: 'C',
        text: 'Jurnal Pajak hanya boleh dibuat setelah perusahaan menerima surat tagihan pajak (STP) dari kantor pajak',
      },
      {
        key: 'D',
        text: 'Pajak dibayar di muka (seperti PPh 23 dipotong) dicatat sebagai liabilitas utang pajak sampai akhir periode',
      },
    ],
    correctKey: 'A',
    explanation:
      'Rekonsiliasi Fiskal (Fiscal Reconciliation) menjembatani laba/rugi komersial menjadi penghasilan kena pajak—bukan sekadar menyalin laba rugi, setiap koreksi wajib memiliki dasar. Sementara Jurnal Pajak (Tax Journal Entries) memastikan hak dan kewajiban pajak tercatat akurat dengan memisahkan akun pajak dibayar di muka, utang pajak, beban pajak kini, dan pajak tangguhan.',
    keyTerms: ['Pajak Kini & Tangguhan', 'Koreksi Fiskal'],
  },
  {
    id: 's160',
    number: 160,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Goodwill, Merger, Akuisisi, dan Likuidasi',
    caseTitle: 'Istilah Restrukturisasi Korporasi dan Konsekuensi Akuntansi-Pajaknya',
    scenario:
      'Bab 4 Kamus UKP C membahas empat istilah aksi korporasi sekaligus: Goodwill, Merger (Penggabungan), Akuisisi (Acquisition), dan Likuidasi (Liquidation).',
    questionText:
      'Manakah pernyataan yang paling akurat merangkum keempat istilah tersebut sesuai Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Goodwill muncul bila imbalan akuisisi melebihi nilai wajar aset neto; Merger menggabungkan dua/lebih badan; Akuisisi mengambil alih kendali saham/aset (beda konsekuensi pajaknya); dan Likuidasi membubarkan entitas tanpa otomatis menghapus kewajiban pajak belum lunas',
      },
      {
        key: 'B',
        text: 'Likuidasi otomatis menghapus seluruh utang pajak perusahaan yang belum dibayar ke DJP begitu akta pembubaran diteken',
      },
      {
        key: 'C',
        text: 'Akuisisi saham dan akuisisi aset selalu menghasilkan kewajiban PPh dan PPN yang identik tanpa perbedaan',
      },
      {
        key: 'D',
        text: 'Goodwill adalah selisih lebih nilai buku fiskal di atas harga jual persediaan barang dagangan',
      },
    ],
    correctKey: 'A',
    explanation:
      'Dalam Bab 4 Kamus UKP C: (1) Goodwill = aset tak berwujud saat imbalan kombinasi bisnis > nilai wajar aset neto teridentifikasi; (2) Merger = penggabungan badan (nilai buku vs pasar mengikuti persetujuan & aturan); (3) Akuisisi = pengambilalihan kendali (akuisisi saham vs aset berbeda konsekuensi pajak); (4) Likuidasi = pembubaran entitas, dan tidak otomatis menghapus kewajiban pajak yang belum diselesaikan.',
    keyTerms: ['Restrukturisasi & Goodwill'],
  },
  {
    id: 's161',
    number: 161,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'NPWP, NIK, NITKU, dan SPT',
    caseTitle: 'Identitas Wajib Pajak, Identitas Cabang, dan Sarana Pelaporan',
    scenario:
      'Dalam Bab 5 Istilah Administrasi Pendukung, sebuah perusahaan memiliki kantor pusat, tiga lokasi gudang operasional, serta ratusan karyawan tetap.',
    questionText:
      'Bagaimana peran yang tepat dari singkatan NPWP, NIK, NITKU, dan SPT dalam skenario administrasi tersebut?',
    options: [
      {
        key: 'A',
        text: 'NPWP adalah identitas wajib pajak; NIK yang dipadankan digunakan sebagai NPWP bagi orang pribadi/karyawan; NITKU mengidentifikasi setiap lokasi kegiatan usaha/cabang; dan SPT adalah surat pelaporan kewajiban masa maupun tahunan',
      },
      {
        key: 'B',
        text: 'NITKU digunakan untuk menggantikan nomor KTP karyawan, sedangkan NIK digunakan untuk mengidentifikasi gudang cabang perusahaan',
      },
      {
        key: 'C',
        text: 'NPWP badan otomatis dihapus apabila perusahaan sudah menerbitkan SPT Tahunan melalui sistem elektronik',
      },
      {
        key: 'D',
        text: 'SPT Masa dan SPT Tahunan adalah istilah yang sama untuk laporan yang disampaikan sepuluh tahun sekali',
      },
    ],
    correctKey: 'A',
    explanation:
      'NPWP (Nomor Pokok Wajib Pajak) adalah identitas WP; NIK (Nomor Induk Kependudukan) yang telah dipadankan menjadi identitas NPWP orang pribadi; NITKU (Nomor Identitas Tempat Kegiatan Usaha) mengidentifikasi cabang/lokasi usaha di luar tempat kedudukan; dan SPT (Surat Pemberitahuan, dibedakan SPT Masa dan SPT Tahunan) menjadi sarana pelaporan pajak.',
    keyTerms: ['NPWP, NIK & NITKU', 'SPT Tahunan PPh Badan'],
  },
  {
    id: 's162',
    number: 162,
    pool: 'study',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'NTPN, BPN, BPE, Coretax DJP, dan Tax Haven',
    caseTitle: 'Membedakan Bukti Bayar, Bukti Lapor, Sistem DJP, dan Istilah Peta Belajar',
    scenario:
      'Setelah menyetor pajak lewat bank dan mengirimkan SPT lewat sistem terintegrasi DJP, staf menyimpan arsip berisi kode "NTPN", dokumen "BPN", dan dokumen "BPE".',
    questionText:
      'Manakah pasangan pengertian yang tepat untuk NTPN, BPN, BPE, serta Coretax DJP menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'NTPN (Nomor Transaksi Penerimaan Negara) dan BPN (Bukti Penerimaan Negara) memvalidasi penyetoran kas negara; BPE (Bukti Penerimaan Elektronik) membuktikan SPT diterima sistem DJP; dan Coretax DJP adalah Sistem Inti Administrasi Perpajakan terintegrasi',
      },
      {
        key: 'B',
        text: 'BPE adalah bukti telah masuknya uang pajak ke kas negara, sedangkan BPN adalah tanda terima penyampaian SPT elektronik',
      },
      {
        key: 'C',
        text: 'NTPN diterbitkan sebelum wajib pajak melakukan pembayaran sehingga sama dengan kode billing',
      },
      {
        key: 'D',
        text: 'Coretax DJP adalah standar pelaporan keuangan komersial yang diterbitkan Ikatan Akuntan Indonesia menggantikan PSAK 212',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kamus UKP C menekankan pembedaan tegas antara bukti pembayaran dan bukti pelaporan: NTPN (Nomor Transaksi Penerimaan Negara) tercantum pada BPN (Bukti Penerimaan Negara) untuk memvalidasi setoran ke kas negara, sedangkan BPE (Bukti Penerimaan Elektronik) membuktikan dokumen/SPT elektronik telah diterima oleh sistem DJP. Semua layanan terintegrasi melalui Coretax DJP (Sistem Inti Administrasi Perpajakan).',
    keyTerms: ['NTPN, BPN, BPE & Coretax'],
  },
];
