import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../config';

const Accounting = () => {
  const [data, setData] = useState({
    banks: 0,
    bankAccounts: 0,
    paymentTypes: 0,
    paymentTypeGroups: 0,
    invoiceNotes: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [banksRes, bankAccountsRes, typesRes, groupsRes, notesRes] = await Promise.all([
        axios.get(`${API_URL}/api/banks`),
        axios.get(`${API_URL}/api/bank-accounts`),
        axios.get(`${API_URL}/api/payment-types`),
        axios.get(`${API_URL}/api/payment-type-groups`),
        axios.get(`${API_URL}/api/invoice-notes`)
      ]);

      setData({
        banks: banksRes.data?.length || 0,
        bankAccounts: bankAccountsRes.data?.length || 0,
        paymentTypes: typesRes.data?.length || 0,
        paymentTypeGroups: groupsRes.data?.length || 0,
        invoiceNotes: notesRes.data?.length || 0
      });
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
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div className="glass-panel" style={{ padding: '1rem' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>Banks</h4>
            <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{data.banks}</div>
          </div>
          <div className="glass-panel" style={{ padding: '1rem' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>Bank Accounts</h4>
            <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{data.bankAccounts}</div>
          </div>
          <div className="glass-panel" style={{ padding: '1rem' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>Payment Types</h4>
            <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{data.paymentTypes}</div>
          </div>
          <div className="glass-panel" style={{ padding: '1rem' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>Payment Type Groups</h4>
            <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{data.paymentTypeGroups}</div>
          </div>
          <div className="glass-panel" style={{ padding: '1rem' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>Invoice Notes</h4>
            <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{data.invoiceNotes}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accounting;
