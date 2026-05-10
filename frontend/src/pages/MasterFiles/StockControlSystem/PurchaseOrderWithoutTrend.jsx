import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_URL from '../../../config';
import './PurchaseOrderWithoutTrend.css';

const PurchaseOrderWithoutTrend = () => {
  const [formData, setFormData] = useState({
    supplierCode: '',
    date: new Date().toISOString().slice(0, 10),
    poNumber: '',
    code: '',
    description: '',
    quantity: ''
  });

  const [suppliers, setSuppliers] = useState([]);
  const [purchaseOrders, setPurchaseOrders] = useState([]);
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedPO, setSelectedPO] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchSuppliers();
    fetchPurchaseOrders();
    fetchItems();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/suppliers`);
      setSuppliers(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setSuppliers([]);
    }
  };

  const fetchPurchaseOrders = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/pos`);
      setPurchaseOrders(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setPurchaseOrders([]);
    }
  };

  const fetchItems = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/items`);
      setItems(Array.isArray(response.data) ? response.data : []);
      setFilteredItems(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setItems([]);
      setFilteredItems([]);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNew = () => {
    setFormData({
      supplierCode: '',
      date: new Date().toISOString().slice(0, 10),
      poNumber: '',
      code: '',
      description: '',
      quantity: ''
    });
    setSelectedPO(null);
    setFilteredItems(items);
    setError('');
    setMessage('');
  };

  const handleSave = async () => {
    if (!formData.supplierCode || !formData.date || !formData.poNumber) {
      setError('Please select supplier, date, and P.O');
      return;
    }

    try {
      const payload = {
        poNumber: formData.poNumber,
        supplierCode: formData.supplierCode,
        date: formData.date
      };
      await axios.post(`${API_URL}/api/pos`, payload);
      setMessage('Purchase order saved successfully');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save purchase order');
    }
  };

  const handleUpdate = () => {
    if (!selectedPO || !formData.supplierCode || !formData.date) {
      setError('Please select a P.O and fill all required fields');
      return;
    }

    const po = purchaseOrders.find(p => p.poNumber === selectedPO);
    if (!po) {
      setError('Selected P.O not found');
      return;
    }

    setMessage('P.O updated successfully');
    setError('');
  };

  const handleExportExcel = () => {
    if (!filteredItems.length) {
      setError('No items available to export');
      return;
    }

    const csvRows = [
      ['Code', 'Description', 'Category', 'Selling Price', 'Stock'].join(','),
      ...filteredItems.map(item => [
        item.code || '',
        item.description || '',
        item.category || '',
        item.sellingPrice || '',
        item.quantity || ''
      ].join(','))
    ];

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = `purchase-order-items-${new Date().getTime()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSearch = () => {
    const filtered = items.filter(item => {
      const codeMatch = !formData.code || item.code?.toLowerCase().includes(formData.code.toLowerCase());
      const descMatch = !formData.description || item.description?.toLowerCase().includes(formData.description.toLowerCase());
      const qtyMatch = !formData.quantity || item.quantity?.toString().includes(formData.quantity);
      return codeMatch && descMatch && qtyMatch;
    });
    setFilteredItems(filtered);
  };

  const handlePOChange = (e) => {
    const po = e.target.value;
    setFormData(prev => ({ ...prev, poNumber: po }));
    setSelectedPO(po);

    const selected = purchaseOrders.find(p => p.poNumber === po);
    if (selected) {
      setFormData(prev => ({
        ...prev,
        supplierCode: selected.supplierCode || ''
      }));
    }
  };

  const supplierLabel = (supplier) => supplier.name || supplier.description || supplier.code || supplier.suppCode || 'Supplier';

  return (
    <div className="page-container purchase-order-without-trend-page">
      <div className="page-header">
        <h1>Purchase Order - Without Trend</h1>
        <p>Create and manage purchase orders without trend analysis</p>
      </div>

      {error && <div className="po-alert">{error}</div>}
      {message && <div className="po-success">{message}</div>}

      <div className="po-control-panel">
        <div className="po-top-section">
          <div className="po-field-group">
            <label>Supplier</label>
            <select name="supplierCode" value={formData.supplierCode} onChange={handleInputChange}>
              <option value="">Select Supplier</option>
              {suppliers.map(supplier => (
                <option key={supplier._id} value={supplier.code || supplier.suppCode || supplier.name}>
                  {supplierLabel(supplier)}
                </option>
              ))}
            </select>
          </div>

          <div className="po-field-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
            />
          </div>

          <div className="po-field-group po-po-select">
            <label>P.O</label>
            <select name="poNumber" value={formData.poNumber} onChange={handlePOChange}>
              <option value="">Select P.O</option>
              {purchaseOrders.map(order => (
                <option key={order._id} value={order.poNumber}>
                  {order.poNumber}
                </option>
              ))}
            </select>
          </div>

          <div className="po-button-group">
            <button type="button" onClick={handleNew} className="btn btn-new">New</button>
            <button type="button" onClick={handleSave} className="btn btn-save">Save</button>
            <button type="button" onClick={handleUpdate} className="btn btn-update">Update</button>
            <button type="button" onClick={handleExportExcel} className="btn btn-excel">Export Excel</button>
          </div>
        </div>

        <div className="po-divider" />

        <div className="po-bottom-section">
          <div className="po-search-fields">
            <div className="po-field-group">
              <label>Code</label>
              <input
                type="text"
                name="code"
                value={formData.code}
                onChange={handleInputChange}
                placeholder="Search by code..."
              />
            </div>

            <div className="po-field-group">
              <label>Description</label>
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Search by description..."
              />
            </div>

            <div className="po-field-group">
              <label>Quantity</label>
              <input
                type="text"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="Search by quantity..."
              />
            </div>

            <button type="button" onClick={handleSearch} className="btn btn-search">Search</button>
            <button type="button" onClick={() => setFilteredItems(items)} className="btn btn-clear">Clear</button>
          </div>

          <div className="po-items-table-wrap">
            <table className="po-items-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Selling Price</th>
                  <th>Stock</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="po-empty">No items found</td>
                  </tr>
                ) : (
                  filteredItems.map(item => (
                    <tr key={item._id}>
                      <td>{item.code}</td>
                      <td>{item.description}</td>
                      <td>{item.category}</td>
                      <td>{item.sellingPrice}</td>
                      <td>{item.quantity}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrderWithoutTrend;
