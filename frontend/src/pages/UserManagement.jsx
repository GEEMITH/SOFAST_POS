import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    type: 'cashier',
    permissions: {
      pages: [],
      actions: []
    }
  });

  const pageOptions = ['pos', 'customers', 'items', 'grn', 'adjustments', 'cash', 'production', 'reports', 'estimates', 'purchase-orders', 'users', 'logs', 'returns', 'damages', 'gtn', 'settings'];
  const actionOptions = ['delete_item', 'edit_customer', 'void_invoice', 'bulk_import', 'process_return', 'clear_logs'];

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/auth/users`);
      setUsers(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleTogglePage = (page) => {
    const pages = formData.permissions.pages.includes(page)
      ? formData.permissions.pages.filter(p => p !== page)
      : [...formData.permissions.pages, page];
    setFormData({ ...formData, permissions: { ...formData.permissions, pages } });
  };

  const handleToggleAction = (action) => {
    const actions = formData.permissions.actions.includes(action)
      ? formData.permissions.actions.filter(a => a !== action)
      : [...formData.permissions.actions, action];
    setFormData({ ...formData, permissions: { ...formData.permissions, actions } });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/api/auth/users/${editingId}`, formData);
        alert('User Updated');
      } else {
        await axios.post(`${API_URL}/api/auth/register`, formData);
        alert('User Created');
      }
      setShowForm(false);
      fetchUsers();
    } catch (error) {
      alert('Error saving user');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>User Management & Permissions (Module 14)</h2>
        <button className="btn btn-primary" onClick={() => { setEditingId(null); setFormData({ username: '', password: '', type: 'cashier', permissions: { pages: [], actions: [] } }); setShowForm(!showForm); }}>
          {showForm ? 'Cancel' : '+ Add New User'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3>{editingId ? 'Edit User Permissions' : 'Create New User'}</h3>
          <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
              <div className="input-group">
                <label className="input-label">Username</label>
                <input type="text" className="input-field" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} required disabled={editingId} />
              </div>
              <div className="input-group">
                <label className="input-label">Password {editingId && '(Leave blank to keep current)'}</label>
                <input type="password" className="input-field" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required={!editingId} />
              </div>
              <div className="input-group">
                <label className="input-label">Role</label>
                <select className="input-field" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                  <option value="cashier">Cashier</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div>
                <h4 style={{ marginBottom: '1rem', color: 'var(--accent-primary)' }}>Page Access Permissions</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  {pageOptions.map(p => (
                    <label key={p} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                      <input type="checkbox" checked={formData.permissions.pages.includes(p)} onChange={() => handleTogglePage(p)} />
                      <span style={{ textTransform: 'capitalize' }}>{p.replace('-', ' ')}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <h4 style={{ marginBottom: '1rem', color: 'var(--warning)' }}>Action/Button Permissions</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {actionOptions.map(a => (
                    <label key={a} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                      <input type="checkbox" checked={formData.permissions.actions.includes(a)} onChange={() => handleToggleAction(a)} />
                      <span style={{ textTransform: 'capitalize' }}>{a.replace('_', ' ')}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '2rem', width: '100%' }}>Save User & Permissions</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Username</th>
              <th>Role</th>
              <th>Pages</th>
              <th>Actions</th>
              <th>Status</th>
              <th>Edit</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0' }}><strong>{u.username}</strong></td>
                <td><span className="badge" style={{ background: 'var(--accent-primary)' }}>{u.type}</span></td>
                <td>{u.permissions?.pages?.length || 0} Pages</td>
                <td>{u.permissions?.actions?.length || 0} Actions</td>
                <td>{u.status}</td>
                <td>
                  <button className="btn btn-secondary" style={{ padding: '0.2rem 0.5rem' }} onClick={() => {
                    setEditingId(u._id);
                    setFormData({
                      username: u.username,
                      password: '',
                      type: u.type,
                      permissions: u.permissions || { pages: [], actions: [] }
                    });
                    setShowForm(true);
                  }}>⚙️ Edit Permissions</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
