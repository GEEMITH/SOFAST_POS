import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const WorkerDetails = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    workerId: '',
    name: '',
    contactNumber: '',
    role: 'technician',
    commissionRate: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/workers`);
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
      await axios.post(`${API_URL}/api/workers`, {
        workerId: formData.workerId,
        name: formData.name,
        contactNumber: formData.contactNumber,
        role: formData.role,
        commissionRate: Number(formData.commissionRate || 0)
      });
      setFormData({ workerId: '', name: '', contactNumber: '', role: 'technician', commissionRate: 0 });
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
        <h1>Worker Details</h1>
        <p>Manage worker details</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem' }}>
          <input
            type="text"
            className="input-field"
            placeholder="Worker ID"
            value={formData.workerId}
            onChange={(e) => setFormData({ ...formData, workerId: e.target.value })}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Contact Number"
            value={formData.contactNumber}
            onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
          />
          <select
            className="input-field"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          >
            <option value="technician">Technician</option>
            <option value="sales">Sales</option>
            <option value="other">Other</option>
          </select>
          <input
            type="number"
            className="input-field"
            placeholder="Commission Rate"
            value={formData.commissionRate}
            onChange={(e) => setFormData({ ...formData, commissionRate: Number(e.target.value) })}
          />
          <button type="submit" className="btn btn-primary">Add Worker</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Worker ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Contact</th>
              <th>Commission</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0' }}>{item.workerId}</td>
                <td>{item.name}</td>
                <td>{item.role}</td>
                <td>{item.contactNumber}</td>
                <td>{item.commissionRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WorkerDetails;
