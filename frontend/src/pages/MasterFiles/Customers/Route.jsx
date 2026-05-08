import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const Route = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRouteId, setSelectedRouteId] = useState('');
  const [formData, setFormData] = useState({ code: '', name: '', description: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/routes`);
      setData(response.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/routes`, formData);
      setFormData({ code: '', name: '', description: '' });
      setSelectedRouteId('');
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleNew = () => {
    setFormData({ code: '', name: '', description: '' });
    setSelectedRouteId('');
    setError(null);
  };

  const handleDelete = async () => {
    if (!selectedRouteId) {
      setError('Please select a route to delete.');
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/routes/${selectedRouteId}`);
      setFormData({ code: '', name: '', description: '' });
      setSelectedRouteId('');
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
        <h1>Route</h1>
        <p>Manage routes</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.5fr', gap: '1rem' }}>
          <input
            type="text"
            className="input-field"
            placeholder="Code"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
          <div style={{ gridColumn: 'span 3', display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-info" onClick={handleNew}>New</button>
            <button type="submit" className="btn btn-primary">Save</button>
            <button type="button" className="btn btn-secondary" onClick={handleDelete} disabled={!selectedRouteId}>Delete</button>
          </div>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Code</th>
              <th>Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item._id}
                style={{
                  borderBottom: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  backgroundColor: selectedRouteId === item._id ? 'rgba(255, 255, 255, 0.06)' : 'transparent'
                }}
                onClick={() => {
                  setSelectedRouteId(item._id);
                  setFormData({
                    code: item.code || '',
                    name: item.name || '',
                    description: item.description || ''
                  });
                  setError(null);
                }}
              >
                <td style={{ padding: '1rem 0' }}>{item.code}</td>
                <td>{item.name || '-'}</td>
                <td>{item.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Route;
