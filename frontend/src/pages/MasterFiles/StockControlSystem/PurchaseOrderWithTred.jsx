import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_URL from '../../../config';
import './PurchaseOrderWithTred.css';

const PurchaseOrderWithTred = () => {
  const [formData, setFormData] = useState({
    fromDate: '',
    toDate: '',
    supplierCode: '',
    poNumber: ''
  });
  const [suppliers, setSuppliers] = useState([]);
  const [purchaseOrders, setPurchaseOrders] = useState([]);
  const [filteredPurchaseOrders, setFilteredPurchaseOrders] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    setFormData(prev => ({
      ...prev,
      fromDate: start.toISOString().slice(0, 10),
      toDate: today.toISOString().slice(0, 10)
    }));

    fetchSuppliers();
    fetchPurchaseOrders();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/suppliers`);
      setSuppliers(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setSuppliers([]);
      setError('Failed to load suppliers');
    }
  };

  const fetchPurchaseOrders = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/pos`);
      const data = Array.isArray(response.data) ? response.data : [];
      setPurchaseOrders(data);
      setFilteredPurchaseOrders(data);
    } catch (err) {
      setPurchaseOrders([]);
      setFilteredPurchaseOrders([]);
      setError('Failed to load purchase orders');
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNew = () => {
    setFormData({
      fromDate: formData.fromDate,
      toDate: formData.toDate,
      supplierCode: '',
      poNumber: ''
    });
    setFilteredPurchaseOrders(purchaseOrders);
    setError('');
    setMessage('');
  };

  const filterOrders = () => {
    const from = formData.fromDate ? new Date(formData.fromDate) : null;
    const to = formData.toDate ? new Date(formData.toDate) : null;

    return purchaseOrders.filter(order => {
      const orderDate = order.date ? new Date(order.date) : null;
      const supplierMatches = !formData.supplierCode || (order.supplierCode === formData.supplierCode);
      const poMatches = !formData.poNumber || (order.poNumber === formData.poNumber);
      const fromMatches = !from || !orderDate || orderDate >= from;
      const toMatches = !to || !orderDate || orderDate <= new Date(to.setHours(23, 59, 59, 999));
      return supplierMatches && poMatches && fromMatches && toMatches;
    });
  };

  const handleSave = () => {
    if (!formData.fromDate || !formData.toDate || !formData.supplierCode) {
      setError('Please select from date, to date, and supplier');
      return;
    }

    localStorage.setItem('purchase-order-with-trend', JSON.stringify(formData));
    setMessage('Filter criteria saved');
    setError('');
  };

  const handleView = () => {
    if (!formData.fromDate || !formData.toDate || !formData.supplierCode) {
      setError('Please select from date, to date, and supplier');
      return;
    }
    setFilteredPurchaseOrders(filterOrders());
    setMessage('');
    setError('');
  };

  const handleExcel = () => {
    const rows = filteredPurchaseOrders.length ? filteredPurchaseOrders : purchaseOrders;
    if (!rows.length) {
      setError('No purchase orders available to export');
      return;
    }

    const csvRows = [
      ['PO Number', 'Supplier', 'Date', 'Status'].join(','),
      ...rows.map(order => [
        order.poNumber || '',
        order.supplierCode || '',
        order.date ? new Date(order.date).toLocaleDateString() : '',
        order.status || ''
      ].join(','))
    ];

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = 'purchase-order-with-trend.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const supplierLabel = (supplier) => supplier.name || supplier.description || supplier.code || supplier.suppCode || 'Supplier';

  return (
    <div className="page-container purchase-order-with-trend-page">
      <div className="page-header">
        <h1>Purchase Order - With Trend</h1>
        <p>Filter purchase orders by date range and supplier</p>
      </div>

      {error && <div className="po-alert">{error}</div>}
      {message && <div className="po-success">{message}</div>}

      <div className="po-filter-panel">
        <div className="po-top-row">
          <div className="po-field">
            <label>From</label>
            <input type="date" name="fromDate" value={formData.fromDate} onChange={handleInputChange} />
          </div>

          <div className="po-field">
            <label>To</label>
            <input type="date" name="toDate" value={formData.toDate} onChange={handleInputChange} />
          </div>

          <div className="po-field po-supplier-field">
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

          <div className="po-actions">
            <button type="button" onClick={handleSave} className="btn btn-save">Save</button>
            <button type="button" onClick={handleNew} className="btn btn-new">New</button>
            <button type="button" onClick={handleView} className="btn btn-view">View</button>
            <button type="button" onClick={handleExcel} className="btn btn-excel">Excel</button>
          </div>
        </div>

        <div className="po-divider" />

        <div className="po-bottom-row">
          <div className="po-field po-po-field">
            <label>P.O</label>
            <select name="poNumber" value={formData.poNumber} onChange={handleInputChange}>
              <option value="">Select P.O</option>
              {purchaseOrders.map(order => (
                <option key={order._id} value={order.poNumber}>
                  {order.poNumber}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="po-list-panel">
        <div className="po-list-header">
          <h3>Matching Purchase Orders</h3>
          <span>{filteredPurchaseOrders.length || purchaseOrders.length} records</span>
        </div>
        <div className="po-table-wrap">
          <table className="po-table">
            <thead>
              <tr>
                <th>P.O</th>
                <th>Supplier</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {(filteredPurchaseOrders.length ? filteredPurchaseOrders : purchaseOrders).length === 0 ? (
                <tr>
                  <td colSpan="4" className="po-empty">No purchase orders available</td>
                </tr>
              ) : (
                (filteredPurchaseOrders.length ? filteredPurchaseOrders : purchaseOrders).map(order => (
                  <tr key={order._id}>
                    <td>{order.poNumber}</td>
                    <td>{order.supplierCode}</td>
                    <td>{order.date ? new Date(order.date).toLocaleDateString() : '-'}</td>
                    <td>{order.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrderWithTred;
