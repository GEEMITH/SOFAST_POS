import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const GTN = () => {
  const [gtns, setGtns] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    fromLocation: 'MAIN',
    toLocation: 'STORE_B',
    itemCode: '',
    quantity: 1,
    sellingRate: 0,
    discount: 0,
    discount1: 0,
    paidBy: 0
  });

  const fetchData = async () => {
    try {
      const [gtnRes, itemsRes] = await Promise.all([
        axios.get(`${API_URL}/api/gtns`),
        axios.get(`${API_URL}/api/items`)
      ]);
      setGtns(gtnRes.data);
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
      const payload = {
        fromLocation: formData.fromLocation,
        toLocation: formData.toLocation,
        lineItems: [{
          itemCode: formData.itemCode,
          quantity: formData.quantity,
          SellingRate: formData.sellingRate,
          discount: formData.discount,
          discount1: formData.discount1
        }],
        paidBy: formData.paidBy
      };

      await axios.post(`${API_URL}/api/gtns`, payload);
      alert('GTN Transfer Created Successfully!');
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to save GTN');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Goods Transfer Notes (GTN - Module 6)</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Transfer (GTN)'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input type="text" className="input-field" placeholder="From Location" value={formData.fromLocation} onChange={e => setFormData({...formData, fromLocation: e.target.value})} required />
              <input type="text" className="input-field" placeholder="To Location" value={formData.toLocation} onChange={e => setFormData({...formData, toLocation: e.target.value})} required />
              
              <select className="input-field" onChange={e => setFormData({...formData, itemCode: e.target.value})} required>
                <option value="">Select Item to Transfer</option>
                {items.map(i => <option key={i._id} value={i.code}>{i.description} ({i.code})</option>)}
              </select>

              <input type="number" className="input-field" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} />
              <input type="number" className="input-field" placeholder="Selling Rate" value={formData.sellingRate} onChange={e => setFormData({...formData, sellingRate: Number(e.target.value)})} />
              <input type="number" className="input-field" placeholder="Discount %" value={formData.discount} onChange={e => setFormData({...formData, discount: Number(e.target.value)})} />
              <select className="input-field" value={formData.paidBy} onChange={e => setFormData({...formData, paidBy: Number(e.target.value)})}>
                <option value={0}>Credit Transfer</option>
                <option value={1}>Cash Transfer</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Post Transfer</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>GTN No</th>
                <th>Date</th>
                <th>From</th>
                <th>To</th>
                <th>Items</th>
              </tr>
            </thead>
            <tbody>
              {gtns.map(g => (
                <tr key={g._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{g.gtnNumber}</td>
                  <td>{new Date(g.createdAt).toLocaleDateString()}</td>
                  <td>{g.fromLocation}</td>
                  <td>{g.toLocation}</td>
                  <td>{g.lineItems?.length} items</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default GTN;
