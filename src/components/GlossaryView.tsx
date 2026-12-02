import React, { useState, useMemo } from 'react';
import { Search, BookOpen, ArrowRight } from 'lucide-react';
import { CONFUSED_TERM_PAIRS, GLOSSARY_TERMS } from '../data/glossary';

interface GlossaryViewProps {
  onStartPractice: () => void;
}

const CATEGORIES = [
  'Semua Topik',
  '1. PPh Badan dan SPT PPh Badan',
  '2. Pajak Internasional',
  '3. PPh Potong / Pungut',
  '4. Akuntansi Perpajakan',
  '5. Istilah Administrasi Pendukung',
];

export const GlossaryView: React.FC<GlossaryViewProps> = ({ onStartPractice }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua Topik');

  const filteredTerms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchCat =
        selectedCategory === 'Semua Topik' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.practiceExample.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [search, selectedCategory]);

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <BookOpen className="w-3.5 h-3.5 text-blue-700" />
            <span>Kamus Istilah &amp; Singkatan Perpajakan</span>
            <span aria-hidden="true">·</span>
            <span>Panduan Pemula UKP Tingkat C</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Memahami Konsep Dari Nol &amp; Referensi Istilah
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Mulai dari kerangka besar 4 pilar UKP Tingkat C di bawah ini, lalu pelajari arti, fungsi, dan contoh praktik tiap istilah sebelum berlatih soal kasus.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartPractice}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <span>Latihan Mode Belajar</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Beginner 4-Pillar Mental Model */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          Kerangka Logika UKP Tingkat C (Untuk Pemula Dari Nol)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
            <div className="text-xs font-mono font-semibold text-blue-700">01 · PPh Badan &amp; SPT</div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Mulai dari <strong>Laba Komersial</strong> → sesuaikan dengan <strong>Koreksi Fiskal</strong> (Positif tambah laba, Negatif kurangi laba) → kurangi <strong>Rugi Fiskal</strong> = <strong>PKP</strong> → kali tarif (cek <strong>Pasal 31E</strong>) = <strong>PPh Terutang</strong> → kurangi <strong>Kredit Pajak &amp; PPh 25</strong> = Kurang/Lebih Bayar.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
            <div className="text-xs font-mono font-semibold text-blue-700">02 · Pajak Internasional</div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Mengatur transaksi lintas negara: cek apakah pihak asing membentuk <strong>BUT/PE</strong>; jika tidak, potong <strong>PPh 26</strong> dan cek <strong>P3B/DTA</strong> dengan syarat <strong>SKD/CoR</strong> + <strong>Beneficial Owner</strong>. Transaksi afiliasi wajib wajar (<strong>ALP/TP Doc</strong>).
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
            <div className="text-xs font-mono font-semibold text-blue-700">03 · PPh Potong / Pungut</div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Pajak dipotong di sumber (<strong>WHT</strong>) saat bayar: Orang Pribadi (<strong>PPh 21</strong>), Impor/Instansi (<strong>PPh 22</strong>), Jasa/Royalti/Sewa alat Badan (<strong>PPh 23</strong>), Luar Negeri (<strong>PPh 26</strong>), Sewa Gedung/Final (<strong>PPh 4(2)</strong>). PPh Final tidak bisa dikreditkan!
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
            <div className="text-xs font-mono font-semibold text-blue-700">04 · Akuntansi Perpajakan</div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Mengacu <strong>PSAK 212</strong>: bedakan <strong>Pajak Kini</strong> (dari SPT) dan <strong>Pajak Tangguhan</strong> (dari <strong>Temporary Difference</strong> antara nilai buku akuntansi vs <strong>Tax Base</strong> → timbul <strong>DTA/DTL</strong>). Beda permanen hanya memengaruhi <strong>ETR</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Category Filter */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari istilah, singkatan, atau contoh kasus (mis. BUT, DTA, 31E)..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Terms Grid */}
      {filteredTerms.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            Tidak ditemukan istilah yang cocok dengan kata kunci "{search}".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="text-xs text-slate-500">{item.category}</div>
                  <h2 className="text-lg font-bold text-slate-900">{item.term}</h2>
                  <p className="text-xs font-medium text-blue-800">{item.fullName}</p>
                </div>

                <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed pt-2 border-t border-slate-100">
                  <div>
                    <span className="font-semibold text-slate-900">Arti: </span>
                    <span>{item.meaning}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Fungsi & Kapan Digunakan: </span>
                    <span>{item.purpose} {item.whenUsed}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Contoh Praktik: </span>
                    <span>{item.practiceExample}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">Catatan Ujian: </span>
                {item.note}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Confused Term Pairs Section */}
      <section className="space-y-4 pt-4 border-t border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Istilah yang Sering Tertukar dalam UKP C
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Satu singkatan dapat memiliki arti berbeda menurut konteks kalimat. Perhatikan perbedaan berikut.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                  <th className="py-3 px-4 w-64">Pasangan Istilah</th>
                  <th className="py-3 px-4">Perbedaan Utama & Konteks Penggunaan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {CONFUSED_TERM_PAIRS.map((row) => (
                  <tr key={row.pair} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-semibold text-slate-900 align-top">
                      {row.pair}
                    </td>
                    <td className="py-3 px-4 text-slate-700 leading-relaxed">
                      {row.difference}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
