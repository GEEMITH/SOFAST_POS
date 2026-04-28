import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/logs`);
      setLogs(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>System Audit Logs (Module 14.4)</h2>
        <button className="btn btn-secondary" onClick={fetchLogs}>🔄 Refresh Logs</button>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading logs...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Timestamp</th>
                <th>User</th>
                <th>Action</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0', whiteSpace: 'nowrap' }}>
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td><strong>{log.username}</strong></td>
                  <td>
                    <span className="badge" style={{ 
                      background: log.action.includes('Delete') || log.action.includes('Update') ? 'var(--warning)' : 'var(--success)' 
                    }}>
                      {log.action}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AuditLogs;
