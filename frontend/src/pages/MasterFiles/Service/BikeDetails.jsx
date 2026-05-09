import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const BikeDetails = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ code: '', description: '' });
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/bikes`);
      setData(response.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleNew = () => {
    setFormData({ code: '', description: '' });
    setSelectedId(null);
  };

  const handleSave = async () => {
    if (!formData.code || !formData.description) {
      setError('Code and Description are required');
      return;
    }

    try {
      if (selectedId) {
        // Update existing record
        await axios.put(`${API_URL}/api/bikes/${selectedId}`, formData);
      } else {
        // Create new record
        await axios.post(`${API_URL}/api/bikes`, formData);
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
      await axios.delete(`${API_URL}/api/bikes/${selectedId}`);
      handleNew();
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRowClick = (item) => {
    setSelectedId(item._id);
    setFormData({ code: item.code, description: item.description });
  };

  if (loading) return <div className="page-content">Loading...</div>;
  if (error) return <div className="page-content">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Bike Details</h1>
        <p>Manage bike details</p>
      </div>

      {error && (
        <div style={{ padding: '1rem', marginBottom: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.5)', borderRadius: '0.5rem', color: 'rgb(239, 68, 68)' }}>
          {error}
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Code</label>
          <input
            type="text"
            className="input-field"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Description</label>
          <input
            type="text"
            className="input-field"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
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
              <th style={{ padding: '1rem 0' }}>Code</th>
              <th>Description</th>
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
                <td>{item.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BikeDetails;
