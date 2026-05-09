import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../config';

const InsuranceCompany = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState('');
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    address: '',
    telephone: '',
    telephone1: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/insurance-companies`);
      setData(response.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        code: formData.code,
        name: formData.name,
        address: formData.address,
        telephone: formData.telephone,
        telephone1: formData.telephone1
      };

      if (selectedId) {
        await axios.put(`${API_URL}/api/insurance-companies/${selectedId}`, payload);
      } else {
        await axios.post(`${API_URL}/api/insurance-companies`, payload);
      }

      setFormData({ code: '', name: '', address: '', telephone: '', telephone1: '' });
      setSelectedId('');
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleNew = () => {
    setFormData({ code: '', name: '', address: '', telephone: '', telephone1: '' });
    setSelectedId('');
    setError(null);
  };

  const handleCancel = () => {
    setFormData({ code: '', name: '', address: '', telephone: '', telephone1: '' });
    setSelectedId('');
    setError(null);
  };

  const handleDelete = async () => {
    if (!selectedId) {
      setError('Please select an insurance company first.');
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/insurance-companies/${selectedId}`);
      handleCancel();
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="page-content">Loading...</div>;
  if (error) return <div className="page-content">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Insurance Company</h1>
        <p>Manage insurance company data</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Code</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter code"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Name</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Address</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Telephone No 1</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter telephone no 1"
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Telephone No 2</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter telephone no 2"
              value={formData.telephone1}
              onChange={(e) => setFormData({ ...formData, telephone1: e.target.value })}
            />
          </div>
          <div style={{ gridColumn: 'span 2', display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-info" onClick={handleNew}>New</button>
            <button type="submit" className="btn btn-primary">Save</button>
            <button type="button" className="btn btn-secondary" onClick={handleDelete} disabled={!selectedId} style={{ opacity: selectedId ? 1 : 0.6 }}>Delete</button>
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>Cancel</button>
          </div>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Code</th>
              <th>Name</th>
              <th>Address</th>
              <th>Telephone</th>
              <th>Telephone 2</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item._id}
                style={{
                  borderBottom: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  backgroundColor: selectedId === item._id ? 'rgba(255, 255, 255, 0.06)' : 'transparent'
                }}
                onClick={() => {
                  setSelectedId(item._id);
                  setFormData({
                    code: item.code || '',
                    name: item.name || '',
                    address: item.address || '',
                    telephone: item.telephone || '',
                    telephone1: item.telephone1 || ''
                  });
                  setError(null);
                }}
              >
                <td style={{ padding: '1rem 0' }}>{item.code}</td>
                <td>{item.name}</td>
                <td>{item.address || '-'}</td>
                <td>{item.telephone}</td>
                <td>{item.telephone1}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InsuranceCompany;
