import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../config';

const AlternativeProducts = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ groupCode: '', itemCode: '', rate: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/alternative-products`);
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
      await axios.post(`${API_URL}/api/alternative-products`, {
        groupCode: formData.groupCode,
        itemCode: formData.itemCode,
        rate: Number(formData.rate || 0)
      });
      setFormData({ groupCode: '', itemCode: '', rate: 0 });
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/alternative-products/${id}`);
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
        <h1>Alternative Products - Grouping</h1>
        <p>Manage alternative product groupings</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem' }}>
          <input
            type="text"
            className="input-field"
            placeholder="Group Code"
            value={formData.groupCode}
            onChange={(e) => setFormData({ ...formData, groupCode: e.target.value })}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Item Code"
            value={formData.itemCode}
            onChange={(e) => setFormData({ ...formData, itemCode: e.target.value })}
            required
          />
          <input
            type="number"
            className="input-field"
            placeholder="Rate"
            value={formData.rate}
            onChange={(e) => setFormData({ ...formData, rate: Number(e.target.value) })}
          />
          <button type="submit" className="btn btn-primary">Add Grouping</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Group Code</th>
              <th>Item Code</th>
              <th>Rate</th>
              <th style={{ width: '120px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0' }}>{item.groupCode}</td>
                <td>{item.itemCode}</td>
                <td>{Number(item.rate || 0).toLocaleString()}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => handleDelete(item._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlternativeProducts;
