import React, { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const DiscountItem = () => {
  const fileInputRef = useRef(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState('');
  const [formData, setFormData] = useState({
    code: '',
    description: '',
    quantity: '',
    from: '',
    to: '',
    type: '0',
    discount: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/discount-items`);
      setData(response.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/discount-items`, {
        code: formData.code,
        description: formData.description,
        quantity: Number(formData.quantity || 0),
        from: Number(formData.from || 0),
        to: Number(formData.to || 0),
        qty: Number(formData.quantity || 0),
        qty1: Number(formData.to || 0),
        type: Number(formData.type || 0),
        discount: Number(formData.discount || 0)
      });
      setFormData({ code: '', description: '', quantity: '', from: '', to: '', type: '0', discount: '' });
      setSelectedId('');
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!selectedId) {
      setError('Select a row first to delete.');
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/discount-items/${selectedId}`);
      setFormData({ code: '', description: '', quantity: '', from: '', to: '', type: '0', discount: '' });
      setSelectedId('');
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleClear = () => {
    setFormData({ code: '', description: '', quantity: '', from: '', to: '', type: '0', discount: '' });
    setSelectedId('');
    setError(null);
  };

  const handleImportClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const parseImportedType = (value) => {
    if (typeof value === 'number') return value;
    const v = String(value || '').trim().toLowerCase();
    if (v === '1' || v === 'amount') return 1;
    return 0;
  };

  const handleImportFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      let rows = [];

      if (file.name.toLowerCase().endsWith('.json')) {
        const parsed = JSON.parse(text);
        if (!Array.isArray(parsed)) {
          throw new Error('JSON import must be an array of items.');
        }
        rows = parsed;
      } else {
        const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
        if (lines.length < 2) {
          throw new Error('CSV must include a header and at least one row.');
        }

        const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
        rows = lines.slice(1).map((line) => {
          const cells = line.split(',').map((c) => c.trim());
          const get = (key) => cells[headers.indexOf(key)] || '';
          return {
            code: get('code'),
            description: get('description'),
            quantity: get('quantity'),
            from: get('from'),
            to: get('to'),
            type: get('type'),
            discount: get('discount')
          };
        });
      }

      const payloads = rows
        .filter((row) => String(row.code || '').trim())
        .map((row) => ({
          code: String(row.code || '').trim(),
          description: String(row.description || '').trim(),
          quantity: Number(row.quantity || 0),
          from: Number(row.from || 0),
          to: Number(row.to || 0),
          qty: Number(row.quantity || 0),
          qty1: Number(row.to || 0),
          type: Number(parseImportedType(row.type)),
          discount: Number(row.discount || 0)
        }));

      await Promise.all(payloads.map((payload) => axios.post(`${API_URL}/api/discount-items`, payload)));
      fetchData();
      setError(null);
    } catch (err) {
      setError(err.message || 'Import failed');
    } finally {
      event.target.value = '';
    }
  };

  if (loading) return <div className="page-content">Loading...</div>;
  if (error) return <div className="page-content">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Item Discount</h1>
        <p>Manage item discounts</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr 1fr 1fr auto auto auto auto', gap: '1rem', alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Code</label>
            <input
              type="text"
              className="input-field"
              placeholder="Item code"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Description</label>
            <input
              type="text"
              className="input-field"
              placeholder="Item description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Quantity</label>
            <input
              type="number"
              className="input-field"
              placeholder="Quantity"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>From</label>
            <input
              type="number"
              className="input-field"
              placeholder="From"
              value={formData.from}
              onChange={(e) => setFormData({ ...formData, from: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>To</label>
            <input
              type="number"
              className="input-field"
              placeholder="To"
              value={formData.to}
              onChange={(e) => setFormData({ ...formData, to: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Type</label>
            <select
              className="input-field"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="0">Percentage</option>
              <option value="1">Amount</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Discount</label>
            <input
              type="number"
              className="input-field"
              placeholder="Discount"
              value={formData.discount}
              onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ minWidth: '88px', height: '56px' }}>Save</button>
          <button type="button" className="btn btn-secondary" onClick={handleDelete} disabled={!selectedId} style={{ minWidth: '88px', height: '56px', opacity: selectedId ? 1 : 0.6 }}>Delete</button>
          <button type="button" className="btn btn-info" onClick={handleClear} style={{ minWidth: '88px', height: '56px' }}>Clear</button>
          <button type="button" className="btn btn-primary" onClick={handleImportClick} style={{ minWidth: '88px', height: '56px' }}>Import</button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.json"
            onChange={handleImportFile}
            style={{ display: 'none' }}
          />
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Code</th>
              <th>Description</th>
              <th>Quantity</th>
              <th>From</th>
              <th>To</th>
              <th>Type</th>
              <th>Discount</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item._id}
                style={{
                  borderBottom: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  backgroundColor: selectedId === item._id ? 'rgba(255, 255, 255, 0.06)' : 'transparent'
                }}
                onClick={() => {
                  setSelectedId(item._id);
                  setFormData({
                    code: item.code || '',
                    description: item.description || '',
                    quantity: item.quantity ?? item.qty ?? '',
                    from: item.from ?? '',
                    to: item.to ?? item.qty1 ?? '',
                    type: String(item.type ?? 0),
                    discount: item.discount ?? ''
                  });
                  setError(null);
                }}
              >
                <td style={{ padding: '1rem 0' }}>{item.code}</td>
                <td>{item.description || '-'}</td>
                <td>{item.quantity ?? item.qty ?? 0}</td>
                <td>{item.from ?? 0}</td>
                <td>{item.to ?? item.qty1 ?? 0}</td>
                <td>{Number(item.type || 0) === 0 ? 'Percentage' : 'Amount'}</td>
                <td>{item.discount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiscountItem;
