import { useState, useEffect } from 'react';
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
    lineItems: [
      { itemCode: '', description: '', quantity: 1, unitPrice: 0, discount: 0, locationCode: 'MAIN' }
    ]
  });
  const [bulkData, setBulkData] = useState([]);

  const fetchGrns = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/grns/head`);
      setGrns(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching GRNs', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGrns();
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws);
      setBulkData(data);
      console.log('Parsed Excel Data:', data);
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
      alert('Bulk import failed');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const normalizedLines = formData.lineItems.map((line) => ({
        itemCode: line.itemCode,
        description: line.description,
        quantity: Number(line.quantity || 0),
        unitPrice: Number(line.unitPrice || 0),
        discount: Number(line.discount || 0),
        locationCode: line.locationCode || 'MAIN',
        value: Number(line.quantity || 0) * Number(line.unitPrice || 0)
      }));

      const grnValue = normalizedLines.reduce((sum, line) => sum + (line.value || 0), 0);
      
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
        lineItems: [
          { itemCode: '', description: '', quantity: 1, unitPrice: 0, discount: 0, locationCode: 'MAIN' }
        ]
      });
      fetchGrns();
    } catch (error) {
      console.error(error);
      alert('Failed to save GRN');
    }
  };

  const addLineItem = () => {
    setFormData({
      ...formData,
      lineItems: [...formData.lineItems, { itemCode: '', description: '', quantity: 1, unitPrice: 0, discount: 0, locationCode: 'MAIN' }]
    });
  };

  const removeLineItem = (index) => {
    const updated = [...formData.lineItems];
    updated.splice(index, 1);
    setFormData({ ...formData, lineItems: updated });
  };

  const updateLineItem = (index, field, value) => {
    const updated = [...formData.lineItems];
    updated[index][field] = value;
    setFormData({ ...formData, lineItems: updated });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Goods Received Notes (GRN)</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary" onClick={() => setShowBulkForm(!showBulkForm)}>
            {showBulkForm ? 'Cancel Bulk' : '📦 Bulk Import (Excel)'}
          </button>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ New GRN Entry'}
          </button>
        </div>
      </div>

      {showBulkForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h3>Bulk GRN Import (Module 4.8)</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Upload an Excel file with columns: <b>Code, Description, Qty, Price</b></p>
          <div className="input-group">
            <label className="input-label">Supplier Code</label>
            <input type="text" className="input-field" placeholder="SUP-001" onChange={e => setFormData({...formData, supplierCode: e.target.value})} />
          </div>
          <div className="input-group">
            <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} className="input-field" style={{ border: 'dashed 2px var(--border-color)', padding: '2rem', textAlign: 'center' }} />
          </div>
          {bulkData.length > 0 && (
            <div style={{ marginTop: '1rem' }}>
              <p style={{ color: 'var(--success)' }}>✅ {bulkData.length} items parsed from Excel.</p>
              <button className="btn btn-primary" onClick={handleBulkSubmit} style={{ marginTop: '1rem' }}>Confirm & Post Bulk GRN</button>
            </div>
          )}
        </div>
      )}

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <input type="text" className="input-field" placeholder="Supplier Code" value={formData.supplierCode} onChange={e => setFormData({...formData, supplierCode: e.target.value})} required />
              <input type="text" className="input-field" placeholder="Supplier Invoice No" value={formData.supplierInvoiceNo} onChange={e => setFormData({...formData, supplierInvoiceNo: e.target.value})} />
              <input type="text" className="input-field" placeholder="Master PO" value={formData.masterPO} onChange={e => setFormData({...formData, masterPO: e.target.value})} />
              <input type="text" className="input-field" placeholder="User Code" value={formData.userCode} onChange={e => setFormData({...formData, userCode: e.target.value})} />
              <input type="date" className="input-field" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
              <input type="text" className="input-field" placeholder="Time" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} />
              <input type="number" className="input-field" placeholder="Set Value" value={formData.setValue} onChange={e => setFormData({...formData, setValue: Number(e.target.value)})} />
              <input type="number" className="input-field" placeholder="Return Value" value={formData.returnValue} onChange={e => setFormData({...formData, returnValue: Number(e.target.value)})} />
              <select className="input-field" value={formData.paidBy} onChange={e => setFormData({...formData, paidBy: Number(e.target.value)})}>
                <option value={1}>Cash</option>
                <option value={0}>Credit</option>
              </select>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h4 style={{ margin: 0 }}>GRN Line Items</h4>
                <button type="button" className="btn btn-secondary" onClick={addLineItem}>+ Add Line</button>
              </div>
              {formData.lineItems.map((line, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '1rem', marginBottom: '0.75rem', background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '0.75rem' }}>
                    <input type="text" className="input-field" placeholder="Item Code" value={line.itemCode} onChange={e => updateLineItem(idx, 'itemCode', e.target.value)} required />
                    <input type="text" className="input-field" placeholder="Description" value={line.description} onChange={e => updateLineItem(idx, 'description', e.target.value)} />
                    <input type="number" className="input-field" placeholder="Qty" value={line.quantity} onChange={e => updateLineItem(idx, 'quantity', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Rate" value={line.unitPrice} onChange={e => updateLineItem(idx, 'unitPrice', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Discount" value={line.discount} onChange={e => updateLineItem(idx, 'discount', Number(e.target.value))} />
                    <input type="text" className="input-field" placeholder="Location" value={line.locationCode} onChange={e => updateLineItem(idx, 'locationCode', e.target.value)} />
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <button type="button" className="btn btn-secondary" style={{ width: '100%', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => removeLineItem(idx)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Post GRN</button>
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
              </tr>
            </thead>
            <tbody>
              {grns.map(g => (
                <tr key={`${g.grn}-${g.invoice || ''}`} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{g.grn}</td>
                  <td>{g.date ? new Date(g.date).toLocaleDateString() : ''}</td>
                  <td>{g.name || g.supplier}</td>
                  <td>{g.invoice || '-'}</td>
                  <td>{Number(g.paidby) === 1 ? 'Cash' : 'Credit'}</td>
                  <td>Rs. {Number(g.grnvalue || 0).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default GRN;
