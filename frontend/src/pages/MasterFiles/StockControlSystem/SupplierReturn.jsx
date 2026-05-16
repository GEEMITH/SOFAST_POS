import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../../config';

const SupplierReturn = () => {
  const [returns, setReturns] = useState([]);
  const [items, setItems] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [expandedReturns, setExpandedReturns] = useState([]);
  
  const [formData, setFormData] = useState({
    supplierCode: '',
    lineItems: [{ itemCode: '', quantity: 1, unitPrice: 0 }]
  });

  const fetchData = async () => {
    try {
      const [rtnRes, itemsRes, supRes] = await Promise.all([
        axios.get(`${API_URL}/api/supplier-returns`),
        axios.get(`${API_URL}/api/items`),
        axios.get(`${API_URL}/api/suppliers`)
      ]);
      setReturns(rtnRes.data || []);
      setItems(itemsRes.data || []);
      setSuppliers(supRes.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const toggleExpand = (id) => {
    setExpandedReturns(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const addLineItem = () => {
    setFormData(prev => ({
      ...prev,
      lineItems: [...prev.lineItems, { itemCode: '', quantity: 1, unitPrice: 0 }]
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
          // Assume last GRN price or selling price as the unit price we return at
          updated[index].unitPrice = selectedItem.lastGrnPrice || selectedItem.sellPrice || 0;
        }
      }
      
      return { ...prev, lineItems: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.supplierCode) {
      alert("Please select a Supplier.");
      return;
    }

    const validLineItems = formData.lineItems.filter(li => li.itemCode && li.quantity > 0);
    if (validLineItems.length === 0) {
      alert("Please add at least one valid line item.");
      return;
    }

    const selectedSup = suppliers.find(s => s.code === formData.supplierCode);

    try {
      await axios.post(`${API_URL}/api/supplier-returns`, {
        supplierCode: formData.supplierCode,
        supplierName: selectedSup?.name || '',
        lineItems: validLineItems
      });
      setShowForm(false);
      setFormData({
        supplierCode: '',
        lineItems: [{ itemCode: '', quantity: 1, unitPrice: 0 }]
      });
      fetchData();
      alert('Supplier Return processed successfully!');
    } catch (error) {
      alert(error?.response?.data?.message || 'Failed to save Supplier Return');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Supplier Return</h2>
          <p>Manage return notes for goods sent back to suppliers</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Supplier Return'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div className="input-group" style={{ marginBottom: '1.5rem', maxWidth: '400px' }}>
              <label className="input-label">Supplier</label>
              <select className="input-field" value={formData.supplierCode} onChange={e => setFormData({...formData, supplierCode: e.target.value})} required>
                <option value="">Select Supplier</option>
                {suppliers.map(s => <option key={s._id} value={s.code}>{s.name} ({s.code})</option>)}
              </select>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ margin: 0 }}>Return Items</h4>
                <button type="button" className="btn btn-secondary" onClick={addLineItem}>+ Add Item</button>
              </div>
              
              {formData.lineItems.map((line, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '1rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 0.5fr', gap: '1rem', alignItems: 'center' }}>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Item Code</label>
                      <select className="input-field" value={line.itemCode} onChange={e => updateLineItem(idx, 'itemCode', e.target.value)} required>
                        <option value="">Select Item</option>
                        {items.map(i => <option key={i._id} value={i.code}>{i.description} ({i.code})</option>)}
                      </select>
                    </div>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Quantity</label>
                      <input type="number" className="input-field" min="1" value={line.quantity} onChange={e => updateLineItem(idx, 'quantity', Number(e.target.value))} required />
                    </div>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Unit Price (Rs)</label>
                      <input type="number" className="input-field" value={line.unitPrice} onChange={e => updateLineItem(idx, 'unitPrice', Number(e.target.value))} required />
                    </div>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Total Value</label>
                      <input type="text" className="input-field" value={`Rs. ${(line.quantity * line.unitPrice).toLocaleString()}`} disabled style={{ background: 'rgba(0,0,0,0.1)' }} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', height: '100%' }}>
                      <button type="button" className="btn btn-secondary" style={{ width: '100%', color: 'var(--danger)', borderColor: 'var(--danger)', padding: '0.6rem' }} onClick={() => removeLineItem(idx)} disabled={formData.lineItems.length === 1}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <h3 style={{ margin: 0, color: 'var(--accent-primary)' }}>
                  Total Return Value: Rs. {formData.lineItems.reduce((sum, li) => sum + (li.quantity * li.unitPrice), 0).toLocaleString()}
                </h3>
              </div>
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Post Supplier Return</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading Returns...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Return No</th>
                <th>Supplier</th>
                <th>Date</th>
                <th>Items</th>
                <th style={{ textAlign: 'right' }}>Total Value</th>
              </tr>
            </thead>
            <tbody>
              {returns.length === 0 ? (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No Supplier Returns found.</td></tr>
              ) : returns.map(r => (
                <React.Fragment key={r._id}>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }} onClick={() => toggleExpand(r._id)}>
                    <td style={{ padding: '1rem 0', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{r.returnNumber}</td>
                    <td>{r.supplierName || r.supplierCode}</td>
                    <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                    <td><span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>{r.lineItems?.length || 0}</span></td>
                    <td style={{ textAlign: 'right', fontWeight: 'bold' }}>Rs. {Number(r.returnTotal || 0).toLocaleString()}</td>
                  </tr>
                  {expandedReturns.includes(r._id) && (
                    <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <td colSpan={5} style={{ padding: '1rem' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                          <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                              <th style={{ paddingBottom: '0.5rem' }}>Item Code</th>
                              <th style={{ paddingBottom: '0.5rem' }}>Qty Returned</th>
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

export default SupplierReturn;
