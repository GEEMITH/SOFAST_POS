import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const ShipmentOrders = () => {
  const [orders, setOrders] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    orderRef: '',
    orderType: 'S', // S for Shipment
    itemCode: '',
    quantity: 1
  });

  const fetchData = async () => {
    try {
      const [orderRes, itemRes] = await Promise.all([
        axios.get(`${API_URL}/api/shipments`),
        axios.get(`${API_URL}/api/items`)
      ]);
      setOrders(orderRes.data);
      setItems(itemRes.data);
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
      await axios.post(`${API_URL}/api/shipments`, {
        orderRef: formData.orderRef,
        orderType: formData.orderType,
        items: [{
          itemCode: formData.itemCode,
          quantity: formData.quantity
        }]
      });
      alert('Shipment Order Created!');
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to create shipment order');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Shipment Logistics (In-Transit)</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Shipment Order'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input type="text" className="input-field" placeholder="Shipment Ref (e.g. SHP-001)" value={formData.orderRef} onChange={e => setFormData({...formData, orderRef: e.target.value})} required />
            <select className="input-field" value={formData.orderType} onChange={e => setFormData({...formData, orderType: e.target.value})} required>
              <option value="S">Standard Shipment</option>
              <option value="E">Express Shipment</option>
            </select>
            <select className="input-field" onChange={e => setFormData({...formData, itemCode: e.target.value})} required>
              <option value="">Select Item</option>
              {items.map(i => <option key={i._id} value={i.code}>{i.description}</option>)}
            </select>
            <input type="number" className="input-field" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} required />
            
            <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Record Shipment</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading Shipments...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Ref No</th>
                <th>Date</th>
                <th>Type</th>
                <th>Items</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0', fontWeight: 'bold' }}>{o.orderRef}</td>
                  <td>{new Date(o.createdDate).toLocaleDateString()}</td>
                  <td>{o.orderType}</td>
                  <td>{o.items?.length} items</td>
                  <td><span className="badge" style={{ background: 'var(--accent-primary)', color: 'white' }}>In-Transit</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ShipmentOrders;
