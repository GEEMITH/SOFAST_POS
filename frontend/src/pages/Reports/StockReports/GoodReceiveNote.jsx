import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const emptyLine = () => ({ itemCode: '', description: '', unitPrice: 0, sellPrice: 0, quantity: 1, discount: 0, locationCode: 'MAIN', total: 0 });

const GoodReceiveNote = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ supplierCode: '', supplierInvoiceNo: '', paidBy: '0', masterPoRef: '', date: new Date().toISOString().slice(0,10) });
  const [lineItems, setLineItems] = useState([emptyLine()]);
  const [grnSaving, setGrnSaving] = useState(false);
  const [lastSavedGrn, setLastSavedGrn] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [supRes, itemRes] = await Promise.all([
          axios.get(`${API_URL}/api/suppliers`),
          axios.get(`${API_URL}/api/items`)
        ]);
        setSuppliers(supRes.data || []);
        setItems(itemRes.data || []);
      } catch (err) {
        console.error('Load error', err);
      }
    };
    fetch();
  }, []);

  useEffect(() => {
    // recalc totals when lineItems change
    setLineItems(prev => prev.map(l => ({ ...l, total: Number(((l.unitPrice || 0) * (l.quantity || 0) - (l.discount || 0)).toFixed(2)) })));
  }, []); // initial only; individual handlers recalc per-line

  const updateLine = (index, patch) => {
    setLineItems(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], ...patch };
      copy[index].total = Number(((copy[index].unitPrice || 0) * (copy[index].quantity || 0) - (copy[index].discount || 0)).toFixed(2));
      return copy;
    });
  };

  const addLine = () => setLineItems(prev => [...prev, emptyLine()]);
  const removeLine = (i) => setLineItems(prev => prev.filter((_, idx) => idx !== i));

  const processTotals = () => {
    const total = lineItems.reduce((s, l) => s + (Number(l.total) || 0), 0);
    return total;
  };

  const handleSave = async () => {
    if (!form.supplierCode) return alert('Please select supplier');
    if (lineItems.length === 0) return alert('No line items');

    const payload = {
      supplierCode: form.supplierCode,
      supplierInvoiceNo: form.supplierInvoiceNo,
      masterPoRef: form.masterPoRef,
      paidBy: form.paidBy,
      date: form.date,
      lineItems: lineItems.map(l => ({ itemCode: l.itemCode, description: l.description, quantity: Number(l.quantity || 0), unitPrice: Number(l.unitPrice || 0), sellPrice: Number(l.sellPrice || 0), discount: Number(l.discount || 0), locationCode: l.locationCode, totalValue: Number(l.total || 0) })),
      grnValue: processTotals()
    };

    try {
      setGrnSaving(true);
      const { data } = await axios.post(`${API_URL}/api/grns`, payload);
      setLastSavedGrn(data);
      alert('GRN saved: ' + data.grnNumber);
      // reset form
      setForm({ supplierCode: '', supplierInvoiceNo: '', paidBy: '0', masterPoRef: '', date: new Date().toISOString().slice(0,10) });
      setLineItems([emptyLine()]);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Save failed');
    } finally {
      setGrnSaving(false);
    }
  };

  const downloadCSV = () => {
    const rows = [];
    rows.push(['Item Code','Description','Unit Price','Sell Price','Qty','Discount','Location','Total']);
    lineItems.forEach(l => rows.push([l.itemCode, l.description, l.unitPrice, l.sellPrice, l.quantity, l.discount, l.locationCode, l.total]));
    const csv = rows.map(r => r.map(c => '"' + String(c).replace(/"/g,'""') + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grn_export_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <h2>Good Receive Note (GRN)</h2>

      <div className="glass-panel" style={{ padding: '1rem', marginBottom: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '0.75rem', alignItems: 'center' }}>
          <div>
            <label className="input-label">GRN</label>
            <input className="input-field" value={lastSavedGrn?.grnNumber || 'Will be generated on save'} readOnly />
          </div>
          <div>
            <label className="input-label">Date</label>
            <input type="date" className="input-field" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
          </div>
          <div>
            <label className="input-label">Supplier</label>
            <select className="input-field" value={form.supplierCode} onChange={e => setForm({...form, supplierCode: e.target.value})}>
              <option value="">Select Supplier</option>
              {suppliers.map(s => <option key={s._id} value={s.code}>{s.name} ({s.code})</option>)}
            </select>
          </div>
          <div>
            <label className="input-label">Master P.O.</label>
            <input className="input-field" value={form.masterPoRef} onChange={e => setForm({...form, masterPoRef: e.target.value})} />
          </div>

          <div>
            <label className="input-label">Paid By</label>
            <select className="input-field" value={form.paidBy} onChange={e => setForm({...form, paidBy: e.target.value})}>
              <option value="0">Credit</option>
              <option value="1">Cash</option>
            </select>
          </div>
          <div>
            <label className="input-label">Invoice No</label>
            <input className="input-field" value={form.supplierInvoiceNo} onChange={e => setForm({...form, supplierInvoiceNo: e.target.value})} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
            <button className="btn btn-secondary" onClick={() => {
              // Process: just recompute totals
              alert('Total GRN Value: Rs. ' + processTotals().toFixed(2));
            }}>Process</button>
            <button className="btn btn-secondary" onClick={downloadCSV}>Download</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={grnSaving}>{grnSaving ? 'Saving...' : 'Save'}</button>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>Item</th>
              <th>Description</th>
              <th>Unit Price</th>
              <th>Sell Price</th>
              <th>Qty</th>
              <th>Discount</th>
              <th>Location</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {lineItems.map((l, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td>
                  <select className="input-field" value={l.itemCode} onChange={e => {
                    const code = e.target.value;
                    const item = items.find(x => x.code === code);
                    updateLine(i, { itemCode: code, description: item?.description || '', unitPrice: item?.lastGrnPrice || 0, sellPrice: item?.sellingPrice || 0 });
                  }}>
                    <option value="">Select item</option>
                    {items.map(it => <option key={it._id} value={it.code}>{it.code} - {it.description}</option>)}
                  </select>
                </td>
                <td><input className="input-field" value={l.description} onChange={e => updateLine(i, { description: e.target.value })} /></td>
                <td><input type="number" className="input-field" value={l.unitPrice} onChange={e => updateLine(i, { unitPrice: Number(e.target.value) })} /></td>
                <td><input type="number" className="input-field" value={l.sellPrice} onChange={e => updateLine(i, { sellPrice: Number(e.target.value) })} /></td>
                <td><input type="number" className="input-field" value={l.quantity} onChange={e => updateLine(i, { quantity: Number(e.target.value) })} /></td>
                <td><input type="number" className="input-field" value={l.discount} onChange={e => updateLine(i, { discount: Number(e.target.value) })} /></td>
                <td>
                  <input className="input-field" value={l.locationCode} onChange={e => updateLine(i, { locationCode: e.target.value })} />
                </td>
                <td>Rs. {Number(l.total || 0).toFixed(2)}</td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <button className="btn btn-secondary" onClick={() => addLine()}>+</button>
                  <button className="btn btn-danger" onClick={() => removeLine(i)}>x</button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={7} style={{ textAlign: 'right', paddingRight: '1rem' }}><strong>Total</strong></td>
              <td colSpan={2}><strong>Rs. {processTotals().toFixed(2)}</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {lastSavedGrn && (
        <div className="glass-panel" style={{ marginTop: '1rem', padding: '1rem' }}>
          <h3>Last Saved GRN</h3>
          <div>GRN No: {lastSavedGrn.grnNumber}</div>
          <div>Items: {lastSavedGrn.lineItems?.length}</div>
          <div>Total: Rs. {lastSavedGrn.grnValue}</div>
        </div>
      )}
    </div>
  );
};

export default GoodReceiveNote;
