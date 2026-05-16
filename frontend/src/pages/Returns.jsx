import React, { useState, useEffect } from 'react';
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
    returnType: 'customer_return',
    remark: '',
    lineItems: [{ itemCode: '', quantity: 1, unitPrice: 0, damageCode: '', isDamage: false, remark: '' }]
  });

  const fetchData = async () => {
    try {
      const [rtnRes, itemsRes] = await Promise.all([
        axios.get(`${API_URL}/api/returns`),
        axios.get(`${API_URL}/api/items`)
      ]);
      setReturns(rtnRes.data || []);
      setItems(itemsRes.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const [expandedReturns, setExpandedReturns] = useState([]);

  const toggleExpand = (id) => {
    setExpandedReturns(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const addLineItem = () => {
    setFormData(prev => ({
      ...prev,
      lineItems: [...prev.lineItems, { itemCode: '', quantity: 1, unitPrice: 0, damageCode: '', isDamage: false, remark: '' }]
    }));
  };

  const removeLineItem = (index) => {
    setFormData(prev => {
      const updated = [...prev.lineItems];
      updated.splice(index, 1);
      return { ...prev, lineItems: updated };
    });
  };

  const updateLineItem = (index, field, value) => {
    setFormData(prev => {
      const updated = [...prev.lineItems];
      updated[index] = { ...updated[index], [field]: value };
      
      // Auto-populate unitPrice if item is selected
      if (field === 'itemCode' && value) {
        const selectedItem = items.find(i => i.code === value);
        if (selectedItem) {
          updated[index].unitPrice = selectedItem.sellPrice || 0;
        }
      }
      
      return { ...prev, lineItems: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate line items
    const validLineItems = formData.lineItems.filter(li => li.itemCode && li.quantity > 0);
    if (validLineItems.length === 0) {
      alert("Please add at least one valid line item with an Item Code and Quantity > 0");
      return;
    }

    try {
      await axios.post(`${API_URL}/api/returns`, {
        ...formData,
        lineItems: validLineItems
      });
      setShowForm(false);
      setFormData({
        customerName: '',
        invoiceNumber: '',
        returnType: 'customer_return',
        remark: '',
        lineItems: [{ itemCode: '', quantity: 1, unitPrice: 0, damageCode: '', isDamage: false, remark: '' }]
      });
      fetchData();
    } catch (error) {
      alert(error?.response?.data?.message || 'Failed to process return');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Goods Return Note (GRTN)</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Return Note'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div className="input-group">
                <label className="input-label">Customer Name</label>
                <input type="text" className="input-field" placeholder="John Doe" value={formData.customerName} onChange={e => setFormData({...formData, customerName: e.target.value})} required />
              </div>
              <div className="input-group">
                <label className="input-label">Original Invoice No</label>
                <input type="text" className="input-field" placeholder="INV-00123" value={formData.invoiceNumber} onChange={e => setFormData({...formData, invoiceNumber: e.target.value})} required />
              </div>
              <div className="input-group">
                <label className="input-label">Return Type</label>
                <select className="input-field" value={formData.returnType} onChange={e => setFormData({...formData, returnType: e.target.value})}>
                  <option value="customer_return">Standard Customer Return</option>
                  <option value="expiry_return">Expiry Return</option>
                  <option value="damage_return">Damage Return</option>
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">General Remark</label>
                <input type="text" className="input-field" placeholder="Optional remark" value={formData.remark} onChange={e => setFormData({...formData, remark: e.target.value})} />
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ margin: 0 }}>Return Line Items</h4>
                <button type="button" className="btn btn-secondary" onClick={addLineItem}>+ Add Item</button>
              </div>
              
              {formData.lineItems.map((line, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '1rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 0.5fr 1fr 1fr 0.5fr', gap: '1rem', alignItems: 'center' }}>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Item Code</label>
                      <select className="input-field" value={line.itemCode} onChange={e => updateLineItem(idx, 'itemCode', e.target.value)} required>
                        <option value="">Select Item</option>
                        {items.map(i => <option key={i._id} value={i.code}>{i.description} ({i.code})</option>)}
                      </select>
                    </div>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Qty</label>
                      <input type="number" className="input-field" min="1" value={line.quantity} onChange={e => updateLineItem(idx, 'quantity', Number(e.target.value))} required />
                    </div>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Unit Price</label>
                      <input type="number" className="input-field" value={line.unitPrice} onChange={e => updateLineItem(idx, 'unitPrice', Number(e.target.value))} />
                    </div>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Damage Code</label>
                      <input type="text" className="input-field" placeholder="Optional" value={line.damageCode} onChange={e => updateLineItem(idx, 'damageCode', e.target.value)} disabled={formData.returnType !== 'damage_return'} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', height: '100%' }}>
                      <button type="button" className="btn btn-secondary" style={{ width: '100%', color: 'var(--danger)', borderColor: 'var(--danger)', padding: '0.6rem' }} onClick={() => removeLineItem(idx)} disabled={formData.lineItems.length === 1}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Post Return Note</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading Returns...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Return No</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Inv Ref</th>
                <th>Type</th>
                <th>Items</th>
              </tr>
            </thead>
            <tbody>
              {returns.length === 0 ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No returns found.</td></tr>
              ) : returns.map(r => (
                <React.Fragment key={r._id}>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }} onClick={() => toggleExpand(r._id)}>
                    <td style={{ padding: '1rem 0', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{r.returnNo || r.returnNumber}</td>
                    <td>{new Date(r.date || r.createdAt).toLocaleDateString()}</td>
                    <td>{r.customerName}</td>
                    <td>{r.originalInvoiceNo}</td>
                    <td><span className="badge" style={{ background: r.returnType === 'customer_return' ? 'var(--success)' : 'var(--warning)' }}>{r.returnType}</span></td>
                    <td>{r.lineItems?.length || 0} items</td>
                  </tr>
                  {expandedReturns.includes(r._id) && (
                    <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <td colSpan={6} style={{ padding: '1rem' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                          <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                              <th style={{ paddingBottom: '0.5rem' }}>Item Code</th>
                              <th style={{ paddingBottom: '0.5rem' }}>Qty</th>
                              <th style={{ paddingBottom: '0.5rem' }}>Unit Price</th>
                              <th style={{ paddingBottom: '0.5rem' }}>Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(r.lineItems || []).map((ln, i) => (
                              <tr key={i}>
                                <td style={{ padding: '0.5rem 0' }}>{ln.itemCode}</td>
                                <td>{ln.quantity}</td>
                                <td>Rs. {Number(ln.unitPrice || 0).toLocaleString()}</td>
                                <td>Rs. {(Number(ln.quantity || 0) * Number(ln.unitPrice || 0)).toLocaleString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Returns;
