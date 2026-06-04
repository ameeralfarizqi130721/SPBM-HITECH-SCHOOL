import { useState } from 'react';
import { useApp } from '../store/AppContext';
import type { UserRole } from '../store/AppContext';
import { GraduationCap, Mail, Lock, User, Phone, Eye, EyeOff, ArrowLeft, CheckCircle2, Shield } from 'lucide-react';

export function LoginPage() {
  const { dispatch } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginType, setLoginType] = useState<UserRole>('siswa');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      setError('Email dan password harus diisi');
      return;
    }
    setLoading(true);
    setError('');
    setTimeout(() => {
      const roleMap: Record<string, { name: string; role: UserRole }> = {
        siswa: { name: 'Ahmad Rizki Pratama', role: 'siswa' },
        admin: { name: 'Admin SPMB', role: 'admin' },
        superadmin: { name: 'Kepala Sekolah', role: 'superadmin' },
      };
      const user = roleMap[loginType];
      dispatch({ type: 'LOGIN', payload: { ...user, email } });
      dispatch({ type: 'SET_PAGE', payload: loginType === 'siswa' ? 'student-dashboard' : loginType === 'admin' ? 'admin-dashboard' : 'superadmin-dashboard' });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50/30 to-white flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="font-bold text-white text-xl">SPMB</span>
              <span className="text-blue-200 text-xl ml-1">Hitech</span>
            </div>
          </div>
          <h2 className="text-4xl font-extrabold text-white mb-4">Selamat Datang Kembali!</h2>
          <p className="text-blue-200 text-lg max-w-md">Masuk ke akun Anda untuk melanjutkan proses pendaftaran atau mengelola data SPMB.</p>
        </div>
        <div className="relative z-10 space-y-4">
          {[
            'Proses pendaftaran 100% online',
            'Status pendaftaran real-time',
            'Notifikasi otomatis via WhatsApp'
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-3 text-white/90">
              <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <button
            onClick={() => dispatch({ type: 'SET_PAGE', payload: 'landing' })}
            className="flex items-center gap-2 text-gray-500 hover:text-blue-600 text-sm mb-8 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
          </button>

          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Masuk</h1>
          <p className="text-gray-500 mb-8">Masukkan kredensial akun Anda</p>

          {/* Role Tabs */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            {[
              { role: 'siswa' as UserRole, label: 'Siswa', icon: <User className="w-4 h-4" /> },
              { role: 'admin' as UserRole, label: 'Admin', icon: <Shield className="w-4 h-4" /> },
              { role: 'superadmin' as UserRole, label: 'Kepsek', icon: <GraduationCap className="w-4 h-4" /> },
            ].map(tab => (
              <button
                key={tab.role}
                onClick={() => setLoginType(tab.role)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  loginType === tab.role ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3 mb-4">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                />
                <button
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600" /> Ingat saya
              </label>
              <button className="text-blue-600 font-semibold hover:text-blue-700">Lupa Password?</button>
            </div>
            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3.5 rounded-xl hover:shadow-lg hover:shadow-blue-200 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : 'Masuk'}
            </button>
          </div>

          <div className="mt-6">
            <div className="relative flex items-center justify-center my-6">
              <div className="border-t border-gray-200 w-full" />
              <span className="bg-white px-4 text-sm text-gray-400 absolute">atau</span>
            </div>
            <button className="w-full border border-gray-200 py-3 rounded-xl flex items-center justify-center gap-3 text-gray-700 font-medium hover:bg-gray-50 transition">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Masuk dengan Google
            </button>
          </div>

          <p className="text-center mt-8 text-sm text-gray-500">
            Belum punya akun?{' '}
            <button onClick={() => dispatch({ type: 'SET_PAGE', payload: 'register' })} className="text-blue-600 font-semibold hover:text-blue-700">
              Daftar Sekarang
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { dispatch } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agree, setAgree] = useState(false);

  const handleRegister = () => {
    if (!name || !email || !phone || !password) return;
    setLoading(true);
    setTimeout(() => {
      dispatch({ type: 'LOGIN', payload: { name, email, role: 'siswa' } });
      dispatch({ type: 'SET_PAGE', payload: 'student-dashboard' });
      dispatch({ type: 'ADD_NOTIFICATION', payload: { message: 'Akun berhasil dibuat! Silakan lengkapi formulir pendaftaran.', type: 'success' } });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50/30 to-white flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 to-blue-700 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="font-bold text-white text-xl">SPMB</span>
              <span className="text-blue-200 text-xl ml-1">Hitech</span>
            </div>
          </div>
          <h2 className="text-4xl font-extrabold text-white mb-4">Mulai Perjalananmu!</h2>
          <p className="text-blue-200 text-lg max-w-md">Buat akun untuk memulai proses pendaftaran siswa baru di Hitech School.</p>
        </div>
        <div className="relative z-10">
          <h3 className="font-bold text-white mb-4">Langkah Pendaftaran:</h3>
          <div className="space-y-3">
            {['Buat Akun', 'Isi Formulir Multi-Step', 'Unggah Dokumen', 'Bayar & Selesai'].map((step, i) => (
              <div key={i} className="flex items-center gap-3 text-white/90">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold backdrop-blur-sm">{i + 1}</div>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <button
            onClick={() => dispatch({ type: 'SET_PAGE', payload: 'landing' })}
            className="flex items-center gap-2 text-gray-500 hover:text-blue-600 text-sm mb-8 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
          </button>

          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Buat Akun</h1>
          <p className="text-gray-500 mb-8">Daftarkan diri Anda untuk memulai proses SPMB</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nama Lengkap</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Nama lengkap sesuai akta" className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@email.com" className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nomor WhatsApp</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="08xxxxxxxxxx" className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Min. 8 karakter" className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
                <button onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <label className="flex items-start gap-3 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} className="mt-0.5 rounded border-gray-300 text-blue-600" />
              <span>Saya menyetujui <span className="text-blue-600 font-semibold">Syarat & Ketentuan</span> serta <span className="text-blue-600 font-semibold">Kebijakan Privasi</span></span>
            </label>
            <button
              onClick={handleRegister}
              disabled={loading || !agree}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3.5 rounded-xl hover:shadow-lg hover:shadow-blue-200 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Daftar Sekarang'}
            </button>
          </div>

          <div className="mt-6">
            <div className="relative flex items-center justify-center my-6">
              <div className="border-t border-gray-200 w-full" />
              <span className="bg-white px-4 text-sm text-gray-400 absolute">atau</span>
            </div>
            <button className="w-full border border-gray-200 py-3 rounded-xl flex items-center justify-center gap-3 text-gray-700 font-medium hover:bg-gray-50 transition">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Daftar dengan Google
            </button>
          </div>

          <p className="text-center mt-8 text-sm text-gray-500">
            Sudah punya akun?{' '}
            <button onClick={() => dispatch({ type: 'SET_PAGE', payload: 'login' })} className="text-blue-600 font-semibold hover:text-blue-700">
              Masuk
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
