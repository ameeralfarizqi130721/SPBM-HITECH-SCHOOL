import { useState } from 'react';
import { useApp } from '../store/AppContext';
import {
  GraduationCap, Users, Clock, Shield, ChevronDown, ChevronRight,
  Monitor, Globe, Palette, BarChart3, TrendingUp, Building2,
  Calculator, MapPin, Phone, Mail, CheckCircle2, Star, ArrowRight, Zap
} from 'lucide-react';

const faqs = [
  { q: 'Bagaimana cara mendaftar di Hitech School?', a: 'Klik tombol "Daftar Sekarang", buat akun, isi formulir pendaftaran multi-step, unggah dokumen yang diperlukan, dan lakukan pembayaran. Semua proses dilakukan secara online.' },
  { q: 'Apa saja dokumen yang perlu disiapkan?', a: 'Kartu Keluarga (KK), Akta Kelahiran, Rapor semester 1-5, Pas Foto 3x4 berlatar merah, dan Sertifikat Prestasi (opsional). Semua dalam format JPG/PDF max 2MB.' },
  { q: 'Berapa biaya pendaftaran?', a: 'Biaya pendaftaran Rp 250.000 (non-refundable). Gunakan kalkulator biaya di halaman ini untuk simulasi total biaya masuk termasuk uang pangkal dan SPP.' },
  { q: 'Apakah bisa memilih 2 jurusan?', a: 'Ya, setiap calon siswa wajib memilih Jurusan Pilihan 1 (utama) dan Pilihan 2 (cadangan). Jika kuota Pilihan 1 penuh, akan otomatis dialihkan ke Pilihan 2.' },
  { q: 'Bagaimana sistem seleksi dilakukan?', a: 'Seleksi berdasarkan bobot: 60% nilai rata-rata rapor + 40% nilai tes masuk. Pemeringkatan dilakukan otomatis oleh sistem sesuai kuota jurusan.' },
  { q: 'Kapan pengumuman hasil seleksi?', a: 'Pengumuman diumumkan sesuai jadwal gelombang pendaftaran. Anda akan menerima notifikasi via WhatsApp dan Email, serta bisa mengecek langsung di dashboard.' },
];

export default function Landing() {
  const { state, dispatch } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [calcJurusan, setCalcJurusan] = useState('rpl');
  const [calcGelombang, setCalcGelombang] = useState('1');

  const biayaData: Record<string, { pangkal: number; spp: number }> = {
    rpl: { pangkal: 8500000, spp: 850000 },
    tkj: { pangkal: 8000000, spp: 800000 },
    mm: { pangkal: 8500000, spp: 850000 },
    ak: { pangkal: 7000000, spp: 700000 },
    pm: { pangkal: 6500000, spp: 650000 },
    dpib: { pangkal: 8000000, spp: 800000 },
  };

  const diskon = calcGelombang === '1' ? 0.15 : calcGelombang === '2' ? 0.1 : 0;
  const biaya = biayaData[calcJurusan];
  const pangkalFinal = biaya.pangkal * (1 - diskon);
  const formatRp = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  const jurusanIcons: Record<string, React.ReactNode> = {
    rpl: <Monitor className="w-6 h-6" />,
    tkj: <Globe className="w-6 h-6" />,
    mm: <Palette className="w-6 h-6" />,
    ak: <BarChart3 className="w-6 h-6" />,
    pm: <TrendingUp className="w-6 h-6" />,
    dpib: <Building2 className="w-6 h-6" />,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-gray-900 text-lg">SPMB</span>
                <span className="text-blue-600 font-bold text-lg ml-1">Hitech</span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#jurusan" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Jurusan</a>
              <a href="#timeline" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Timeline</a>
              <a href="#kalkulator" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Biaya</a>
              <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">FAQ</a>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => dispatch({ type: 'SET_PAGE', payload: 'login' })}
                className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition px-4 py-2"
              >
                Masuk
              </button>
              <button
                onClick={() => dispatch({ type: 'SET_PAGE', payload: 'register' })}
                className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5"
              >
                Daftar Sekarang
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50/50 to-white" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slideUp">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <Zap className="w-4 h-4" /> Pendaftaran Gelombang 2 Dibuka!
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Wujudkan Masa Depan
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Digital</span>mu
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
                Bergabung dengan Hitech School — SMK unggulan berbasis teknologi. Proses pendaftaran 100% online, cepat, dan transparan.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => dispatch({ type: 'SET_PAGE', payload: 'register' })}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-8 py-4 rounded-2xl shadow-xl shadow-blue-200 hover:shadow-2xl hover:shadow-blue-300 transition-all duration-300 hover:-translate-y-1 text-lg"
                >
                  Mulai Pendaftaran <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="#jurusan"
                  className="inline-flex items-center gap-2 border-2 border-gray-200 text-gray-700 font-semibold px-8 py-4 rounded-2xl hover:border-blue-300 hover:text-blue-600 transition-all duration-300"
                >
                  Lihat Jurusan
                </a>
              </div>
              <div className="flex items-center gap-8 mt-10">
                <div>
                  <div className="text-2xl font-bold text-gray-900">2,500+</div>
                  <div className="text-sm text-gray-500">Alumni Sukses</div>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div>
                  <div className="text-2xl font-bold text-gray-900">98%</div>
                  <div className="text-sm text-gray-500">Lulusan Bekerja</div>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div>
                  <div className="text-2xl font-bold text-gray-900">A</div>
                  <div className="text-sm text-gray-500">Akreditasi</div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block animate-fadeIn">
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl shadow-blue-200">
                  <h3 className="text-xl font-bold mb-6">📊 Kuota Pendaftaran Real-Time</h3>
                  {state.jurusan.map(j => {
                    const pct = Math.round((j.filled / j.quota) * 100);
                    return (
                      <div key={j.id} className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium">{j.icon} {j.name.split('(')[0].trim()}</span>
                          <span className="text-blue-200">{j.filled}/{j.quota}</span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-2.5">
                          <div
                            className={`h-2.5 rounded-full transition-all duration-1000 ${pct > 85 ? 'bg-red-400' : pct > 60 ? 'bg-yellow-400' : 'bg-emerald-400'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                  <div className="mt-6 pt-4 border-t border-white/20 text-center text-sm text-blue-200">
                    Diperbarui otomatis setiap saat
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 animate-pulse-slow">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="text-sm font-semibold text-gray-700">5 siswa baru daftar hari ini</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jurusan */}
      <section id="jurusan" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Program Keahlian Unggulan</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Pilih jurusan yang sesuai dengan minat dan bakatmu. Semua program dirancang sesuai kebutuhan industri.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.jurusan.map((j, idx) => {
              const pct = Math.round((j.filled / j.quota) * 100);
              const isFull = pct >= 100;
              return (
                <div key={j.id} className={`bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-1 group ${isFull ? 'opacity-75' : ''}`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      {jurusanIcons[j.id]}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{j.name}</h3>
                      <p className="text-sm text-gray-500">{j.filled} dari {j.quota} kursi terisi</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 mb-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-1000 ${pct > 85 ? 'bg-gradient-to-r from-red-400 to-red-500' : pct > 60 ? 'bg-gradient-to-r from-amber-400 to-amber-500' : 'bg-gradient-to-r from-emerald-400 to-emerald-500'}`}
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={`text-sm font-semibold ${isFull ? 'text-red-500' : pct > 85 ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {isFull ? '🔒 Kuota Penuh' : `${j.quota - j.filled} kursi tersisa`}
                    </span>
                    <span className="text-xs text-gray-400">{pct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Timeline Pendaftaran</h2>
            <p className="text-gray-500">Peta jalur pendaftaran tahun ajaran 2026/2027</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-gray-200" />
            {state.waves.map((w) => (
              <div key={w.id} className="flex gap-6 mb-10 relative">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 z-10 shadow-lg ${
                  w.status === 'open' ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-emerald-200' :
                  w.status === 'closed' ? 'bg-gray-300 text-gray-600' :
                  'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-blue-200'
                }`}>
                  <Clock className="w-7 h-7" />
                </div>
                <div className={`flex-1 rounded-2xl p-6 border ${
                  w.status === 'open' ? 'bg-emerald-50 border-emerald-200' :
                  w.status === 'closed' ? 'bg-gray-50 border-gray-200' :
                  'bg-blue-50 border-blue-200'
                }`}>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{w.name}</h3>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      w.status === 'open' ? 'bg-emerald-100 text-emerald-700' :
                      w.status === 'closed' ? 'bg-gray-200 text-gray-600' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {w.status === 'open' ? '🟢 Sedang Dibuka' : w.status === 'closed' ? '🔴 Ditutup' : '🔵 Akan Datang'}
                    </span>
                  </div>
                  <p className="text-gray-600">{w.startDate} — {w.endDate}</p>
                  {w.status === 'open' && (
                    <button
                      onClick={() => dispatch({ type: 'SET_PAGE', payload: 'register' })}
                      className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      Daftar Sekarang <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kalkulator Biaya */}
      <section id="kalkulator" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              <Calculator className="inline-block w-10 h-10 mr-2 text-blue-600" />
              Kalkulator Simulasi Biaya
            </h2>
            <p className="text-gray-500">Hitung estimasi biaya masuk sesuai jurusan dan gelombang pilihan Anda</p>
          </div>
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 border-r border-gray-100">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Pilih Jurusan</label>
                <select
                  value={calcJurusan}
                  onChange={e => setCalcJurusan(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition mb-6"
                >
                  {state.jurusan.map(j => (
                    <option key={j.id} value={j.id}>{j.icon} {j.name}</option>
                  ))}
                </select>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Gelombang Pendaftaran</label>
                <select
                  value={calcGelombang}
                  onChange={e => setCalcGelombang(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                >
                  <option value="1">Gelombang 1 (Diskon 15%)</option>
                  <option value="2">Gelombang 2 (Diskon 10%)</option>
                  <option value="3">Gelombang 3 (Tanpa Diskon)</option>
                </select>
              </div>
              <div className="p-8 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
                <h3 className="text-lg font-bold mb-6">💰 Rincian Biaya</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-blue-200">Biaya Pendaftaran</span>
                    <span className="font-semibold">Rp 250.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-200">Uang Pangkal</span>
                    <span className="font-semibold">{formatRp(biaya.pangkal)}</span>
                  </div>
                  {diskon > 0 && (
                    <div className="flex justify-between text-emerald-300">
                      <span>Diskon Gelombang ({diskon * 100}%)</span>
                      <span className="font-semibold">- {formatRp(biaya.pangkal * diskon)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-blue-200">SPP / Bulan</span>
                    <span className="font-semibold">{formatRp(biaya.spp)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-4">
                    <div className="flex justify-between text-lg">
                      <span className="font-bold">Total Biaya Masuk</span>
                      <span className="font-extrabold text-xl">{formatRp(250000 + pangkalFinal)}</span>
                    </div>
                    <p className="text-xs text-blue-200 mt-1">*Belum termasuk SPP bulanan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Mengapa Hitech School?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Monitor className="w-7 h-7" />, title: 'Lab Modern', desc: 'Fasilitas komputer terbaru dengan koneksi internet fiber optic' },
              { icon: <Users className="w-7 h-7" />, title: 'Guru Bersertifikat', desc: 'Tenaga pengajar profesional dengan sertifikasi industri IT' },
              { icon: <Star className="w-7 h-7" />, title: 'Kurikulum Merdeka', desc: 'Kurikulum yang disesuaikan dengan kebutuhan industri 4.0' },
              { icon: <Shield className="w-7 h-7" />, title: 'Jaminan Karir', desc: 'Program magang & penyaluran kerja ke perusahaan mitra' },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 rounded-2xl hover:bg-blue-50 transition-all duration-300 group">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Pertanyaan Umum (FAQ)</h2>
            <p className="text-gray-500">Temukan jawaban atas pertanyaan yang sering diajukan</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 shrink-0 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-48 pb-5' : 'max-h-0'}`}>
                  <p className="px-5 text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-10 sm:p-14 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Siap Bergabung?</h2>
              <p className="text-blue-100 max-w-xl mx-auto mb-8 text-lg">Jangan lewatkan kesempatan emas. Daftar sekarang dan mulai perjalananmu menuju masa depan digital!</p>
              <button
                onClick={() => dispatch({ type: 'SET_PAGE', payload: 'register' })}
                className="inline-flex items-center gap-2 bg-white text-blue-600 font-bold px-10 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 text-lg"
              >
                Daftar Sekarang <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-lg">Hitech School</span>
            </div>
            <p className="text-gray-400 text-sm">SMK unggulan berbasis teknologi dengan akreditasi A. Mencetak lulusan siap kerja di era digital.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Tautan</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p className="hover:text-white cursor-pointer transition">Tentang Kami</p>
              <p className="hover:text-white cursor-pointer transition">Program Keahlian</p>
              <p className="hover:text-white cursor-pointer transition">Pendaftaran</p>
              <p className="hover:text-white cursor-pointer transition">Kontak</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Kontak</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Jl. Teknologi No. 1, Jakarta</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> (021) 1234-5678</p>
              <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> info@hitechschool.sch.id</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Jam Operasional</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p>Senin - Jumat: 07:00 - 16:00</p>
              <p>Sabtu: 07:00 - 12:00</p>
              <p>Minggu & Libur: Tutup</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          © 2026 SMK Hitech School. Seluruh hak dilindungi. | Sistem SPMB v2.0
        </div>
      </footer>
    </div>
  );
}
