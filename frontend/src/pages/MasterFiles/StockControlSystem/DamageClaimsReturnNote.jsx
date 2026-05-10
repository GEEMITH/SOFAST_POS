import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_URL from '../../../config';
import './DamageClaimsReturnNote.css';

const emptyHeader = {
  date: new Date().toISOString().slice(0, 10),
  supplierCode: '',
  damageNo: ''
};

const emptyDraft = {
  itemCode: '',
  description: '',
  reference: '',
  qty: '',
  cost: ''
};

const DamageClaimsReturnNote = () => {
  const [notes, setNotes] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [header, setHeader] = useState(emptyHeader);
  const [draft, setDraft] = useState(emptyDraft);
  const [lineItems, setLineItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [noteRes, supplierRes, itemRes] = await Promise.all([
        axios.get(`${API_URL}/api/damage-claim-return-notes`),
        axios.get(`${API_URL}/api/suppliers`),
        axios.get(`${API_URL}/api/items`)
      ]);

      setNotes(Array.isArray(noteRes.data) ? noteRes.data : []);
      setSuppliers(Array.isArray(supplierRes.data) ? supplierRes.data : []);
      setItems(Array.isArray(itemRes.data) ? itemRes.data : []);
    } catch (err) {
      setError('Failed to load return note data');
    }
  };

  const resetForm = () => {
    setSelectedId(null);
    setHeader(emptyHeader);
    setDraft(emptyDraft);
    setLineItems([]);
    setError('');
  };

  const handleNew = () => resetForm();

  const handleAddNote = () => {
    if (!draft.itemCode || !draft.qty || !draft.cost) {
      setError('Item code, quantity, and cost are required for the note line');
      return;
    }

    setLineItems(prev => [
      ...prev,
      {
        itemCode: draft.itemCode,
        description: draft.description,
        reference: draft.reference,
        qty: Number(draft.qty),
        cost: Number(draft.cost)
      }
    ]);
    setDraft(emptyDraft);
    setError('');
  };

  const handleSave = async () => {
    if (!header.date || !header.supplierCode || !header.damageNo) {
      setError('Date, Supplier, and Damage No are required');
      return;
    }

    if (lineItems.length === 0) {
      setError('Add at least one note line before saving');
      return;
    }

    try {
      const payload = {
        date: header.date,
        supplierCode: header.supplierCode,
        damageNo: header.damageNo,
        notes: lineItems
      };

      const response = await axios.post(`${API_URL}/api/damage-claim-return-notes`, payload);
      setNotes([response.data, ...notes]);
      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save return note');
    }
  };

  const handleUpdate = async () => {
    if (!selectedId) {
      setError('Select a return note to update');
      return;
    }

    if (!header.date || !header.supplierCode || !header.damageNo) {
      setError('Date, Supplier, and Damage No are required');
      return;
    }

    if (lineItems.length === 0) {
      setError('Add at least one note line before updating');
      return;
    }

    try {
      const payload = {
        date: header.date,
        supplierCode: header.supplierCode,
        damageNo: header.damageNo,
        notes: lineItems
      };

      const response = await axios.put(`${API_URL}/api/damage-claim-return-notes/${selectedId}`, payload);
      setNotes(notes.map(note => (note._id === selectedId ? response.data : note)));
      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update return note');
    }
  };

  const handleRowClick = (note) => {
    setSelectedId(note._id);
    setHeader({
      date: note.date ? new Date(note.date).toISOString().slice(0, 10) : '',
      supplierCode: note.supplierCode || '',
      damageNo: note.damageNo || ''
    });
    setLineItems(Array.isArray(note.notes) ? note.notes : []);
    setDraft(emptyDraft);
    setError('');
  };

  const handleItemChange = (value) => {
    const item = items.find(entry => entry.code === value);
    setDraft(prev => ({
      ...prev,
      itemCode: value,
      description: item?.description || prev.description
    }));
  };

  const selectedSupplierName = suppliers.find(supplier => supplier.code === header.supplierCode)?.name || '';

  return (
    <div className="return-note-page">
      <div className="page-header">
        <h1>Data Entry of Damage</h1>
        <p>Capture damage return notes with supplier and line details</p>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="entry-card">
        <div className="top-grid">
          <div className="field-group">
            <label>Date</label>
            <input
              type="date"
              value={header.date}
              onChange={e => setHeader(prev => ({ ...prev, date: e.target.value }))}
            />
          </div>

          <div className="field-group wide">
            <label>Supplier</label>
            <select
              value={header.supplierCode}
              onChange={e => setHeader(prev => ({ ...prev, supplierCode: e.target.value }))}
            >
              <option value="">Select Supplier</option>
              {suppliers.map(supplier => (
                <option key={supplier._id} value={supplier.code}>
                  {supplier.code} - {supplier.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label>Damage No</label>
            <input
              type="text"
              value={header.damageNo}
              onChange={e => setHeader(prev => ({ ...prev, damageNo: e.target.value }))}
              placeholder="Enter damage number"
            />
          </div>

          <div className="header-actions">
            <button type="button" className="btn btn-secondary" onClick={handleNew}>New</button>
            <button type="button" className="btn btn-primary" onClick={handleSave}>Save</button>
            <button type="button" className="btn btn-warning" onClick={handleUpdate}>Update</button>
          </div>
        </div>

        <div className="note-entry">
          <div className="field-group">
            <label>Item Code</label>
            <select value={draft.itemCode} onChange={e => handleItemChange(e.target.value)}>
              <option value="">Select Item</option>
              {items.map(item => (
                <option key={item._id} value={item.code}>
                  {item.code} - {item.description}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group description">
            <label>Description</label>
            <input
              type="text"
              value={draft.description}
              onChange={e => setDraft(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Item description"
            />
          </div>

          <div className="field-group">
            <label>Reference</label>
            <input
              type="text"
              value={draft.reference}
              onChange={e => setDraft(prev => ({ ...prev, reference: e.target.value }))}
              placeholder="Reference"
            />
          </div>

          <div className="field-group small">
            <label>Qty</label>
            <input
              type="number"
              min="0"
              value={draft.qty}
              onChange={e => setDraft(prev => ({ ...prev, qty: e.target.value }))}
              placeholder="Qty"
            />
          </div>

          <div className="field-group small">
            <label>Cost</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={draft.cost}
              onChange={e => setDraft(prev => ({ ...prev, cost: e.target.value }))}
              placeholder="Cost"
            />
          </div>

          <div className="note-action-wrap">
            <button type="button" className="btn btn-accent" onClick={handleAddNote}>Add a Note</button>
          </div>
        </div>

        <div className="notes-grid-wrap">
          <table className="notes-grid">
            <thead>
              <tr>
                <th>Item Code</th>
                <th>Description</th>
                <th>Reference</th>
                <th>Qty</th>
                <th>Cost</th>
              </tr>
            </thead>
            <tbody>
              {lineItems.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">No notes added yet</td>
                </tr>
              ) : (
                lineItems.map((line, index) => (
                  <tr key={`${line.itemCode}-${index}`}>
                    <td>{line.itemCode}</td>
                    <td>{line.description}</td>
                    <td>{line.reference}</td>
                    <td>{line.qty}</td>
                    <td>{line.cost}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="summary-bar">
          <span><strong>Supplier:</strong> {selectedSupplierName || 'Not selected'}</span>
          <span><strong>Lines:</strong> {lineItems.length}</span>
        </div>
      </div>

      <div className="saved-list-card">
        <div className="saved-list-header">
          <h3>Saved Return Notes</h3>
          <p>Select a row to edit</p>
        </div>

        <table className="saved-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Supplier</th>
              <th>Damage No</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {notes.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-state">No saved return notes</td>
              </tr>
            ) : (
              notes.map(note => (
                <tr
                  key={note._id}
                  className={selectedId === note._id ? 'selected-row' : ''}
                  onClick={() => handleRowClick(note)}
                >
                  <td>{note.date ? new Date(note.date).toLocaleDateString() : ''}</td>
                  <td>{note.supplierCode}</td>
                  <td>{note.damageNo}</td>
                  <td>{Array.isArray(note.notes) ? note.notes.length : 0}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DamageClaimsReturnNote;
