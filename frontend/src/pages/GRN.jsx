import { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import API_URL from '../config';

const GRN = () => {
  const [grns, setGrns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showBulkForm, setShowBulkForm] = useState(false);
  const [formData, setFormData] = useState({ supplierCode: '', supplierInvoiceNo: '', itemCode: '', quantity: 1, unitPrice: 0, paidBy: 1 });
  const [bulkData, setBulkData] = useState([]);

  const fetchGrns = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/grns`);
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
      const lineItem = {
        itemCode: formData.itemCode,
        description: 'Direct Entry Item',
        quantity: formData.quantity,
        unitPrice: formData.unitPrice,
        total: formData.quantity * formData.unitPrice
      };
      
      await axios.post(`${API_URL}/api/grns`, {
        supplierCode: formData.supplierCode,
        supplierInvoiceNo: formData.supplierInvoiceNo,
        lineItems: [lineItem],
        grnValue: formData.quantity * formData.unitPrice,
        paidBy: formData.paidBy
      });
      
      setShowForm(false);
      fetchGrns();
    } catch (error) {
      console.error(error);
      alert('Failed to save GRN');
    }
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
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input type="text" className="input-field" placeholder="Supplier Code" value={formData.supplierCode} onChange={e => setFormData({...formData, supplierCode: e.target.value})} required />
              <input type="text" className="input-field" placeholder="Supplier Invoice No" value={formData.supplierInvoiceNo} onChange={e => setFormData({...formData, supplierInvoiceNo: e.target.value})} />
              <input type="text" className="input-field" placeholder="Item Code" value={formData.itemCode} onChange={e => setFormData({...formData, itemCode: e.target.value})} required />
              <input type="number" className="input-field" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} />
              <input type="number" className="input-field" placeholder="Unit Price" value={formData.unitPrice} onChange={e => setFormData({...formData, unitPrice: Number(e.target.value)})} />
              <select className="input-field" value={formData.paidBy} onChange={e => setFormData({...formData, paidBy: Number(e.target.value)})}>
                <option value={1}>Cash</option>
                <option value={0}>Credit</option>
              </select>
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
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {grns.map(g => (
                <tr key={g._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{g.grnNumber}</td>
                  <td>{new Date(g.date).toLocaleDateString()}</td>
                  <td>{g.supplierCode}</td>
                  <td>{g.supplierInvoiceNo || '-'}</td>
                  <td>{g.paidBy === 1 ? 'Cash' : 'Credit'}</td>
                  <td>Rs. {g.grnValue.toLocaleString()}</td>
                  <td><span className="badge" style={{ background: 'var(--success)' }}>{g.isPosted ? 'Posted' : 'Draft'}</span></td>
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
