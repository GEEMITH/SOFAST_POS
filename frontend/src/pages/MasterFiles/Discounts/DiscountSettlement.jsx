import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const DiscountSettlement = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ from: 0, to: 0, rate: 0, type: 0, type1: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/discounts`);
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
      await axios.post(`${API_URL}/api/discounts`, {
        from: Number(formData.from || 0),
        to: Number(formData.to || 0),
        rate: Number(formData.rate || 0),
        type: Number(formData.type || 0),
        type1: Number(formData.type1 || 0)
      });
      setFormData({ from: 0, to: 0, rate: 0, type: 0, type1: 0 });
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/discounts/${id}`);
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
        <h1>Settlement Discount</h1>
        <p>Manage settlement discounts</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: '1rem' }}>
          <input
            type="number"
            className="input-field"
            placeholder="From"
            value={formData.from}
            onChange={(e) => setFormData({ ...formData, from: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="To"
            value={formData.to}
            onChange={(e) => setFormData({ ...formData, to: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Rate"
            value={formData.rate}
            onChange={(e) => setFormData({ ...formData, rate: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Type1"
            value={formData.type1}
            onChange={(e) => setFormData({ ...formData, type1: Number(e.target.value) })}
          />
          <button type="submit" className="btn btn-primary">Add Discount</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>From</th>
              <th>To</th>
              <th>Rate</th>
              <th>Type</th>
              <th>Type1</th>
              <th style={{ width: '120px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0' }}>{item.from}</td>
                <td>{item.to}</td>
                <td>{item.rate}</td>
                <td>{item.type}</td>
                <td>{item.type1}</td>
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

export default DiscountSettlement;
