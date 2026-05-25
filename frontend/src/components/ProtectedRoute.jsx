import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, managerOnly = false }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <Navigate to="/" />;
  if (managerOnly && user.role !== 'manager') return <Navigate to="/dashboard" />;
  return children;
};

export default ProtectedRoute;
