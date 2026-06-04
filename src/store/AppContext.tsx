import { createContext, useContext, useReducer, type ReactNode } from 'react';

// Types
export type UserRole = 'guest' | 'siswa' | 'admin' | 'superadmin';
export type PaymentStatus = 'unpaid' | 'pending' | 'paid';
export type DocStatus = 'unchecked' | 'approved' | 'rejected';
export type FormStatus = 'draft' | 'submitted' | 'verified' | 'accepted' | 'rejected';
export type WaveStatus = 'open' | 'closed' | 'scheduled';

export interface Student {
  id: string;
  name: string;
  nisn: string;
  email: string;
  phone: string;
  parentName: string;
  parentPhone: string;
  schoolOrigin: string;
  avgScore: number;
  testScore: number;
  jurusan1: string;
  jurusan2: string;
  formStatus: FormStatus;
  paymentStatus: PaymentStatus;
  formStep: number;
  documents: {
    kk: DocStatus;
    akta: DocStatus;
    rapor: DocStatus;
    foto: DocStatus;
    sertifikat: DocStatus;
  };
  createdAt: string;
  totalScore: number;
}

export interface Jurusan {
  id: string;
  name: string;
  quota: number;
  filled: number;
  icon: string;
}

export interface Wave {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: WaveStatus;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
  device: string;
}

export interface AppState {
  currentRole: UserRole;
  currentPage: string;
  isLoggedIn: boolean;
  currentUser: { name: string; email: string; role: UserRole } | null;
  students: Student[];
  jurusan: Jurusan[];
  waves: Wave[];
  auditLogs: AuditLog[];
  notifications: { id: string; message: string; type: 'success' | 'warning' | 'error' | 'info'; read: boolean }[];
  formDraft: Partial<Student>;
  currentFormStep: number;
}

const initialJurusan: Jurusan[] = [
  { id: 'rpl', name: 'Rekayasa Perangkat Lunak (RPL)', quota: 72, filled: 58, icon: '💻' },
  { id: 'tkj', name: 'Teknik Komputer & Jaringan (TKJ)', quota: 72, filled: 65, icon: '🌐' },
  { id: 'mm', name: 'Multimedia (MM)', quota: 36, filled: 30, icon: '🎨' },
  { id: 'ak', name: 'Akuntansi (AK)', quota: 36, filled: 20, icon: '📊' },
  { id: 'pm', name: 'Pemasaran (PM)', quota: 36, filled: 15, icon: '📈' },
  { id: 'dpib', name: 'Desain Pemodelan & Informasi Bangunan', quota: 36, filled: 28, icon: '🏗️' },
];

const initialWaves: Wave[] = [
  { id: 'w1', name: 'Gelombang 1', startDate: '2026-01-15', endDate: '2026-03-15', status: 'closed' },
  { id: 'w2', name: 'Gelombang 2', startDate: '2026-03-20', endDate: '2026-05-20', status: 'open' },
  { id: 'w3', name: 'Gelombang 3', startDate: '2026-06-01', endDate: '2026-07-15', status: 'scheduled' },
];

const generateStudents = (): Student[] => {
  const names = [
    'Ahmad Rizki Pratama', 'Siti Nurhaliza', 'Muhammad Farhan', 'Dewi Anggraeni',
    'Budi Santoso', 'Rina Maharani', 'Dimas Prayoga', 'Anisa Fitri',
    'Fahri Ramadhan', 'Putri Ayu Lestari', 'Rendi Firmansyah', 'Nabila Zahra',
    'Eko Prasetyo', 'Maya Sari', 'Agus Setiawan', 'Lina Marlina',
    'Hendra Wijaya', 'Fitriani Dewi', 'Bayu Nugroho', 'Citra Kirana',
    'Doni Saputra', 'Elsa Permata', 'Gilang Ramadhan', 'Hana Safitri',
    'Irfan Hakim', 'Julia Perez', 'Kevin Anggara', 'Lisa Surya',
    'Mawar Indah', 'Nanda Putra', 'Oscar Pratama', 'Puspita Sari'
  ];
  const schools = ['SMP Negeri 1', 'SMP Negeri 5', 'SMP Negeri 12', 'SMP Islam Terpadu', 'SMP Merdeka', 'SMP Bina Bangsa'];
  const jurusanIds = ['rpl', 'tkj', 'mm', 'ak', 'pm', 'dpib'];
  const statuses: FormStatus[] = ['draft', 'submitted', 'verified', 'accepted', 'rejected'];
  const payStatuses: PaymentStatus[] = ['unpaid', 'pending', 'paid'];
  const docStatuses: DocStatus[] = ['unchecked', 'approved', 'rejected'];

  return names.map((name, i) => {
    const avgScore = Math.round((70 + Math.random() * 25) * 10) / 10;
    const testScore = Math.round((60 + Math.random() * 35) * 10) / 10;
    return {
      id: `STD${String(i + 1).padStart(4, '0')}`,
      name,
      nisn: `00${String(1000000 + i * 13)}`,
      email: `${name.toLowerCase().replace(/ /g, '.')}@email.com`,
      phone: `08${String(1200000000 + i * 7654321).slice(0, 10)}`,
      parentName: `Bp/Ibu ${name.split(' ').pop()}`,
      parentPhone: `08${String(9800000000 + i * 1234567).slice(0, 10)}`,
      schoolOrigin: schools[i % schools.length],
      avgScore,
      testScore,
      jurusan1: jurusanIds[i % jurusanIds.length],
      jurusan2: jurusanIds[(i + 2) % jurusanIds.length],
      formStatus: statuses[i % statuses.length],
      paymentStatus: payStatuses[i % payStatuses.length],
      formStep: Math.min(4, Math.floor(Math.random() * 5) + 1),
      documents: {
        kk: docStatuses[i % 3],
        akta: docStatuses[(i + 1) % 3],
        rapor: docStatuses[(i + 2) % 3],
        foto: docStatuses[i % 3],
        sertifikat: docStatuses[(i + 1) % 3],
      },
      createdAt: `2026-${String(Math.floor(Math.random() * 5) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
      totalScore: Math.round((avgScore * 0.6 + testScore * 0.4) * 10) / 10,
    };
  });
};

const initialAuditLogs: AuditLog[] = [
  { id: '1', user: 'Admin Sari', action: 'Mengubah status pembayaran', target: 'Ahmad Rizki - STD0001', timestamp: '2026-04-15 09:30:12', device: 'Chrome/Windows' },
  { id: '2', user: 'Admin Budi', action: 'Verifikasi berkas diterima', target: 'Siti Nurhaliza - STD0002', timestamp: '2026-04-15 10:15:45', device: 'Firefox/MacOS' },
  { id: '3', user: 'Kepala Sekolah', action: 'Membuka gelombang 2', target: 'Gelombang Pendaftaran', timestamp: '2026-03-20 08:00:00', device: 'Safari/iPad' },
  { id: '4', user: 'Admin Sari', action: 'Menolak berkas KK', target: 'Muhammad Farhan - STD0003', timestamp: '2026-04-15 11:20:33', device: 'Chrome/Windows' },
  { id: '5', user: 'Sistem', action: 'Auto-lock jurusan TKJ', target: 'Kuota Penuh', timestamp: '2026-04-14 23:59:59', device: 'System' },
  { id: '6', user: 'Admin Rina', action: 'Input nilai tes', target: 'Batch 15 siswa', timestamp: '2026-04-16 14:30:00', device: 'Chrome/Android' },
  { id: '7', user: 'Kepala Sekolah', action: 'Ekspor data Dapodik', target: 'Data Siswa Diterima', timestamp: '2026-04-17 08:15:00', device: 'Edge/Windows' },
  { id: '8', user: 'Admin Budi', action: 'Broadcast WhatsApp', target: '45 siswa status Draft', timestamp: '2026-04-16 09:00:00', device: 'Chrome/Windows' },
];

const initialState: AppState = {
  currentRole: 'guest',
  currentPage: 'landing',
  isLoggedIn: false,
  currentUser: null,
  students: generateStudents(),
  jurusan: initialJurusan,
  waves: initialWaves,
  auditLogs: initialAuditLogs,
  notifications: [],
  formDraft: {},
  currentFormStep: 1,
};

type Action =
  | { type: 'SET_PAGE'; payload: string }
  | { type: 'LOGIN'; payload: { name: string; email: string; role: UserRole } }
  | { type: 'LOGOUT' }
  | { type: 'SET_ROLE'; payload: UserRole }
  | { type: 'UPDATE_FORM_STEP'; payload: number }
  | { type: 'UPDATE_FORM_DRAFT'; payload: Partial<Student> }
  | { type: 'UPDATE_STUDENT'; payload: { id: string; data: Partial<Student> } }
  | { type: 'UPDATE_JURUSAN'; payload: Jurusan[] }
  | { type: 'UPDATE_WAVE'; payload: { id: string; data: Partial<Wave> } }
  | { type: 'ADD_NOTIFICATION'; payload: { message: string; type: 'success' | 'warning' | 'error' | 'info' } }
  | { type: 'DISMISS_NOTIFICATION'; payload: string }
  | { type: 'ADD_AUDIT_LOG'; payload: Omit<AuditLog, 'id'> };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'LOGIN':
      return {
        ...state,
        isLoggedIn: true,
        currentUser: action.payload,
        currentRole: action.payload.role,
      };
    case 'LOGOUT':
      return { ...state, isLoggedIn: false, currentUser: null, currentRole: 'guest', currentPage: 'landing' };
    case 'SET_ROLE':
      return { ...state, currentRole: action.payload };
    case 'UPDATE_FORM_STEP':
      return { ...state, currentFormStep: action.payload };
    case 'UPDATE_FORM_DRAFT':
      return { ...state, formDraft: { ...state.formDraft, ...action.payload } };
    case 'UPDATE_STUDENT':
      return {
        ...state,
        students: state.students.map(s =>
          s.id === action.payload.id ? { ...s, ...action.payload.data } : s
        ),
      };
    case 'UPDATE_JURUSAN':
      return { ...state, jurusan: action.payload };
    case 'UPDATE_WAVE':
      return {
        ...state,
        waves: state.waves.map(w =>
          w.id === action.payload.id ? { ...w, ...action.payload.data } : w
        ),
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [
          ...state.notifications,
          { id: Date.now().toString(), ...action.payload, read: false },
        ],
      };
    case 'DISMISS_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };
    case 'ADD_AUDIT_LOG':
      return {
        ...state,
        auditLogs: [{ ...action.payload, id: Date.now().toString() }, ...state.auditLogs],
      };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be within AppProvider');
  return ctx;
}
