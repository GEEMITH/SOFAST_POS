import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const MasterData = () => {
  const [activeTab, setActiveTab] = useState('colors');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ code: '', description: '' });

  const tabs = [
    { id: 'colors', label: 'Item Colors', endpoint: 'colors' },
    { id: 'jobGroups', label: 'Service Job Groups', endpoint: 'job-groups' },
    { id: 'jobTypes', label: 'Service Job Types', endpoint: 'job-types' },
    { id: 'cusCategories', label: 'Customer Categories', endpoint: 'cus-categories' },
    { id: 'adjTypes', label: 'Adjustment Reasons', endpoint: 'adj-types' },
    { id: 'brands', label: 'Brands', endpoint: 'brands' },
    { id: 'models', label: 'Models', endpoint: 'models' },
    { id: 'serviceLimits', label: 'Service Limits', endpoint: 'service-limits' },
    { id: 'locations', label: 'Locations', endpoint: 'locations' },
    { id: 'banks', label: 'Banks', endpoint: 'banks' }
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const activeEndpoint = tabs.find(t => t.id === activeTab).endpoint;
      const { data } = await axios.get(`${API_URL}/api/${activeEndpoint}`);
      setData(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const activeEndpoint = tabs.find(t => t.id === activeTab).endpoint;
      await axios.post(`${API_URL}/api/${activeEndpoint}`, formData);
      setFormData({ code: '', description: '' });
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Save failed');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Master Data Management (Setup)</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : `+ Add New ${tabs.find(t => t.id === activeTab).label}`}
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {tabs.map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{ 
              padding: '0.5rem 1rem', 
              background: activeTab === tab.id ? 'var(--accent-primary)' : 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border-color)',
              color: 'white',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem' }}>
            <input 
              type="text" className="input-field" placeholder="Code" 
              value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} required 
            />
            <input 
              type="text" className="input-field" placeholder="Description / Name" 
              value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required 
            />
            <button type="submit" className="btn btn-primary">Save Entry</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading master data...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Code</th>
                <th>Description / Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, idx) => (
                <tr key={item._id || idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0', fontWeight: 'bold' }}>{item.code || item.jg}</td>
                  <td>{item.description || item.name}</td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: '0.2rem 0.5rem', marginRight: '0.5rem' }}>Edit</button>
                    <button className="btn btn-secondary" style={{ padding: '0.2rem 0.5rem', color: 'var(--danger)' }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default MasterData;
