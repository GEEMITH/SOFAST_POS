import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const Damages = () => {
  const [damages, setDamages] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    itemCode: '',
    quantity: 1,
    reason: '',
    type: 'damage'
  });

  const fetchData = async () => {
    try {
      const [dmgRes, itemsRes] = await Promise.all([
        axios.get(`${API_URL}/api/damages`),
        axios.get(`${API_URL}/api/items`)
      ]);
      setDamages(dmgRes.data);
      setItems(itemsRes.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/damages`, formData);
      alert('Damage Note Created! Stock Deducted.');
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to save damage note');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Expiry & Damage Management (Module 8)</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Damage Note'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <select className="input-field" onChange={e => setFormData({...formData, itemCode: e.target.value})} required>
                <option value="">Select Item</option>
                {items.map(i => <option key={i._id} value={i.code}>{i.description} ({i.code})</option>)}
              </select>

              <input type="number" className="input-field" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} />
              
              <input type="text" className="input-field" placeholder="Reason (e.g. Broken, Expired)" value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} required />
              
              <select className="input-field" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                <option value="damage">Physical Damage</option>
                <option value="expiry">Expired Stock</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Post Note</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Ref No</th>
                <th>Date</th>
                <th>Item Code</th>
                <th>Qty</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {damages.map(d => (
                <tr key={d._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{d.refNumber}</td>
                  <td>{new Date(d.createdAt).toLocaleDateString()}</td>
                  <td>{d.itemCode}</td>
                  <td>{d.quantity}</td>
                  <td><span className="badge" style={{ background: 'var(--danger)' }}>{d.type}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Damages;
