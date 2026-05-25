import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import FilterBar from '../components/FilterBar';
import api from '../utils/api';
import toast from 'react-hot-toast';

const priorityColor = { Low: '#28a745', Medium: '#f59e0b', High: '#dc3545' };
const statusColor = { Draft: '#6c757d', Submitted: '#007bff', Approved: '#28a745', Rejected: '#dc3545' };

const ApprovalPanel = () => {
  const [requests, setRequests] = useState([]);
  const [filters, setFilters] = useState({ status: 'Submitted', priority: '', department: '' });
  const [remarks, setRemarks] = useState({});
  const [loading, setLoading] = useState({});

  const fetchRequests = () => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.department) params.append('department', filters.department);
    api.get(`/requests?${params}`).then(res => setRequests(res.data)).catch(() => {});
  };

  useEffect(() => { fetchRequests(); }, [filters]);

  const handleAction = async (id, status) => {
    setLoading(p => ({ ...p, [id]: status }));
    try {
      await api.patch(`/requests/${id}/status`, { status, remarks: remarks[id] || '' });
      toast.success(`Request ${status === 'Approved' ? '✅ Approved' : '❌ Rejected'}!`);
      fetchRequests();
    } catch {
      toast.error('Action failed!');
    } finally {
      setLoading(p => ({ ...p, [id]: null }));
    }
  };

  const handleExport = () => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    window.open(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/requests/export?${params}`, '_blank');
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.content}>
        <h2 style={styles.heading}>✅ Approval Panel</h2>
        <p style={styles.sub}>Review and action submitted purchase requests</p>
        <FilterBar filters={filters} setFilters={setFilters} onExport={handleExport} />

        {requests.length === 0 ? (
          <div style={styles.empty}>
            <p style={{fontSize:48}}>🎉</p>
            <p>No requests to review!</p>
          </div>
        ) : (
          requests.map(req => (
            <div key={req.id} style={styles.card}>
              <div style={styles.cardTop}>
                <div style={styles.cardLeft}>
                  <div style={styles.itemRow}>
                    <strong style={styles.itemName}>{req.item_name}</strong>
                    <span style={{...styles.badge, background: statusColor[req.status]+'22', color: statusColor[req.status]}}>
                      {req.status}
                    </span>
                    <span style={{...styles.badge, background: priorityColor[req.priority]+'22', color: priorityColor[req.priority]}}>
                      {req.priority} Priority
                    </span>
                  </div>
                  <div style={styles.meta}>
                    <span>📦 {req.quantity} {req.unit}</span>
                    <span>🏢 {req.department}</span>
                    <span>👤 {req.creator_name}</span>
                    <span>📅 Required: {new Date(req.required_date).toLocaleDateString()}</span>
                  </div>
                  <div style={styles.justification}>💬 {req.justification}</div>
                </div>
              </div>

              {req.status === 'Submitted' && (
                <div style={styles.actions}>
                  <input style={styles.remarksInput}
                    placeholder="Add remarks (optional)..."
                    value={remarks[req.id] || ''}
                    onChange={e => setRemarks(p => ({ ...p, [req.id]: e.target.value }))} />
                  <button
                    onClick={() => handleAction(req.id, 'Approved')}
                    style={styles.approveBtn}
                    disabled={!!loading[req.id]}>
                    {loading[req.id] === 'Approved' ? '...' : '✅ Approve'}
                  </button>
                  <button
                    onClick={() => handleAction(req.id, 'Rejected')}
                    style={styles.rejectBtn}
                    disabled={!!loading[req.id]}>
                    {loading[req.id] === 'Rejected' ? '...' : '❌ Reject'}
                  </button>
                </div>
              )}

              {req.status !== 'Submitted' && req.remarks && (
                <div style={{...styles.remarkDisplay, color: req.status === 'Approved' ? '#28a745' : '#dc3545'}}>
                  📝 Remark: {req.remarks}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', background: '#f5f6fa' },
  content: { maxWidth: 940, margin: '0 auto', padding: '32px 24px' },
  heading: { fontSize: 26, fontWeight: 700, color: '#1a1a2e' },
  sub: { color: '#888', fontSize: 14, marginTop: 6, marginBottom: 24 },
  empty: { textAlign: 'center', padding: '60px 0', color: '#999', fontSize: 16 },
  card: { background: '#fff', borderRadius: 12, padding: 24, marginBottom: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  cardTop: { marginBottom: 16 },
  cardLeft: { display: 'flex', flexDirection: 'column', gap: 10 },
  itemRow: { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  itemName: { fontSize: 18, color: '#1a1a2e' },
  badge: { padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 },
  meta: { display: 'flex', gap: 20, fontSize: 14, color: '#666', flexWrap: 'wrap' },
  justification: { fontSize: 14, color: '#777', fontStyle: 'italic', background: '#f9f9f9', padding: '10px 14px', borderRadius: 8 },
  actions: { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', borderTop: '1px solid #f0f0f0', paddingTop: 16 },
  remarksInput: { flex: 1, padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, minWidth: 200 },
  approveBtn: { padding: '10px 24px', background: '#28a745', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
  rejectBtn: { padding: '10px 24px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
  remarkDisplay: { marginTop: 12, fontSize: 14, fontWeight: 500, borderTop: '1px solid #f0f0f0', paddingTop: 12 },
};

export default ApprovalPanel;
