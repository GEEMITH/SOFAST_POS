import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const InvoiceNote = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [remark, setRemark] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const { data: notes } = await axios.get(`${API_URL}/api/invoice-notes`);
      setData(notes);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/invoice-notes`, { remark });
      setRemark('');
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  if (loading) return <div className="page-content">Loading...</div>;
  if (error) return <div className="page-content">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Invoice Note</h1>
        <p>Manage invoice notes</p>
      </div>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <input
            type="text"
            className="input-field"
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            placeholder="Add invoice remark"
            required
          />
          <button type="submit" className="btn btn-primary">Add Note</button>
        </form>

        {data.length === 0 ? (
          <p>No invoice notes found.</p>
        ) : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>Remark</th>
                <th style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>Created</th>
              </tr>
            </thead>
            <tbody>
              {data.map((note) => (
                <tr key={note._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem 0.5rem' }}>{note.remark}</td>
                  <td style={{ padding: '0.75rem 0.5rem' }}>
                    {note.createdAt ? new Date(note.createdAt).toLocaleString() : '-'}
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

export default InvoiceNote;
