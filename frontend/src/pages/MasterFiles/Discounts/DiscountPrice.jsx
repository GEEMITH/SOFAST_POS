import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const DiscountPrice = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ price: 0, price1: 0, discount: 0, roundValue: 0, roundDirection: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/discount-prices`);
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
      await axios.post(`${API_URL}/api/discount-prices`, {
        price: Number(formData.price || 0),
        price1: Number(formData.price1 || 0),
        discount: Number(formData.discount || 0),
        roundValue: Number(formData.roundValue || 0),
        roundDirection: Number(formData.roundDirection || 0)
      });
      setFormData({ price: 0, price1: 0, discount: 0, roundValue: 0, roundDirection: 0 });
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/discount-prices/${id}`);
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
        <h1>Price Discount</h1>
        <p>Manage price discounts</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr auto', gap: '1rem' }}>
          <input
            type="number"
            className="input-field"
            placeholder="Price"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Price1"
            value={formData.price1}
            onChange={(e) => setFormData({ ...formData, price1: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Discount"
            value={formData.discount}
            onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Round Value"
            value={formData.roundValue}
            onChange={(e) => setFormData({ ...formData, roundValue: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Round Direction"
            value={formData.roundDirection}
            onChange={(e) => setFormData({ ...formData, roundDirection: Number(e.target.value) })}
          />
          <button type="submit" className="btn btn-primary">Add Price Discount</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Price</th>
              <th>Price1</th>
              <th>Discount</th>
              <th>Round Value</th>
              <th>Round Direction</th>
              <th style={{ width: '120px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0' }}>{item.price}</td>
                <td>{item.price1}</td>
                <td>{item.discount}</td>
                <td>{item.roundValue}</td>
                <td>{item.roundDirection}</td>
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

export default DiscountPrice;
