import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const DiscountItem = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ code: '', qty: 0, qty1: 0, type: 0, discount: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/discount-items`);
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
      await axios.post(`${API_URL}/api/discount-items`, {
        code: formData.code,
        qty: Number(formData.qty || 0),
        qty1: Number(formData.qty1 || 0),
        type: Number(formData.type || 0),
        discount: Number(formData.discount || 0)
      });
      setFormData({ code: '', qty: 0, qty1: 0, type: 0, discount: 0 });
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/discount-items/${id}`);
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
        <h1>Item Discount</h1>
        <p>Manage item discounts</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: '1rem' }}>
          <input
            type="text"
            className="input-field"
            placeholder="Item Code"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            required
          />
          <input
            type="number"
            className="input-field"
            placeholder="Qty"
            value={formData.qty}
            onChange={(e) => setFormData({ ...formData, qty: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Qty1"
            value={formData.qty1}
            onChange={(e) => setFormData({ ...formData, qty1: Number(e.target.value) })}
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
            placeholder="Discount"
            value={formData.discount}
            onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
          />
          <button type="submit" className="btn btn-primary">Add Item Discount</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Item Code</th>
              <th>Qty</th>
              <th>Qty1</th>
              <th>Type</th>
              <th>Discount</th>
              <th style={{ width: '120px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0' }}>{item.code}</td>
                <td>{item.qty}</td>
                <td>{item.qty1}</td>
                <td>{item.type}</td>
                <td>{item.discount}</td>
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

export default DiscountItem;
