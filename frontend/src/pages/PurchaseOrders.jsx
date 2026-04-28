import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const PurchaseOrders = () => {
  const [pos, setPos] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    supplierCode: '',
    itemCode: '',
    quantity: 1,
    unitPrice: 0
  });

  const fetchData = async () => {
    try {
      const [poRes, itemsRes] = await Promise.all([
        axios.get(`${API_URL}/api/pos`),
        axios.get(`${API_URL}/api/items`)
      ]);
      setPos(poRes.data);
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
        supplierCode: formData.supplierCode,
        lineItems: [{
          itemCode: formData.itemCode,
          quantity: formData.quantity,
          unitPrice: formData.unitPrice,
          total: formData.quantity * formData.unitPrice
        }],
        totalValue: formData.quantity * formData.unitPrice
      };

      await axios.post(`${API_URL}/api/pos`, payload);
      alert('Purchase Order Created Successfully!');
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to create PO');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Purchase Orders (Module 11)</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Create New PO'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input type="text" className="input-field" placeholder="Supplier Code" value={formData.supplierCode} onChange={e => setFormData({...formData, supplierCode: e.target.value})} required />
              
              <select className="input-field" onChange={e => {
                const i = items.find(x => x.code === e.target.value);
                setFormData({...formData, itemCode: e.target.value, unitPrice: i?.lastGrnPrice || 0});
              }} required>
                <option value="">Select Item to Order</option>
                {items.map(i => <option key={i._id} value={i.code}>{i.description} (Stock: {i.locations?.[0]?.quantity})</option>)}
              </select>

              <input type="number" className="input-field" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} />
              <input type="number" className="input-field" placeholder="Unit Price (Cost)" value={formData.unitPrice} onChange={e => setFormData({...formData, unitPrice: Number(e.target.value)})} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Generate PO</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>PO No</th>
                <th>Date</th>
                <th>Supplier</th>
                <th>Total Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {pos.map(p => (
                <tr key={p._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{p.poNumber}</td>
                  <td>{new Date(p.date).toLocaleDateString()}</td>
                  <td>{p.supplierCode}</td>
                  <td>Rs. {p.totalValue}</td>
                  <td><span className="badge" style={{ background: 'var(--warning)' }}>Pending GRN</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default PurchaseOrders;
