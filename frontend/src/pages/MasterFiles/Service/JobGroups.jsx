import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const JobGroups = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    jg: '',
    description: '',
    code: '',
    qty: 0,
    discount: 0,
    type: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/job-groups`);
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
      await axios.post(`${API_URL}/api/job-groups`, {
        jg: formData.jg,
        description: formData.description,
        code: formData.code,
        qty: Number(formData.qty || 0),
        discount: Number(formData.discount || 0),
        type: Number(formData.type || 0)
      });
      setFormData({ jg: '', description: '', code: '', qty: 0, discount: 0, type: 0 });
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/job-groups/${id}`);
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
        <h1>Job Groups</h1>
        <p>Manage job groups</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr 1fr auto', gap: '1rem' }}>
          <input
            type="text"
            className="input-field"
            placeholder="Group Code (JG)"
            value={formData.jg}
            onChange={(e) => setFormData({ ...formData, jg: e.target.value })}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Item Code"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Qty"
            value={formData.qty}
            onChange={(e) => setFormData({ ...formData, qty: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Discount"
            value={formData.discount}
            onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: Number(e.target.value) })}
          />
          <button type="submit" className="btn btn-primary">Add Group</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>JG</th>
              <th>Description</th>
              <th>Item Code</th>
              <th>Qty</th>
              <th>Discount</th>
              <th>Type</th>
              <th style={{ width: '120px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0' }}>{item.jg}</td>
                <td>{item.description}</td>
                <td>{item.code}</td>
                <td>{item.qty}</td>
                <td>{item.discount}</td>
                <td>{item.type}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => handleDelete(item._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobGroups;
