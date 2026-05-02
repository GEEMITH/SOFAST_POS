import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const CustomerMasterFile = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    address: '',
    telephone: '',
    vatNo: '',
    route: '',
    category: '',
    dueAmount: 0,
    creditLimit: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/customers`);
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
      await axios.post(`${API_URL}/api/customers`, {
        code: formData.code,
        name: formData.name,
        address: formData.address,
        telephone: formData.telephone,
        vatNo: formData.vatNo,
        route: formData.route,
        category: formData.category,
        dueAmount: Number(formData.dueAmount || 0),
        creditLimit: Number(formData.creditLimit || 0)
      });
      setFormData({
        code: '',
        name: '',
        address: '',
        telephone: '',
        vatNo: '',
        route: '',
        category: '',
        dueAmount: 0,
        creditLimit: 0
      });
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="page-content">Loading...</div>;
  if (error) return <div className="page-content">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Customer Master File</h1>
        <p>Manage customer master data</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <input
            type="text"
            className="input-field"
            placeholder="Customer Code"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Customer Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
          <input
            type="text"
            className="input-field"
            placeholder="Telephone"
            value={formData.telephone}
            onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
          />
          <input
            type="text"
            className="input-field"
            placeholder="VAT No"
            value={formData.vatNo}
            onChange={(e) => setFormData({ ...formData, vatNo: e.target.value })}
          />
          <input
            type="text"
            className="input-field"
            placeholder="Route"
            value={formData.route}
            onChange={(e) => setFormData({ ...formData, route: e.target.value })}
          />
          <input
            type="text"
            className="input-field"
            placeholder="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Due Amount"
            value={formData.dueAmount}
            onChange={(e) => setFormData({ ...formData, dueAmount: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Credit Limit"
            value={formData.creditLimit}
            onChange={(e) => setFormData({ ...formData, creditLimit: Number(e.target.value) })}
          />
          <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Add Customer</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Code</th>
              <th>Name</th>
              <th>Telephone</th>
              <th>Route</th>
              <th>Category</th>
              <th>Due Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0' }}>{item.code}</td>
                <td>{item.name}</td>
                <td>{item.telephone}</td>
                <td>{item.route}</td>
                <td>{item.category}</td>
                <td>Rs. {Number(item.dueAmount || 0).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerMasterFile;
