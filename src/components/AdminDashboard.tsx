import { useState } from 'react';
import { useApp } from '../store/AppContext';
import type { Student, DocStatus, PaymentStatus, FormStatus } from '../store/AppContext';
import {
  GraduationCap, Home, Users, FileSearch, CreditCard, Trophy, Send, LogOut, Menu, X,
  CheckCircle2, XCircle, Eye, Search, AlertCircle,
  MessageSquare, Bell, ChevronLeft, ArrowUpDown
} from 'lucide-react';

type Tab = 'overview' | 'verification' | 'payments' | 'ranking' | 'broadcast';

export default function AdminDashboard() {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const tabs = [
    { id: 'overview' as Tab, label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'verification' as Tab, label: 'Verifikasi Berkas', icon: <FileSearch className="w-5 h-5" /> },
    { id: 'payments' as Tab, label: 'Pembayaran', icon: <CreditCard className="w-5 h-5" /> },
    { id: 'ranking' as Tab, label: 'Seleksi & Ranking', icon: <Trophy className="w-5 h-5" /> },
    { id: 'broadcast' as Tab, label: 'Broadcast', icon: <Send className="w-5 h-5" /> },
  ];

  const Sidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-gray-900 text-white flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-bold">SPMB Admin</div>
              <div className="text-xs text-gray-400">Panel Panitia</div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab.id ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 p-3 bg-gray-800 rounded-xl mb-3">
          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-sm font-bold">A</div>
          <div>
            <div className="text-sm font-semibold">{state.currentUser?.name}</div>
            <div className="text-xs text-gray-400">Admin Panitia</div>
          </div>
        </div>
        <button
          onClick={() => {
            dispatch({ type: 'LOGOUT' });
            dispatch({ type: 'SET_PAGE', payload: 'landing' });
          }}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-900/30 transition"
        >
          <LogOut className="w-5 h-5" /> Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="lg:ml-72">
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-bold text-gray-900">{tabs.find(t => t.id === activeTab)?.label}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Bell className="w-5 h-5 text-gray-400 cursor-pointer hover:text-blue-600" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
            </div>
          </div>
        </header>

        <main className="p-6">
          {activeTab === 'overview' && <AdminOverview students={state.students} />}
          {activeTab === 'verification' && <VerificationTab />}
          {activeTab === 'payments' && <PaymentManagement />}
          {activeTab === 'ranking' && <RankingTab />}
          {activeTab === 'broadcast' && <BroadcastTab />}
        </main>
      </div>
    </div>
  );
}

function AdminOverview({ students }: { students: Student[] }) {
  const total = students.length;
  const submitted = students.filter(s => s.formStatus !== 'draft').length;
  const paid = students.filter(s => s.paymentStatus === 'paid').length;
  const accepted = students.filter(s => s.formStatus === 'accepted').length;

  const stats = [
    { label: 'Total Pendaftar', value: total, icon: <Users className="w-6 h-6" />, color: 'blue', bg: 'bg-blue-50 text-blue-600' },
    { label: 'Formulir Masuk', value: submitted, icon: <FileSearch className="w-6 h-6" />, color: 'indigo', bg: 'bg-indigo-50 text-indigo-600' },
    { label: 'Sudah Bayar', value: paid, icon: <CreditCard className="w-6 h-6" />, color: 'emerald', bg: 'bg-emerald-50 text-emerald-600' },
    { label: 'Diterima', value: accepted, icon: <CheckCircle2 className="w-6 h-6" />, color: 'amber', bg: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.bg}`}>{s.icon}</div>
            </div>
            <div className="text-3xl font-extrabold text-gray-900">{s.value}</div>
            <div className="text-sm text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Submissions */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-4">📋 Pendaftar Terbaru</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Nama</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">NISN</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Jurusan</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Bayar</th>
              </tr>
            </thead>
            <tbody>
              {students.slice(0, 8).map(s => (
                <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                  <td className="py-3 px-4 font-medium text-gray-900">{s.name}</td>
                  <td className="py-3 px-4 text-gray-500 font-mono text-xs">{s.nisn}</td>
                  <td className="py-3 px-4 text-gray-600">{s.jurusan1.toUpperCase()}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={s.formStatus} />
                  </td>
                  <td className="py-3 px-4">
                    <PayBadge status={s.paymentStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function VerificationTab() {
  const { state, dispatch } = useApp();
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const students = state.students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.nisn.includes(searchTerm);
    const matchFilter = filterStatus === 'all' || s.formStatus === filterStatus;
    return matchSearch && matchFilter;
  });

  const handleDocAction = (studentId: string, docKey: string, status: DocStatus) => {
    const student = state.students.find(s => s.id === studentId);
    if (student) {
      const newDocs = { ...student.documents, [docKey]: status };
      dispatch({ type: 'UPDATE_STUDENT', payload: { id: studentId, data: { documents: newDocs } } });
      dispatch({
        type: 'ADD_AUDIT_LOG',
        payload: {
          user: state.currentUser?.name || 'Admin',
          action: status === 'approved' ? 'Menerima berkas' : 'Menolak berkas',
          target: `${student.name} - ${docKey.toUpperCase()}`,
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
          device: navigator.userAgent.includes('Chrome') ? 'Chrome/Web' : 'Browser/Web',
        },
      });
    }
  };

  const rejectReasons = ['Foto blur/tidak jelas', 'Dokumen tidak lengkap', 'Format file tidak sesuai', 'File rusak/corrupt', 'Bukan dokumen yang diminta'];

  if (selectedStudent) {
    return (
      <div className="animate-fadeIn">
        <button onClick={() => setSelectedStudent(null)} className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-4 text-sm font-medium">
          <ChevronLeft className="w-4 h-4" /> Kembali ke daftar
        </button>

        {/* Split Screen Viewer */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left: Student Data */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">📋 Data Calon Siswa</h3>
            <div className="space-y-3">
              {[
                ['Nama', selectedStudent.name],
                ['NISN', selectedStudent.nisn],
                ['Asal Sekolah', selectedStudent.schoolOrigin],
                ['Jurusan 1', selectedStudent.jurusan1.toUpperCase()],
                ['Jurusan 2', selectedStudent.jurusan2.toUpperCase()],
                ['Rata-rata Rapor', String(selectedStudent.avgScore)],
                ['No. HP', selectedStudent.phone],
                ['Orang Tua', selectedStudent.parentName],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-500">{label}</span>
                  <span className="text-sm font-semibold text-gray-900">{value}</span>
                </div>
              ))}
            </div>

            <h4 className="font-bold text-gray-900 mt-6 mb-3">📎 Berkas & Validasi</h4>
            {Object.entries(selectedStudent.documents).map(([key, status]) => (
              <div key={key} className="flex items-center justify-between py-3 border-b border-gray-50">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-700 uppercase">{key}</span>
                  <DocStatusBadge status={status as DocStatus} />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDocAction(selectedStudent.id, key, 'approved')}
                    className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition"
                    title="Setujui"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <div className="relative group">
                    <button
                      className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                      title="Tolak"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                    <div className="absolute right-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-2 hidden group-hover:block z-10">
                      {rejectReasons.map(reason => (
                        <button
                          key={reason}
                          onClick={() => handleDocAction(selectedStudent.id, key, 'rejected')}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition"
                        >
                          {reason}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Document Preview */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">👁️ Pratinjau Dokumen</h3>
            <div className="space-y-4">
              {Object.entries(selectedStudent.documents).map(([key]) => (
                <div key={key} className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="bg-gray-50 px-4 py-2 flex items-center justify-between border-b border-gray-200">
                    <span className="text-sm font-semibold text-gray-700 uppercase">{key}</span>
                    <Eye className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="bg-gray-100 h-32 flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <FileSearch className="w-8 h-8 mx-auto mb-1 opacity-30" />
                      <span className="text-xs">Dokumen {key.toUpperCase()}.pdf</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama atau NISN..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition text-sm"
          />
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="all">Semua Status</option>
          <option value="submitted">Diajukan</option>
          <option value="verified">Terverifikasi</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left py-3 px-4 font-semibold text-gray-500">ID</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Nama</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">NISN</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Berkas</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => {
                const approvedDocs = Object.values(s.documents).filter(d => d === 'approved').length;
                const totalDocs = Object.values(s.documents).length;
                return (
                  <tr key={s.id} className="border-b border-gray-50 hover:bg-blue-50/50 transition cursor-pointer" onClick={() => setSelectedStudent(s)}>
                    <td className="py-3 px-4 font-mono text-xs text-gray-400">{s.id}</td>
                    <td className="py-3 px-4 font-medium text-gray-900">{s.name}</td>
                    <td className="py-3 px-4 text-gray-500 font-mono text-xs">{s.nisn}</td>
                    <td className="py-3 px-4"><StatusBadge status={s.formStatus} /></td>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-semibold ${approvedDocs === totalDocs ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {approvedDocs}/{totalDocs} ✓
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-blue-600 hover:text-blue-700 font-semibold text-xs flex items-center gap-1">
                        <Eye className="w-4 h-4" /> Review
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PaymentManagement() {
  const { state, dispatch } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const students = state.students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.nisn.includes(searchTerm)
  );

  const handleOverride = (id: string) => {
    dispatch({ type: 'UPDATE_STUDENT', payload: { id, data: { paymentStatus: 'paid' as PaymentStatus } } });
    dispatch({
      type: 'ADD_AUDIT_LOG',
      payload: {
        user: state.currentUser?.name || 'Admin',
        action: 'Override pembayaran manual (tunai)',
        target: `${state.students.find(s => s.id === id)?.name} - ${id}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        device: 'Chrome/Web',
      },
    });
    dispatch({ type: 'ADD_NOTIFICATION', payload: { message: `Pembayaran ${id} berhasil di-override menjadi LUNAS`, type: 'success' } });
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
          <div className="text-2xl font-extrabold text-emerald-700">{state.students.filter(s => s.paymentStatus === 'paid').length}</div>
          <div className="text-sm text-emerald-600">Sudah Lunas</div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <div className="text-2xl font-extrabold text-amber-700">{state.students.filter(s => s.paymentStatus === 'pending').length}</div>
          <div className="text-sm text-amber-600">Menunggu Verifikasi</div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
          <div className="text-2xl font-extrabold text-red-700">{state.students.filter(s => s.paymentStatus === 'unpaid').length}</div>
          <div className="text-sm text-red-600">Belum Bayar</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-4">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama atau NISN..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition text-sm"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Nama</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">ID</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                  <td className="py-3 px-4 font-medium text-gray-900">{s.name}</td>
                  <td className="py-3 px-4 text-gray-500 font-mono text-xs">{s.id}</td>
                  <td className="py-3 px-4"><PayBadge status={s.paymentStatus} /></td>
                  <td className="py-3 px-4">
                    {s.paymentStatus !== 'paid' ? (
                      <button
                        onClick={() => handleOverride(s.id)}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition"
                      >
                        ✓ Override Lunas
                      </button>
                    ) : (
                      <span className="text-xs text-emerald-600 font-semibold">✓ Lunas</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function RankingTab() {
  const { state, dispatch } = useApp();
  const [selectedJurusan, setSelectedJurusan] = useState('rpl');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [testScoreInput, setTestScoreInput] = useState('');

  const jurusan = state.jurusan.find(j => j.id === selectedJurusan);
  const students = state.students
    .filter(s => s.jurusan1 === selectedJurusan && s.formStatus !== 'draft')
    .sort((a, b) => b.totalScore - a.totalScore);

  const handleTestScore = (id: string) => {
    const score = parseFloat(testScoreInput);
    if (!isNaN(score)) {
      const student = state.students.find(s => s.id === id);
      if (student) {
        const totalScore = Math.round((student.avgScore * 0.6 + score * 0.4) * 10) / 10;
        dispatch({ type: 'UPDATE_STUDENT', payload: { id, data: { testScore: score, totalScore } } });
      }
    }
    setEditingId(null);
    setTestScoreInput('');
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-wrap items-center gap-3">
        <label className="text-sm font-semibold text-gray-700">Filter Jurusan:</label>
        <select
          value={selectedJurusan}
          onChange={e => setSelectedJurusan(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        >
          {state.jurusan.map(j => (
            <option key={j.id} value={j.id}>{j.icon} {j.name}</option>
          ))}
        </select>
        <div className="ml-auto text-sm text-gray-500">
          Kuota: <span className="font-bold text-gray-900">{jurusan?.filled}/{jurusan?.quota}</span>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-blue-500 shrink-0" />
        <p className="text-sm text-blue-700">
          <span className="font-semibold">Formula:</span> Total Skor = (Rata-rata Rapor × 60%) + (Nilai Tes × 40%). Ranking otomatis berdasarkan total skor tertinggi.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-center py-3 px-3 font-semibold text-gray-500 w-16">Rank</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Nama</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-500">
                  <span className="flex items-center justify-center gap-1">Rapor (60%) <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-500">Tes (40%)</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-500">Total</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => {
                const isInQuota = jurusan ? i < (jurusan.quota - jurusan.filled + students.length) : false;
                return (
                  <tr key={s.id} className={`border-b border-gray-50 ${i < 3 ? 'bg-amber-50/50' : ''} hover:bg-gray-50 transition`}>
                    <td className="text-center py-3 px-3">
                      {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (
                        <span className="text-gray-400 font-mono">{i + 1}</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-gray-900">{s.name}</div>
                      <div className="text-xs text-gray-400">{s.schoolOrigin}</div>
                    </td>
                    <td className="text-center py-3 px-4 font-semibold text-gray-700">{s.avgScore}</td>
                    <td className="text-center py-3 px-4">
                      {editingId === s.id ? (
                        <div className="flex items-center gap-1 justify-center">
                          <input
                            type="number"
                            value={testScoreInput}
                            onChange={e => setTestScoreInput(e.target.value)}
                            className="w-16 border rounded-lg px-2 py-1 text-center text-sm"
                            min="0" max="100"
                            autoFocus
                          />
                          <button onClick={() => handleTestScore(s.id)} className="text-emerald-600 text-xs font-bold">OK</button>
                        </div>
                      ) : (
                        <button
                          onClick={() => { setEditingId(s.id); setTestScoreInput(String(s.testScore)); }}
                          className="font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                          {s.testScore}
                        </button>
                      )}
                    </td>
                    <td className="text-center py-3 px-4">
                      <span className="font-bold text-lg text-gray-900">{s.totalScore}</span>
                    </td>
                    <td className="text-center py-3 px-4">
                      {isInQuota ? (
                        <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">Lolos</span>
                      ) : (
                        <span className="text-xs font-semibold bg-red-100 text-red-700 px-2.5 py-1 rounded-full">Tidak Lolos</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function BroadcastTab() {
  const { state } = useApp();
  const [target, setTarget] = useState('draft');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const targetCounts: Record<string, number> = {
    draft: state.students.filter(s => s.formStatus === 'draft').length,
    unpaid: state.students.filter(s => s.paymentStatus === 'unpaid').length,
    all: state.students.length,
  };

  const templates = [
    { label: 'Pengingat Formulir', msg: 'Hai {nama}, formulir pendaftaran SPMB Hitech School Anda masih berstatus draft. Segera lengkapi sebelum batas waktu!' },
    { label: 'Pengingat Pembayaran', msg: 'Hai {nama}, pembayaran pendaftaran Anda belum kami terima. Silakan lakukan pembayaran sebelum {tanggal_akhir}.' },
    { label: 'Pengumuman Hasil', msg: 'Hai {nama}, hasil seleksi SPMB Hitech School telah diumumkan! Cek sekarang di dashboard Anda.' },
  ];

  const handleSend = () => {
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-4">📢 Broadcast WhatsApp Massal</h3>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          {[
            { value: 'draft', label: 'Status Draft', count: targetCounts.draft },
            { value: 'unpaid', label: 'Belum Bayar', count: targetCounts.unpaid },
            { value: 'all', label: 'Semua Pendaftar', count: targetCounts.all },
          ].map(t => (
            <button
              key={t.value}
              onClick={() => setTarget(t.value)}
              className={`p-4 rounded-xl border text-left transition ${
                target === t.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl font-bold text-gray-900">{t.count}</div>
              <div className="text-sm text-gray-500">{t.label}</div>
            </button>
          ))}
        </div>

        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-700 mb-2 block">Template Pesan:</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {templates.map(t => (
              <button
                key={t.label}
                onClick={() => setMessage(t.msg)}
                className="text-xs font-semibold bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
              >
                {t.label}
              </button>
            ))}
          </div>
          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            rows={5}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition resize-none"
            placeholder="Tulis pesan broadcast..."
          />
        </div>

        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400">
            <MessageSquare className="w-4 h-4 inline mr-1" />
            Akan dikirim ke <span className="font-bold">{targetCounts[target]}</span> penerima via WhatsApp
          </p>
          <button
            onClick={handleSend}
            disabled={!message || sent}
            className={`px-6 py-3 rounded-xl font-semibold transition flex items-center gap-2 ${
              sent ? 'bg-emerald-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200'
            } disabled:opacity-50`}
          >
            {sent ? (
              <><CheckCircle2 className="w-5 h-5" /> Terkirim!</>
            ) : (
              <><Send className="w-5 h-5" /> Kirim Broadcast</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// Shared Components
function StatusBadge({ status }: { status: FormStatus }) {
  const map: Record<string, { label: string; class: string }> = {
    draft: { label: 'Draft', class: 'bg-gray-100 text-gray-600' },
    submitted: { label: 'Diajukan', class: 'bg-blue-100 text-blue-700' },
    verified: { label: 'Terverifikasi', class: 'bg-indigo-100 text-indigo-700' },
    accepted: { label: 'Diterima', class: 'bg-emerald-100 text-emerald-700' },
    rejected: { label: 'Ditolak', class: 'bg-red-100 text-red-700' },
  };
  const item = map[status];
  return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${item.class}`}>{item.label}</span>;
}

function PayBadge({ status }: { status: PaymentStatus }) {
  const map: Record<string, { label: string; class: string }> = {
    unpaid: { label: 'Belum Bayar', class: 'bg-red-100 text-red-700' },
    pending: { label: 'Pending', class: 'bg-amber-100 text-amber-700' },
    paid: { label: 'Lunas', class: 'bg-emerald-100 text-emerald-700' },
  };
  const item = map[status];
  return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${item.class}`}>{item.label}</span>;
}

function DocStatusBadge({ status }: { status: DocStatus }) {
  const map: Record<string, { label: string; class: string }> = {
    unchecked: { label: 'Belum Cek', class: 'bg-gray-100 text-gray-600' },
    approved: { label: 'Diterima', class: 'bg-emerald-100 text-emerald-700' },
    rejected: { label: 'Ditolak', class: 'bg-red-100 text-red-700' },
  };
  const item = map[status];
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${item.class}`}>{item.label}</span>;
}
