import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>🛒 PurchaseReq</div>
      <div style={styles.links}>
        {[
          { to: '/dashboard', label: 'Dashboard' },
          { to: '/new-request', label: '+ New Request' },
          { to: '/my-requests', label: 'My Requests' },
          ...(user?.role === 'manager' ? [{ to: '/approvals', label: 'Approvals' }] : []),
        ].map(({ to, label }) => (
          <Link key={to} to={to} style={{ ...styles.link, ...(isActive(to) ? styles.activeLink : {}) }}>
            {label}
          </Link>
        ))}
      </div>
      <div style={styles.user}>
        {user?.avatar && <img src={user.avatar} width={32} style={styles.avatar} alt="avatar" />}
        <span style={styles.name}>{user?.name}</span>
        {user?.role === 'manager' && <span style={styles.roleBadge}>Manager</span>}
        <button onClick={handleLogout} style={styles.logout}>Logout</button>
      </div>
    </nav>
  );
};

const styles = {
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', height: 64, background: '#1a1a2e', color: '#fff', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 8px rgba(0,0,0,0.3)' },
  brand: { fontSize: 20, fontWeight: 700, color: '#fff' },
  links: { display: 'flex', gap: 8 },
  link: { color: '#aaa', textDecoration: 'none', fontSize: 14, fontWeight: 500, padding: '6px 12px', borderRadius: 6, transition: 'all 0.2s' },
  activeLink: { color: '#fff', background: 'rgba(255,255,255,0.1)' },
  user: { display: 'flex', alignItems: 'center', gap: 10 },
  avatar: { borderRadius: '50%', border: '2px solid #444' },
  name: { fontSize: 14, color: '#ddd' },
  roleBadge: { background: '#007bff', color: '#fff', fontSize: 11, padding: '2px 8px', borderRadius: 12, fontWeight: 600 },
  logout: { background: 'transparent', border: '1px solid #555', color: '#aaa', padding: '6px 14px', borderRadius: 6, cursor: 'pointer', fontSize: 13 },
};

export default Navbar;
