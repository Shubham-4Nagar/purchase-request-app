const FilterBar = ({ filters, setFilters, onExport }) => (
  <div style={styles.bar}>
    <select style={styles.select} value={filters.status} onChange={e => setFilters(p => ({ ...p, status: e.target.value }))}>
      <option value="">All Status</option>
      <option value="Draft">Draft</option>
      <option value="Submitted">Submitted</option>
      <option value="Approved">Approved</option>
      <option value="Rejected">Rejected</option>
    </select>
    <select style={styles.select} value={filters.priority} onChange={e => setFilters(p => ({ ...p, priority: e.target.value }))}>
      <option value="">All Priority</option>
      <option value="Low">Low</option>
      <option value="Medium">Medium</option>
      <option value="High">High</option>
    </select>
    <input style={styles.input} placeholder="Filter by department..." value={filters.department}
      onChange={e => setFilters(p => ({ ...p, department: e.target.value }))} />
    <button onClick={onExport} style={styles.exportBtn}>📥 Export CSV</button>
  </div>
);

const styles = {
  bar: { display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24, alignItems: 'center' },
  select: { padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, background: '#fff', cursor: 'pointer' },
  input: { padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, minWidth: 200 },
  exportBtn: { padding: '10px 20px', background: '#28a745', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontWeight: 600, marginLeft: 'auto' },
};

export default FilterBar;
