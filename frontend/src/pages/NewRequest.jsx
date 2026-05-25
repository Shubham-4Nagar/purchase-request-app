import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import toast from 'react-hot-toast';

const DEPARTMENTS = ['Production', 'Marketing', 'Finance', 'HR', 'IT', 'Operations', 'Logistics', 'Quality'];
const UNITS = ['pcs', 'kg', 'litre', 'box', 'pack', 'set', 'metre', 'dozen'];

const NewRequest = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    item_name: '', quantity: '', unit: '',
    department: '', required_date: '',
    justification: '', priority: 'Medium',
  });

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const validate = () => {
    const required = ['item_name', 'quantity', 'unit', 'department', 'required_date', 'justification'];
    for (const field of required) {
      if (!form[field]) { toast.error(`Please fill in ${field.replace('_', ' ')}`); return false; }
    }
    return true;
  };

  const handleSubmit = async (status) => {
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post('/requests', { ...form, status });
      toast.success(status === 'Draft' ? '💾 Saved as Draft!' : '🚀 Request Submitted!');
      navigate('/my-requests');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ label, children, required }) => (
    <div style={styles.field}>
      <label style={styles.label}>{label} {required && <span style={{color:'#dc3545'}}>*</span>}</label>
      {children}
    </div>
  );

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h2 style={styles.heading}>📝 New Purchase Request</h2>
          <p style={styles.sub}>Fill in the details below to submit a purchase request</p>
        </div>

        <div style={styles.form}>
          <div style={styles.row}>
            <Field label="Item Name" required>
              <input name="item_name" style={styles.input} placeholder="e.g. Office Chair" value={form.item_name} onChange={handleChange} />
            </Field>
            <Field label="Quantity" required>
              <input name="quantity" type="number" min="1" style={styles.input} placeholder="e.g. 5" value={form.quantity} onChange={handleChange} />
            </Field>
          </div>

          <div style={styles.row}>
            <Field label="Unit" required>
              <select name="unit" style={styles.input} value={form.unit} onChange={handleChange}>
                <option value="">Select unit</option>
                {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </Field>
            <Field label="Department" required>
              <select name="department" style={styles.input} value={form.department} onChange={handleChange}>
                <option value="">Select department</option>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </Field>
          </div>

          <div style={styles.row}>
            <Field label="Required Date" required>
              <input name="required_date" type="date" style={styles.input} value={form.required_date} onChange={handleChange}
                min={new Date().toISOString().split('T')[0]} />
            </Field>
            <Field label="Priority Level" required>
              <select name="priority" style={styles.input} value={form.priority} onChange={handleChange}>
                <option value="Low">🟢 Low</option>
                <option value="Medium">🟡 Medium</option>
                <option value="High">🔴 High</option>
              </select>
            </Field>
          </div>

          <Field label="Reason / Justification" required>
            <textarea name="justification" style={{ ...styles.input, height: 110, resize: 'vertical' }}
              placeholder="Why is this purchase needed? Provide enough detail for approval..."
              value={form.justification} onChange={handleChange} />
          </Field>

          <div style={styles.buttons}>
            <button onClick={() => navigate(-1)} style={styles.cancelBtn} disabled={loading}>Cancel</button>
            <button onClick={() => handleSubmit('Draft')} style={styles.draftBtn} disabled={loading}>
              💾 Save as Draft
            </button>
            <button onClick={() => handleSubmit('Submitted')} style={styles.submitBtn} disabled={loading}>
              {loading ? 'Submitting...' : '🚀 Submit Request'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', background: '#f5f6fa' },
  content: { maxWidth: 820, margin: '0 auto', padding: '32px 24px' },
  header: { marginBottom: 24 },
  heading: { fontSize: 26, fontWeight: 700, color: '#1a1a2e' },
  sub: { color: '#888', fontSize: 14, marginTop: 6 },
  form: { background: '#fff', borderRadius: 12, padding: 36, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  row: { display: 'flex', gap: 20, marginBottom: 20 },
  field: { display: 'flex', flexDirection: 'column', flex: 1 },
  label: { fontSize: 13, fontWeight: 600, color: '#555', marginBottom: 7 },
  input: { padding: '11px 14px', borderRadius: 8, border: '1px solid #e0e0e0', fontSize: 14, outline: 'none', width: '100%', transition: 'border 0.2s', background: '#fff' },
  buttons: { display: 'flex', gap: 12, marginTop: 28, justifyContent: 'flex-end' },
  cancelBtn: { padding: '12px 20px', background: '#fff', color: '#666', border: '1px solid #ddd', borderRadius: 8, cursor: 'pointer', fontWeight: 500 },
  draftBtn: { padding: '12px 24px', background: '#6c757d', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
  submitBtn: { padding: '12px 28px', background: 'linear-gradient(135deg, #007bff, #0056b3)', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
};

export default NewRequest;
