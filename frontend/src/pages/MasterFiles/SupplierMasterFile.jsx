import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../config';

const SupplierMasterFile = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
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

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/suppliers`);
      setData(response.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleNew = () => {
    setFormData({ code: '', name: '', address: '', telephone: '', telephone1: '' });
    setSelectedId(null);
  };

  const handleSave = async () => {
    if (!formData.code || !formData.name) {
      setError('Code and Name are required');
      return;
    }

    try {
      if (selectedId) {
        await axios.put(`${API_URL}/api/suppliers/${selectedId}`, formData);
      } else {
        await axios.post(`${API_URL}/api/suppliers`, formData);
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
      await axios.delete(`${API_URL}/api/suppliers/${selectedId}`);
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
      name: item.name || '',
      address: item.address || '',
      telephone: item.telephone || '',
      telephone1: item.telephone1 || ''
    });
  };

  if (loading) return <div className="page-content">Loading...</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Supplier Master File</h1>
        <p>Manage supplier master data</p>
      </div>

      {error && (
        <div style={{ padding: '1rem', marginBottom: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.5)', borderRadius: '0.5rem', color: 'rgb(239, 68, 68)' }}>
          {error}
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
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
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Name</label>
            <input
              type="text"
              className="input-field"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Address</label>
            <input
              type="text"
              className="input-field"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Telephone 1</label>
            <input
              type="text"
              className="input-field"
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Telephone 2</label>
            <input
              type="text"
              className="input-field"
              value={formData.telephone1}
              onChange={(e) => setFormData({ ...formData, telephone1: e.target.value })}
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
              <th>Name</th>
              <th>Address</th>
              <th>Telephone 1</th>
              <th>Telephone 2</th>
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
                <td style={{ padding: '1rem 0' }}>{item.code}</td>
                <td>{item.name}</td>
                <td>{item.address}</td>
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

export default SupplierMasterFile;
