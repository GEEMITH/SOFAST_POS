import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const ProductionNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({ 
    finishedGoodsItemCode: '', 
    producedQuantity: 1, 
    rawItemCode: '',
    rawQuantity: 1,
    rawCost: 0
  });

  const fetchNotes = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/production`);
      setNotes(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching Production Notes', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/production`, {
        finishedGoodsItemCode: formData.finishedGoodsItemCode,
        producedQuantity: formData.producedQuantity,
        rawMaterials: [{
          itemCode: formData.rawItemCode,
          quantityConsumed: formData.rawQuantity,
          costValue: formData.rawCost * formData.rawQuantity
        }]
      });
      setShowForm(false);
      setFormData({ finishedGoodsItemCode: '', producedQuantity: 1, rawItemCode: '', rawQuantity: 1, rawCost: 0 });
      fetchNotes();
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating production note');
      console.error(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Production Notes (BOQ)</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Create Production Note'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h3>Produce Finished Goods</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
            
            {/* Finished Goods Section */}
            <div style={{ gridColumn: 'span 2', fontWeight: 'bold', color: 'var(--success)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              1. Finished Good (Yield)
            </div>
            <div className="input-group">
              <label className="input-label">Finished Good Item Code</label>
              <input type="text" className="input-field" value={formData.finishedGoodsItemCode} onChange={e => setFormData({...formData, finishedGoodsItemCode: e.target.value})} required placeholder="e.g. FG-001" />
            </div>
            <div className="input-group">
              <label className="input-label">Quantity Produced</label>
              <input type="number" className="input-field" value={formData.producedQuantity} onChange={e => setFormData({...formData, producedQuantity: Number(e.target.value)})} required min="1" />
            </div>

            {/* Raw Material Section (Simplified to 1 for this form) */}
            <div style={{ gridColumn: 'span 2', fontWeight: 'bold', color: 'var(--warning)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginTop: '1rem' }}>
              2. Raw Material Consumed
            </div>
            <div className="input-group">
              <label className="input-label">Raw Material Code</label>
              <input type="text" className="input-field" value={formData.rawItemCode} onChange={e => setFormData({...formData, rawItemCode: e.target.value})} required placeholder="e.g. RM-001" />
            </div>
            <div className="input-group" style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label className="input-label">Quantity Used</label>
                <input type="number" className="input-field" value={formData.rawQuantity} onChange={e => setFormData({...formData, rawQuantity: Number(e.target.value)})} required min="1" />
              </div>
              <div style={{ flex: 1 }}>
                <label className="input-label">Unit Cost (Rs.)</label>
                <input type="number" className="input-field" value={formData.rawCost} onChange={e => setFormData({...formData, rawCost: Number(e.target.value)})} required min="0" />
              </div>
            </div>

            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
              <div style={{ fontSize: '1.2rem' }}>Total Cost: <strong style={{ color: 'var(--danger)' }}>Rs. {formData.rawQuantity * formData.rawCost}</strong></div>
              <button type="submit" className="btn btn-primary">Process Production Run</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? (
          <p>Loading Production Notes...</p>
        ) : notes.length === 0 ? (
          <p>No Production Notes found.</p>
        ) : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Note Number</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Finished Good Code</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Produced Qty</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Calculated Cost</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {notes.map((n) => (
                <tr key={n._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0.5rem', fontWeight: 'bold' }}>{n.productionNo}</td>
                  <td style={{ padding: '1rem 0.5rem', color: 'var(--accent-primary)' }}>{n.finishedGoodsItemCode}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{n.producedQuantity}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>Rs. {n.totalCostCalculation}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{new Date(n.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ProductionNotes;
