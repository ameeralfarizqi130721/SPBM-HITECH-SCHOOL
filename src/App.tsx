import { AppProvider, useApp } from './store/AppContext';
import Landing from './components/Landing';
import { LoginPage, RegisterPage } from './components/Auth';
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './components/AdminDashboard';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';

function AppRouter() {
  const { state, dispatch } = useApp();

  const notifIcon = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  const notifBg = {
    success: 'bg-emerald-50 border-emerald-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-amber-50 border-amber-200',
    info: 'bg-blue-50 border-blue-200',
  };

  return (
    <>
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-[100] space-y-2 max-w-sm w-full">
        {state.notifications.map(n => (
          <div
            key={n.id}
            className={`${notifBg[n.type]} border rounded-xl p-4 shadow-lg animate-slideRight flex items-start gap-3`}
          >
            {notifIcon[n.type]}
            <p className="text-sm text-gray-700 flex-1">{n.message}</p>
            <button
              onClick={() => dispatch({ type: 'DISMISS_NOTIFICATION', payload: n.id })}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Pages */}
      {state.currentPage === 'landing' && <Landing />}
      {state.currentPage === 'login' && <LoginPage />}
      {state.currentPage === 'register' && <RegisterPage />}
      {state.currentPage === 'student-dashboard' && <StudentDashboard />}
      {state.currentPage === 'admin-dashboard' && <AdminDashboard />}
      {state.currentPage === 'superadmin-dashboard' && <SuperAdminDashboard />}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
