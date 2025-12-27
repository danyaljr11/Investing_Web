import { AdminDashboard } from './components/admin/AdminDashboard';

export default function AdminApp() {
  const handleLogout = () => {
    alert('Admin logout successful! In the full app, you would be redirected to the Landing Page.');
  };

  return <AdminDashboard onLogout={handleLogout} />;
}
