import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ code: '', name: '', address: '', telephone: '', telephone1: '', dueAmount: 0 });

  const fetchSuppliers = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/suppliers`);
      setSuppliers(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/api/suppliers/${editingId}`, formData);
      } else {
        await axios.post(`${API_URL}/api/suppliers`, formData);
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({ code: '', name: '', address: '', telephone: '', telephone1: '', dueAmount: 0 });
      fetchSuppliers();
    } catch (error) {
      alert('Save failed');
    }
  };

  const handleEdit = (s) => {
    setFormData(s);
    setEditingId(s._id);
    setShowForm(true);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Supplier Management</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add New Supplier'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input type="text" className="input-field" placeholder="Code" value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} required />
            <input type="text" className="input-field" placeholder="Supplier Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            <input type="text" className="input-field" placeholder="Address" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
            <input type="text" className="input-field" placeholder="Telephone 1" value={formData.telephone} onChange={e => setFormData({...formData, telephone: e.target.value})} />
            <input type="text" className="input-field" placeholder="Telephone 2" value={formData.telephone1} onChange={e => setFormData({...formData, telephone1: e.target.value})} />
            <input type="number" className="input-field" placeholder="Opening Balance (Due)" value={formData.dueAmount} onChange={e => setFormData({...formData, dueAmount: Number(e.target.value)})} />
            <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Save Supplier</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading Suppliers...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Code</th>
                <th>Supplier Name</th>
                <th>Telephone</th>
                <th>Due Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map(s => (
                <tr key={s._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0', fontWeight: 'bold' }}>{s.code}</td>
                  <td>{s.name}</td>
                  <td>{s.telephone}</td>
                  <td style={{ color: 'var(--danger)' }}>Rs. {s.dueAmount.toLocaleString()}</td>
                  <td>
                    <button className="btn btn-secondary" onClick={() => handleEdit(s)}>Edit</button>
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

export default Suppliers;
