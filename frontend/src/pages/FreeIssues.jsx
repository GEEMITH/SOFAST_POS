import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const FreeIssues = () => {
  const [issues, setIssues] = useState([]);
  const [items, setItems] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customerCode: '',
    itemCode: '',
    quantity: 1,
    remark: '',
    claimRef: '',
    claimQty: 0
  });

  const fetchData = async () => {
    try {
      const [issueRes, itemRes, custRes] = await Promise.all([
        axios.get(`${API_URL}/api/free-issues`),
        axios.get(`${API_URL}/api/items`),
        axios.get(`${API_URL}/api/customers`)
      ]);
      setIssues(issueRes.data);
      setItems(itemRes.data);
      setCustomers(custRes.data);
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
      await axios.post(`${API_URL}/api/free-issues`, {
        customerCode: formData.customerCode,
        lineItems: [{
          itemCode: formData.itemCode,
          quantity: formData.quantity
        }],
        remark: formData.remark
      });
      alert('Free Issue Recorded!');
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to save free issue');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Promotional Free Issues</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Free Issue'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <select className="input-field" onChange={e => setFormData({...formData, customerCode: e.target.value})} required>
              <option value="">Select Customer</option>
              {customers.map(c => <option key={c._id} value={c.customerCode}>{c.name}</option>)}
            </select>
            <select className="input-field" onChange={e => setFormData({...formData, itemCode: e.target.value})} required>
              <option value="">Select Item</option>
              {items.map(i => <option key={i._id} value={i.code}>{i.description}</option>)}
            </select>
            <input type="number" className="input-field" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} required />
            <input type="text" className="input-field" placeholder="Remark" value={formData.remark} onChange={e => setFormData({...formData, remark: e.target.value})} />
            <input type="text" className="input-field" placeholder="Supplier Claim Ref" value={formData.claimRef} onChange={e => setFormData({...formData, claimRef: e.target.value})} />
            <input type="number" className="input-field" placeholder="Claimed Quantity" value={formData.claimQty} onChange={e => setFormData({...formData, claimQty: Number(e.target.value)})} />
            
            <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Post Free Issue</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th>Date</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Remark</th>
              </tr>
            </thead>
            <tbody>
              {issues.map(i => (
                <tr key={i._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{new Date(i.date).toLocaleDateString()}</td>
                  <td>{i.customerName || i.customerCode}</td>
                  <td>{i.lineItems?.length} items</td>
                  <td>{i.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default FreeIssues;
