import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const statusColor = { Draft: '#6c757d', Submitted: '#007bff', Approved: '#28a745', Rejected: '#dc3545' };
const priorityColor = { Low: '#28a745', Medium: '#f59e0b', High: '#dc3545' };

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0 });
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    api.get('/requests/stats').then(res => setStats(res.data)).catch(() => {});
    api.get('/requests').then(res => setActivity(res.data.slice(0, 8))).catch(() => {});
  }, []);

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.content}>
        <div style={styles.header}>
          <div>
            <h2 style={styles.heading}>Good day, {user?.name?.split(' ')[0]} 👋</h2>
            <p style={styles.subheading}>Here's your purchase request overview</p>
          </div>
        </div>

        <div style={styles.statsRow}>
          <StatCard title="Total Requests" value={stats.total} color="#007bff" icon="📋" />
          <StatCard title="Pending Review" value={stats.pending} color="#f59e0b" icon="⏳" />
          <StatCard title="Approved" value={stats.approved} color="#28a745" icon="✅" />
          <StatCard title="Rejected" value={stats.rejected} color="#dc3545" icon="❌" />
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>🕐 Recent Activity</h3>
          {activity.length === 0 ? (
            <p style={styles.empty}>No activity yet. Create your first purchase request!</p>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr style={styles.thead}>
                  <th style={styles.th}>Item</th>
                  <th style={styles.th}>Department</th>
                  <th style={styles.th}>Priority</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Date</th>
                </tr>
              </thead>
              <tbody>
                {activity.map(req => (
                  <tr key={req.id} style={styles.tr}>
                    <td style={styles.td}><strong>{req.item_name}</strong><br/><span style={{fontSize:12,color:'#999'}}>{req.creator_name}</span></td>
                    <td style={styles.td}>{req.department}</td>
                    <td style={styles.td}><span style={{color: priorityColor[req.priority], fontWeight:600}}>{req.priority}</span></td>
                    <td style={styles.td}>
                      <span style={{...styles.badge, background: statusColor[req.status]+'22', color: statusColor[req.status]}}>
                        {req.status}
                      </span>
                    </td>
                    <td style={styles.td}>{new Date(req.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', background: '#f5f6fa' },
  content: { maxWidth: 1100, margin: '0 auto', padding: '32px 24px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  heading: { fontSize: 26, fontWeight: 700, color: '#1a1a2e' },
  subheading: { color: '#888', fontSize: 14, marginTop: 4 },
  statsRow: { display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 32 },
  section: { background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  sectionTitle: { fontSize: 18, fontWeight: 600, marginBottom: 20, color: '#1a1a2e' },
  empty: { textAlign: 'center', padding: '32px 0', color: '#999' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: '#f8f9fa' },
  th: { padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#666', borderBottom: '2px solid #eee' },
  tr: { borderBottom: '1px solid #f0f0f0' },
  td: { padding: '14px 16px', fontSize: 14, color: '#444' },
  badge: { padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 },
};

export default Dashboard;
