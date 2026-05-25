import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (user) navigate('/dashboard');
    if (searchParams.get('error') === 'unauthorized') {
      toast.error('Only @k95foods.com emails are allowed!');
    }
  }, [user]);

  const handleLogin = () => {
    window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/google`;
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>🛒</div>
        <h1 style={styles.title}>Purchase Request</h1>
        <h2 style={styles.company}>K95 Foods Pvt. Ltd.</h2>
        <p style={styles.subtitle}>Toyo Kombucha — Internal Portal</p>
        <div style={styles.divider} />
        <p style={styles.desc}>Sign in with your company Google account to manage purchase requests.</p>
        <button onClick={handleLogin} style={styles.button}>
          <svg width="20" height="20" viewBox="0 0 24 24" style={{ marginRight: 10 }}>
            <path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#fff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#fff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#fff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Sign in with Google
        </button>
        <p style={styles.note}>⚠️ Only @k95foods.com emails are permitted</p>
      </div>
    </div>
  );
};

const styles = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' },
  card: { background: '#fff', borderRadius: 20, padding: '52px 44px', textAlign: 'center', boxShadow: '0 24px 80px rgba(0,0,0,0.4)', maxWidth: 440, width: '90%' },
  logo: { fontSize: 52, marginBottom: 12 },
  title: { fontSize: 26, fontWeight: 800, color: '#1a1a2e', margin: '0 0 6px' },
  company: { fontSize: 16, fontWeight: 600, color: '#007bff', margin: '0 0 4px' },
  subtitle: { fontSize: 13, color: '#999', margin: 0 },
  divider: { height: 1, background: '#f0f0f0', margin: '24px 0' },
  desc: { color: '#666', fontSize: 14, marginBottom: 28, lineHeight: 1.6 },
  button: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '14px 24px', background: 'linear-gradient(135deg, #4285f4, #1a73e8)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 16, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 16px rgba(66,133,244,0.4)' },
  note: { marginTop: 20, fontSize: 12, color: '#bbb' },
};

export default Login;
