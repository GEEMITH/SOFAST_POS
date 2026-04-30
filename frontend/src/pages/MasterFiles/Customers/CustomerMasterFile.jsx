import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const CustomerMasterFile = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/customers`);
      setData(response.data || []);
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
        <h1>Customer Master File</h1>
        <p>Manage customer master data</p>
      </div>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <p>Total Customers: {data.length}</p>
      </div>
    </div>
  );
};

export default CustomerMasterFile;
