import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const ServiceJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [customers, setCustomers] = useState([]);

  const [formData, setFormData] = useState({
    customerCode: '',
    customerName: '',
    address: '',
    telephone: '',
    vehicleNo: '',
    jobType: 'Service',
    isCompleted: false
  });

  const fetchData = async () => {
    try {
      const [jobsRes, custRes] = await Promise.all([
        axios.get(`${API_URL}/api/jobs`),
        axios.get(`${API_URL}/api/customers`)
      ]);
      setJobs(jobsRes.data);
      setCustomers(custRes.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/jobs`, formData);
      alert('Job Registered Successfully!');
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to register job');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Workshop & Service Jobs</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Register New Job'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <select className="input-field" onChange={e => {
              const c = customers.find(x => x.customerCode === e.target.value);
              setFormData({...formData, customerCode: e.target.value, customerName: c?.name || '', address: c?.address || '', telephone: c?.telephoneNumbers?.[0] || ''});
            }} required>
              <option value="">Select Customer</option>
              {customers.map(c => <option key={c._id} value={c.customerCode}>{c.name} ({c.customerCode})</option>)}
            </select>
            <input type="text" className="input-field" placeholder="Vehicle Number (e.g. WP ABC-1234)" value={formData.vehicleNo} onChange={e => setFormData({...formData, vehicleNo: e.target.value})} required />
            <input type="text" className="input-field" placeholder="Customer Name" value={formData.customerName} readOnly />
            <input type="text" className="input-field" placeholder="Telephone" value={formData.telephone} readOnly />
            <input type="text" className="input-field" placeholder="Address" value={formData.address} readOnly style={{ gridColumn: 'span 2' }} />
            
            <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Register Job Entry</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading Jobs...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Job No</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map(j => (
                <tr key={j._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0', fontWeight: 'bold' }}>{j.jobNo}</td>
                  <td>{new Date(j.date).toLocaleDateString()}</td>
                  <td>{j.customerName}</td>
                  <td style={{ fontWeight: 'bold', color: 'var(--accent-primary)' }}>{j.vehicleNo}</td>
                  <td>
                    <span className="badge" style={{ background: j.isCompleted ? 'var(--success)' : 'var(--warning)', color: 'white' }}>
                      {j.isCompleted ? 'Completed' : 'In Progress'}
                    </span>
                  </td>
                  <td><button className="btn btn-secondary" style={{ padding: '0.2rem 0.5rem' }}>View Details</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ServiceJobs;
