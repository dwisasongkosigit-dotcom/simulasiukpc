import { Question } from '../types';

export const EXAM_QUESTIONS_PART2: Question[] = [
  // ======================== 1. PPh BADAN & SPT (+10 SOAL -> TOTAL 20) ========================
  {
    id: 'e51',
    number: 51,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Rekonsiliasi Fiskal Kompleks',
    caseTitle: 'Penghitungan PKP dan PPh Terutang PT Nusantara Tekstil',
    scenario:
      'PT Nusantara Tekstil (omzet tahun 2025 sebesar Rp60.000.000.000, tarif 22%) mencatat Laba Sebelum Pajak Komersial Rp4.500.000.000. Terdapat penyesuaian berikut: (1) Denda keterlambatan pelaporan SPT Rp45.000.000; (2) Beban entertainment tanpa daftar nominatif Rp55.000.000; (3) Pendapatan sewa gudang dikenai PPh Final Pasal 4(2) sebesar Rp400.000.000; dan (4) Perusahaan masih memiliki rugi fiskal tahun 2023 yang belum dikompensasikan sebesar Rp200.000.000.',
    questionText:
      'Berapakah PKP dan PPh Badan Terutang PT Nusantara Tekstil untuk Tahun Pajak 2025?',
    options: [
      { key: 'A', text: 'PKP Rp4.000.000.000 dan PPh Terutang Rp880.000.000.' },
      { key: 'B', text: 'PKP Rp4.200.000.000 dan PPh Terutang Rp924.000.000.' },
      { key: 'C', text: 'PKP Rp4.400.000.000 dan PPh Terutang Rp968.000.000.' },
      { key: 'D', text: 'PKP Rp3.800.000.000 dan PPh Terutang Rp836.000.000.' },
    ],
    correctKey: 'A',
    explanation:
      'Langkah 1 — Hitung Penghasilan Neto Fiskal:\n• Laba Komersial = Rp4.500.000.000\n• Koreksi Positif: Denda (+Rp45 jt) + Entertainment tanpa daftar nominatif (+Rp55 jt) = +Rp100.000.000\n• Koreksi Negatif: Sewa gudang PPh Final = -Rp400.000.000\n• Penghasilan Neto Fiskal = Rp4.500 jt + Rp100 jt - Rp400 jt = Rp4.200.000.000.\nLangkah 2 — Kompensasi Rugi Fiskal:\n• PKP = Rp4.200.000.000 - Rp200.000.000 = Rp4.000.000.000.\nLangkah 3 — PPh Terutang (omzet > Rp50M, tarif 22%):\n• 22% × Rp4.000.000.000 = Rp880.000.000.',
    keyTerms: ['Koreksi Fiskal', 'Kompensasi Kerugian Fiskal', 'PKP', 'PPh Terutang'],
    requiresCalculator: true,
  },
  {
    id: 'e52',
    number: 52,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Pasal 31E dengan Peredaran Bruto Rp16 Miliar',
    caseTitle: 'PPh Terutang Proporsional PT Karya Boga',
    scenario:
      'PT Karya Boga membukukan peredaran bruto tahun 2025 sebesar Rp16.000.000.000 dan Penghasilan Kena Pajak (PKP) sebesar Rp2.000.000.000. Perusahaan menggunakan tarif umum PPh Badan 22% dengan fasilitas pengurangan tarif Pasal 31E.',
    questionText:
      'Berapakah jumlah PPh Badan Terutang PT Karya Boga?',
    options: [
      { key: 'A', text: 'Rp374.000.000' },
      { key: 'B', text: 'Rp440.000.000' },
      { key: 'C', text: 'Rp220.000.000' },
      { key: 'D', text: 'Rp308.000.000' },
    ],
    correctKey: 'A',
    explanation:
      'Perhitungan Pasal 31E (omzet Rp16 M di antara Rp4,8 M dan Rp50 M):\n1. Bagian PKP dapat fasilitas = (Rp4,8 M / Rp16 M) × Rp2.000.000.000 = 0,3 × Rp2.000.000.000 = Rp600.000.000.\n   PPh (11%) = 11% × Rp600.000.000 = Rp66.000.000.\n2. Bagian PKP tanpa fasilitas = Rp2.000.000.000 - Rp600.000.000 = Rp1.400.000.000.\n   PPh (22%) = 22% × Rp1.400.000.000 = Rp308.000.000.\n3. Total PPh Terutang = Rp66.000.000 + Rp308.000.000 = Rp374.000.000.',
    keyTerms: ['Pasal 31E', 'PPh Terutang', 'PKP'],
    requiresCalculator: true,
  },
  {
    id: 'e53',
    number: 53,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Pasal 31E vs PPh Final UMKM',
    caseTitle: 'Perbedaan Basis Pengenaan Pasal 31E dengan PPh Final UMKM',
    scenario:
      'PT Mandiri Baru memiliki peredaran bruto Rp3.000.000.000, namun mengalami kerugian komersial maupun fiskal sebesar Rp150.000.000 (PKP = Rp0). Konsultan membandingkan konsekuensi jika perusahaan menggunakan fasilitas Pasal 31E tarif umum vs PPh Final UMKM.',
    questionText:
      'Mengapa fasilitas Pasal 31E tidak boleh disamakan dengan PPh Final UMKM?',
    options: [
      {
        key: 'A',
        text: 'Pasal 31E memberikan pengurangan tarif 50% atas PKP (laba kena pajak), sehingga jika perusahaan rugi (PKP = Rp0) maka PPh Badan Terutang adalah Rp0; sedangkan PPh Final UMKM dikenakan atas peredaran bruto (omzet) meskipun perusahaan merugi.',
      },
      {
        key: 'B',
        text: 'Pasal 31E hanya berlaku untuk wajib pajak orang pribadi, sedangkan PPh Final UMKM hanya untuk badan.',
      },
      {
        key: 'C',
        text: 'Pasal 31E tidak memerlukan penyampaian SPT Tahunan PPh Badan.',
      },
      {
        key: 'D',
        text: 'PPh Final UMKM dapat dikreditkan terhadap PPh Pasal 25.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada Pasal 31E di Kamus UKP C: "Jangan menyamakan fasilitas ini dengan PPh Final UMKM." Pasal 31E adalah fasilitas pengurangan tarif atas PKP (laba kena pajak), sehingga bila rugi fiskal tidak ada PPh terutang; berbeda dari skema PPh Final UMKM yang berbasis omzet.',
    keyTerms: ['Pasal 31E', 'PKP', 'PPh Terutang'],
  },
  {
    id: 'e54',
    number: 54,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Penyusutan Fiskal vs Komersial Berkelanjutan',
    caseTitle: 'Selisih Penyusutan Mesin Tahun Kedua',
    scenario:
      'PT Logam Jaya membeli mesin seharga Rp800.000.000 pada awal 2024. Secara komersial disusutkan 10 tahun garis lurus (Rp80 juta/tahun), sedangkan secara fiskal masuk Kelompok 1 (4 tahun garis lurus = Rp200 juta/tahun). Pada tahun 2025 (tahun kedua), Laba Sebelum Pajak Komersial tercatat Rp1.000.000.000 tanpa koreksi lain.',
    questionText:
      'Berapakah PKP PT Logam Jaya pada tahun 2025 setelah memperhitungkan koreksi penyusutan mesin?',
    options: [
      { key: 'A', text: 'Rp880.000.000 (Koreksi Fiskal Negatif -Rp120.000.000).' },
      { key: 'B', text: 'Rp1.120.000.000 (Koreksi Fiskal Positif +Rp120.000.000).' },
      { key: 'C', text: 'Rp800.000.000 (Koreksi Fiskal Negatif -Rp200.000.000).' },
      { key: 'D', text: 'Rp1.000.000.000 (tidak ada selisih penyusutan).' },
    ],
    correctKey: 'A',
    explanation:
      '• Penyusutan komersial 2025 = Rp80.000.000\n• Penyusutan fiskal 2025 = Rp200.000.000\nKarena biaya penyusutan fiskal lebih besar Rp120.000.000 daripada komersial, dilakukan Koreksi Fiskal Negatif -Rp120.000.000 → PKP = Rp1.000 jt - Rp120 jt = Rp880.000.000.',
    keyTerms: ['Penyusutan Fiskal', 'Koreksi Fiskal Negatif', 'PKP'],
    requiresCalculator: true,
  },
  {
    id: 'e55',
    number: 55,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'HPP & Penyesuaian Persediaan',
    caseTitle: 'Dampak Barang Konsinyasi Salah Catat Terhadap HPP',
    scenario:
      'PT Dagang Sentosa mencatat Persediaan Awal Rp600.000.000, Pembelian Bersih Rp4.000.000.000, dan Persediaan Akhir awal Rp900.000.000 sehingga HPP awal tercatat Rp3.700.000.000. Saat audit, diketahui bahwa barang milik pemasok (titipan konsinyasi) senilai Rp150.000.000 keliru dimasukkan ke dalam Persediaan Akhir PT Dagang Sentosa, sehingga Persediaan Akhir yang benar adalah Rp750.000.000.',
    questionText:
      'Berapakah HPP PT Dagang Sentosa yang benar dan bagaimana dampaknya terhadap laba?',
    options: [
      {
        key: 'A',
        text: 'HPP yang benar Rp3.850.000.000; laba kotor turun sebesar Rp150.000.000.',
      },
      {
        key: 'B',
        text: 'HPP yang benar Rp3.550.000.000; laba kotor naik sebesar Rp150.000.000.',
      },
      {
        key: 'C',
        text: 'HPP tetap Rp3.700.000.000 karena konsinyasi masuk penjualan.',
      },
      {
        key: 'D',
        text: 'HPP yang benar Rp4.600.000.000; laba kotor turun Rp900.000.000.',
      },
    ],
    correctKey: 'A',
    explanation:
      'HPP = Persediaan Awal (Rp600 jt) + Pembelian Bersih (Rp4.000 jt) - Persediaan Akhir yang benar (Rp750 jt) = Rp3.850.000.000. Karena Persediaan Akhir berkurang Rp150 jt, HPP naik Rp150 jt sehingga Laba Kotor turun Rp150.000.000.',
    keyTerms: ['HPP'],
    requiresCalculator: true,
  },
  {
    id: 'e56',
    number: 56,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Kompensasi Kerugian Fiskal Multitahun',
    caseTitle: 'Urutan Penyerapan Rugi Fiskal dari Beberapa Tahun',
    scenario:
      'PT Argo Transport (omzet > Rp50M) memiliki riwayat fiskal: Tahun 2022 rugi fiskal Rp400.000.000; Tahun 2023 rugi fiskal Rp250.000.000; Tahun 2024 laba fiskal Rp300.000.000; Tahun 2025 laba fiskal Rp500.000.000.',
    questionText:
      'Berapakah PKP Tahun 2025 PT Argo Transport setelah mengompensasikan kerugian fiskal yang masih berhak digunakan?',
    options: [
      { key: 'A', text: 'Rp150.000.000' },
      { key: 'B', text: 'Rp250.000.000' },
      { key: 'C', text: 'Rp500.000.000' },
      { key: 'D', text: 'Rp100.000.000' },
    ],
    correctKey: 'A',
    explanation:
      '• Rugi 2022 (Rp400 jt) diserap laba 2024 (Rp300 jt) → sisa rugi 2022 = Rp100 jt.\n• Pada 2025, laba Rp500 jt menyerap sisa rugi 2022 (Rp100 jt) dan seluruh rugi 2023 (Rp250 jt) = total kompensasi Rp350 jt.\n• PKP 2025 = Rp500 jt - Rp350 jt = Rp150.000.000.',
    keyTerms: ['Kompensasi Kerugian Fiskal', 'PKP'],
    requiresCalculator: true,
  },
  {
    id: 'e57',
    number: 57,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Deductible Expense & Persyaratan Bukti',
    caseTitle: 'Biaya Promosi dan Entertainment Tanpa Bukti Memadai',
    scenario:
      'Dalam laporan laba rugi PT Kosmetik Sejati, tercatat: (1) Biaya gaji staf penjualan Rp400.000.000 (lengkap slip gaji & bukti potong PPh 21); (2) Biaya sewa kantor operasional Rp180.000.000 (lengkap kontrak & bupot PPh Final); dan (3) Biaya jamuan relasi/entertainment Rp75.000.000 tanpa kuitansi maupun daftar nominatif.',
    questionText:
      'Pos manakah yang harus dikoreksi positif karena tidak memenuhi persyaratan pengurang biaya fiskal?',
    options: [
      {
        key: 'A',
        text: 'Biaya jamuan relasi/entertainment Rp75.000.000 karena tidak didukung bukti dan daftar nominatif sesuai ketentuan.',
      },
      { key: 'B', text: 'Biaya gaji staf penjualan Rp400.000.000.' },
      { key: 'C', text: 'Biaya sewa kantor operasional Rp180.000.000.' },
      { key: 'D', text: 'Seluruh biaya di atas harus dikoreksi positif.' },
    ],
    correctKey: 'A',
    explanation:
      'Gaji karyawan dan sewa kantor operasional yang didukung bukti sah merupakan Deductible Expense. Beban entertainment tanpa bukti atau daftar nominatif tidak memenuhi persyaratan pembuktian sehingga dikoreksi fiskal positif.',
    keyTerms: ['Deductible Expense', 'Koreksi Fiskal Positif'],
  },
  {
    id: 'e58',
    number: 58,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'Kredit Pajak Nonfinal vs Final dalam SPT',
    caseTitle: 'Menghitung PPh Kurang Bayar PT Surya Pangan',
    scenario:
      'PT Surya Pangan memiliki PPh Badan Terutang tahun 2025 sebesar Rp660.000.000. Sepanjang 2025 terdapat pajak yang telah dibayar/dipotong: PPh 22 Impor Rp140.000.000, PPh 23 jasa Rp60.000.000, PPh Pasal 4(2) Final atas jasa konstruksi/sewa Rp90.000.000, dan angsuran PPh 25 yang telah disetor Rp310.000.000.',
    questionText:
      'Berapakah PPh Kurang Bayar (Pasal 29) yang harus dilunasi sebelum SPT Tahunan PT Surya Pangan disampaikan?',
    options: [
      { key: 'A', text: 'Rp150.000.000' },
      { key: 'B', text: 'Rp60.000.000' },
      { key: 'C', text: 'Rp210.000.000' },
      { key: 'D', text: 'Rp290.000.000' },
    ],
    correctKey: 'A',
    explanation:
      'Kredit pajak yang dapat diperhitungkan = PPh 22 (Rp140 jt) + PPh 23 (Rp60 jt) + PPh 25 (Rp310 jt) = Rp510.000.000. (PPh Final Rp90 jt tidak dikreditkan).\nPPh Kurang Bayar = Rp660.000.000 - Rp510.000.000 = Rp150.000.000.',
    keyTerms: ['PPh Terutang', 'Kredit Pajak', 'PPh Pasal 25'],
    requiresCalculator: true,
  },
  {
    id: 'e59',
    number: 59,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'DER & Pembatasan Biaya Pinjaman',
    caseTitle: 'Dampak Kenaikan Ekuitas Terhadap Rasio Utang Modal (DER)',
    scenario:
      'PT Infrastruktur Jaya memiliki rata-rata saldo utang berbunga Rp100 miliar dan rata-rata saldo ekuitas Rp20 miliar (DER = 5:1). Untuk memperbaiki struktur pendanaan agar biaya bunga dapat diakui lebih optimal sesuai ketentuan DER, pemegang saham menyetor tambahan modal disetor tunai Rp10 miliar sehingga ekuitas menjadi Rp30 miliar (utang tetap Rp100 miliar).',
    questionText:
      'Berapakah rasio DER yang baru setelah tambahan modal disetor tersebut dan apa fungsi analisis DER dalam perpajakan?',
    options: [
      {
        key: 'A',
        text: 'DER turun dari 5:1 menjadi 3,33:1; fungsi DER adalah menguji struktur pembiayaan dan potensi pembatasan pengurangan biaya pinjaman.',
      },
      {
        key: 'B',
        text: 'DER naik menjadi 10:1; fungsi DER adalah menghitung tarif PPh Pasal 21.',
      },
      {
        key: 'C',
        text: 'DER menjadi 3:10; fungsi DER adalah menghitung nilai Goodwill.',
      },
      {
        key: 'D',
        text: 'Tambahan modal disetor menjadi objek PPh Badan 22%.',
      },
    ],
    correctKey: 'A',
    explanation:
      'DER = Rata-rata Utang / Rata-rata Ekuitas = Rp100 M / Rp30 M = 3,33:1 (turun dari 5:1). Dalam perpajakan Indonesia, DER berfungsi menguji struktur pembiayaan dan potensi pembatasan biaya pinjaman sesuai aturan yang berlaku.',
    keyTerms: ['DER', 'Thin Capitalization'],
    requiresCalculator: true,
  },
  {
    id: 'e60',
    number: 60,
    pool: 'exam',
    category: 'PPh Badan & SPT',
    subtopic: 'SPT Tahunan PPh Badan & Tujuan Angsuran PPh 25',
    caseTitle: 'Fungsi Pelaporan SPT Tahunan dan Distribusi Pembayaran PPh 25',
    scenario:
      'Sebuah perusahaan yang baru meraih laba besar menanyakan mengapa mereka harus menyetor angsuran PPh Pasal 25 setiap bulan sepanjang tahun berjalan, padahal kewajiban finalnya baru dilaporkan di SPT Tahunan PPh Badan pada akhir tahun.',
    questionText:
      'Apa fungsi utama dari mekanisme PPh Pasal 25 tersebut?',
    options: [
      {
        key: 'A',
        text: 'Mendistribusikan pembayaran PPh sepanjang tahun berjalan agar beban pelunasan pajak tidak seluruhnya menumpuk di akhir tahun saat pelaporan SPT Tahunan.',
      },
      {
        key: 'B',
        text: 'Menggantikan kewajiban pemotongan PPh Pasal 21 karyawan.',
      },
      {
        key: 'C',
        text: 'Menjadikan seluruh PPh Badan bersifat final sehingga tidak perlu SPT Tahunan.',
      },
      {
        key: 'D',
        text: 'Menghapus kewajiban pembukuan persediaan dan HPP.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Fungsi PPh Pasal 25: Mendistribusikan pembayaran PPh sepanjang tahun agar beban pelunasan tidak seluruhnya terjadi di akhir tahun, dan seluruh angsuran tersebut menjadi kredit pajak dalam SPT Tahunan PPh Badan.',
    keyTerms: ['PPh Pasal 25', 'SPT Tahunan PPh Badan', 'Kredit Pajak'],
  },

  // ======================== 2. PAJAK INTERNASIONAL (+10 SOAL -> TOTAL 20) ========================
  {
    id: 'e61',
    number: 61,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'SPLN Memperoleh Penghasilan Dari Indonesia vs BUT',
    caseTitle: 'Dua Skema Pemajakan SPLN: WHT Pasal 26 vs Pemajakan BUT',
    scenario:
      'Kantor pusat bank asing di London menerima dua jenis penghasilan dari Indonesia: (1) Bunga pinjaman langsung ke korporasi Indonesia (tidak melalui cabang); dan (2) Laba operasional yang diatribusikan ke kantor cabangnya di Jakarta yang berstatus BUT.',
    questionText:
      'Bagaimanakah perbedaan perlakuan pemajakan kedua jenis penghasilan SPLN tersebut?',
    options: [
      {
        key: 'A',
        text: 'Bunga langsung kepada SPLN non-BUT dikenai pemotongan WHT PPh Pasal 26 (dengan memperhatikan P3B jika syarat terpenuhi), sedangkan laba usaha cabang di Jakarta dikenai pemajakan atas BUT.',
      },
      {
        key: 'B',
        text: 'Keduanya bebas pajak di Indonesia karena kantor pusat ada di London.',
      },
      {
        key: 'C',
        text: 'Keduanya dikenai PPh Pasal 21 oleh bank koresponden.',
      },
      {
        key: 'D',
        text: 'Laba cabang di Jakarta dipotong PPh Pasal 26 20% atas omzet bruto tanpa boleh mengurangi biaya.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai fungsi SPLN dan BUT dalam Kamus UKP C: Penghasilan SPLN yang bersumber dari Indonesia tanpa melalui BUT dikenai pemotongan PPh Pasal 26 (WHT) sesuai ketentuan domestik dan P3B; sedangkan jika menjalankan usaha melalui BUT di Indonesia, laba usaha dikenai pemajakan BUT.',
    keyTerms: ['SPLN', 'BUT', 'PPh Pasal 26', 'WHT'],
  },
  {
    id: 'e62',
    number: 62,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Syarat Administratif & Substantif Penerapan P3B',
    caseTitle: 'Menolak Klaim Tarif P3B Ketika SKD Ada Namun Substansi Gagal',
    scenario:
      'PT Digital Indo membayar royalti Rp1.000.000.000 kepada entitas di Negara R (tarif P3B 10%, domestik 20%). Entitas tersebut melampirkan SKD/CoR, namun kontrak menunjukkan ia hanya menumpang alamat (letterbox company), tidak menanggung risiko atas HKI, dan seluruh penghasilan diteruskan langsung ke negara non-treaty.',
    questionText:
      'Berapakah PPh Pasal 26 yang harus dipotong oleh PT Digital Indo?',
    options: [
      { key: 'A', text: 'Rp200.000.000 (tarif domestik 20%, manfaat P3B ditolak).' },
      { key: 'B', text: 'Rp100.000.000 (tarif P3B 10%, karena SKD sudah ada).' },
      { key: 'C', text: 'Rp150.000.000 (tarif PPh Pasal 23 15%).' },
      { key: 'D', text: 'Rp0.' },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai catatan SKD, Beneficial Owner, dan Treaty Shopping: SKD/CoR saja tidak cukup jika penerima gagal memenuhi syarat substantif sebagai Beneficial Owner dan terindikasi penyalahgunaan P3B. Maka tarif domestik PPh Pasal 26 (20% × Rp1.000 jt = Rp200.000.000) berlaku.',
    keyTerms: ['CoR / SKD', 'Beneficial Owner', 'Treaty Shopping', 'PPh Pasal 26'],
    requiresCalculator: true,
  },
  {
    id: 'e63',
    number: 63,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Urutan Kriteria Tie-Breaker Rule',
    caseTitle: 'Ekspatriat Memiliki Rumah Tetap di Dua Negara Sekaligus',
    scenario:
      'Tuan Marcus dianggap penduduk pajak domestik oleh Indonesia dan juga oleh Jerman. Ia memiliki rumah tinggal tetap (permanent home) di Jakarta sekaligus di Munich. Namun istri, anak-anak, dan investasi saham utamanya seluruhnya berada di Munich, Jerman.',
    questionText:
      'Berdasarkan urutan Tie-Breaker Rule, kriteria manakah yang menyelesaikan status dual residence Tuan Marcus setelah kriteria "tempat tinggal tetap" seri?',
    options: [
      {
        key: 'A',
        text: 'Pusat kepentingan vital (hubungan pribadi dan ekonomi yang lebih erat), yang dalam kasus ini berada di Jerman.',
      },
      { key: 'B', text: 'Nomor paspor yang paling baru terbit.' },
      { key: 'C', text: 'Lokasi pembelian tiket pesawat terakhir.' },
      { key: 'D', text: 'Pemungutan suara oleh perusahaan pemberi kerja.' },
    ],
    correctKey: 'A',
    explanation:
      'Urutan Tie-Breaker Rule: (1) Tempat tinggal tetap (jika punya di kedua negara / seri) → lanjut ke (2) Pusat kepentingan vital (tempat ikatan keluarga/pribadi dan ekonomi paling erat), baru kemudian (3) Tempat kebiasaan tinggal, (4) Kewarganegaraan, dan (5) Persetujuan antarotoritas.',
    keyTerms: ['Tie-Breaker Rule', 'Tax Residence', 'P3B'],
  },
  {
    id: 'e64',
    number: 64,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Prinsip Dasar Transfer Pricing: Tidak Dilarang Asal Wajar',
    caseTitle: 'Salah Kaprah Mengira Seluruh Transaksi Afiliasi Ilegal',
    scenario:
      'Sebuah perusahaan manufaktur menjual barang jadi ke perusahaan afiliasinya di Malaysia. Karena takut diperiksa, manajer akuntansi menyarankan untuk menghentikan seluruh transaksi antar perusahaan grup karena menganggap "Transfer Pricing adalah kejahatan pajak yang dilarang."',
    questionText:
      'Bagaimana pandangan yang benar menurut ketentuan Transfer Pricing dan Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Transaksi afiliasi tidak dilarang; Transfer Pricing adalah mekanisme penentuan harga antar pihak berelasi yang sah sepanjang memenuhi prinsip kewajaran dan kelaziman usaha (Arm’s Length Principle / ALP).',
      },
      {
        key: 'B',
        text: 'Benar bahwa seluruh transaksi afiliasi lintas negara dilarang oleh UU PPh.',
      },
      {
        key: 'C',
        text: 'Transaksi afiliasi hanya boleh dilakukan jika harganya 50% lebih murah dari pasar.',
      },
      {
        key: 'D',
        text: 'Transaksi afiliasi otomatis dikenai PPh Final 10%.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada TP di Kamus UKP C: "Transaksi afiliasi tidak dilarang, tetapi harus memenuhi prinsip kewajaran." Perusahaan multinasional wajar bertransaksi dalam grup, asalkan harga dan syaratnya sesuai Arm’s Length Principle (PMK 172 Tahun 2023).',
    keyTerms: ['TP', 'ALP', 'Hubungan Istimewa'],
  },
  {
    id: 'e65',
    number: 65,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Analisis FAR dalam TP Doc',
    caseTitle: 'Peran Analisis Fungsi, Aset, dan Risiko (FAR) Saat Memilih Pembanding',
    scenario:
      'PT Indo Perakitan hanya merakit komponen sesuai instruksi penuh dari induk di Jepang tanpa menanggung risiko persediaan maupun kepemilikan merek (contract manufacturer berisiko terbatas). Dalam menyusun TP Doc, staf membandingkan laba PT Indo Perakitan dengan perusahaan penuh risiko (full-fledged manufacturer) yang memiliki paten dan menanggung risiko pasar penuh.',
    questionText:
      'Mengapa pemilihan pembanding tersebut bermasalah dalam uji kesebandingan TP Doc?',
    options: [
      {
        key: 'A',
        text: 'Karena fungsi, aset, dan risiko (FAR) keduanya tidak sebanding, padahal TP Doc menuntut analisis FAR dan kesebandingan yang tepat untuk menerapkan Arm’s Length Principle.',
      },
      {
        key: 'B',
        text: 'Karena perusahaan perakitan tidak perlu menyusun TP Doc.',
      },
      {
        key: 'C',
        text: 'Karena pembanding harus berasal dari perusahaan yang mengalami kerugian.',
      },
      {
        key: 'D',
        text: 'Karena analisis FAR hanya digunakan dalam penghitungan PPh Pasal 21.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Dalam TP Doc dan ALP, analisis kesebandingan mensyaratkan kesetaraan Fungsi, Aset, dan Risiko (FAR). Membandingkan contract manufacturer berisiko rendah dengan full-fledged manufacturer berisiko tinggi menghasilkan perbandingan margin yang tidak andal.',
    keyTerms: ['TP Doc', 'ALP', 'TP'],
  },
  {
    id: 'e66',
    number: 66,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'CbCR Sebagai Alat Penilaian Risiko',
    caseTitle: 'Menafsirkan Rasio Laba per Karyawan dalam Laporan CbCR',
    scenario:
      'Berdasarkan data CbCR sebuah grup multinasional, otoritas pajak melihat entitas anggota di negara X mencatatkan laba sebelum pajak tinggi dengan aset berwujud kecil. Pemeriksa pajak segera menyimpulkan CbCR adalah bukti mutlak terjadinya penggelapan transfer pricing tanpa melakukan analisis kesebandingan di Dokumen Lokal.',
    questionText:
      'Apa kekeliruan pendekatan pemeriksa tersebut menurut catatan CbCR dalam Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'CbCR adalah alat penilaian risiko (risk assessment) penggerusan basis pajak dan pengalihan laba, bukan otomatis bukti pelanggaran; koreksi tetap membutuhkan pengujian lebih lanjut (analisis kesebandingan/ALP).',
      },
      {
        key: 'B',
        text: 'CbCR hanya berisi data PPh Pasal 21 karyawan lokal.',
      },
      {
        key: 'C',
        text: 'CbCR merupakan perjanjian harga transfer bilateral antara dua negara.',
      },
      {
        key: 'D',
        text: 'CbCR dilarang digunakan oleh otoritas pajak untuk menilai risiko.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan penting pada CbCR di Kamus UKP C: "CbCR adalah alat penilaian risiko, bukan otomatis bukti pelanggaran." Data agregat per yurisdiksi memicu identifikasi risiko, bukan menggantikan analisis kesebandingan transfer pricing.',
    keyTerms: ['CbCR', 'TP Doc', 'ALP'],
  },
  {
    id: 'e67',
    number: 67,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Tujuan APA / BAPA dalam Memberi Kepastian Usaha',
    caseTitle: 'Menghindari Ketidakpastian Koreksi TP Sebelum Transaksi Terjadi',
    scenario:
      'PT Induk Asia dan anak usahanya di Indonesia berencana meluncurkan lini distribusi produk baru dengan nilai transaksi afiliasi Rp200 miliar per tahun selama 4 tahun ke depan. Manajemen ingin menghindari sengketa transfer pricing di masa mendatang sebelum atau selama transaksi berlangsung.',
    questionText:
      'Instrumen perpajakan apakah yang dirancang untuk memberi kepastian metode penentuan harga transfer untuk periode tertentu sebelum/selama transaksi dilakukan?',
    options: [
      {
        key: 'A',
        text: 'APA (Advance Pricing Agreement) atau BAPA (Bilateral APA), yang di Indonesia diatur antara lain dalam PMK 172 Tahun 2023.',
      },
      { key: 'B', text: 'MAP (Mutual Agreement Procedure).' },
      { key: 'C', text: 'Tie-Breaker Rule.' },
      { key: 'D', text: 'AEOI (Automatic Exchange of Information).' },
    ],
    correctKey: 'A',
    explanation:
      'Fungsi APA/BAPA adalah memberi kepastian metode atau kriteria kewajaran harga transfer sebelum atau selama transaksi dilakukan dalam periode tertentu (diatur antara lain dalam PMK 172 Tahun 2023).',
    keyTerms: ['APA / BAPA', 'TP'],
  },
  {
    id: 'e68',
    number: 68,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'CFC — Ketentuan Domestik dan Pengendalian',
    caseTitle: 'Analisis Kepemilikan Saham Mayoritas di Entitas Luar Negeri',
    scenario:
      'PT Nusantara Investasi memiliki 60% saham Alpha Holdings Ltd. (non-bursa) di negara Y yang hanya mengumpulkan dividen dari portofolio saham dan tidak membagikannya kepada PT Nusantara Investasi. Konsultan ditanya aturan mana yang dijadikan rujukan akhir untuk menghitung deemed dividend.',
    questionText:
      'Berdasarkan catatan CFC dalam Kamus UKP C, acuan hukum manakah yang wajib dirujuk untuk mekanisme penghitungan deemed dividend?',
    options: [
      {
        key: 'A',
        text: 'Istilah dan mekanisme domestik harus merujuk pada peraturan perundang-undangan perpajakan Indonesia yang berlaku (PMK tentang CFC).',
      },
      { key: 'B', text: 'Merujuk pada hukum perusahaan di negara Y saja.' },
      { key: 'C', text: 'Merujuk pada standar PSAK 212 tentang Goodwill.' },
      { key: 'D', text: 'Merujuk pada tarif PPh Pasal 15 pelayaran.' },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada CFC di Kamus UKP C: "Istilah dan mekanisme domestik harus merujuk aturan Indonesia yang berlaku." Penentuan ambang batas pengendalian, jenis penghasilan pasif, dan saat diperolehnya deemed dividend mengikuti PMK CFC Indonesia.',
    keyTerms: ['CFC', 'SPDN'],
  },
  {
    id: 'e69',
    number: 69,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Dampak Kenaikan Transparansi AEOI bagi Wajib Pajak',
    caseTitle: 'Rekening Luar Negeri Terdeteksi Melalui Pertukaran Informasi Otomatis',
    scenario:
      'Tuan Adi (SPDN Indonesia) memiliki simpanan investasi di bank Singapura yang menghasilkan bunga tahunan. Ia tidak melaporkannya di SPT karena yakin otoritas Indonesia tidak memiliki akses ke bank luar negeri.',
    questionText:
      'Mengapa keyakinan Tuan Adi tersebut tidak lagi relevan di era perpajakan modern?',
    options: [
      {
        key: 'A',
        text: 'Karena adanya mekanisme AEOI (Automatic Exchange of Information) dengan standar CRS, di mana informasi rekening keuangan wajib pajak di yurisdiksi mitra dipertukarkan secara otomatis ke DJP.',
      },
      { key: 'B', text: 'Karena Singapura dan Indonesia memakai mata uang yang sama.' },
      { key: 'C', text: 'Karena bank luar negeri otomatis memotong PPh Pasal 21.' },
      { key: 'D', text: 'Karena seluruh rekening bank luar negeri wajib memakai NITKU.' },
    ],
    correctKey: 'A',
    explanation:
      'Melalui kerangka AEOI dan standar CRS, informasi rekening keuangan lintas negara dipertukarkan secara otomatis antarotoritas pajak negara mitra guna mendeteksi aset/penghasilan yang tidak dilaporkan.',
    keyTerms: ['AEOI', 'SPDN'],
  },
  {
    id: 'e70',
    number: 70,
    pool: 'exam',
    category: 'Pajak Internasional',
    subtopic: 'Penerapan P3B pada Pembayaran Jasa vs Royalti',
    caseTitle: 'Identifikasi Pasal yang Tepat dalam DTA/P3B',
    scenario:
      'Konsultan pajak memeriksa naskah Double Tax Agreement (DTA) Indonesia dengan negara mitra sebelum klien membayar imbalan penggunaan paten perangkat lunak (royalti) dan bunga pinjaman.',
    questionText:
      'Mengapa konsultan harus membedakan pasal bunga, royalti, dividen, dan laba usaha di dalam DTA?',
    options: [
      {
        key: 'A',
        text: 'Karena setiap jenis penghasilan dalam P3B/DTA memiliki aturan pembagian hak pemajakan, definisi, serta batas tarif pemotongan (WHT) yang berbeda-beda.',
      },
      {
        key: 'B',
        text: 'Karena semua pasal dalam DTA menetapkan tarif tunggal sebesar 22%.',
      },
      {
        key: 'C',
        text: 'Karena DTA hanya berlaku untuk pajak pertambahan nilai (PPN).',
      },
      {
        key: 'D',
        text: 'Karena pasal bunga dan royalti hanya berlaku jika ada likuidasi.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai contoh praktik DTA di Kamus UKP C: Konsultan memeriksa pasal bunga, royalti, dividen, laba usaha, dan metode penghindaran pajak berganda karena tiap jenis penghasilan memiliki hak pemajakan dan tarif maksimal yang spesifik.',
    keyTerms: ['DTA', 'P3B', 'WHT'],
  },

  // ======================== 3. PPh POTONG / PUNGUT (+9 SOAL -> TOTAL 16) ========================
  {
    id: 'e71',
    number: 71,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 23 atas Dividen Tertentu, Bunga, dan Royalti',
    caseTitle: 'Klasifikasi Objek Pemotongan PPh Pasal 23 vs Non-Objek',
    scenario:
      'PT Sinar Utama melakukan pembayaran kepada WP Badan Dalam Negeri: (1) Bunga pinjaman non-bank kepada PT Mitra Dana sebesar Rp80.000.000 (tarif 15%); dan (2) Jasa pemeliharaan mesin pabrik kepada CV Teknik Mandiri sebesar Rp50.000.000 (tarif 2%).',
    questionText:
      'Berapakah total PPh Pasal 23 yang dipotong PT Sinar Utama atas kedua pembayaran tersebut?',
    options: [
      { key: 'A', text: 'Rp13.000.000 (Rp12.000.000 + Rp1.000.000).' },
      { key: 'B', text: 'Rp2.600.000 (2% × Rp130.000.000).' },
      { key: 'C', text: 'Rp19.500.000 (15% × Rp130.000.000).' },
      { key: 'D', text: 'Rp26.000.000 (20% × Rp130.000.000).' },
    ],
    correctKey: 'A',
    explanation:
      '• Bunga pinjaman non-bank (PPh Pasal 23) = 15% × Rp80.000.000 = Rp12.000.000.\n• Jasa teknik/pemeliharaan (PPh Pasal 23) = 2% × Rp50.000.000 = Rp1.000.000.\nTotal PPh Pasal 23 = Rp13.000.000.',
    keyTerms: ['PPh Pasal 23', 'Pemotong Pajak'],
    requiresCalculator: true,
  },
  {
    id: 'e72',
    number: 72,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 21 vs PPh Pasal 23 pada Jasa Profesional',
    caseTitle: 'Pembayaran Jasa Notaris / Pengacara Orang Pribadi vs Firma Berbentuk Badan',
    scenario:
      'PT Bangun Properti menggunakan jasa pengacara Bapak Anton (praktisi individu/Orang Pribadi dalam negeri) senilai Rp40.000.000 dan jasa konsultan IT PT Solusi Awan (Badan dalam negeri) senilai Rp40.000.000.',
    questionText:
      'Bagaimanakah pemotongan WHT yang tepat untuk kedua penyedia jasa tersebut?',
    options: [
      {
        key: 'A',
        text: 'Bapak Anton dipotong PPh Pasal 21; PT Solusi Awan dipotong PPh Pasal 23.',
      },
      {
        key: 'B',
        text: 'Keduanya dipotong PPh Pasal 23 sebesar 2%.',
      },
      {
        key: 'C',
        text: 'Bapak Anton dipotong PPh Pasal 23; PT Solusi Awan dipotong PPh Pasal 21.',
      },
      {
        key: 'D',
        text: 'Keduanya dipotong PPh Pasal 26 karena merupakan jasa profesional.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Penghasilan jasa yang diterima Orang Pribadi dalam negeri (Bapak Anton) dipotong PPh Pasal 21, sedangkan jasa yang diterima Wajib Pajak Badan dalam negeri (PT Solusi Awan) dipotong PPh Pasal 23.',
    keyTerms: ['PPh Pasal 21', 'PPh Pasal 23', 'WHT'],
  },
  {
    id: 'e73',
    number: 73,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'Perbedaan Dasar Penunjukan Pemotong vs Pemungut Pajak',
    caseTitle: 'Analisis Peran Bendahara Pembeli Barang vs Perusahaan Pembayar Jasa',
    scenario:
      'Dalam sistem PPh Potong/Pungut, istilah Pemotong Pajak dan Pemungut Pajak sama-sama mengumpulkan pajak saat transaksi terjadi. Namun dasar penunjukan dan jenis transaksinya berbeda.',
    questionText:
      'Manakah pasangan transaksi yang paling tepat menggambarkan perbedaan Pemotong Pajak dan Pemungut Pajak?',
    options: [
      {
        key: 'A',
        text: 'Pemotong Pajak memotong pajak dari pembayaran penghasilan (seperti PT memotong PPh 21 gaji atau PPh 23 jasa), sedangkan Pemungut Pajak ditunjuk oleh peraturan untuk memungut pajak dari transaksi tertentu (seperti impor barang atau pembelian barang instansi pemerintah untuk PPh 22).',
      },
      {
        key: 'B',
        text: 'Pemotong Pajak hanya ada di sektor pelayaran, sedangkan Pemungut Pajak hanya untuk pajak daerah.',
      },
      {
        key: 'C',
        text: 'Pemotong Pajak menerbitkan BPN, sedangkan Pemungut Pajak menerbitkan BPE.',
      },
      {
        key: 'D',
        text: 'Pemungut Pajak berarti pihak yang menanggung sendiri beban pajaknya tanpa menyetor ke negara.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai catatan di Bab 3 Kamus UKP C: Pemotongan dan pemungutan serupa dalam fungsi (mengumpulkan pajak saat transaksi), tetapi dasar penunjukan dan jenis transaksinya berbeda (Pemotong: PPh 21/23/26/4(2); Pemungut: pihak yang ditunjuk peraturan seperti PPh 22).',
    keyTerms: ['Pemotong Pajak', 'Pemungut Pajak', 'PPh Pasal 22', 'PPh Pasal 23'],
  },
  {
    id: 'e74',
    number: 74,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 26 dengan Tarif P3B vs Tarif Domestik',
    caseTitle: 'Penghitungan Pemotongan Bunga Pinjaman ke Kreditur Luar Negeri',
    scenario:
      'PT Energi Surya membayar bunga pinjaman Rp1.000.000.000 kepada Nordic Bank di negara mitra P3B. Nordic Bank telah menyerahkan SKD/CoR yang valid dan terbukti sebagai Beneficial Owner. Dalam P3B Indonesia dengan negara tersebut, batas maksimal tarif pemotongan bunga adalah 10% (sedangkan tarif domestik PPh 26 adalah 20%).',
    questionText:
      'Berapakah PPh Pasal 26 yang wajib dipotong oleh PT Energi Surya?',
    options: [
      { key: 'A', text: 'Rp100.000.000' },
      { key: 'B', text: 'Rp200.000.000' },
      { key: 'C', text: 'Rp150.000.000' },
      { key: 'D', text: 'Rp20.000.000' },
    ],
    correctKey: 'A',
    explanation:
      'Karena syarat administratif (SKD/CoR) dan substantif (Beneficial Owner) terpenuhi, tarif P3B atas bunga sebesar 10% dapat diterapkan: 10% × Rp1.000.000.000 = Rp100.000.000.',
    keyTerms: ['PPh Pasal 26', 'P3B', 'CoR / SKD', 'Beneficial Owner'],
    requiresCalculator: true,
  },
  {
    id: 'e75',
    number: 75,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'Sewa Tanah/Bangunan (Final) vs Sewa Kendaraan (Nonfinal)',
    caseTitle: 'Klasifikasi Pajak atas Dua Jenis Sewa dalam Proyek',
    scenario:
      'PT Kontraktor Jaya menyewa: (1) Lahan parkir dan gudang dari PT Lahan Makmur senilai Rp250.000.000; dan (2) Lima unit truk pengangkut dari PT Armada Sewa senilai Rp150.000.000. Tarif PPh 4(2) sewa tanah/bangunan 10% dan PPh 23 sewa kendaraan 2%.',
    questionText:
      'Berapakah total pajak yang harus dipotong oleh PT Kontraktor Jaya atas kedua transaksi sewa tersebut?',
    options: [
      {
        key: 'A',
        text: 'Rp28.000.000 (PPh Final Pasal 4(2) Rp25.000.000 untuk lahan/gudang + PPh Pasal 23 Rp3.000.000 untuk truk).',
      },
      { key: 'B', text: 'Rp8.000.000 (keduanya dipotong PPh 23 tarif 2%).' },
      { key: 'C', text: 'Rp40.000.000 (keduanya dipotong PPh Final 10%).' },
      { key: 'D', text: 'Rp25.000.000 (sewa truk bebas pemotongan PPh).' },
    ],
    correctKey: 'A',
    explanation:
      '• Sewa tanah/gudang = PPh Pasal 4(2) Final 10% × Rp250 jt = Rp25.000.000.\n• Sewa truk (harta selain tanah/bangunan) = PPh Pasal 23 sebesar 2% × Rp150 jt = Rp3.000.000.\nTotal pajak yang dipotong = Rp28.000.000.',
    keyTerms: ['PPh Pasal 4 ayat (2)', 'PPh Pasal 23'],
    requiresCalculator: true,
  },
  {
    id: 'e76',
    number: 76,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'Kegagalan Memverifikasi Bukti Pungut PPh 22 Impor',
    caseTitle: 'Mengidentifikasi Jenis Pajak pada Bukti Pungut Sebelum Dikreditkan',
    scenario:
      'Dalam arsip impor PT Mesin Indo terdapat beberapa Bukti Pungut dari pelabuhan, di antaranya memuat PPh Pasal 22 Impor, Bea Masuk, serta PPN Impor. Staf pajak junior menjumlahkan seluruh angka pada dokumen pelabuhan tersebut sebagai "Kredit Pajak PPh Badan".',
    questionText:
      'Apa kekeliruan utama dalam tindakan staf junior tersebut?',
    options: [
      {
        key: 'A',
        text: 'Staf wajib mengidentifikasi jenis pajaknya terlebih dahulu; hanya PPh Pasal 22 Impor (yang bersifat tidak final) yang menjadi kredit pajak PPh Badan, sedangkan PPN Impor dan Bea Masuk memiliki perlakuan akuntansi/perpajakan berbeda.',
      },
      {
        key: 'B',
        text: 'PPh Pasal 22 Impor tidak boleh dikreditkan ke PPh Badan.',
      },
      {
        key: 'C',
        text: 'Bea Masuk dapat dikreditkan langsung mengurangi PPh Badan Terutang.',
      },
      {
        key: 'D',
        text: 'Bukti Pungut harus ditukar dulu menjadi Faktur Pajak keluaran.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada Bukti Pungut di Kamus UKP C: "Jangan menyamakan semua bukti pungut dengan bukti potong; identifikasi jenis pajaknya." Hanya PPh Pasal 22 Impor nonfinal yang dikreditkan di SPT PPh Badan (sedangkan PPN Impor adalah Pajak Masukan PPN dan Bea Masuk menambah harga perolehan barang).',
    keyTerms: ['Bukti Pungut', 'PPh Pasal 22', 'Kredit Pajak'],
  },
  {
    id: 'e77',
    number: 77,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'Peran Bupot bagi Pemotong dan Penerima Penghasilan',
    caseTitle: 'Alur Penerbitan dan Pemanfaatan Bukti Potong',
    scenario:
      'PT Konsul Pajak menerima proyek dari PT Bank Daerah. Setelah memotong PPh Pasal 23 saat pembayaran, PT Bank Daerah menerbitkan Bukti Potong (Bupot) elektronik kepada PT Konsul Pajak.',
    questionText:
      'Manakah pernyataan yang paling tepat mengenai kapan Bupot digunakan dan fungsinya bagi kedua pihak?',
    options: [
      {
        key: 'A',
        text: 'Bupot diterbitkan setelah pemotongan pajak dilakukan; bagi pemotong menjadi bukti pemenuhan kewajiban pemotongan, dan bagi penerima menjadi dasar pengkreditan pajak jika jenis pajaknya nonfinal.',
      },
      {
        key: 'B',
        text: 'Bupot diterbitkan sebelum kontrak kerja ditandatangani dan berfungsi sebagai izin usaha.',
      },
      {
        key: 'C',
        text: 'Bupot hanya diterbitkan untuk transaksi yang bersifat PPh Final saja.',
      },
      {
        key: 'D',
        text: 'Bupot membebaskan penerima penghasilan dari keharusan melaporkan penghasilannya di SPT Tahunan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Bab 3 Kamus UKP C: Bupot (Withholding Tax Certificate) digunakan setelah pemotongan dilakukan sebagai bukti sah bahwa pajak telah dipotong dan menjadi dasar pengkreditan pajak dalam SPT Tahunan penerima jika bersifat nonfinal.',
    keyTerms: ['Bukti Potong (Bupot)', 'Pemotong Pajak', 'Kredit Pajak'],
  },
  {
    id: 'e78',
    number: 78,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'Karakteristik Sektor Khusus PPh Pasal 15',
    caseTitle: 'Tujuan Pembentukan Norma Penghitungan Khusus Pasal 15',
    scenario:
      'Perusahaan pelayaran luar negeri yang melakukan pengangkutan penumpang/barang dari pelabuhan Indonesia maupun perusahaan pelayaran dalam negeri memiliki aturan norma penghitungan khusus tersendiri.',
    questionText:
      'Mengapa undang-undang menyediakan mekanisme PPh Pasal 15 bagi sektor-sektor tertentu tersebut?',
    options: [
      {
        key: 'A',
        text: 'Untuk menyederhanakan penghitungan pajak pada sektor tertentu yang memiliki karakteristik operasi dan struktur biaya khusus.',
      },
      {
        key: 'B',
        text: 'Untuk membebaskan seluruh perusahaan transportasi laut dan udara dari pajak.',
      },
      {
        key: 'C',
        text: 'Untuk menggantikan fungsi perjanjian P3B antarnegara.',
      },
      {
        key: 'D',
        text: 'Untuk memperbolehkan penyusutan aset tetap selama 1 bulan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Tujuan PPh Pasal 15 dalam Kamus UKP C: Menyederhanakan penghitungan pajak pada sektor tertentu yang memiliki karakteristik khusus (seperti pelayaran atau penerbangan tertentu).',
    keyTerms: ['PPh Pasal 15'],
  },
  {
    id: 'e79',
    number: 79,
    pool: 'exam',
    category: 'PPh Potong/Pungut',
    subtopic: 'PPh Pasal 21 Karyawan dengan Bonus / Penghasilan Tidak Teratur',
    caseTitle: 'Fungsi Rekonsiliasi Tahunan PPh Pasal 21 di Masa Pajak Terakhir',
    scenario:
      'Sepanjang bulan Januari hingga November, gaji karyawan PT Sentosa dipotong PPh Pasal 21 menggunakan tarif efektif bulanan (TER). Pada bulan Desember, karyawan menerima gaji beserta bonus tahunan.',
    questionText:
      'Mengapa pada masa pajak Desember tetap dilakukan penghitungan ulang/rekonsiliasi tahunan PPh Pasal 21?',
    options: [
      {
        key: 'A',
        text: 'Untuk memastikan total PPh Pasal 21 yang terutang selama satu tahun pajak penuh sesuai dengan ketentuan tarif progresif dan penghasilan neto setahun, serta menghitung selisih kurang/lebih potong pada masa akhir.',
      },
      {
        key: 'B',
        text: 'Karena tarif efektif bulanan otomatis bersifat PPh Final yang tidak perlu dihitung ulang.',
      },
      {
        key: 'C',
        text: 'Agar gaji karyawan bisa dikreditkan sebagai PPh Pasal 23 perusahaan.',
      },
      {
        key: 'D',
        text: 'Untuk mengubah status karyawan menjadi Subjek Pajak Luar Negeri.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan PPh Pasal 21 di Kamus UKP C: "Gunakan ketentuan tarif efektif/rate dan rekonsiliasi tahunan yang berlaku." Pemotongan bulanan dengan tarif efektif bersifat sementara untuk kemudahan administrasi bulanan, yang kemudian direkonsiliasi setahun penuh pada masa pajak terakhir.',
    keyTerms: ['PPh Pasal 21', 'Pemotong Pajak'],
  },

  // ======================== 4. AKUNTANSI PERPAJAKAN (+9 SOAL -> TOTAL 16) ========================
  {
    id: 'e80',
    number: 80,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Dampak Pengakuan Beban Pajak Kini dan Manfaat Pajak Tangguhan',
    caseTitle: 'Menghitung Laba Bersih Setelah Pajak Komersial (PSAK 212)',
    scenario:
      'PT Maju Bersama memperoleh Laba Sebelum Pajak Komersial sebesar Rp3.000.000.000 pada tahun 2025. Dari perhitungan SPT, Beban Pajak Kini tercatat Rp700.000.000. Di sisi lain, kenaikan saldo Aset Pajak Tangguhan (DTA) menghasilkan Manfaat Pajak Tangguhan sebesar Rp40.000.000 (mengurangi beban pajak total).',
    questionText:
      'Berapakah Beban Pajak Total, ETR, dan Laba Bersih Setelah Pajak PT Maju Bersama?',
    options: [
      {
        key: 'A',
        text: 'Beban Pajak Total Rp660.000.000, ETR 22,0%, dan Laba Bersih Rp2.340.000.000.',
      },
      {
        key: 'B',
        text: 'Beban Pajak Total Rp740.000.000, ETR 24,7%, dan Laba Bersih Rp2.260.000.000.',
      },
      {
        key: 'C',
        text: 'Beban Pajak Total Rp700.000.000, ETR 23,3%, dan Laba Bersih Rp2.300.000.000.',
      },
      {
        key: 'D',
        text: 'Beban Pajak Total Rp620.000.000, ETR 20,7%, dan Laba Bersih Rp2.380.000.000.',
      },
    ],
    correctKey: 'A',
    explanation:
      '• Beban Pajak Total = Beban Pajak Kini (Rp700 jt) - Manfaat Pajak Tangguhan (Rp40 jt) = Rp660.000.000.\n• ETR = Rp660 jt / Rp3.000 jt = 22,0%.\n• Laba Bersih Setelah Pajak = Rp3.000 jt - Rp660 jt = Rp2.340.000.000.',
    keyTerms: ['Pajak Kini', 'Pajak Tangguhan', 'DTA', 'ETR', 'PSAK 212'],
    requiresCalculator: true,
  },
  {
    id: 'e81',
    number: 81,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Permanent Difference Tidak Menimbulkan Pajak Tangguhan',
    caseTitle: 'Analisis Denda Pajak dan Penghasilan Final pada PSAK 212',
    scenario:
      'PT Sentral Niaga memiliki dua koreksi fiskal dalam rekonsiliasi tahun 2025: (1) Denda pajak Rp100.000.000 (koreksi positif); dan (2) Pendapatan bunga deposito PPh Final Rp150.000.000 (koreksi negatif). Tarif PPh Badan adalah 22%.',
    questionText:
      'Berapakah DTA atau DTL yang harus diakui dari kedua koreksi tersebut pada akhir tahun 2025?',
    options: [
      {
        key: 'A',
        text: 'Rp0 (tidak ada DTA maupun DTL yang timbul, karena keduanya merupakan Permanent Difference yang tidak akan berbalik di masa mendatang).',
      },
      { key: 'B', text: 'Timbul DTA Rp22.000.000 dan DTL Rp33.000.000.' },
      { key: 'C', text: 'Timbul DTA neto Rp11.000.000.' },
      { key: 'D', text: 'Timbul DTL neto Rp11.000.000.' },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai definisi dan catatan Permanent Difference dalam Kamus UKP C: Perbedaan permanen (seperti denda pajak non-deductible dan penghasilan PPh Final) tidak akan berbalik pada periode mendatang dan TIDAK menimbulkan DTA atau DTL. Perbedaan tersebut hanya menjelaskan mengapa ETR berbeda dari tarif nominal 22%.',
    keyTerms: ['Permanent Difference', 'DTA', 'DTL', 'ETR'],
  },
  {
    id: 'e82',
    number: 82,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Probabilitas Pemulihan DTA Rugi Fiskal',
    caseTitle: 'Reevaluasi DTA Ketika Prospek Laba Berubah',
    scenario:
      'Pada akhir 2025, PT Tambang Baru memiliki akumulasi rugi fiskal Rp2.000.000.000 yang masih berlaku 4 tahun ke depan (tarif 22%, potensi DTA penuh = Rp440.000.000). Berdasarkan proyeksi bisnis yang andal, selama 4 tahun tersebut perusahaan diperkirakan hanya akan mampu menghasilkan total laba kena pajak sebesar Rp1.200.000.000 sebelum rugi fiskal kedaluwarsa.',
    questionText:
      'Berapakah saldo DTA yang layak diakui PT Tambang Baru pada akhir tahun 2025 menurut PSAK 212?',
    options: [
      {
        key: 'A',
        text: 'Rp264.000.000 (22% × Rp1.200.000.000, sebatas bagian yang probable dapat dimanfaatkan terhadap laba kena pajak masa depan).',
      },
      { key: 'B', text: 'Rp440.000.000 (22% dari seluruh rugi fiskal Rp2 miliar).' },
      { key: 'C', text: 'Rp176.000.000 (22% × sisa rugi yang tidak terpakai).' },
      { key: 'D', text: 'Rp1.200.000.000.' },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai PSAK 212 dan catatan DTA di Kamus UKP C: Pengakuan DTA harus mempertimbangkan probabilitas tersedianya laba kena pajak masa depan. Karena laba kena pajak yang probable hanya Rp1.200.000.000, maka DTA yang boleh diakui = 22% × Rp1.200.000.000 = Rp264.000.000.',
    keyTerms: ['DTA', 'Kompensasi Kerugian Fiskal', 'PSAK 212'],
    requiresCalculator: true,
  },
  {
    id: 'e83',
    number: 83,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Tax Base Piutang Setelah Penyisihan Piutang Ragu-Ragu',
    caseTitle: 'Menghitung DTA dari Nilai Tercatat Piutang Neto vs Tax Base Piutang',
    scenario:
      'PT Distribusi Maju memiliki saldo Piutang Usaha bruto Rp1.000.000.000 dan mencatat Cadangan Kerugian Piutang secara komersial sebesar Rp100.000.000, sehingga Nilai Tercatat Piutang di neraca adalah Rp900.000.000. Karena cadangan piutang belum memenuhi syarat penghapusan fiskal, Tax Base piutang untuk tujuan pajak tetap Rp1.000.000.000. Tarif pajak 22%.',
    questionText:
      'Apakah yang timbul dari perbedaan antara Nilai Tercatat Piutang (Rp900 jt) dan Tax Base-nya (Rp1.000 jt)?',
    options: [
      {
        key: 'A',
        text: 'Aset Pajak Tangguhan (DTA) sebesar Rp22.000.000 (22% × Rp100.000.000).',
      },
      {
        key: 'B',
        text: 'Liabilitas Pajak Tangguhan (DTL) sebesar Rp22.000.000.',
      },
      {
        key: 'C',
        text: 'Aset Pajak Tangguhan (DTA) sebesar Rp198.000.000.',
      },
      {
        key: 'D',
        text: 'Tidak ada pajak tangguhan karena piutang bukan aset tetap.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Untuk aset berupa piutang: Nilai Tercatat komersial (Rp900 jt) < Tax Base fiskal (Rp1.000 jt). Artinya beban penyisihan Rp100 jt belum diakui secara fiskal hari ini dan akan menjadi pengurang pajak saat syarat penghapusan piutang terpenuhi di masa depan → Timbul DTA = 22% × Rp100.000.000 = Rp22.000.000.',
    keyTerms: ['Tax Base', 'DTA', 'Temporary Difference'],
    requiresCalculator: true,
  },
  {
    id: 'e84',
    number: 84,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Menghitung Saldo Akhir DTL Setelah Pembalikan Sebagian',
    caseTitle: 'Mutasi Saldo Liabilitas Pajak Tangguhan Antartahun',
    scenario:
      'Pada awal tahun 2025, PT Pabrik Plastik memiliki saldo awal Liabilitas Pajak Tangguhan (DTL) sebesar Rp88.000.000 (berasal dari beda temporer aset Rp400 juta × 22%). Pada akhir tahun 2025, karena penyusutan komersial mulai menyusul penyusutan fiskal, beda temporer kena pajak menyusut menjadi Rp300.000.000 (tarif tetap 22%).',
    questionText:
      'Berapakah saldo akhir DTL pada 31 Desember 2025 dan bagaimana dampaknya terhadap laporan laba rugi tahun 2025?',
    options: [
      {
        key: 'A',
        text: 'Saldo akhir DTL menjadi Rp66.000.000; penurunan DTL sebesar Rp22.000.000 diakui sebagai Manfaat Pajak Tangguhan di laporan laba rugi.',
      },
      {
        key: 'B',
        text: 'Saldo akhir DTL menjadi Rp154.000.000; kenaikan diakui sebagai beban pajak.',
      },
      {
        key: 'C',
        text: 'Saldo akhir DTL tetap Rp88.000.000 hingga aset dijual.',
      },
      {
        key: 'D',
        text: 'Penurunan DTL sebesar Rp22.000.000 menambah utang PPh Pasal 29.',
      },
    ],
    correctKey: 'A',
    explanation:
      '• Saldo akhir DTL = 22% × Rp300.000.000 = Rp66.000.000.\n• Penurunan DTL dari Rp88.000.000 ke Rp66.000.000 = Rp22.000.000 (Debit DTL, Kredit Manfaat Pajak Tangguhan Rp22.000.000).',
    keyTerms: ['DTL', 'Pajak Tangguhan', 'PSAK 212'],
    requiresCalculator: true,
  },
  {
    id: 'e85',
    number: 85,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Jurnal Pajak Saat Pemotongan PPh 23 oleh Perusahaan (Sebagai Pemotong)',
    caseTitle: 'Mencatat Utang PPh 23 Saat Membayar Jasa Konsultan',
    scenario:
      'PT Cahaya Media membayar tagihan jasa konsultasi manajemen sebesar Rp100.000.000 (belum PPN, abaikan PPN) kepada PT Konsultan Mitra dan memotong PPh Pasal 23 sebesar 2% (Rp2.000.000), sehingga kas yang ditransfer ke vendor adalah Rp98.000.000.',
    questionText:
      'Bagaimanakah Jurnal Pajak yang tepat di pembukuan PT Cahaya Media saat pembayaran jasa tersebut?',
    options: [
      {
        key: 'A',
        text: 'Debit Beban Jasa Konsultasi Rp100.000.000; Kredit Kas/Bank Rp98.000.000; Kredit Utang PPh Pasal 23 Rp2.000.000.',
      },
      {
        key: 'B',
        text: 'Debit Beban Jasa Konsultasi Rp98.000.000; Kredit Kas/Bank Rp98.000.000 (tanpa mencatat utang pajak).',
      },
      {
        key: 'C',
        text: 'Debit Pajak Dibayar di Muka Rp2.000.000; Kredit Pendapatan Pajak Rp2.000.000.',
      },
      {
        key: 'D',
        text: 'Debit Beban Pajak Kini Rp2.000.000; Kredit Goodwill Rp2.000.000.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sebagai Pemotong Pajak, PT Cahaya Media mengakui penuh beban jasa Rp100 jt, mengeluarkan kas Rp98 jt kepada vendor, dan mencatat potongan Rp2 jt sebagai kewajiban kepada negara (Kredit Utang PPh Pasal 23) sampai disetor ke kas negara.',
    keyTerms: ['Jurnal Pajak', 'Pemotong Pajak', 'PPh Pasal 23'],
    requiresCalculator: true,
  },
  {
    id: 'e86',
    number: 86,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Goodwill Dalam Merger / Akuisisi',
    caseTitle: 'Menguji Terjadinya Goodwill Ketika Imbalan Lebih Kecil dari Nilai Wajar Aset Neto',
    scenario:
      'PT Pengakuisisi membayar Rp18.000.000.000 untuk memperoleh pengendalian penuh atas aset neto teridentifikasi PT Target yang memiliki nilai wajar bersih Rp15.000.000.000.',
    questionText:
      'Apakah nama aset tak berwujud yang timbul dari selisih Rp3.000.000.000 tersebut dan bagaimana perlakuan pajaknya?',
    options: [
      {
        key: 'A',
        text: 'Timbul Goodwill sebesar Rp3.000.000.000 yang mencerminkan manfaat ekonomi masa depan tidak teridentifikasi secara terpisah; perlakuan akuntansi dan fiskal goodwill tidak selalu sama sehingga harus memeriksa ketentuan pajak yang berlaku.',
      },
      {
        key: 'B',
        text: 'Timbul DTL sebesar Rp3.000.000.000 yang otomatis mengurangi PPh Terutang.',
      },
      {
        key: 'C',
        text: 'Timbul Kredit Pajak sebesar Rp3.000.000.000.',
      },
      {
        key: 'D',
        text: 'Selisih Rp3.000.000.000 harus dicatat sebagai beban entertainment.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Goodwill timbul dalam kombinasi bisnis ketika imbalan yang dialihkan (Rp18 M) melebihi nilai wajar aset neto teridentifikasi (Rp15 M). Perlakuan akuntansi (uji penurunan nilai) dan perlakuan fiskalnya tidak selalu sama.',
    keyTerms: ['Goodwill', 'Akuisisi'],
    requiresCalculator: true,
  },
  {
    id: 'e87',
    number: 87,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Tujuan Utama PSAK 212 (ex PSAK 46)',
    caseTitle: 'Ruang Lingkup Pengaturan PSAK 212 dalam Laporan Keuangan',
    scenario:
      'Komite audit meninjau catatan atas laporan keuangan PT Publik Tbk untuk memastikan kesesuaian penyajian Pajak Penghasilan badan.',
    questionText:
      'Apa fungsi utama PSAK 212 (sebelumnya PSAK 46) menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Menetapkan bagaimana entitas mengakui, mengukur, menyajikan, dan mengungkapkan pajak penghasilan (termasuk pajak kini dan pajak tangguhan) dalam laporan keuangan.',
      },
      {
        key: 'B',
        text: 'Menetapkan besaran tarif PPh Pasal 21, 22, dan 23 dalam UU Perpajakan.',
      },
      {
        key: 'C',
        text: 'Mengatur tata cara pengajuan MAP dan APA antarnegara.',
      },
      {
        key: 'D',
        text: 'Mengatur format NTPN dan BPN pada bank persepsi.',
      },
    ],
    correctKey: 'A',
    explanation:
      'PSAK 212 (penomoran baru dari PSAK 46) mengatur perlakuan akuntansi atas pajak penghasilan, meliputi pengakuan, pengukuran, penyajian, dan pengungkapan pajak kini serta pajak tangguhan.',
    keyTerms: ['PSAK 212', 'Pajak Kini', 'Pajak Tangguhan'],
  },
  {
    id: 'e88',
    number: 88,
    pool: 'exam',
    category: 'Akuntansi Perpajakan',
    subtopic: 'Merger / Penggabungan vs Likuidasi',
    caseTitle: 'Membedakan Kelangsungan Usaha pada Merger dan Pengakhiran Entitas pada Likuidasi',
    scenario:
      'Dua PT melakukan restrukturisasi: PT A dan PT B bergabung menjadi satu entitas yang meneruskan usaha (Merger), sedangkan PT C berhenti total dan membubarkan badan usahanya (Likuidasi).',
    questionText:
      'Manakah perbedaan konsekuensi utama antara Merger dan Likuidasi menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Merger menggabungkan dua atau lebih badan usaha dengan pengaturan pengalihan aset/liabilitas dan kelangsungan usaha (mengikuti aturan nilai buku/pasar pajak), sedangkan Likuidasi menutup kegiatan, menyelesaikan seluruh kewajiban termasuk pajak, lalu mendistribusikan sisa aset ke pemilik.',
      },
      {
        key: 'B',
        text: 'Merger otomatis menghapus semua utang pajak PT A dan PT B, sedangkan Likuidasi melanjutkannya.',
      },
      {
        key: 'C',
        text: 'Merger hanya boleh dilakukan oleh BUT asing.',
      },
      {
        key: 'D',
        text: 'Likuidasi tidak memerlukan penyelesaian kewajiban pajak jika aset sudah habis dibagikan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Merger bertujuan menggabungkan badan usaha dan menjaga kelangsungan usaha sesuai aturan nilai buku/nilai pasar pajak, sedangkan Likuidasi adalah pembubaran entitas yang wajib menyelesaikan seluruh kewajiban pajaknya sebelum distribusi sisa aset.',
    keyTerms: ['Merger / Penggabungan', 'Likuidasi'],
  },

  // ======================== 5. ADMINISTRASI & ISTILAH TERTUKAR (+6 SOAL -> TOTAL 10) ========================
  {
    id: 'e89',
    number: 89,
    pool: 'exam',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'BPE Berbeda dari Bukti Pembayaran',
    caseTitle: 'Karyawan Salah Mengira BPE Sebagai Bukti Setor Bank',
    scenario:
      'Saat diperiksa oleh auditor pajak internal, staf pajak menyerahkan dokumen Bukti Penerimaan Elektronik (BPE) untuk membuktikan bahwa perusahaan sudah mentransfer uang pajak PPh Badan ke kas negara.',
    questionText:
      'Mengapa dokumen BPE saja tidak membuktikan bahwa uang setoran telah masuk ke kas negara?',
    options: [
      {
        key: 'A',
        text: 'Karena BPE adalah bukti bahwa dokumen elektronik (seperti SPT) telah diterima sistem DJP; sedangkan bukti pembayaran ke kas negara adalah BPN yang memuat NTPN.',
      },
      { key: 'B', text: 'Karena BPE hanya berlaku untuk pelaporan CbCR internasional.' },
      { key: 'C', text: 'Karena BPE diterbitkan oleh bank komersial, bukan DJP.' },
      { key: 'D', text: 'Karena bukti setor bank seharusnya berupa Bupot.' },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada BPE di Kamus UKP C secara eksplisit menegaskan: "BPE berbeda dari bukti pembayaran." BPE membuktikan pelaporan SPT diterima sistem DJP, sementara bukti pembayaran ke kas negara adalah BPN/NTPN.',
    keyTerms: ['BPE', 'BPN', 'NTPN'],
  },
  {
    id: 'e90',
    number: 90,
    pool: 'exam',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'SPT Masa vs SPT Tahunan',
    caseTitle: 'Membedakan Pelaporan Bulanan dan Pelaporan Akhir Tahun',
    scenario:
      'PT Baru Berdiri baru melakukan pemotongan PPh Pasal 21 dan PPh Pasal 23 di bulan Februari 2026. Manajer baru bertanya apakah pemotongan bulan Februari itu cukup dilaporkan sekali saja setahun di SPT Tahunan pada tahun depan.',
    questionText:
      'Bagaimana ketentuan membedakan SPT Masa dan SPT Tahunan?',
    options: [
      {
        key: 'A',
        text: 'Kewajiban pemotongan/pemungutan dan angsuran bulanan dilaporkan secara periodik per masa pajak menggunakan SPT Masa, sedangkan penghitungan pajak penghasilan satu tahun penuh dilaporkan melalui SPT Tahunan.',
      },
      { key: 'B', text: 'Semua jenis pajak cukup dilaporkan satu kali dalam SPT Tahunan.' },
      { key: 'C', text: 'SPT Masa hanya digunakan oleh orang pribadi tanpa NPWP.' },
      { key: 'D', text: 'SPT Tahunan dilaporkan setiap bulan melalui NTPN.' },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada SPT di Kamus UKP C: "Bedakan SPT Masa dan SPT Tahunan." SPT Masa digunakan untuk melaporkan kewajiban pajak bulanan (seperti PPh Pot/Put Masa), sedangkan SPT Tahunan melaporkan kewajiban satu tahun pajak.',
    keyTerms: ['SPT', 'SPT Tahunan PPh Badan'],
  },
  {
    id: 'e91',
    number: 91,
    pool: 'exam',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Status Subjek Pajak (SPDN) vs Status Pengusaha Kena Pajak (PKP)',
    caseTitle: 'Perusahaan Non-PKP Merasa Bebas Dari Kewajiban PPh Badan',
    scenario:
      'CV Jasa Mandiri baru berdiri dengan omzet Rp600 juta setahun sehingga memilih tidak dikukuhkan sebagai PKP (PPN). Pemilik berpendapat karena belum menjadi PKP, maka CV tidak perlu memiliki NPWP dan tidak menjadi Subjek Pajak Dalam Negeri (SPDN).',
    questionText:
      'Di manakah letak kesalahpahaman pemilik CV tersebut?',
    options: [
      {
        key: 'A',
        text: 'Status SPDN untuk PPh berbeda dan terpisah dari status PKP untuk PPN; badan yang didirikan di Indonesia otomatis merupakan SPDN dan wajib ber-NPWP serta memenuhi kewajiban PPh meskipun belum berstatus PKP PPN.',
      },
      {
        key: 'B',
        text: 'Pendapat pemilik benar karena PKP adalah syarat utama menjadi SPDN.',
      },
      {
        key: 'C',
        text: 'CV otomatis menjadi SPLN selama belum menjadi PKP.',
      },
      {
        key: 'D',
        text: 'CV cukup mendaftarkan NITKU tanpa perlu NPWP.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Catatan pada SPDN di Kamus UKP C: "Status subjek pajak berbeda dari status PKP untuk PPN." SPDN melekat sejak badan didirikan/bertempat kedudukan di Indonesia dan memicu kewajiban PPh, terlepas dari apakah sudah dikukuhkan sebagai Pengusaha Kena Pajak (PKP PPN).',
    keyTerms: ['SPDN', 'PKP', 'NPWP'],
  },
  {
    id: 'e92',
    number: 92,
    pool: 'exam',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Coretax DJP dan Perubahan Tampilan Administrasi',
    caseTitle: 'Integrasi Layanan, Profil, Pelaporan, dan Pembayaran di Coretax',
    scenario:
      'Seorang konsultan pajak hendak mengelola profil cabang (NITKU), membuat bukti potong, dan menyampaikan SPT kliennya melalui sistem terintegrasi terbaru DJP.',
    questionText:
      'Apa fungsi Coretax DJP dan catatan penting dalam penggunaannya menurut Kamus UKP C?',
    options: [
      {
        key: 'A',
        text: 'Coretax DJP mengintegrasikan proses administrasi, layanan, pelaporan, pembayaran, dan pengawasan wajib pajak; karena tampilan dan proses dapat berkembang, wajib pajak/kuasa perlu mengikuti panduan resmi DJP terbaru.',
      },
      {
        key: 'B',
        text: 'Coretax DJP adalah aplikasi kalkulator akuntansi komersial untuk menghitung PSAK 212 saja.',
      },
      {
        key: 'C',
        text: 'Coretax DJP menggantikan seluruh undang-undang perpajakan materiil dan P3B.',
      },
      {
        key: 'D',
        text: 'Coretax DJP hanya dapat diakses oleh wajib pajak luar negeri (SPLN).',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Bab 5 Kamus UKP C: Coretax DJP (Sistem Inti Administrasi Perpajakan) mengintegrasikan proses administrasi, layanan, pelaporan, pembayaran, dan pengawasan, dengan catatan selalu mengikuti panduan resmi DJP terbaru.',
    keyTerms: ['Coretax DJP', 'NITKU', 'SPT'],
  },
  {
    id: 'e93',
    number: 93,
    pool: 'exam',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Perbedaan Konteks DPP vs Tax Base',
    caseTitle: 'Analisis Istilah Dasar Pengenaan Pada Faktur vs Neraca',
    scenario:
      'Pada kontrak pembelian barang kena pajak tertera "DPP = Rp100.000.000", sementara pada kertas kerja PSAK 212 tertera "Tax Base aset = Rp80.000.000".',
    questionText:
      'Mengapa kedua angka dasar pengenaan pajak tersebut tidak dapat disamakan?',
    options: [
      {
        key: 'A',
        text: 'Karena DPP adalah dasar pengenaan pajak untuk transaksi tertentu (seperti PPN atau pemotongan PPh), sedangkan Tax Base adalah dasar pengenaan pajak aset/liabilitas dalam akuntansi pajak tangguhan.',
      },
      { key: 'B', text: 'Karena DPP selalu 22% dari Tax Base.' },
      { key: 'C', text: 'Karena Tax Base hanya dipakai pada saat impor barang di Bea Cukai.' },
      { key: 'D', text: 'Karena DPP hanya digunakan oleh entitas yang mengalami likuidasi.' },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Bagian 6 Kamus UKP C (DPP vs Tax Base): Keduanya berbeda konteks—DPP untuk menghitung pajak atas suatu transaksi (misal PPN/WHT), sedangkan Tax Base untuk membandingkan nilai fiskal aset/liabilitas terhadap nilai komersial dalam menghitung beda temporer pajak tangguhan.',
    keyTerms: ['Tax Base', 'PSAK 212'],
  },
  {
    id: 'e94',
    number: 94,
    pool: 'exam',
    category: 'Administrasi & Istilah Tertukar',
    subtopic: 'Validasi NITKU untuk Lokasi Kegiatan Usaha',
    caseTitle: 'Penggunaan NITKU Ketika Perusahaan Memiliki Beberapa Lokasi Operasional',
    scenario:
      'PT Distribusi Nasional berkantor pusat di Surabaya, namun memiliki 3 depo penjualan di Bali, Makassar, dan Balikpapan yang mempekerjakan karyawan dan melakukan penyerahan barang.',
    questionText:
      'Identitas apakah yang digunakan sistem administrasi perpajakan Indonesia untuk mengidentifikasi ketiga depo lokasi kegiatan usaha di luar tempat kedudukan tersebut?',
    options: [
      { key: 'A', text: 'NITKU (Nomor Identitas Tempat Kegiatan Usaha).' },
      { key: 'B', text: 'NTPN (Nomor Transaksi Penerimaan Negara).' },
      { key: 'C', text: 'SKD (Surat Keterangan Domisili).' },
      { key: 'D', text: 'BPE (Bukti Penerimaan Elektronik).' },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Bab 5 Kamus UKP C: NITKU (Nomor Identitas Tempat Kegiatan Usaha) digunakan saat wajib pajak memiliki tempat kegiatan usaha selain tempat kedudukan atau memiliki cabang/lokasi usaha.',
    keyTerms: ['NITKU', 'Coretax DJP'],
  },

  // ======================== 6. SINGKATAN & ISTILAH UKP C (+6 SOAL -> TOTAL 18) ========================
  {
    id: 'e95',
    number: 95,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Kepanjangan Lengkap SPT dan Bupot',
    caseTitle: 'Istilah Dokumen Pelaporan dan Dokumen Pemotongan',
    scenario:
      'Dalam praktik harian konsultan pajak, istilah "SPT" dan "Bupot" selalu digunakan dalam kepatuhan pajak.',
    questionText:
      'Apakah kepanjangan bahasa Indonesia dan padanan bahasa Inggris yang tepat untuk Bupot, serta kepanjangan SPT?',
    options: [
      {
        key: 'A',
        text: 'SPT = Surat Pemberitahuan; Bupot = Bukti Potong (Withholding Tax Certificate).',
      },
      {
        key: 'B',
        text: 'SPT = Sistem Pajak Terpadu; Bupot = Buku Potongan Tunai.',
      },
      {
        key: 'C',
        text: 'SPT = Surat Perintah Tagih; Bupot = Bukti Penerimaan Negara.',
      },
      {
        key: 'D',
        text: 'SPT = Surat Penetapan Tarif; Bupot = Bukti Pelaporan Tahunan.',
      },
    ],
    correctKey: 'A',
    explanation:
      'SPT adalah Surat Pemberitahuan, dan Bupot adalah Bukti Potong (Withholding Tax Certificate) yang diterbitkan pemotong pajak sebagai bukti pemotongan WHT.',
    keyTerms: ['SPT', 'Bukti Potong (Bupot)', 'WHT'],
  },
  {
    id: 'e96',
    number: 96,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Padanan Istilah Current Tax, Deferred Tax, dan Tax Credit',
    caseTitle: 'Terminologi Inggris dalam PSAK 212 dan SPT Badan',
    scenario:
      'Laporan keuangan konsolidasian bilingual mencantumkan pos "Current Tax", "Deferred Tax", dan "Tax Credit".',
    questionText:
      'Manakah terjemahan konsep perpajakan Indonesia yang paling tepat untuk ketiga istilah tersebut?',
    options: [
      {
        key: 'A',
        text: 'Current Tax = Pajak Kini; Deferred Tax = Pajak Tangguhan; Tax Credit = Kredit Pajak.',
      },
      {
        key: 'B',
        text: 'Current Tax = Pajak Tangguhan; Deferred Tax = Pajak Final; Tax Credit = Denda Pajak.',
      },
      {
        key: 'C',
        text: 'Current Tax = PPh Pasal 25; Deferred Tax = HPP; Tax Credit = PKP.',
      },
      {
        key: 'D',
        text: 'Current Tax = ETR; Deferred Tax = Tax Base; Tax Credit = Goodwill.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Bab 1 & Bab 4 Kamus UKP C: Current Tax = Pajak Kini, Deferred Tax = Pajak Tangguhan, dan Tax Credit = Kredit Pajak.',
    keyTerms: ['Pajak Kini', 'Pajak Tangguhan', 'Kredit Pajak'],
  },
  {
    id: 'e97',
    number: 97,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Padanan Inggris Temporary vs Permanent Difference',
    caseTitle: 'Istilah Perbedaan Akuntansi-Fiskal dalam Soal Bilingual',
    scenario:
      'Seorang kandidat UKP C membaca soal berbahasa Inggris-Indonesia mengenai "Temporary Difference" dan "Permanent Difference".',
    questionText:
      'Apakah arti dan dampak akuntansi perpajakan dari kedua istilah tersebut?',
    options: [
      {
        key: 'A',
        text: 'Temporary Difference = Perbedaan Temporer (berbalik di masa depan dan menimbulkan DTA/DTL); Permanent Difference = Perbedaan Permanen (tidak berbalik dan tidak menimbulkan DTA/DTL).',
      },
      {
        key: 'B',
        text: 'Temporary Difference = Perbedaan Permanen; Permanent Difference = Perbedaan Sementara.',
      },
      {
        key: 'C',
        text: 'Keduanya selalu menimbulkan DTL dan tidak memengaruhi ETR.',
      },
      {
        key: 'D',
        text: 'Temporary Difference hanya terjadi saat perusahaan melakukan likuidasi.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Temporary Difference (Perbedaan Temporer) akan berbalik di masa mendatang sehingga menjadi dasar pengakuan DTA/DTL, sedangkan Permanent Difference (Perbedaan Permanen) tidak pernah berbalik sehingga tidak menimbulkan DTA/DTL.',
    keyTerms: ['Temporary Difference', 'Permanent Difference', 'DTA', 'DTL'],
  },
  {
    id: 'e98',
    number: 98,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Istilah Thin Capitalization dan Permodalan Tipis',
    caseTitle: 'Mengartikan Konsep Pembiayaan Utang Berlebihan',
    scenario:
      'Dalam Bab 2 Pajak Internasional terdapat istilah "Thin Capitalization".',
    questionText:
      'Apakah terjemahan Indonesia dan makna inti dari Thin Capitalization?',
    options: [
      {
        key: 'A',
        text: 'Permodalan Tipis — kondisi pembiayaan perusahaan yang didominasi utang dibandingkan modal sehingga menimbulkan risiko pengurangan laba kena pajak melalui beban bunga.',
      },
      {
        key: 'B',
        text: 'Kapitalisasi Ringan — pembebasan modal disetor untuk perusahaan baru.',
      },
      {
        key: 'C',
        text: 'Penghindaran PPN melalui pemecahan faktur penjualan.',
      },
      {
        key: 'D',
        text: 'Penggabungan dua badan usaha dengan nilai buku fiskal.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Thin Capitalization (Permodalan Tipis) adalah kondisi struktur pendanaan yang didominasi utang dibanding modal yang berisiko menggerus basis pajak lewat beban bunga.',
    keyTerms: ['Thin Capitalization', 'DER'],
  },
  {
    id: 'e99',
    number: 99,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Istilah Business Merger, Acquisition, dan Liquidation',
    caseTitle: 'Padanan Istilah Aksi Korporasi dalam Akuntansi Perpajakan',
    scenario:
      'Di akhir Bab 4 Kamus UKP C dibahas tiga istilah aksi korporasi beserta padanan bahasa Inggrisnya.',
    questionText:
      'Manakah padanan definisi yang seluruhnya tepat untuk Business Merger, Acquisition, dan Liquidation?',
    options: [
      {
        key: 'A',
        text: 'Business Merger = Penggabungan dua/lebih badan usaha menjadi satu; Acquisition = Pengambilalihan kendali atas suatu bisnis/entitas; Liquidation = Proses pembubaran entitas, penyelesaian kewajiban, dan distribusi sisa aset.',
      },
      {
        key: 'B',
        text: 'Business Merger = Pembubaran entitas; Acquisition = Pelaporan SPT Masa; Liquidation = Penggabungan badan usaha.',
      },
      {
        key: 'C',
        text: 'Acquisition = Penentuan harga transfer; Liquidation = Penghitungan HPP.',
      },
      {
        key: 'D',
        text: 'Ketiganya berarti pembentukan Bentuk Usaha Tetap (BUT).',
      },
    ],
    correctKey: 'A',
    explanation:
      'Sesuai Bab 4 Kamus UKP C: Business Merger = Penggabungan usaha, Acquisition = Akuisisi (pengambilalihan kendali), dan Liquidation = Likuidasi (pembubaran entitas dan penyelesaian hak/kewajiban termasuk pajak).',
    keyTerms: ['Merger / Penggabungan', 'Akuisisi', 'Likuidasi'],
  },
  {
    id: 'e100',
    number: 100,
    pool: 'exam',
    category: 'Singkatan & Istilah UKP C',
    subtopic: 'Kepanjangan dan Fungsi Utama ETR',
    caseTitle: 'Mengukur Beban Pajak Aktual Terhadap Laba Sebelum Pajak',
    scenario:
      'Dalam analisis laporan keuangan oleh konsultan pajak, rasio "ETR" selalu dibandingkan dengan tarif PPh Badan nominal 22%.',
    questionText:
      'Apakah kepanjangan dan rumus dasar dari ETR?',
    options: [
      {
        key: 'A',
        text: 'Effective Tax Rate (Tarif Pajak Efektif) — rasio beban pajak total terhadap laba sebelum pajak.',
      },
      {
        key: 'B',
        text: 'Estimated Transfer Rate — tarif estimasi harga transfer afiliasi.',
      },
      {
        key: 'C',
        text: 'Export Tariff Ratio — rasio bea keluar atas barang ekspor.',
      },
      {
        key: 'D',
        text: 'Equity Tax Reserve — cadangan pajak di dalam ekuitas.',
      },
    ],
    correctKey: 'A',
    explanation:
      'ETR adalah Effective Tax Rate (Tarif Pajak Efektif), yaitu rasio beban pajak terhadap laba sebelum pajak yang digunakan dalam analisis laporan keuangan dan rekonsiliasi tarif.',
    keyTerms: ['ETR', 'PSAK 212'],
  },
];
