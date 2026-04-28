import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const Returns = () => {
  const [returns, setReturns] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    customerName: '',
    invoiceNumber: '',
    itemCode: '',
    quantity: 1,
    returnType: 'customer_return',
    damageCode: '',
    supplierCode: '',
    remark: ''
  });

  const fetchData = async () => {
    try {
      const [rtnRes, itemsRes] = await Promise.all([
        axios.get(`${API_URL}/api/returns`),
        axios.get(`${API_URL}/api/items`)
      ]);
      setReturns(rtnRes.data);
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
      await axios.post(`${API_URL}/api/returns`, formData);
      alert('Return Processed Successfully! Stock Updated.');
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to process return');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Customer Returns & Credit Notes (Module 7)</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Process New Return'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input type="text" className="input-field" placeholder="Customer Name" value={formData.customerName} onChange={e => setFormData({...formData, customerName: e.target.value})} required />
              <input type="text" className="input-field" placeholder="Original Invoice No" value={formData.invoiceNumber} onChange={e => setFormData({...formData, invoiceNumber: e.target.value})} required />
              
              <select className="input-field" onChange={e => setFormData({...formData, itemCode: e.target.value})} required>
                <option value="">Select Returned Item</option>
                {items.map(i => <option key={i._id} value={i.code}>{i.description} ({i.code})</option>)}
              </select>

              <input type="number" className="input-field" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} />
              
              <select className="input-field" value={formData.returnType} onChange={e => setFormData({...formData, returnType: e.target.value})}>
                <option value="customer_return">Standard Return</option>
                <option value="expiry_return">Expiry Return</option>
                <option value="damage_return">Damage Return</option>
              </select>

              <input type="text" className="input-field" placeholder="Damage Code" value={formData.damageCode} onChange={e => setFormData({...formData, damageCode: e.target.value})} />
              <input type="text" className="input-field" placeholder="Supplier Code" value={formData.supplierCode} onChange={e => setFormData({...formData, supplierCode: e.target.value})} />
              <input type="text" className="input-field" placeholder="Remark" value={formData.remark} onChange={e => setFormData({...formData, remark: e.target.value})} style={{ gridColumn: 'span 2' }} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Post Return Note</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Return No</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Inv Ref</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {returns.map(r => (
                <tr key={r._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{r.returnNo}</td>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>{r.customerName}</td>
                  <td>{r.originalInvoiceNo}</td>
                  <td><span className="badge" style={{ background: 'var(--warning)' }}>{r.returnType}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Returns;
