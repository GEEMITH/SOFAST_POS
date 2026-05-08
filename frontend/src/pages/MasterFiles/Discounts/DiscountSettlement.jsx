import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const DiscountSettlement = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDiscountId, setSelectedDiscountId] = useState('');
  const [formData, setFormData] = useState({ paymentMode: 'cash', minVal: '', maxVal: '', discount: '' });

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
        from: Number(formData.minVal || 0),
        to: Number(formData.maxVal || 0),
        rate: Number(formData.discount || 0),
        type: formData.paymentMode === 'cash' ? 0 : 1,
        type1: 0
      });
      setFormData({ paymentMode: 'cash', minVal: '', maxVal: '', discount: '' });
      setSelectedDiscountId('');
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleNew = () => {
    setFormData({ paymentMode: 'cash', minVal: '', maxVal: '', discount: '' });
    setSelectedDiscountId('');
    setError(null);
  };

  const handleDelete = async () => {
    if (!selectedDiscountId) {
      setError('Select a discount row first to delete.');
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/discounts/${selectedDiscountId}`);
      setFormData({ paymentMode: 'cash', minVal: '', maxVal: '', discount: '' });
      setSelectedDiscountId('');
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
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto auto auto', gap: '1rem', alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Payment Mode</label>
            <select
              className="input-field"
              value={formData.paymentMode}
              onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}
            >
              <option value="cash">Cash</option>
              <option value="credit">Credit</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Min Value</label>
            <input
              type="number"
              className="input-field"
              placeholder="Enter minimum value"
              value={formData.minVal}
              onChange={(e) => setFormData({ ...formData, minVal: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Max Value</label>
            <input
              type="number"
              className="input-field"
              placeholder="Enter maximum value"
              value={formData.maxVal}
              onChange={(e) => setFormData({ ...formData, maxVal: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Discount (%)</label>
            <input
              type="number"
              className="input-field"
              placeholder="Enter discount %"
              value={formData.discount}
              onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
            />
          </div>
          <button type="button" className="btn btn-info" onClick={handleNew} style={{ minWidth: '90px', height: '56px' }}>New</button>
          <button type="submit" className="btn btn-primary" style={{ minWidth: '90px', height: '56px' }}>Save</button>
          <button type="button" className="btn btn-secondary" onClick={handleDelete} disabled={!selectedDiscountId} style={{ minWidth: '90px', height: '56px', opacity: selectedDiscountId ? 1 : 0.6 }}>
            Delete
          </button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Payment</th>
              <th>Min Value</th>
              <th>Max Value</th>
              <th>Discount %</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item._id}
                style={{
                  borderBottom: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  backgroundColor: selectedDiscountId === item._id ? 'rgba(255, 255, 255, 0.06)' : 'transparent'
                }}
                onClick={() => {
                  setSelectedDiscountId(item._id);
                  setFormData({
                    paymentMode: Number(item.type || 0) === 0 ? 'cash' : 'credit',
                    minVal: item.from ?? '',
                    maxVal: item.to ?? '',
                    discount: item.rate ?? ''
                  });
                  setError(null);
                }}
              >
                <td style={{ padding: '1rem 0' }}>{Number(item.type || 0) === 0 ? 'Cash' : 'Credit'}</td>
                <td>{item.from}</td>
                <td>{item.to}</td>
                <td>{item.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiscountSettlement;
