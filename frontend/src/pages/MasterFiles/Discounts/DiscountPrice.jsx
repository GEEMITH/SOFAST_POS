import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const DiscountPrice = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPriceId, setSelectedPriceId] = useState('');
  const [formData, setFormData] = useState({ priceFrom: '', priceTo: '', discount: '', roundOff: '' });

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
        price: Number(formData.priceFrom || 0),
        price1: Number(formData.priceTo || 0),
        discount: Number(formData.discount || 0),
        roundValue: Number(formData.roundOff || 0),
        roundDirection: 0
      });
      setFormData({ priceFrom: '', priceTo: '', discount: '', roundOff: '' });
      setSelectedPriceId('');
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleClear = () => {
    setFormData({ priceFrom: '', priceTo: '', discount: '', roundOff: '' });
    setSelectedPriceId('');
    setError(null);
  };

  const handleDelete = async () => {
    if (!selectedPriceId) {
      setError('Select a price row first to delete.');
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/discount-prices/${selectedPriceId}`);
      handleClear();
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
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto auto auto', gap: '1rem', alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Price From</label>
            <input
              type="number"
              className="input-field"
              placeholder="Enter price from"
              value={formData.priceFrom}
              onChange={(e) => setFormData({ ...formData, priceFrom: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>To</label>
            <input
              type="number"
              className="input-field"
              placeholder="Enter price to"
              value={formData.priceTo}
              onChange={(e) => setFormData({ ...formData, priceTo: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Discount</label>
            <input
              type="number"
              className="input-field"
              placeholder="Enter discount"
              value={formData.discount}
              onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Round Off</label>
            <input
              type="number"
              className="input-field"
              placeholder="Enter round off"
              value={formData.roundOff}
              onChange={(e) => setFormData({ ...formData, roundOff: e.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ minWidth: '88px', height: '56px' }}>Save</button>
          <button type="button" className="btn btn-secondary" onClick={handleDelete} disabled={!selectedPriceId} style={{ minWidth: '88px', height: '56px', opacity: selectedPriceId ? 1 : 0.6 }}>Delete</button>
          <button type="button" className="btn btn-info" onClick={handleClear} style={{ minWidth: '88px', height: '56px' }}>Clear</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Price From</th>
              <th>To</th>
              <th>Discount</th>
              <th>Round Off</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item._id}
                style={{
                  borderBottom: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  backgroundColor: selectedPriceId === item._id ? 'rgba(255, 255, 255, 0.06)' : 'transparent'
                }}
                onClick={() => {
                  setSelectedPriceId(item._id);
                  setFormData({
                    priceFrom: item.price ?? '',
                    priceTo: item.price1 ?? '',
                    discount: item.discount ?? '',
                    roundOff: item.roundValue ?? ''
                  });
                  setError(null);
                }}
              >
                <td style={{ padding: '1rem 0' }}>{item.price}</td>
                <td>{item.price1}</td>
                <td>{item.discount}</td>
                <td>{item.roundValue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiscountPrice;
