import { useState } from 'react';
import { useApp } from '../store/AppContext';
import {
  GraduationCap, Home, FileText, Upload, CreditCard, Bell, LogOut, ChevronRight,
  CheckCircle2, Clock, AlertCircle, XCircle, FileImage, Download, QrCode, Printer,
  Menu, X, Save
} from 'lucide-react';

type Tab = 'overview' | 'form' | 'documents' | 'payment' | 'results';

export default function StudentDashboard() {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const student = state.students[0]; // Demo: first student
  const userName = state.currentUser?.name || 'Calon Siswa';

  const tabs = [
    { id: 'overview' as Tab, label: 'Beranda', icon: <Home className="w-5 h-5" /> },
    { id: 'form' as Tab, label: 'Formulir', icon: <FileText className="w-5 h-5" /> },
    { id: 'documents' as Tab, label: 'Dokumen', icon: <Upload className="w-5 h-5" /> },
    { id: 'payment' as Tab, label: 'Pembayaran', icon: <CreditCard className="w-5 h-5" /> },
    { id: 'results' as Tab, label: 'Pengumuman', icon: <Bell className="w-5 h-5" /> },
  ];

  const Sidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-bold text-gray-900">SPMB</div>
              <div className="text-xs text-gray-400">Panel Siswa</div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              {userName.charAt(0)}
            </div>
            <div>
              <div className="font-semibold text-gray-900 text-sm">{userName}</div>
              <div className="text-xs text-gray-500">ID: {student.id}</div>
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button
          onClick={() => {
            dispatch({ type: 'LOGOUT' });
            dispatch({ type: 'SET_PAGE', payload: 'landing' });
          }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition"
        >
          <LogOut className="w-5 h-5" /> Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      {sidebarOpen && <div className="fixed inset-0 bg-black/20 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="lg:ml-72">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-bold text-gray-900">
              {tabs.find(t => t.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Bell className="w-5 h-5 text-gray-400 cursor-pointer hover:text-blue-600 transition" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
            </div>
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
              {userName.charAt(0)}
            </div>
          </div>
        </header>

        <main className="p-6">
          {activeTab === 'overview' && <OverviewTab student={student} setActiveTab={setActiveTab} />}
          {activeTab === 'form' && <FormTab student={student} />}
          {activeTab === 'documents' && <DocumentsTab student={student} />}
          {activeTab === 'payment' && <PaymentTab student={student} />}
          {activeTab === 'results' && <ResultsTab student={student} />}
        </main>
      </div>
    </div>
  );
}

function OverviewTab({ student, setActiveTab }: { student: any; setActiveTab: (t: Tab) => void }) {
  const statusColor: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-600',
    submitted: 'bg-blue-100 text-blue-700',
    verified: 'bg-emerald-100 text-emerald-700',
    accepted: 'bg-emerald-100 text-emerald-700',
    rejected: 'bg-red-100 text-red-700',
  };
  const statusLabel: Record<string, string> = {
    draft: 'Draft',
    submitted: 'Diajukan',
    verified: 'Terverifikasi',
    accepted: 'Diterima',
    rejected: 'Ditolak',
  };

  const steps = [
    { label: 'Buat Akun', done: true },
    { label: 'Isi Formulir', done: student.formStep >= 4 },
    { label: 'Upload Dokumen', done: Object.values(student.documents).every((d: any) => d === 'approved') },
    { label: 'Pembayaran', done: student.paymentStatus === 'paid' },
    { label: 'Selesai', done: student.formStatus === 'accepted' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">Selamat Datang, {student.name}! 👋</h2>
          <p className="text-blue-100 mb-4">Berikut ringkasan proses pendaftaran Anda.</p>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor[student.formStatus]} bg-white/20 text-white`}>
              Status: {statusLabel[student.formStatus]}
            </span>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-6">Progress Pendaftaran</h3>
        <div className="flex items-center justify-between">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                  step.done ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  {step.done ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                </div>
                <span className={`text-xs mt-2 text-center ${step.done ? 'text-emerald-600 font-semibold' : 'text-gray-400'}`}>
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`h-0.5 flex-1 mx-2 rounded ${step.done ? 'bg-emerald-400' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Formulir', desc: `Step ${student.formStep}/4`, icon: <FileText className="w-6 h-6" />, iconClass: 'bg-blue-50 text-blue-600', tab: 'form' as Tab },
          { label: 'Dokumen', desc: '3/5 diunggah', icon: <Upload className="w-6 h-6" />, iconClass: 'bg-indigo-50 text-indigo-600', tab: 'documents' as Tab },
          { label: 'Pembayaran', desc: student.paymentStatus === 'paid' ? 'Lunas' : 'Belum Bayar', icon: <CreditCard className="w-6 h-6" />, iconClass: 'bg-emerald-50 text-emerald-600', tab: 'payment' as Tab },
          { label: 'Pengumuman', desc: 'Lihat Hasil', icon: <Bell className="w-6 h-6" />, iconClass: 'bg-amber-50 text-amber-600', tab: 'results' as Tab },
        ].map(item => (
          <button
            key={item.label}
            onClick={() => setActiveTab(item.tab)}
            className="bg-white rounded-2xl border border-gray-100 p-5 text-left hover:shadow-lg hover:border-blue-200 transition-all duration-300 group"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${item.iconClass}`}>
              {item.icon}
            </div>
            <h4 className="font-bold text-gray-900">{item.label}</h4>
            <p className="text-sm text-gray-500">{item.desc}</p>
            <ChevronRight className="w-4 h-4 text-gray-300 mt-2 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
          </button>
        ))}
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-4">🔔 Notifikasi Terbaru</h3>
        <div className="space-y-3">
          {[
            { msg: 'Akun Anda berhasil dibuat. Silakan lengkapi formulir pendaftaran.', time: '2 jam lalu', type: 'success' },
            { msg: 'Dokumen KK Anda telah diverifikasi dan diterima.', time: '1 hari lalu', type: 'success' },
            { msg: 'Foto yang diunggah perlu direvisi: Resolusi terlalu rendah.', time: '2 hari lalu', type: 'warning' },
          ].map((n, i) => (
            <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${
              n.type === 'success' ? 'bg-emerald-50' : n.type === 'warning' ? 'bg-amber-50' : 'bg-gray-50'
            }`}>
              {n.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" /> :
                <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />}
              <div>
                <p className="text-sm text-gray-700">{n.msg}</p>
                <p className="text-xs text-gray-400 mt-1">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FormTab({ student }: { student: any }) {
  const { state, dispatch } = useApp();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: student.name, nisn: student.nisn, birthPlace: 'Jakarta', birthDate: '2010-05-15',
    gender: 'L', address: 'Jl. Merdeka No. 10, Jakarta Selatan', religion: 'Islam',
    parentName: student.parentName, parentJob: 'Wiraswasta', parentPhone: student.parentPhone,
    parentIncome: '5000000-10000000', parentAddress: 'Sama dengan alamat siswa',
    schoolOrigin: student.schoolOrigin, schoolAddress: 'Jl. Pendidikan No. 5',
    avgScore: String(student.avgScore), semester1: '82', semester2: '85', semester3: '80', semester4: '88', semester5: '84',
    jurusan1: student.jurusan1, jurusan2: student.jurusan2,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    dispatch({ type: 'ADD_NOTIFICATION', payload: { message: 'Draft formulir berhasil disimpan (autosave)', type: 'info' } });
    setTimeout(() => setSaved(false), 2000);
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const InputField = ({ label, field, type = 'text', placeholder = '', ...props }: any) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <input
        type={type}
        value={(formData as any)[field] || ''}
        onChange={e => updateField(field, e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-gray-700"
        {...props}
      />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      {/* Step Indicator */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900">Formulir Pendaftaran</h3>
          <button onClick={handleSave} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${saved ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600'}`}>
            <Save className="w-4 h-4" /> {saved ? 'Tersimpan ✓' : 'Simpan Draft'}
          </button>
        </div>
        <div className="flex items-center gap-2">
          {['Data Diri & NISN', 'Data Orang Tua', 'Data Akademik', 'Pilihan Jurusan'].map((s, i) => (
            <button
              key={i}
              onClick={() => setStep(i + 1)}
              className={`flex-1 text-center py-2.5 rounded-xl text-sm font-semibold transition ${
                step === i + 1 ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' :
                i + 1 < step ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-400'
              }`}
            >
              <span className="hidden sm:inline">{s}</span>
              <span className="sm:hidden">Step {i + 1}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8">
        {step === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <h4 className="text-lg font-bold text-gray-900 mb-2">📋 Step 1: Data Diri & NISN</h4>
            <div className="grid sm:grid-cols-2 gap-5">
              <InputField label="Nama Lengkap" field="name" />
              <InputField label="NISN" field="nisn" placeholder="10 digit NISN" />
              <InputField label="Tempat Lahir" field="birthPlace" />
              <InputField label="Tanggal Lahir" field="birthDate" type="date" />
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Jenis Kelamin</label>
                <select value={formData.gender} onChange={e => updateField('gender', e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition text-gray-700">
                  <option value="L">Laki-laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>
              <InputField label="Agama" field="religion" />
            </div>
            <InputField label="Alamat Lengkap" field="address" />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <h4 className="text-lg font-bold text-gray-900 mb-2">👨‍👩‍👧 Step 2: Data Orang Tua / Wali</h4>
            <div className="grid sm:grid-cols-2 gap-5">
              <InputField label="Nama Orang Tua/Wali" field="parentName" />
              <InputField label="Pekerjaan" field="parentJob" />
              <InputField label="No. HP/WhatsApp" field="parentPhone" />
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Penghasilan per Bulan</label>
                <select value={formData.parentIncome} onChange={e => updateField('parentIncome', e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition text-gray-700">
                  <option value="<3000000">&lt; Rp 3.000.000</option>
                  <option value="3000000-5000000">Rp 3.000.000 - 5.000.000</option>
                  <option value="5000000-10000000">Rp 5.000.000 - 10.000.000</option>
                  <option value=">10000000">&gt; Rp 10.000.000</option>
                </select>
              </div>
            </div>
            <InputField label="Alamat Orang Tua" field="parentAddress" />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5 animate-fadeIn">
            <h4 className="text-lg font-bold text-gray-900 mb-2">📚 Step 3: Data Akademik</h4>
            <div className="grid sm:grid-cols-2 gap-5">
              <InputField label="Asal Sekolah" field="schoolOrigin" />
              <InputField label="Alamat Sekolah" field="schoolAddress" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Nilai Rata-Rata Rapor per Semester</label>
              <div className="grid grid-cols-5 gap-3">
                {[1,2,3,4,5].map(s => (
                  <div key={s}>
                    <label className="text-xs text-gray-500 mb-1 block text-center">Sem {s}</label>
                    <input
                      type="number"
                      value={(formData as any)[`semester${s}`] || ''}
                      onChange={e => updateField(`semester${s}`, e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-center focus:ring-2 focus:ring-blue-500 outline-none transition text-gray-700"
                      min="0" max="100"
                    />
                  </div>
                ))}
              </div>
            </div>
            <InputField label="Rata-Rata Keseluruhan" field="avgScore" type="number" />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5 animate-fadeIn">
            <h4 className="text-lg font-bold text-gray-900 mb-2">🎯 Step 4: Pemilihan Jurusan</h4>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Pilihan 1 (Utama)</label>
                <div className="space-y-2">
                  {state.jurusan.map(j => {
                    const isFull = j.filled >= j.quota;
                    return (
                      <label key={j.id} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition ${
                        formData.jurusan1 === j.id ? 'border-blue-500 bg-blue-50' : isFull ? 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed' : 'border-gray-200 hover:border-blue-300'
                      }`}>
                        <input
                          type="radio"
                          name="jurusan1"
                          value={j.id}
                          checked={formData.jurusan1 === j.id}
                          onChange={e => !isFull && updateField('jurusan1', e.target.value)}
                          disabled={isFull}
                          className="text-blue-600"
                        />
                        <span className="text-lg">{j.icon}</span>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{j.name}</div>
                          <div className={`text-xs ${isFull ? 'text-red-500' : 'text-gray-400'}`}>{isFull ? '🔒 Kuota Penuh' : `Sisa: ${j.quota - j.filled}`}</div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Pilihan 2 (Cadangan)</label>
                <div className="space-y-2">
                  {state.jurusan.map(j => {
                    const isFull = j.filled >= j.quota;
                    return (
                      <label key={j.id} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition ${
                        formData.jurusan2 === j.id ? 'border-indigo-500 bg-indigo-50' : isFull ? 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed' : 'border-gray-200 hover:border-indigo-300'
                      }`}>
                        <input
                          type="radio"
                          name="jurusan2"
                          value={j.id}
                          checked={formData.jurusan2 === j.id}
                          onChange={e => !isFull && updateField('jurusan2', e.target.value)}
                          disabled={isFull}
                          className="text-indigo-600"
                        />
                        <span className="text-lg">{j.icon}</span>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{j.name}</div>
                          <div className={`text-xs ${isFull ? 'text-red-500' : 'text-gray-400'}`}>{isFull ? '🔒 Kuota Penuh' : `Sisa: ${j.quota - j.filled}`}</div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition disabled:opacity-30"
          >
            ← Sebelumnya
          </button>
          {step < 4 ? (
            <button
              onClick={() => { setStep(step + 1); handleSave(); }}
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
            >
              Selanjutnya →
            </button>
          ) : (
            <button
              onClick={() => {
                dispatch({ type: 'ADD_NOTIFICATION', payload: { message: 'Formulir berhasil diajukan! Menunggu verifikasi admin.', type: 'success' } });
              }}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold hover:shadow-lg transition shadow-lg shadow-emerald-200"
            >
              ✓ Ajukan Formulir
            </button>
          )}
        </div>
      </div>

      {/* Auto-save indicator */}
      <div className="text-center mt-4">
        <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
          <Save className="w-3 h-3" /> Draft otomatis tersimpan
        </p>
      </div>
    </div>
  );
}

function DocumentsTab({ student }: { student: any }) {
  const docList = [
    { key: 'kk', label: 'Kartu Keluarga (KK)', desc: 'Format JPG/PDF, maks. 2MB', icon: '📄', status: student.documents.kk },
    { key: 'akta', label: 'Akta Kelahiran', desc: 'Format JPG/PDF, maks. 2MB', icon: '📜', status: student.documents.akta },
    { key: 'rapor', label: 'Rapor Semester 1-5', desc: 'Format PDF, maks. 5MB', icon: '📕', status: student.documents.rapor },
    { key: 'foto', label: 'Pas Foto 3x4', desc: 'Latar merah, JPG, maks. 1MB', icon: '📷', status: student.documents.foto },
    { key: 'sertifikat', label: 'Sertifikat Prestasi', desc: 'Opsional, JPG/PDF, maks. 2MB', icon: '🏆', status: student.documents.sertifikat },
  ];

  const statusBadge = (s: string) => {
    const map: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
      approved: { label: 'Diterima', color: 'bg-emerald-100 text-emerald-700', icon: <CheckCircle2 className="w-4 h-4" /> },
      rejected: { label: 'Perlu Revisi', color: 'bg-red-100 text-red-700', icon: <XCircle className="w-4 h-4" /> },
      unchecked: { label: 'Belum Diperiksa', color: 'bg-gray-100 text-gray-600', icon: <Clock className="w-4 h-4" /> },
    };
    const item = map[s];
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${item.color}`}>
        {item.icon} {item.label}
      </span>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-semibold text-blue-700">Upload Center</p>
          <p className="text-xs text-blue-600">Unggah semua berkas yang diperlukan. Gambar yang terlalu besar akan di-compress otomatis oleh sistem.</p>
        </div>
      </div>

      {docList.map(doc => (
        <div key={doc.key} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl">{doc.icon}</div>
              <div>
                <h4 className="font-semibold text-gray-900">{doc.label}</h4>
                <p className="text-xs text-gray-400 mt-0.5">{doc.desc}</p>
                <div className="mt-2">{statusBadge(doc.status)}</div>
                {doc.status === 'rejected' && (
                  <p className="text-xs text-red-500 mt-1">⚠️ Alasan: File terlalu blur, mohon unggah ulang</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {doc.status === 'approved' ? (
                <div className="flex items-center gap-1 text-emerald-600">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              ) : (
                <label className="cursor-pointer bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold text-sm px-4 py-2 rounded-xl transition flex items-center gap-2">
                  <FileImage className="w-4 h-4" />
                  {doc.status === 'rejected' ? 'Unggah Ulang' : 'Unggah'}
                  <input type="file" className="hidden" accept=".jpg,.jpeg,.png,.pdf" />
                </label>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function PaymentTab({ student }: { student: any }) {
  const isPaid = student.paymentStatus === 'paid';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Invoice */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold">Invoice Pembayaran</h3>
              <p className="text-blue-200 text-sm">No. INV-2026-{student.id}</p>
            </div>
            <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${
              isPaid ? 'bg-emerald-500 text-white' : 'bg-white/20 text-white'
            }`}>
              {isPaid ? '✓ LUNAS' : '⏳ BELUM BAYAR'}
            </span>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Biaya Pendaftaran</span>
              <span className="font-semibold text-gray-900">Rp 250.000</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Uang Pangkal (RPL)</span>
              <span className="font-semibold text-gray-900">Rp 8.500.000</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 text-emerald-600">
              <span>Diskon Gelombang 2 (10%)</span>
              <span className="font-semibold">- Rp 850.000</span>
            </div>
            <div className="flex justify-between py-3 text-lg">
              <span className="font-bold text-gray-900">Total</span>
              <span className="font-extrabold text-blue-600">Rp 7.900.000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      {!isPaid && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Metode Pembayaran</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="border-2 border-blue-500 bg-blue-50 rounded-xl p-4 text-center cursor-pointer">
              <div className="text-3xl mb-2">🏦</div>
              <h4 className="font-bold text-gray-900 text-sm">Virtual Account</h4>
              <p className="text-xs text-gray-500 mt-1">BCA / BNI / Mandiri</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-blue-300 transition">
              <div className="text-3xl mb-2">📱</div>
              <h4 className="font-bold text-gray-900 text-sm">QRIS</h4>
              <p className="text-xs text-gray-500 mt-1">Scan & Bayar</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-blue-300 transition">
              <div className="text-3xl mb-2">💳</div>
              <h4 className="font-bold text-gray-900 text-sm">Transfer Manual</h4>
              <p className="text-xs text-gray-500 mt-1">Konfirmasi ke Admin</p>
            </div>
          </div>

          <div className="mt-6 bg-gray-50 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-700">Kode Virtual Account</span>
              <span className="text-xs text-gray-400">BCA</span>
            </div>
            <div className="flex items-center gap-3">
              <code className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-3 text-lg font-mono font-bold text-gray-900 tracking-wider">
                8801 0826 {student.id.replace('STD', '')}
              </code>
              <button className="bg-blue-600 text-white px-4 py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition">
                Salin
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2">Berlaku hingga: 20 Mei 2026, 23:59 WIB</p>
          </div>

          <div className="mt-6 bg-amber-50 rounded-xl p-4 flex items-start gap-3">
            <QrCode className="w-16 h-16 text-gray-400 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-amber-700">QRIS Payment</p>
              <p className="text-xs text-amber-600 mt-1">Scan QR code di samping menggunakan aplikasi e-wallet atau mobile banking Anda untuk membayar secara instan.</p>
            </div>
          </div>
        </div>
      )}

      {/* Transaction History */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-4">📋 Riwayat Transaksi</h3>
        <div className="space-y-3">
          {isPaid ? (
            <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Pembayaran Berhasil</p>
                  <p className="text-xs text-gray-500">15 April 2026, 14:30 WIB • Virtual Account BCA</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-emerald-600">Rp 7.900.000</p>
                <button className="flex items-center gap-1 text-xs text-blue-600 font-semibold mt-1 hover:text-blue-700">
                  <Download className="w-3 h-3" /> Unduh Kuitansi
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <CreditCard className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Belum ada riwayat transaksi</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultsTab({ student }: { student: any }) {
  const isAccepted = student.formStatus === 'accepted';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Result Card */}
      <div className={`rounded-2xl p-8 text-center relative overflow-hidden ${
        isAccepted ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white' :
        student.formStatus === 'rejected' ? 'bg-gradient-to-br from-red-500 to-red-600 text-white' :
        'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-600'
      }`}>
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <div className="text-6xl mb-4">
            {isAccepted ? '🎉' : student.formStatus === 'rejected' ? '😔' : '⏳'}
          </div>
          <h2 className="text-3xl font-extrabold mb-2">
            {isAccepted ? 'SELAMAT! Anda Diterima!' :
             student.formStatus === 'rejected' ? 'Mohon Maaf' :
             'Menunggu Pengumuman'}
          </h2>
          <p className={`max-w-md mx-auto ${isAccepted || student.formStatus === 'rejected' ? 'text-white/80' : 'text-gray-500'}`}>
            {isAccepted ? `Anda diterima di jurusan ${student.jurusan1.toUpperCase()}. Silakan cetak dokumen di bawah.` :
             student.formStatus === 'rejected' ? 'Anda belum berhasil pada seleksi kali ini. Tetap semangat!' :
             'Hasil seleksi akan diumumkan sesuai jadwal gelombang.'}
          </p>
        </div>
      </div>

      {/* Print Documents */}
      {isAccepted && (
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Printer className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Kartu Peserta Ujian</h4>
                <p className="text-xs text-gray-400">Dilengkapi QR Code pengaman</p>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2">
              <Printer className="w-4 h-4" /> Cetak Kartu
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <QrCode className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Surat Keterangan Lulus (SKL)</h4>
                <p className="text-xs text-gray-400">Digital dengan QR Code verifikasi</p>
              </div>
            </div>
            <button className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Unduh SKL
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
