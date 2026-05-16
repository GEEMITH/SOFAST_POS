import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const GTN = () => {
  const [gtns, setGtns] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [expandedGtns, setExpandedGtns] = useState([]);
  
  const [formData, setFormData] = useState({
    fromLocation: 'MAIN',
    toLocation: '',
    paidBy: 0,
    lineItems: [{ itemCode: '', quantity: 1, sellingRate: 0, discount: 0, discount1: 0 }]
  });

  const fetchData = async () => {
    try {
      const [gtnRes, itemsRes] = await Promise.all([
        axios.get(`${API_URL}/api/gtns`),
        axios.get(`${API_URL}/api/items`)
      ]);
      setGtns(gtnRes.data || []);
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

  const toggleExpand = (id) => {
    setExpandedGtns(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const addLineItem = () => {
    setFormData(prev => ({
      ...prev,
      lineItems: [...prev.lineItems, { itemCode: '', quantity: 1, sellingRate: 0, discount: 0, discount1: 0 }]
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
      
      // Auto-populate sellingRate if item is selected
      if (field === 'itemCode' && value) {
        const selectedItem = items.find(i => i.code === value);
        if (selectedItem) {
          updated[index].sellingRate = selectedItem.sellPrice || 0;
        }
      }
      
      return { ...prev, lineItems: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.fromLocation || !formData.toLocation) {
      alert("Please specify both From and To locations.");
      return;
    }

    const validLineItems = formData.lineItems.filter(li => li.itemCode && li.quantity > 0);
    if (validLineItems.length === 0) {
      alert("Please add at least one valid line item with an Item Code and Quantity > 0");
      return;
    }

    try {
      await axios.post(`${API_URL}/api/gtns`, {
        fromLocation: formData.fromLocation,
        toLocation: formData.toLocation,
        paidBy: formData.paidBy,
        lineItems: validLineItems
      });
      setShowForm(false);
      setFormData({
        fromLocation: 'MAIN',
        toLocation: '',
        paidBy: 0,
        lineItems: [{ itemCode: '', quantity: 1, sellingRate: 0, discount: 0, discount1: 0 }]
      });
      fetchData();
    } catch (error) {
      alert(error?.response?.data?.message || 'Failed to save GTN');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Goods Transfer Notes (GTN)</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Transfer (GTN)'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div className="input-group">
                <label className="input-label">From Location</label>
                <input type="text" className="input-field" placeholder="e.g. MAIN" value={formData.fromLocation} onChange={e => setFormData({...formData, fromLocation: e.target.value.toUpperCase()})} required />
              </div>
              <div className="input-group">
                <label className="input-label">To Location</label>
                <input type="text" className="input-field" placeholder="e.g. STORE_B" value={formData.toLocation} onChange={e => setFormData({...formData, toLocation: e.target.value.toUpperCase()})} required />
              </div>
              <div className="input-group">
                <label className="input-label">Transfer Type</label>
                <select className="input-field" value={formData.paidBy} onChange={e => setFormData({...formData, paidBy: Number(e.target.value)})}>
                  <option value={0}>Internal Transfer (Credit)</option>
                  <option value={1}>External/Cash Transfer</option>
                </select>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ margin: 0 }}>Transfer Items</h4>
                <button type="button" className="btn btn-secondary" onClick={addLineItem}>+ Add Item</button>
              </div>
              
              {formData.lineItems.map((line, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '1rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 0.5fr', gap: '1rem', alignItems: 'center' }}>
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
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Selling Rate</label>
                      <input type="number" className="input-field" value={line.sellingRate} onChange={e => updateLineItem(idx, 'sellingRate', Number(e.target.value))} />
                    </div>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Discount %</label>
                      <input type="number" className="input-field" value={line.discount} onChange={e => updateLineItem(idx, 'discount', Number(e.target.value))} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', height: '100%' }}>
                      <button type="button" className="btn btn-secondary" style={{ width: '100%', color: 'var(--danger)', borderColor: 'var(--danger)', padding: '0.6rem' }} onClick={() => removeLineItem(idx)} disabled={formData.lineItems.length === 1}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Post Transfer Note</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading Transfers...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>GTN No</th>
                <th>Date</th>
                <th>From Location</th>
                <th>To Location</th>
                <th>Items</th>
              </tr>
            </thead>
            <tbody>
              {gtns.length === 0 ? (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No GTNs found.</td></tr>
              ) : gtns.map(g => (
                <React.Fragment key={g._id}>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }} onClick={() => toggleExpand(g._id)}>
                    <td style={{ padding: '1rem 0', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{g.no || g.gtnNumber || g._id.substring(0,8)}</td>
                    <td>{new Date(g.createdAt).toLocaleDateString()}</td>
                    <td><span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>{g.fromLocation || 'MAIN'}</span></td>
                    <td><span className="badge" style={{ background: 'var(--accent-primary)' }}>{g.customerCode || g.toLocation}</span></td>
                    <td>{g.lineItems?.length || 0} items</td>
                  </tr>
                  {expandedGtns.includes(g._id) && (
                    <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <td colSpan={5} style={{ padding: '1rem' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                          <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                              <th style={{ paddingBottom: '0.5rem' }}>Item Code</th>
                              <th style={{ paddingBottom: '0.5rem' }}>Qty</th>
                              <th style={{ paddingBottom: '0.5rem' }}>Selling Rate</th>
                              <th style={{ paddingBottom: '0.5rem' }}>Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(g.lineItems || []).map((ln, i) => (
                              <tr key={i}>
                                <td style={{ padding: '0.5rem 0' }}>{ln.itemCode}</td>
                                <td>{ln.quantity}</td>
                                <td>Rs. {Number(ln.SellingRate || ln.sellingRate || 0).toLocaleString()}</td>
                                <td>Rs. {(Number(ln.quantity || 0) * Number(ln.SellingRate || ln.sellingRate || 0)).toLocaleString()}</td>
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

export default GTN;
