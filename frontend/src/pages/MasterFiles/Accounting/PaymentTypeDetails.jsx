import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const PaymentTypeDetails = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [groups, setGroups] = useState([]);
  const [formData, setFormData] = useState({ code: '', description: '', groupCode: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [typesRes, groupsRes] = await Promise.all([
        axios.get(`${API_URL}/api/payment-types`),
        axios.get(`${API_URL}/api/payment-type-groups`)
      ]);
      setData(typesRes.data || []);
      setGroups(groupsRes.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/payment-types`, formData);
      setFormData({ code: '', description: '', groupCode: '' });
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/payment-types/${id}`);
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
        <h1>Payment Type Details</h1>
        <p>Manage payment type details</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem' }}>
          <input
            type="text"
            className="input-field"
            placeholder="Code"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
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
          <select
            className="input-field"
            value={formData.groupCode}
            onChange={(e) => setFormData({ ...formData, groupCode: e.target.value })}
            required
          >
            <option value="">Select Group</option>
            {groups.map((group) => (
              <option key={group._id} value={group.code}>
                {group.description} ({group.code})
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">Add Type</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Code</th>
              <th>Description</th>
              <th>Group</th>
              <th style={{ width: '120px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => {
              const group = groups.find((g) => g.code === item.groupCode);
              return (
                <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{item.code}</td>
                  <td>{item.description}</td>
                  <td>{group ? `${group.description} (${group.code})` : item.groupCode}</td>
                  <td>
                    <button className="btn btn-secondary" onClick={() => handleDelete(item._id)}>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentTypeDetails;
