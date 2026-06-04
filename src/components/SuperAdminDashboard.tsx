import { useState } from 'react';
import { useApp } from '../store/AppContext';
import type { WaveStatus } from '../store/AppContext';
import {
  GraduationCap, BarChart3, Settings, FileSpreadsheet, Shield, LogOut,
  Menu, X, Bell, TrendingUp, Users, CreditCard, CheckCircle2,
  Lock, Unlock, Calendar, Download, Eye, Clock
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Area, AreaChart
} from 'recharts';

type Tab = 'analytics' | 'quota' | 'export' | 'audit' | 'security';

export default function SuperAdminDashboard() {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('analytics');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const tabs = [
    { id: 'analytics' as Tab, label: 'Analitik', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'quota' as Tab, label: 'Kuota & Gelombang', icon: <Settings className="w-5 h-5" /> },
    { id: 'export' as Tab, label: 'Ekspor Data', icon: <FileSpreadsheet className="w-5 h-5" /> },
    { id: 'audit' as Tab, label: 'Audit Log', icon: <Eye className="w-5 h-5" /> },
    { id: 'security' as Tab, label: 'RBAC & Keamanan', icon: <Shield className="w-5 h-5" /> },
  ];

  const Sidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-gray-900 to-gray-950 text-white flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-bold">SPMB</div>
              <div className="text-xs text-amber-400">Super Admin</div>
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
              activeTab === tab.id ? 'bg-amber-500/20 text-amber-400' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 p-3 bg-gray-800 rounded-xl mb-3">
          <div className="w-9 h-9 bg-amber-500 rounded-full flex items-center justify-center text-sm font-bold text-white">K</div>
          <div>
            <div className="text-sm font-semibold">{state.currentUser?.name}</div>
            <div className="text-xs text-amber-400">Kepala Sekolah</div>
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
            <div>
              <h1 className="text-lg font-bold text-gray-900">{tabs.find(t => t.id === activeTab)?.label}</h1>
              <p className="text-xs text-gray-400">Dashboard Eksekutif — Kepala Sekolah</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-gray-400" />
          </div>
        </header>

        <main className="p-6">
          {activeTab === 'analytics' && <AnalyticsTab />}
          {activeTab === 'quota' && <QuotaTab />}
          {activeTab === 'export' && <ExportTab />}
          {activeTab === 'audit' && <AuditLogTab />}
          {activeTab === 'security' && <SecurityTab />}
        </main>
      </div>
    </div>
  );
}

function AnalyticsTab() {
  const { state } = useApp();
  const total = state.students.length;
  const paid = state.students.filter(s => s.paymentStatus === 'paid').length;
  const accepted = state.students.filter(s => s.formStatus === 'accepted').length;
  const submitted = state.students.filter(s => s.formStatus !== 'draft').length;

  const conversionRate = total > 0 ? Math.round((paid / total) * 100) : 0;

  // Daily trend data (mocked)
  const dailyTrend = [
    { day: 'Sen', pendaftar: 12, bayar: 8 },
    { day: 'Sel', pendaftar: 18, bayar: 14 },
    { day: 'Rab', pendaftar: 15, bayar: 10 },
    { day: 'Kam', pendaftar: 22, bayar: 16 },
    { day: 'Jum', pendaftar: 28, bayar: 20 },
    { day: 'Sab', pendaftar: 8, bayar: 5 },
    { day: 'Min', pendaftar: 4, bayar: 2 },
  ];

  const weeklyTrend = [
    { week: 'Minggu 1', pendaftar: 45 },
    { week: 'Minggu 2', pendaftar: 68 },
    { week: 'Minggu 3', pendaftar: 92 },
    { week: 'Minggu 4', pendaftar: 78 },
    { week: 'Minggu 5', pendaftar: 105 },
    { week: 'Minggu 6', pendaftar: 85 },
  ];

  const jurusanData = state.jurusan.map(j => ({
    name: j.name.split('(')[0].trim(),
    value: j.filled,
    quota: j.quota,
  }));

  const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

  const funnelData = [
    { name: 'Buat Akun', value: total },
    { name: 'Isi Formulir', value: submitted },
    { name: 'Bayar', value: paid },
    { name: 'Diterima', value: accepted },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Pendaftar', value: total, icon: <Users className="w-6 h-6" />, change: '+12%', iconClass: 'bg-blue-50 text-blue-600' },
          { label: 'Formulir Lengkap', value: submitted, icon: <CheckCircle2 className="w-6 h-6" />, change: '+8%', iconClass: 'bg-indigo-50 text-indigo-600' },
          { label: 'Pembayaran Lunas', value: paid, icon: <CreditCard className="w-6 h-6" />, change: '+15%', iconClass: 'bg-emerald-50 text-emerald-600' },
          { label: 'Konversi', value: `${conversionRate}%`, icon: <TrendingUp className="w-6 h-6" />, change: '+3%', iconClass: 'bg-amber-50 text-amber-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.iconClass}`}>
                {s.icon}
              </div>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{s.change}</span>
            </div>
            <div className="text-3xl font-extrabold text-gray-900">{s.value}</div>
            <div className="text-sm text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Daily Trend */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-4">📈 Tren Pendaftar Harian</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={dailyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="pendaftar" stroke="#3b82f6" fill="#dbeafe" strokeWidth={2} name="Pendaftar" />
              <Area type="monotone" dataKey="bayar" stroke="#10b981" fill="#d1fae5" strokeWidth={2} name="Bayar" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Jurusan Distribution Pie */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-4">🎯 Sebaran Jurusan Terfavorit</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={jurusanData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={({ name, percent }: { name?: string; percent?: number }) => `${(name || '').slice(0, 8)}.. ${((percent || 0) * 100).toFixed(0)}%`}
              >
                {jurusanData.map((_, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly Trend */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-4">📊 Tren Mingguan</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="pendaftar" fill="#6366f1" radius={[6, 6, 0, 0]} name="Pendaftar" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-4">🔄 Funnel Konversi</h3>
          <div className="space-y-4">
            {funnelData.map((item, i) => {
              const pct = total > 0 ? Math.round((item.value / total) * 100) : 0;
              return (
                <div key={item.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{item.name}</span>
                    <span className="text-gray-500">{item.value} ({pct}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-4">
                    <div
                      className="h-4 rounded-full transition-all duration-1000"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(90deg, ${COLORS[i]}, ${COLORS[(i + 1) % COLORS.length]})`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function QuotaTab() {
  const { state, dispatch } = useApp();

  const handleWaveStatus = (id: string, status: WaveStatus) => {
    dispatch({ type: 'UPDATE_WAVE', payload: { id, data: { status } } });
    dispatch({
      type: 'ADD_AUDIT_LOG',
      payload: {
        user: state.currentUser?.name || 'Kepsek',
        action: `Mengubah status gelombang menjadi ${status}`,
        target: state.waves.find(w => w.id === id)?.name || id,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        device: 'Chrome/Web',
      },
    });
  };

  const handleQuota = (id: string, newQuota: number) => {
    const updated = state.jurusan.map(j => j.id === id ? { ...j, quota: newQuota } : j);
    dispatch({ type: 'UPDATE_JURUSAN', payload: updated });
  };

  return (
    <div className="space-y-6">
      {/* Gelombang */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-6">🌊 Manajemen Gelombang Pendaftaran</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {state.waves.map(w => (
            <div key={w.id} className={`rounded-2xl p-5 border-2 transition ${
              w.status === 'open' ? 'border-emerald-400 bg-emerald-50' :
              w.status === 'closed' ? 'border-gray-300 bg-gray-50' :
              'border-blue-400 bg-blue-50'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-gray-900">{w.name}</h4>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  w.status === 'open' ? 'bg-emerald-200 text-emerald-800' :
                  w.status === 'closed' ? 'bg-gray-200 text-gray-600' :
                  'bg-blue-200 text-blue-800'
                }`}>
                  {w.status === 'open' ? '🟢 Dibuka' : w.status === 'closed' ? '🔴 Ditutup' : '🔵 Terjadwal'}
                </span>
              </div>
              <div className="text-sm text-gray-500 mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {w.startDate} → {w.endDate}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleWaveStatus(w.id, 'open')}
                  disabled={w.status === 'open'}
                  className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition disabled:opacity-30"
                >
                  <Unlock className="w-3 h-3" /> Buka
                </button>
                <button
                  onClick={() => handleWaveStatus(w.id, 'closed')}
                  disabled={w.status === 'closed'}
                  className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition disabled:opacity-30"
                >
                  <Lock className="w-3 h-3" /> Tutup
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kuota Jurusan */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-6">🎓 Pengaturan Kuota per Jurusan</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {state.jurusan.map(j => {
            const pct = Math.round((j.filled / j.quota) * 100);
            const isFull = j.filled >= j.quota;
            return (
              <div key={j.id} className={`rounded-2xl border p-5 ${isFull ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{j.icon}</span>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{j.name}</h4>
                    <p className="text-xs text-gray-400">{j.filled} terisi dari {j.quota}</p>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5 mb-3">
                  <div
                    className={`h-2.5 rounded-full ${pct >= 100 ? 'bg-red-500' : pct > 80 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${Math.min(100, pct)}%` }}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-xs text-gray-500">Kuota:</label>
                  <input
                    type="number"
                    value={j.quota}
                    onChange={e => handleQuota(j.id, parseInt(e.target.value) || 0)}
                    className="w-20 border border-gray-200 rounded-lg px-2 py-1 text-sm text-center focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  {isFull && (
                    <span className="text-xs font-semibold text-red-600 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Terkunci
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ExportTab() {
  const { state } = useApp();
  const accepted = state.students.filter(s => s.formStatus === 'accepted');
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      setExported(true);
      setTimeout(() => setExported(false), 3000);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-2">📤 Ekspor Data Siswa Baru</h3>
        <p className="text-sm text-gray-500 mb-6">Ekspor data siswa yang diterima ke format Excel (.xlsx) dengan struktur kolom yang siap diimpor ke Dapodik Kemendikbud.</p>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
            <div className="text-2xl font-extrabold text-blue-700">{state.students.length}</div>
            <div className="text-sm text-blue-600">Total Pendaftar</div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
            <div className="text-2xl font-extrabold text-emerald-700">{accepted.length}</div>
            <div className="text-sm text-emerald-600">Diterima</div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
            <div className="text-2xl font-extrabold text-amber-700">{state.jurusan.length}</div>
            <div className="text-sm text-amber-600">Jurusan Aktif</div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <h4 className="font-semibold text-gray-700 text-sm mb-3">Kolom Data yang Diekspor (Kompatibel Dapodik):</h4>
          <div className="flex flex-wrap gap-2">
            {['NISN', 'Nama Lengkap', 'Tempat Lahir', 'Tanggal Lahir', 'Jenis Kelamin', 'Agama',
              'Alamat', 'Nama Orang Tua', 'Pekerjaan Ortu', 'Asal Sekolah', 'Jurusan',
              'Nilai Rata-Rata', 'Nilai Tes', 'Status Penerimaan'
            ].map(col => (
              <span key={col} className="bg-white border border-gray-200 px-3 py-1 rounded-lg text-xs font-medium text-gray-600">{col}</span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleExport}
            disabled={exporting || exported}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition ${
              exported ? 'bg-emerald-500 text-white' :
              'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200'
            } disabled:opacity-70`}
          >
            {exporting ? (
              <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Mengekspor...</>
            ) : exported ? (
              <><CheckCircle2 className="w-5 h-5" /> Berhasil Diekspor!</>
            ) : (
              <><Download className="w-5 h-5" /> Ekspor ke Excel (.xlsx)</>
            )}
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition">
            <FileSpreadsheet className="w-5 h-5" /> Ekspor CSV
          </button>
        </div>
      </div>

      {/* Preview Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">📋 Preview Data Diterima ({accepted.length} siswa)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left py-3 px-4 font-semibold text-gray-500">NISN</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Nama</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Asal Sekolah</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Jurusan</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Total Skor</th>
              </tr>
            </thead>
            <tbody>
              {accepted.slice(0, 10).map(s => (
                <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-4 font-mono text-xs">{s.nisn}</td>
                  <td className="py-3 px-4 font-medium text-gray-900">{s.name}</td>
                  <td className="py-3 px-4 text-gray-500">{s.schoolOrigin}</td>
                  <td className="py-3 px-4 text-gray-600">{s.jurusan1.toUpperCase()}</td>
                  <td className="py-3 px-4 font-bold text-gray-900">{s.totalScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AuditLogTab() {
  const { state } = useApp();

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
        <Eye className="w-5 h-5 text-amber-600 shrink-0" />
        <p className="text-sm text-amber-700">
          <span className="font-semibold">Audit Log:</span> Semua aktivitas admin dicatat untuk transparansi dan mencegah kecurangan internal.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Waktu</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">User</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Aktivitas</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Target</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-500">Device</th>
              </tr>
            </thead>
            <tbody>
              {state.auditLogs.map(log => (
                <tr key={log.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-4 text-xs text-gray-500 font-mono whitespace-nowrap">
                    <Clock className="w-3 h-3 inline mr-1" />{log.timestamp}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-semibold text-gray-900 text-xs bg-gray-100 px-2 py-1 rounded-lg">{log.user}</span>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{log.action}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{log.target}</td>
                  <td className="py-3 px-4 text-xs text-gray-400">{log.device}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SecurityTab() {
  const roles = [
    {
      name: 'Admin Keuangan',
      borderClass: 'border-emerald-200',
      iconClass: 'bg-emerald-100 text-emerald-600',
      permissions: [
        { module: 'Pembayaran', access: 'Baca & Tulis', allowed: true },
        { module: 'Verifikasi Berkas', access: 'Tidak Ada', allowed: false },
        { module: 'Nilai & Seleksi', access: 'Tidak Ada', allowed: false },
        { module: 'Broadcast', access: 'Tidak Ada', allowed: false },
        { module: 'Ekspor Data', access: 'Tidak Ada', allowed: false },
      ],
    },
    {
      name: 'Admin Berkas',
      borderClass: 'border-blue-200',
      iconClass: 'bg-blue-100 text-blue-600',
      permissions: [
        { module: 'Pembayaran', access: 'Baca Saja', allowed: true },
        { module: 'Verifikasi Berkas', access: 'Baca & Tulis', allowed: true },
        { module: 'Nilai & Seleksi', access: 'Tidak Ada', allowed: false },
        { module: 'Broadcast', access: 'Baca & Tulis', allowed: true },
        { module: 'Ekspor Data', access: 'Tidak Ada', allowed: false },
      ],
    },
    {
      name: 'Admin Akademik',
      borderClass: 'border-indigo-200',
      iconClass: 'bg-indigo-100 text-indigo-600',
      permissions: [
        { module: 'Pembayaran', access: 'Tidak Ada', allowed: false },
        { module: 'Verifikasi Berkas', access: 'Baca Saja', allowed: true },
        { module: 'Nilai & Seleksi', access: 'Baca & Tulis', allowed: true },
        { module: 'Broadcast', access: 'Baca & Tulis', allowed: true },
        { module: 'Ekspor Data', access: 'Baca Saja', allowed: true },
      ],
    },
    {
      name: 'Kepala Sekolah',
      borderClass: 'border-amber-200',
      iconClass: 'bg-amber-100 text-amber-600',
      permissions: [
        { module: 'Pembayaran', access: 'Baca & Tulis', allowed: true },
        { module: 'Verifikasi Berkas', access: 'Baca & Tulis', allowed: true },
        { module: 'Nilai & Seleksi', access: 'Baca & Tulis', allowed: true },
        { module: 'Broadcast', access: 'Baca & Tulis', allowed: true },
        { module: 'Ekspor Data', access: 'Baca & Tulis', allowed: true },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-2">🔐 Role-Based Access Control (RBAC)</h3>
        <p className="text-sm text-gray-500 mb-6">Pembagian hak akses ketat untuk setiap role admin. Perubahan hanya dapat dilakukan oleh Kepala Sekolah.</p>

        <div className="grid sm:grid-cols-2 gap-6">
          {roles.map(role => (
            <div key={role.name} className={`rounded-2xl border-2 ${role.borderClass} p-5`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${role.iconClass}`}>
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-gray-900">{role.name}</h4>
              </div>
              <div className="space-y-2">
                {role.permissions.map(p => (
                  <div key={p.module} className="flex items-center justify-between py-1.5">
                    <span className="text-sm text-gray-600">{p.module}</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      p.access === 'Baca & Tulis' ? 'bg-emerald-100 text-emerald-700' :
                      p.access === 'Baca Saja' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {p.access}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
