import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import API_URL from '../config';

const GRN = () => {
  const [grns, setGrns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showBulkForm, setShowBulkForm] = useState(false);
  const [formData, setFormData] = useState({
    supplierCode: '',
    supplierInvoiceNo: '',
    masterPO: '',
    userCode: '',
    paidBy: 1,
    date: '',
    time: '',
    setValue: 0,
    returnValue: 0,
    lineItems: [{ itemCode: '', description: '', quantity: 1, unitPrice: 0, discount: 0, locationCode: 'MAIN', sellPrice: 0 }]
  });
  const [bulkData, setBulkData] = useState([]);
  const [expandedGrns, setExpandedGrns] = useState([]);
  const [validationErrors, setValidationErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const fetchGrns = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/grns/head`);
      setGrns(data || []);
    } catch (err) {
      console.error('Error fetching GRNs', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGrns();
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws);
      setBulkData(data);
    };
    reader.readAsBinaryString(file);
  };

  const handleBulkSubmit = async () => {
    if (!formData.supplierCode) return alert('Please enter Supplier Code first');
    try {
      await axios.post(`${API_URL}/api/grns/bulk`, {
        supplierCode: formData.supplierCode,
        data: bulkData
      });
      alert('Bulk GRN Imported Successfully!');
      setShowBulkForm(false);
      setBulkData([]);
      fetchGrns();
    } catch (error) {
      console.error(error);
      alert('Bulk import failed');
    }
  };

  const validateLines = (lines) => {
    const errors = {};
    lines.forEach((ln, idx) => {
      const list = [];
      if (!ln.itemCode || !String(ln.itemCode).trim()) list.push('Item Code is required');
      if (!(Number(ln.quantity) > 0)) list.push('Quantity must be > 0');
      if (Number.isNaN(Number(ln.unitPrice)) || Number(ln.unitPrice) < 0) list.push('Unit Price must be >= 0');
      if (!ln.locationCode || !String(ln.locationCode).trim()) list.push('Location is required');
      if (list.length) errors[idx] = list;
    });
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setValidationErrors({});

    const normalizedLines = (formData.lineItems || []).map(line => ({
      itemCode: String(line.itemCode || '').trim(),
      description: line.description || '',
      quantity: Number(line.quantity || 0),
      unitPrice: Number(line.unitPrice || 0),
      sellPrice: line.sellPrice ? Number(line.sellPrice) : undefined,
      discount: Number(line.discount || 0),
      locationCode: String(line.locationCode || 'MAIN').trim() || 'MAIN',
      totalValue: Number(line.quantity || 0) * Number(line.unitPrice || 0)
    }));

    if (!formData.supplierCode) {
      setSubmitError('Supplier Code is required');
      return;
    }

    const errs = validateLines(normalizedLines);
    if (Object.keys(errs).length) {
      setValidationErrors(errs);
      setSubmitError('Please fix line item errors before submitting');
      return;
    }

    const grnValue = normalizedLines.reduce((s, l) => s + (l.totalValue || 0), 0);

    try {
      await axios.post(`${API_URL}/api/grns`, {
        supplierCode: formData.supplierCode,
        supplierInvoiceNo: formData.supplierInvoiceNo,
        masterPO: formData.masterPO,
        userCode: formData.userCode,
        paidBy: formData.paidBy,
        date: formData.date || undefined,
        time: formData.time,
        setValue: Number(formData.setValue || 0),
        returnValue: Number(formData.returnValue || 0),
        lineItems: normalizedLines,
        grnValue
      });

      setShowForm(false);
      setFormData({
        supplierCode: '',
        supplierInvoiceNo: '',
        masterPO: '',
        userCode: '',
        paidBy: 1,
        date: '',
        time: '',
        setValue: 0,
        returnValue: 0,
        lineItems: [{ itemCode: '', description: '', quantity: 1, unitPrice: 0, discount: 0, locationCode: 'MAIN', sellPrice: 0 }]
      });
      fetchGrns();
    } catch (err) {
      console.error(err);
      const serverMsg = err?.response?.data?.message || err?.response?.data || err.message;
      setSubmitError(serverMsg || 'Failed to save GRN');
    }
  };

  const addLineItem = () => {
    setFormData(prev => ({ ...prev, lineItems: [...(prev.lineItems || []), { itemCode: '', description: '', quantity: 1, unitPrice: 0, discount: 0, locationCode: 'MAIN', sellPrice: 0 }] }));
  };

  const removeLineItem = (index) => {
    setFormData(prev => {
      const updated = [...(prev.lineItems || [])];
      updated.splice(index, 1);
      return { ...prev, lineItems: updated };
    });
    setValidationErrors(prev => {
      const copy = { ...prev };
      delete copy[index];
      return copy;
    });
  };

  const updateLineItem = (index, field, value) => {
    setFormData(prev => {
      const updated = [...(prev.lineItems || [])];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, lineItems: updated };
    });
    setValidationErrors(prev => {
      if (!prev) return prev;
      const copy = { ...prev };
      delete copy[index];
      return copy;
    });
  };

  const toggleExpand = (id) => {
    setExpandedGrns(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Goods Received Notes (GRN)</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary" onClick={() => setShowBulkForm(s => !s)}>{showBulkForm ? 'Cancel Bulk' : '📦 Bulk Import (Excel)'}</button>
          <button className="btn btn-primary" onClick={() => setShowForm(s => !s)}>{showForm ? 'Cancel' : '+ New GRN Entry'}</button>
        </div>
      </div>

      {showBulkForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h3>Bulk GRN Import</h3>
          <div className="input-group">
            <label className="input-label">Supplier Code</label>
            <input type="text" className="input-field" placeholder="SUP-001" value={formData.supplierCode} onChange={e => setFormData({ ...formData, supplierCode: e.target.value })} />
          </div>
          <div className="input-group">
            <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} className="input-field" style={{ border: 'dashed 2px var(--border-color)', padding: '2rem', textAlign: 'center' }} />
          </div>
          {bulkData.length > 0 && (
            <div style={{ marginTop: '1rem' }}>
              <p style={{ color: 'var(--success)' }}>✅ {bulkData.length} items parsed from Excel.</p>
              <button className="btn btn-primary" onClick={handleBulkSubmit}>Confirm & Post Bulk GRN</button>
            </div>
          )}
        </div>
      )}

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            {submitError && <div style={{ color: 'var(--danger)', marginBottom: '0.5rem' }}>{submitError}</div>}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <input type="text" className="input-field" placeholder="Supplier Code" value={formData.supplierCode} onChange={e => setFormData({ ...formData, supplierCode: e.target.value })} required />
              <input type="text" className="input-field" placeholder="Supplier Invoice No" value={formData.supplierInvoiceNo} onChange={e => setFormData({ ...formData, supplierInvoiceNo: e.target.value })} />
              <input type="text" className="input-field" placeholder="Master PO" value={formData.masterPO} onChange={e => setFormData({ ...formData, masterPO: e.target.value })} />
              <input type="text" className="input-field" placeholder="User Code" value={formData.userCode} onChange={e => setFormData({ ...formData, userCode: e.target.value })} />
              <input type="date" className="input-field" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
              <input type="text" className="input-field" placeholder="Time" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} />
              <input type="number" className="input-field" placeholder="Set Value" value={formData.setValue} onChange={e => setFormData({ ...formData, setValue: Number(e.target.value) })} />
              <input type="number" className="input-field" placeholder="Return Value" value={formData.returnValue} onChange={e => setFormData({ ...formData, returnValue: Number(e.target.value) })} />
              <select className="input-field" value={formData.paidBy} onChange={e => setFormData({ ...formData, paidBy: Number(e.target.value) })}>
                <option value={1}>Cash</option>
                <option value={0}>Credit</option>
              </select>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h4 style={{ margin: 0 }}>GRN Line Items</h4>
                <button type="button" className="btn btn-secondary" onClick={addLineItem}>+ Add Line</button>
              </div>
              {(formData.lineItems || []).map((line, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '1rem', marginBottom: '0.75rem', background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '0.75rem' }}>
                    <input type="text" className="input-field" placeholder="Item Code" value={line.itemCode} onChange={e => updateLineItem(idx, 'itemCode', e.target.value)} />
                    <input type="text" className="input-field" placeholder="Description" value={line.description} onChange={e => updateLineItem(idx, 'description', e.target.value)} />
                    <input type="number" className="input-field" placeholder="Qty" value={line.quantity} onChange={e => updateLineItem(idx, 'quantity', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Rate" value={line.unitPrice} onChange={e => updateLineItem(idx, 'unitPrice', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Sell Price" value={line.sellPrice} onChange={e => updateLineItem(idx, 'sellPrice', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Discount" value={line.discount} onChange={e => updateLineItem(idx, 'discount', Number(e.target.value))} />
                    <input type="text" className="input-field" placeholder="Location" value={line.locationCode} onChange={e => updateLineItem(idx, 'locationCode', e.target.value)} />
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <button type="button" className="btn btn-secondary" style={{ width: '100%', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => removeLineItem(idx)}>Remove</button>
                    </div>
                  </div>
                  {validationErrors[idx] && (
                    <div style={{ color: 'var(--danger)', marginTop: '0.5rem' }}>
                      {validationErrors[idx].map((msg, j) => (<div key={j}>{msg}</div>))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button type="submit" className="btn btn-primary">Post GRN</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading GRNs...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>GRN No</th>
                <th>Date</th>
                <th>Supplier</th>
                <th>Inv No</th>
                <th>Paid By</th>
                <th>Value</th>
                <th>Items</th>
              </tr>
            </thead>
            <tbody>
              {grns.map(g => {
                const id = `${g.grn}-${g.invoice || ''}`;
                return (
                  <React.Fragment key={id}>
                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '1rem 0' }}>{g.grn}</td>
                      <td>{g.date ? new Date(g.date).toLocaleDateString() : ''}</td>
                      <td>{g.name || g.supplier}</td>
                      <td>{g.invoice || '-'}</td>
                      <td>{Number(g.paidby) === 1 ? 'Cash' : 'Credit'}</td>
                      <td>Rs. {Number(g.grnvalue || 0).toLocaleString()}</td>
                      <td>
                        <button className="btn btn-secondary" onClick={() => toggleExpand(id)}>{expandedGrns.includes(id) ? 'Hide' : 'View'} Items</button>
                      </td>
                    </tr>
                    {expandedGrns.includes(id) && (
                      <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                        <td colSpan={7} style={{ padding: '0.75rem 0' }}>
                          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                                <th>Code</th>
                                <th>Description</th>
                                <th>Qty</th>
                                <th>Rate</th>
                                <th>Sell Price</th>
                                <th>Location</th>
                                <th>Total</th>
                              </tr>
                            </thead>
                            <tbody>
                              {(g.lineItems || []).map((ln, i) => (
                                <tr key={`${id}-li-${i}`}>
                                  <td style={{ padding: '0.5rem 0' }}>{ln.itemCode}</td>
                                  <td>{ln.description}</td>
                                  <td>{ln.quantity}</td>
                                  <td>{ln.unitPrice}</td>
                                  <td>{ln.sellPrice ?? '-'}</td>
                                  <td>{ln.locationCode || '-'}</td>
                                  <td>{ln.totalValue ?? (Number(ln.quantity || 0) * Number(ln.unitPrice || 0))}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default GRN;

