import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const WarrantyNotes = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ code: '', remark: '' });
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/warranty-notes`);
      setData(response.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleNew = () => {
    setFormData({ code: '', remark: '' });
    setSelectedId(null);
  };

  const handleSave = async () => {
    if (!formData.code || !formData.remark) {
      setError('Code and Warranty Note are required');
      return;
    }

    try {
      if (selectedId) {
        await axios.put(`${API_URL}/api/warranty-notes/${selectedId}`, {
          code: formData.code,
          remark: formData.remark
        });
      } else {
        await axios.post(`${API_URL}/api/warranty-notes`, {
          code: formData.code,
          remark: formData.remark
        });
      }
      handleNew();
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!selectedId) {
      setError('Please select a row to delete');
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/warranty-notes/${selectedId}`);
      handleNew();
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRowClick = (item) => {
    setSelectedId(item._id);
    setFormData({
      code: item.code || '',
      remark: item.remark || ''
    });
  };

  if (loading) return <div className="page-content">Loading...</div>;
  if (error) return <div className="page-content">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Warranty Notes</h1>
        <p>Manage warranty notes</p>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Code</label>
            <input
              type="text"
              className="input-field"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Warranty Note</label>
            <input
              type="text"
              className="input-field"
              value={formData.remark}
              onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={handleNew} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>New</button>
          <button onClick={handleSave} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Save</button>
          <button onClick={handleDelete} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Delete</button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Code</th>
              <th>Warranty Note</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item._id}
                onClick={() => handleRowClick(item)}
                style={{
                  borderBottom: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  backgroundColor: selectedId === item._id ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  transition: 'background-color 0.2s'
                }}
              >
                <td style={{ padding: '1rem 0' }}>{item.code || '-'}</td>
                <td>{item.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WarrantyNotes;
