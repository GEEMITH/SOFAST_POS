import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../config';

const Accounting = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Replace with actual API endpoint when available
      setData([]);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) return <div className="page-content">Loading...</div>;
  if (error) return <div className="page-content">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Accounting</h1>
        <p>Manage accounting master data</p>
      </div>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <p>Accounting management interface coming soon...</p>
      </div>
    </div>
  );
};

export default Accounting;
