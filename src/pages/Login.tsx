import { LoginPage } from '../components/LoginPage';

export default function Login() {
  const handleLogin = (email: string) => {
    console.log('Login:', email);
  };

  const handleNavigate = (page: string) => {
    console.log('Navigate to:', page);
  };

  return <LoginPage onLogin={handleLogin} onNavigate={handleNavigate as any} />;
}
