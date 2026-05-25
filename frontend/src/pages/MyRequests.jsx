import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FilterBar from '../components/FilterBar';
import api from '../utils/api';

const statusColor = { Draft: '#6c757d', Submitted: '#007bff', Approved: '#28a745', Rejected: '#dc3545' };
const priorityColor = { Low: '#28a745', Medium: '#f59e0b', High: '#dc3545' };

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [filters, setFilters] = useState({ status: '', priority: '', department: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.department) params.append('department', filters.department);
    api.get(`/requests?${params}`).then(res => setRequests(res.data)).catch(() => {});
  }, [filters]);

  const handleExport = () => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.department) params.append('department', filters.department);
    window.open(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/requests/export?${params}`, '_blank');
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h2 style={styles.heading}>📋 My Requests</h2>
          <button onClick={() => navigate('/new-request')} style={styles.newBtn}>+ New Request</button>
        </div>
        <FilterBar filters={filters} setFilters={setFilters} onExport={handleExport} />

        {requests.length === 0 ? (
          <div style={styles.empty}>
            <p style={{fontSize:48}}>📭</p>
            <p>No requests found. <span style={{color:'#007bff',cursor:'pointer'}} onClick={() => navigate('/new-request')}>Create one now!</span></p>
          </div>
        ) : (
          <div style={styles.grid}>
            {requests.map(req => (
              <div key={req.id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <strong style={styles.itemName}>{req.item_name}</strong>
                  <span style={{...styles.badge, background: statusColor[req.status]+'22', color: statusColor[req.status]}}>
                    {req.status}
                  </span>
                </div>
                <div style={styles.cardBody}>
                  <div style={styles.detail}>📦 <strong>{req.quantity} {req.unit}</strong></div>
                  <div style={styles.detail}>🏢 {req.department}</div>
                  <div style={styles.detail}>📅 {new Date(req.required_date).toLocaleDateString()}</div>
                  <div style={styles.detail}>
                    Priority: <span style={{color: priorityColor[req.priority], fontWeight: 700}}>{req.priority}</span>
                  </div>
                </div>
                {req.justification && (
                  <div style={styles.justification}>💬 {req.justification}</div>
                )}
                {req.remarks && (
                  <div style={styles.remarks}>📝 Manager note: {req.remarks}</div>
                )}
                <div style={styles.cardFooter}>
                  {new Date(req.created_at).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', background: '#f5f6fa' },
  content: { maxWidth: 1100, margin: '0 auto', padding: '32px 24px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  heading: { fontSize: 26, fontWeight: 700, color: '#1a1a2e' },
  newBtn: { padding: '10px 20px', background: '#007bff', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
  empty: { textAlign: 'center', padding: '60px 0', color: '#999', fontSize: 16 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 },
  card: { background: '#fff', borderRadius: 12, padding: 22, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: 0 },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  itemName: { fontSize: 16, color: '#1a1a2e' },
  badge: { padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 },
  cardBody: { display: 'flex', flexDirection: 'column', gap: 8 },
  detail: { fontSize: 14, color: '#555' },
  justification: { marginTop: 14, fontSize: 13, color: '#777', fontStyle: 'italic', borderTop: '1px solid #f0f0f0', paddingTop: 12 },
  remarks: { marginTop: 8, fontSize: 13, color: '#dc3545', fontWeight: 500, background: '#fff5f5', padding: '8px 12px', borderRadius: 6 },
  cardFooter: { marginTop: 12, fontSize: 11, color: '#bbb', borderTop: '1px solid #f5f5f5', paddingTop: 10 },
};

export default MyRequests;
