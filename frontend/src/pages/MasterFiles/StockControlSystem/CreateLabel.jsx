import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import API_URL from '../../../config';
import './CreateLabel.css';

const CreateLabel = () => {
  const [labels, setLabels] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState({
    product: '',
    grn: '',
    noLabels: '',
    cost: '',
    packQty: ''
  });
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const printRef = useRef();

  useEffect(() => {
    fetchLabels();
    fetchProducts();
  }, []);

  const fetchLabels = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/labels`);
      setLabels(response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (err) {
      setError('Failed to fetch labels');
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/items`);
      setProducts(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error('Failed to fetch products:', err);
      setProducts([]);
    }
  };

  const handleNew = () => {
    setFormData({ product: '', grn: '', noLabels: '', cost: '', packQty: '' });
    setSelectedId(null);
    setError('');
  };

  const handleClear = () => {
    setFormData({ product: '', grn: '', noLabels: '', cost: '', packQty: '' });
    setSelectedId(null);
    setError('');
  };

  const handleSave = async () => {
    if (!formData.product || !formData.grn || !formData.noLabels || !formData.cost || !formData.packQty) {
      setError('All fields are required');
      return;
    }

    try {
      const payload = {
        product: formData.product,
        grn: formData.grn,
        noLabels: parseInt(formData.noLabels),
        cost: parseFloat(formData.cost),
        packQty: parseInt(formData.packQty)
      };

      const response = await axios.post(`${API_URL}/api/labels`, payload);
      setLabels([response.data, ...labels]);
      handleClear();
      setError('');
    } catch (err) {
      setError('Failed to save label');
    }
  };

  const handleUpdate = async () => {
    if (!selectedId) {
      setError('Please select a label to update');
      return;
    }

    if (!formData.product || !formData.grn || !formData.noLabels || !formData.cost || !formData.packQty) {
      setError('All fields are required');
      return;
    }

    try {
      const payload = {
        product: formData.product,
        grn: formData.grn,
        noLabels: parseInt(formData.noLabels),
        cost: parseFloat(formData.cost),
        packQty: parseInt(formData.packQty)
      };

      const response = await axios.put(`${API_URL}/api/labels/${selectedId}`, payload);
      setLabels(labels.map(l => l._id === selectedId ? response.data : l));
      handleClear();
      setError('');
    } catch (err) {
      setError('Failed to update label');
    }
  };

  const handleDelete = async () => {
    if (!selectedId) {
      setError('Please select a label to delete');
      return;
    }

    if (window.confirm('Are you sure you want to delete this label?')) {
      try {
        await axios.delete(`${API_URL}/api/labels/${selectedId}`);
        setLabels(labels.filter(l => l._id !== selectedId));
        handleClear();
        setError('');
      } catch (err) {
        setError('Failed to delete label');
      }
    }
  };

  const handleRowClick = (label) => {
    setSelectedId(label._id);
    setFormData({
      product: label.product,
      grn: label.grn,
      noLabels: label.noLabels,
      cost: label.cost,
      packQty: label.packQty
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePrint = (format) => {
    if (!selectedId) {
      setError('Please select a label to print');
      return;
    }

    const label = labels.find(l => l._id === selectedId);
    if (!label) return;

    const printContent = getPrintContent(label, format);
    const printWindow = window.open('', '', 'height=400,width=600');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  const getPrintContent = (label, format) => {
    const productName = products.find(p => p.code === label.product)?.description || label.product;
    
    let html = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; margin: 10px; }
            .label { border: 1px solid #000; padding: 15px; margin: 10px; text-align: center; }
            .format1 { width: 200px; height: 150px; }
            .format2 { width: 150px; height: 100px; font-size: 12px; }
            .format3 { width: 100px; height: 80px; font-size: 10px; }
            .label-title { font-weight: bold; font-size: 16px; margin-bottom: 5px; }
            .label-info { font-size: 12px; margin: 5px 0; }
            .label-barcode { margin: 10px 0; font-size: 20px; font-weight: bold; }
          </style>
        </head>
        <body>
    `;

    const baseClass = format === 'Print 1' ? 'format1' : format === 'Print 2' ? 'format2' : 'format3';
    const count = format === 'Print 1' ? 1 : format === 'Print 2' ? 2 : 4;

    for (let i = 0; i < count; i++) {
      html += `
        <div class="label ${baseClass}">
          <div class="label-title">${productName}</div>
          <div class="label-info">GRN: ${label.grn}</div>
          <div class="label-info">Cost: Rs. ${label.cost}</div>
          <div class="label-info">Pack Qty: ${label.packQty}</div>
          <div class="label-barcode">${label.product}</div>
        </div>
      `;
    }

    html += `
        </body>
      </html>
    `;

    return html;
  };

  return (
    <div className="create-label-container">
      <h2>Create Label</h2>

      {error && <div className="error-box">{error}</div>}

      <div className="form-section">
        <div className="form-row">
          <div className="form-group">
            <label>Product:</label>
            <select
              name="product"
              value={formData.product}
              onChange={handleInputChange}
              className="form-input"
            >
              <option value="">Select Product</option>
              {products.map(p => (
                <option key={p._id} value={p.code}>{p.description}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>GRN:</label>
            <input
              type="text"
              name="grn"
              value={formData.grn}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter GRN number"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>NO.Labels:</label>
            <input
              type="number"
              name="noLabels"
              value={formData.noLabels}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter number of labels"
              min="1"
            />
          </div>

          <div className="form-group">
            <label>Cost:</label>
            <input
              type="number"
              name="cost"
              value={formData.cost}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter cost"
              step="0.01"
              min="0"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Pack Qty:</label>
            <input
              type="number"
              name="packQty"
              value={formData.packQty}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter pack quantity"
              min="1"
            />
          </div>
        </div>
      </div>

      <div className="button-group">
        <button onClick={handleNew} className="btn btn-new">New</button>
        <button onClick={handleSave} className="btn btn-save">Save</button>
        <button onClick={handleUpdate} className="btn btn-update">Update</button>
        <button onClick={handleDelete} className="btn btn-delete">Delete</button>
        <button onClick={handleClear} className="btn btn-clear">Clear</button>
        <button onClick={() => handlePrint('Print 1')} className="btn btn-print">Print 1</button>
        <button onClick={() => handlePrint('Print 2')} className="btn btn-print">Print 2</button>
        <button onClick={() => handlePrint('Print 3')} className="btn btn-print">Print 3</button>
      </div>

      <div className="table-section">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>GRN</th>
              <th>NO.Labels</th>
              <th>Cost</th>
              <th>Pack Qty</th>
            </tr>
          </thead>
          <tbody>
            {labels.map(label => (
              <tr
                key={label._id}
                className={selectedId === label._id ? 'selected-row' : ''}
                onClick={() => handleRowClick(label)}
              >
                <td>{label.product}</td>
                <td>{label.grn}</td>
                <td>{label.noLabels}</td>
                <td>{label.cost}</td>
                <td>{label.packQty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CreateLabel;
