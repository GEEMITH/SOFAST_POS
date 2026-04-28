import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const StockAdjustments = () => {
  const [adjustments, setAdjustments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ adjType: 'physical-count', locationCode: 'MAIN', itemCode: '', physicalQty: 0 });

  const fetchAdjustments = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/adjustments`);
      setAdjustments(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching Adjustments', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdjustments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/adjustments`, {
        adjType: formData.adjType,
        locationCode: formData.locationCode,
        lineItems: [{
          itemCode: formData.itemCode,
          physicalQty: formData.physicalQty
        }],
        totalVarianceValue: 0 // Simplification for now
      });
      setShowForm(false);
      setFormData({ adjType: 'physical-count', locationCode: 'MAIN', itemCode: '', physicalQty: 0 });
      fetchAdjustments();
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating adjustment');
      console.error(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Stock Adjustments</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Adjustment'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h3>Create Stock Adjustment</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Adjustment Type</label>
              <select className="input-field" value={formData.adjType} onChange={e => setFormData({...formData, adjType: e.target.value})}>
                <option value="physical-count">Physical Count</option>
                <option value="damage">Damage/Breakage</option>
                <option value="write-off">Write-off</option>
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Location Code</label>
              <input type="text" className="input-field" value={formData.locationCode} onChange={e => setFormData({...formData, locationCode: e.target.value})} required />
            </div>
            <div className="input-group">
              <label className="input-label">Item Code</label>
              <input type="text" className="input-field" value={formData.itemCode} onChange={e => setFormData({...formData, itemCode: e.target.value})} required placeholder="ITM-001" />
            </div>
            <div className="input-group">
              <label className="input-label">New Physical Quantity</label>
              <input type="number" className="input-field" value={formData.physicalQty} onChange={e => setFormData({...formData, physicalQty: Number(e.target.value)})} required min="0" />
            </div>
            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">Post Adjustment</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? (
          <p>Loading Adjustments...</p>
        ) : adjustments.length === 0 ? (
          <p>No Stock Adjustments found.</p>
        ) : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Adj Number</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Type</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Location</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {adjustments.map((a) => (
                <tr key={a._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0.5rem', fontWeight: 'bold' }}>{a.adjustmentNumber}</td>
                  <td style={{ padding: '1rem 0.5rem', textTransform: 'capitalize' }}>{a.adjType.replace('-', ' ')}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{a.locationCode}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{new Date(a.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default StockAdjustments;
