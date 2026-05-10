import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';
import './DamageClaimsClaim.css';

const DamageClaimsClaim = () => {
  const [claims, setClaims] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    invoiceNo: '',
    code: '',
    description: '',
    qty: '',
    referenceNo: '',
    creditNote: '',
    amount: ''
  });

  useEffect(() => {
    fetchClaims();
    fetchInvoices();
  }, []);

  const fetchClaims = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/claims`);
      setClaims(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError('Failed to load claims');
      setClaims([]);
    }
  };

  const fetchInvoices = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/invoices`);
      setInvoices(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error('Failed to fetch invoices:', err);
      setInvoices([]);
    }
  };

  const handleNew = () => {
    setFormData({
      invoiceNo: '',
      code: '',
      description: '',
      qty: '',
      referenceNo: '',
      creditNote: '',
      amount: ''
    });
    setSelectedId(null);
    setError('');
  };

  const handleSave = async () => {
    if (!formData.invoiceNo || !formData.code || !formData.description || !formData.qty || !formData.referenceNo || !formData.amount) {
      setError('All required fields must be filled');
      return;
    }

    try {
      const payload = {
        invoiceNo: formData.invoiceNo,
        code: formData.code,
        description: formData.description,
        qty: parseInt(formData.qty),
        referenceNo: formData.referenceNo,
        creditNote: formData.creditNote || '',
        amount: parseFloat(formData.amount)
      };

      if (selectedId) {
        // Update existing claim
        const response = await axios.put(`${API_URL}/api/claims/${selectedId}`, payload);
        setClaims(claims.map(c => c._id === selectedId ? response.data : c));
      } else {
        // Create new claim
        const response = await axios.post(`${API_URL}/api/claims`, payload);
        setClaims([response.data, ...claims]);
      }
      handleNew();
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save claim');
    }
  };

  const handleDelete = async () => {
    if (!selectedId) {
      setError('Please select a claim to delete');
      return;
    }

    if (window.confirm('Are you sure you want to delete this claim?')) {
      try {
        await axios.delete(`${API_URL}/api/claims/${selectedId}`);
        setClaims(claims.filter(c => c._id !== selectedId));
        handleNew();
        setError('');
      } catch (err) {
        setError('Failed to delete claim');
      }
    }
  };

  const handleRowClick = (claim) => {
    setSelectedId(claim._id);
    setFormData({
      invoiceNo: claim.invoiceNo,
      code: claim.code,
      description: claim.description,
      qty: claim.qty,
      referenceNo: claim.referenceNo,
      creditNote: claim.creditNote || '',
      amount: claim.amount
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="damage-claims-claim-container">
      <h2>Damage Claims - Claim</h2>
      <p className="subtitle">Manage damage claims with invoice and item details</p>

      {error && <div className="error-box">{error}</div>}

      <div className="form-section">
        <div className="form-row">
          <div className="form-group">
            <label>Invoice No: *</label>
            <select
              name="invoiceNo"
              value={formData.invoiceNo}
              onChange={handleInputChange}
              className="form-input"
            >
              <option value="">Select Invoice</option>
              {invoices.map(inv => (
                <option key={inv._id} value={inv.invoiceNo}>{inv.invoiceNo}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Code: *</label>
            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter code"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Description: *</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter description"
            />
          </div>

          <div className="form-group">
            <label>Qty: *</label>
            <input
              type="number"
              name="qty"
              value={formData.qty}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter quantity"
              min="1"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Reference No: *</label>
            <input
              type="text"
              name="referenceNo"
              value={formData.referenceNo}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter reference number"
            />
          </div>

          <div className="form-group">
            <label>Credit Note:</label>
            <input
              type="text"
              name="creditNote"
              value={formData.creditNote}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter credit note"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Amount: *</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter amount"
              step="0.01"
              min="0"
            />
          </div>
        </div>
      </div>

      <div className="button-group">
        <button onClick={handleNew} className="btn btn-new">New</button>
        <button onClick={handleSave} className="btn btn-save">Save</button>
        <button onClick={handleDelete} className="btn btn-delete">Delete</button>
      </div>

      <div className="table-section">
        <h3>Saved Claims</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Invoice No</th>
              <th>Code</th>
              <th>Description</th>
              <th>Qty</th>
              <th>Reference No</th>
              <th>Credit Note</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {claims.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No claims added yet</td>
              </tr>
            ) : (
              claims.map(claim => (
                <tr
                  key={claim._id}
                  className={selectedId === claim._id ? 'selected-row' : ''}
                  onClick={() => handleRowClick(claim)}
                >
                  <td>{claim.invoiceNo}</td>
                  <td>{claim.code}</td>
                  <td>{claim.description}</td>
                  <td>{claim.qty}</td>
                  <td>{claim.referenceNo}</td>
                  <td>{claim.creditNote}</td>
                  <td>{claim.amount}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DamageClaimsClaim;
