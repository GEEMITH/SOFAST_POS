import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const JobGroups = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    jg: '',
    description: '',
    itemCode: '',
    quantity: '',
    discount: ''
  });
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/job-groups`);
      setData(response.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleNew = () => {
    setFormData({ jg: '', description: '', itemCode: '', quantity: '', discount: '' });
    setSelectedId(null);
  };

  const handleSave = async () => {
    if (!formData.jg || !formData.description || !formData.itemCode) {
      setError('J.G Code, Description, and Item Code are required');
      return;
    }

    try {
      const payload = {
        jg: formData.jg,
        description: formData.description,
        itemCode: formData.itemCode,
        quantity: Number(formData.quantity || 0),
        discount: Number(formData.discount || 0)
      };

      if (selectedId) {
        // Update existing record
        await axios.put(`${API_URL}/api/job-groups/${selectedId}`, payload);
      } else {
        // Create new record
        await axios.post(`${API_URL}/api/job-groups`, payload);
      }
      handleNew();
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!selectedId) {
      setError('Please select a record to delete');
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/job-groups/${selectedId}`);
      handleNew();
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRowClick = (item) => {
    setSelectedId(item._id);
    setFormData({
      jg: item.jg,
      description: item.description,
      itemCode: item.itemCode || '',
      quantity: item.quantity || '',
      discount: item.discount || ''
    });
  };

  if (loading) return <div className="page-content">Loading...</div>;
  if (error) return <div className="page-content">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Job Groups</h1>
        <p>Manage job groups with items and discounts</p>
      </div>

      {error && (
        <div style={{ padding: '1rem', marginBottom: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.5)', borderRadius: '0.5rem', color: 'rgb(239, 68, 68)' }}>
          {error}
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>J.G Code</label>
            <input
              type="text"
              className="input-field"
              value={formData.jg}
              onChange={(e) => setFormData({ ...formData, jg: e.target.value })}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Description</label>
            <input
              type="text"
              className="input-field"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Item Code</label>
            <input
              type="text"
              className="input-field"
              value={formData.itemCode}
              onChange={(e) => setFormData({ ...formData, itemCode: e.target.value })}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Qty</label>
            <input
              type="number"
              className="input-field"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              step="1"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Discount</label>
            <input
              type="number"
              className="input-field"
              value={formData.discount}
              onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
              step="0.01"
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-start' }}>
          <button onClick={handleNew} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>New</button>
          <button onClick={handleSave} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Save</button>
          <button onClick={handleDelete} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Delete</button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>J.G Code</th>
              <th>Description</th>
              <th>Item Code</th>
              <th>Qty</th>
              <th>Discount</th>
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
                <td style={{ padding: '1rem 0' }}>{item.jg}</td>
                <td>{item.description}</td>
                <td>{item.itemCode}</td>
                <td>{item.quantity || 0}</td>
                <td>{item.discount || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobGroups;
