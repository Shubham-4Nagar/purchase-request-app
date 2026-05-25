const StatCard = ({ title, value, color, icon }) => (
  <div style={{ ...styles.card, borderTop: `4px solid ${color}` }}>
    <div style={styles.icon}>{icon}</div>
    <div style={{ ...styles.value, color }}>{value ?? 0}</div>
    <div style={styles.title}>{title}</div>
  </div>
);

const styles = {
  card: { background: '#fff', borderRadius: 12, padding: '28px 20px', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', flex: 1, minWidth: 160 },
  icon: { fontSize: 36, marginBottom: 8 },
  value: { fontSize: 40, fontWeight: 800 },
  title: { fontSize: 14, color: '#888', marginTop: 6, fontWeight: 500 },
};

export default StatCard;
