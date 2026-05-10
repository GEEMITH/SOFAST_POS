import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const StockAdjustments = () => {
  const [adjustments, setAdjustments] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [expandedAdjs, setExpandedAdjs] = useState([]);
  
  const [formData, setFormData] = useState({
    adjType: 'physical-count',
    locationCode: 'MAIN',
    lineItems: [{ itemCode: '', physicalQty: 0 }]
  });

  const fetchData = async () => {
    try {
      const [adjRes, itemsRes] = await Promise.all([
        axios.get(`${API_URL}/api/adjustments`),
        axios.get(`${API_URL}/api/items`)
      ]);
      setAdjustments(adjRes.data || []);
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
    setExpandedAdjs(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const addLineItem = () => {
    setFormData(prev => ({
      ...prev,
      lineItems: [...prev.lineItems, { itemCode: '', physicalQty: 0 }]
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
      return { ...prev, lineItems: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.locationCode) {
      alert("Please specify Location Code.");
      return;
    }

    const validLineItems = formData.lineItems.filter(li => li.itemCode && li.physicalQty >= 0);
    if (validLineItems.length === 0) {
      alert("Please add at least one valid line item with an Item Code and valid physical quantity.");
      return;
    }

    try {
      await axios.post(`${API_URL}/api/adjustments`, {
        adjType: formData.adjType,
        locationCode: formData.locationCode,
        lineItems: validLineItems,
        totalVarianceValue: 0
      });
      setShowForm(false);
      setFormData({
        adjType: 'physical-count',
        locationCode: 'MAIN',
        lineItems: [{ itemCode: '', physicalQty: 0 }]
      });
      fetchData();
    } catch (error) {
      alert(error?.response?.data?.message || 'Failed to save Stock Adjustment');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Stock Adjustments</h2>
          <p>Correct inventory variances or report damages</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Adjustment'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Adjustment Type</label>
                <select className="input-field" value={formData.adjType} onChange={e => setFormData({...formData, adjType: e.target.value})}>
                  <option value="physical-count">Physical Count (Correction)</option>
                  <option value="damage">Damage / Breakage</option>
                  <option value="write-off">Write-off / Disposal</option>
                </select>
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Location Code</label>
                <input type="text" className="input-field" placeholder="e.g. MAIN" value={formData.locationCode} onChange={e => setFormData({...formData, locationCode: e.target.value.toUpperCase()})} required />
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ margin: 0 }}>Adjustment Items</h4>
                <button type="button" className="btn btn-secondary" onClick={addLineItem}>+ Add Item</button>
              </div>
              
              {formData.lineItems.map((line, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '1rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 0.5fr', gap: '1rem', alignItems: 'center' }}>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>Item</label>
                      <select className="input-field" value={line.itemCode} onChange={e => updateLineItem(idx, 'itemCode', e.target.value)} required>
                        <option value="">Select Item</option>
                        {items.map(i => <option key={i._id} value={i.code}>{i.description} ({i.code})</option>)}
                      </select>
                    </div>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                      <label className="input-label" style={{ fontSize: '0.8rem' }}>New Physical Quantity</label>
                      <input type="number" className="input-field" min="0" value={line.physicalQty} onChange={e => updateLineItem(idx, 'physicalQty', Number(e.target.value))} required />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', height: '100%' }}>
                      <button type="button" className="btn btn-secondary" style={{ width: '100%', color: 'var(--danger)', borderColor: 'var(--danger)', padding: '0.6rem' }} onClick={() => removeLineItem(idx)} disabled={formData.lineItems.length === 1}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Post Stock Adjustment</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading Adjustments...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Adj Number</th>
                <th>Type</th>
                <th>Location</th>
                <th>Date</th>
                <th>Items Adjusted</th>
              </tr>
            </thead>
            <tbody>
              {adjustments.length === 0 ? (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No Adjustments found.</td></tr>
              ) : adjustments.map(a => (
                <React.Fragment key={a._id}>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }} onClick={() => toggleExpand(a._id)}>
                    <td style={{ padding: '1rem 0', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{a.adjustmentNumber}</td>
                    <td>
                      <span className="badge" style={{ 
                        background: a.adjType === 'physical-count' ? 'var(--success)' : 
                                    a.adjType === 'damage' ? 'var(--warning)' : 'var(--danger)'
                      }}>
                        {a.adjType.replace('-', ' ')}
                      </span>
                    </td>
                    <td><span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>{a.locationCode}</span></td>
                    <td>{new Date(a.createdAt).toLocaleDateString()}</td>
                    <td>{a.lineItems?.length || 0} items</td>
                  </tr>
                  {expandedAdjs.includes(a._id) && (
                    <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <td colSpan={5} style={{ padding: '1rem' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                          <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                              <th style={{ paddingBottom: '0.5rem' }}>Item Code</th>
                              <th style={{ paddingBottom: '0.5rem' }}>New Physical Quantity</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(a.lineItems || []).map((ln, i) => (
                              <tr key={i}>
                                <td style={{ padding: '0.5rem 0' }}>{ln.itemCode}</td>
                                <td style={{ color: 'var(--success)', fontWeight: 'bold' }}>{ln.physicalQty}</td>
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

export default StockAdjustments;
