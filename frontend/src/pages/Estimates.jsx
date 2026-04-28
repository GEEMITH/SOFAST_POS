import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const Estimates = () => {
  const [estimates, setEstimates] = useState([]);
  const [items, setItems] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    unitPrice: 0,
    insuranceCompanyCode: '',
    approvedAmount: 0,
    remark: ''
  });

  const fetchData = async () => {
    try {
      const [estRes, itemsRes, custRes] = await Promise.all([
        axios.get(`${API_URL}/api/estimates`),
        axios.get(`${API_URL}/api/items`),
        axios.get(`${API_URL}/api/customers`)
      ]);
      setEstimates(estRes.data);
      setItems(itemsRes.data);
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
      const payload = {
        customerId: formData.customerId,
        customerName: formData.customerName,
        lineItems: [{
          itemCode: formData.itemCode,
          quantity: formData.quantity,
          unitPrice: formData.unitPrice,
          total: formData.quantity * formData.unitPrice
        }],
        subTotal: formData.quantity * formData.unitPrice,
        netTotal: formData.quantity * formData.unitPrice,
        insuranceCompanyCode: formData.insuranceCompanyCode,
        remark: formData.remark
      };

      await axios.post(`${API_URL}/api/estimates`, payload);
      alert('Estimate Created Successfully!');
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to create estimate');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Estimates & Quotations (Module 10)</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Create New Quotation'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <select className="input-field" onChange={e => {
                const c = customers.find(x => x._id === e.target.value);
                setFormData({...formData, customerId: e.target.value, customerName: c?.name || ''});
              }} required>
                <option value="">Select Customer</option>
                {customers.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>

              <select className="input-field" onChange={e => {
                const i = items.find(x => x.code === e.target.value);
                setFormData({...formData, itemCode: e.target.value, unitPrice: i?.sellingPrice || 0});
              }} required>
                <option value="">Select Item</option>
                {items.map(i => <option key={i._id} value={i.code}>{i.description}</option>)}
              </select>

              <input type="number" className="input-field" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} />
              <input type="number" className="input-field" placeholder="Unit Price" value={formData.unitPrice} onChange={e => setFormData({...formData, unitPrice: Number(e.target.value)})} />
              <input type="text" className="input-field" placeholder="Insurance Company" value={formData.insuranceCompanyCode} onChange={e => setFormData({...formData, insuranceCompanyCode: e.target.value})} />
              <input type="text" className="input-field" placeholder="Remark" value={formData.remark} onChange={e => setFormData({...formData, remark: e.target.value})} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Generate Quotation</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Estimate No</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Total Value</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {estimates.map(e => (
                <tr key={e._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{e.estimateNumber}</td>
                  <td>{new Date(e.date).toLocaleDateString()}</td>
                  <td>{e.customerName}</td>
                  <td>Rs. {e.netTotal}</td>
                  <td><button className="btn btn-secondary" style={{ padding: '0.2rem 0.5rem' }}>Print PDF</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Estimates;
