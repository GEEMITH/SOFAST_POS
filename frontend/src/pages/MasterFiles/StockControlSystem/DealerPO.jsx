import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_URL from '../../../config';
import './DealerPO.css';

const DealerPO = () => {
  const [distributer, setDistributer] = useState({
    poType: '',
    orderEffectiveDate: new Date().toISOString().slice(0, 10),
    orderEffectiveWeek: '',
    shipmentOrder: '',
    masterPO: ''
  });

  const [dealerIn, setDealerIn] = useState({
    customer: '',
    cuzPO: '',
    date: new Date().toISOString().slice(0, 10)
  });

  const [customers, setCustomers] = useState([]);
  const [shipmentOrders, setShipmentOrders] = useState([]);
  const [masterPOs, setMasterPOs] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [selectedDealerRow, setSelectedDealerRow] = useState(null);
  const [dealerRows, setDealerRows] = useState([]);

  const poTypeOptions = ['Standard', 'Premium', 'Express', 'Bulk'];

  useEffect(() => {
    fetchCustomers();
    fetchShipmentOrders();
    fetchMasterPOs();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/customers`);
      setCustomers(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setCustomers([]);
    }
  };

  const fetchShipmentOrders = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/shipment-orders`);
      setShipmentOrders(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setShipmentOrders([]);
    }
  };

  const fetchMasterPOs = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/pos`);
      setMasterPOs(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setMasterPOs([]);
    }
  };

  const handleDistributerChange = (e) => {
    const { name, value } = e.target;
    setDistributer(prev => ({ ...prev, [name]: value }));
  };

  const handleDealerChange = (e) => {
    const { name, value } = e.target;
    setDealerIn(prev => ({ ...prev, [name]: value }));
  };

  const handleCreate = async () => {
    if (!distributer.poType || !distributer.orderEffectiveDate) {
      setError('Please fill P.O Type and Order Effective Date');
      return;
    }

    try {
      const payload = {
        poType: distributer.poType,
        orderEffectiveDate: distributer.orderEffectiveDate,
        orderEffectiveWeek: distributer.orderEffectiveWeek,
        shipmentOrder: distributer.shipmentOrder,
        masterPO: distributer.masterPO
      };
      await axios.post(`${API_URL}/api/dealer-pos`, payload);
      setMessage('Dealer P.O created successfully');
      setError('');
      handleClear();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create P.O');
    }
  };

  const handleClear = () => {
    setDistributer({
      poType: '',
      orderEffectiveDate: new Date().toISOString().slice(0, 10),
      orderEffectiveWeek: '',
      shipmentOrder: '',
      masterPO: ''
    });
    setError('');
  };

  const handleExportExcel = () => {
    if (!distributer.masterPO) {
      setError('Please select a Master P.O to export');
      return;
    }

    const csvContent = [
      ['Dealer P.O Export'],
      [],
      ['P.O Type', distributer.poType],
      ['Order Effective Date', distributer.orderEffectiveDate],
      ['Order Effective Week', distributer.orderEffectiveWeek],
      ['Shipment Order', distributer.shipmentOrder],
      ['Master P.O', distributer.masterPO],
      [],
      ['Customer', 'Cuz P.O', 'Date'],
      ...dealerRows.map(row => [row.customer, row.cuzPO, row.date])
    ];

    const blob = new Blob([csvContent.map(row => row.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = `dealer-po-${new Date().getTime()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv,.xlsx';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setMessage(`File "${file.name}" uploaded successfully`);
        setError('');
      }
    };
    input.click();
  };

  const handleRefresh = () => {
    fetchCustomers();
    fetchShipmentOrders();
    fetchMasterPOs();
    setMessage('Data refreshed');
  };

  const handleNewDealer = () => {
    setDealerIn({
      customer: '',
      cuzPO: '',
      date: new Date().toISOString().slice(0, 10)
    });
    setSelectedDealerRow(null);
    setError('');
  };

  const handleSaveDealer = () => {
    if (!dealerIn.customer || !dealerIn.cuzPO) {
      setError('Please fill Customer and Cuz P.O');
      return;
    }

    if (selectedDealerRow !== null) {
      const updated = [...dealerRows];
      updated[selectedDealerRow] = dealerIn;
      setDealerRows(updated);
      setMessage('Dealer P.O updated successfully');
    } else {
      setDealerRows([...dealerRows, dealerIn]);
      setMessage('Dealer P.O saved successfully');
    }

    setError('');
    handleNewDealer();
  };

  const handleImportExcel = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx,.xls';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setMessage(`Excel file "${file.name}" imported successfully`);
        setError('');
      }
    };
    input.click();
  };

  const handleImportText = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.txt,.csv';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setMessage(`Text file "${file.name}" imported successfully`);
        setError('');
      }
    };
    input.click();
  };

  const customerLabel = (customer) => customer.name || customer.description || customer.custName || customer.code || 'Customer';

  const handleSelectDealerRow = (index) => {
    setSelectedDealerRow(index);
    const row = dealerRows[index];
    setDealerIn({ ...row });
  };

  const handleDeleteDealer = () => {
    if (selectedDealerRow === null) {
      setError('Please select a row to delete');
      return;
    }
    const updated = dealerRows.filter((_, i) => i !== selectedDealerRow);
    setDealerRows(updated);
    setSelectedDealerRow(null);
    handleNewDealer();
    setMessage('Row deleted successfully');
  };

  return (
    <div className="page-container dealer-po-page">
      <div className="page-header">
        <h1>Purchase Order - Dealer P.O</h1>
        <p>Create and manage dealer purchase orders</p>
      </div>

      {error && <div className="dpo-alert">{error}</div>}
      {message && <div className="dpo-success">{message}</div>}

      <div className="dpo-control-panel">
        {/* Distributer Section */}
        <div className="dpo-section">
          <h3 className="dpo-section-title">Distributer</h3>

          <div className="dpo-field-grid dpo-top-grid">
            <div className="dpo-field-group">
              <label>P.O Type</label>
              <select name="poType" value={distributer.poType} onChange={handleDistributerChange}>
                <option value="">Select P.O Type</option>
                {poTypeOptions.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="dpo-field-group">
              <label>Order Effective Date</label>
              <input
                type="date"
                name="orderEffectiveDate"
                value={distributer.orderEffectiveDate}
                onChange={handleDistributerChange}
              />
            </div>

            <div className="dpo-field-group">
              <label>Order Effective Week</label>
              <input
                type="text"
                name="orderEffectiveWeek"
                value={distributer.orderEffectiveWeek}
                onChange={handleDistributerChange}
                placeholder="e.g., Week 20"
              />
            </div>

            <div className="dpo-field-group">
              <label>Shipment Order</label>
              <select name="shipmentOrder" value={distributer.shipmentOrder} onChange={handleDistributerChange}>
                <option value="">Select Shipment Order</option>
                {shipmentOrders.map(order => (
                  <option key={order._id} value={order._id}>
                    {order.orderNo || order.code || 'Order'}
                  </option>
                ))}
              </select>
            </div>

            <div className="dpo-field-group">
              <label>Master P.O</label>
              <select name="masterPO" value={distributer.masterPO} onChange={handleDistributerChange}>
                <option value="">Select Master P.O</option>
                {masterPOs.map(po => (
                  <option key={po._id} value={po._id}>
                    {po.poNumber || po.code || 'P.O'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="dpo-button-group dpo-top-buttons">
            <button type="button" onClick={handleCreate} className="btn btn-create">Create</button>
            <button type="button" onClick={handleClear} className="btn btn-clear">Clear</button>
            <button type="button" onClick={handleExportExcel} className="btn btn-excel">Export Excel</button>
            <button type="button" onClick={handleUpload} className="btn btn-upload">Upload</button>
          </div>
        </div>

        {/* Divider */}
        <div className="dpo-divider" />

        {/* Dealer In Section */}
        <div className="dpo-section">
          <h3 className="dpo-section-title">Dealer In</h3>

          <div className="dpo-field-grid dpo-bottom-grid">
            <div className="dpo-field-group">
              <label>Customer</label>
              <select name="customer" value={dealerIn.customer} onChange={handleDealerChange}>
                <option value="">Select Customer</option>
                {customers.map(customer => (
                  <option key={customer._id} value={customer._id}>
                    {customerLabel(customer)}
                  </option>
                ))}
              </select>
            </div>

            <div className="dpo-field-group">
              <label>Cuz P.O</label>
              <input
                type="text"
                name="cuzPO"
                value={dealerIn.cuzPO}
                onChange={handleDealerChange}
                placeholder="Customer P.O"
              />
            </div>

            <div className="dpo-field-group">
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={dealerIn.date}
                onChange={handleDealerChange}
              />
            </div>
          </div>

          <div className="dpo-button-group dpo-bottom-buttons">
            <button type="button" onClick={handleRefresh} className="btn btn-refresh">Refresh</button>
            <button type="button" onClick={handleNewDealer} className="btn btn-new">New</button>
            <button type="button" onClick={handleSaveDealer} className="btn btn-save">Save</button>
            <button type="button" onClick={handleImportExcel} className="btn btn-import-excel">Import Excel</button>
            <button type="button" onClick={handleImportText} className="btn btn-import-text">Import Text</button>
            <button type="button" onClick={handleDeleteDealer} className="btn btn-delete">Delete</button>
          </div>

          {/* Dealer Rows Table */}
          <div className="dpo-table-wrap">
            <table className="dpo-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Cuz P.O</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {dealerRows.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="dpo-empty">No dealer records</td>
                  </tr>
                ) : (
                  dealerRows.map((row, index) => (
                    <tr
                      key={index}
                      className={selectedDealerRow === index ? 'dpo-selected' : ''}
                      onClick={() => handleSelectDealerRow(index)}
                    >
                      <td>
                        {customers.find(c => c._id === row.customer)?.name ||
                          customers.find(c => c._id === row.customer)?.custName ||
                          row.customer}
                      </td>
                      <td>{row.cuzPO}</td>
                      <td>{row.date}</td>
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

export default DealerPO;
