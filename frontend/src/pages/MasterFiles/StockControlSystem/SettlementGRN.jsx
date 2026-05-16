import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../../config';

const SettlementGRN = () => {
  const [unsettledGrns, setUnsettledGrns] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedGrn, setSelectedGrn] = useState(null);
  const [settlementAmount, setSettlementAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchUnsettledGrns = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/grns/unsettled`);
      setUnsettledGrns(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnsettledGrns();
  }, []);

  const handleSelectGrn = (grn) => {
    setSelectedGrn(grn);
    const balance = Number(grn.grnValue) - Number(grn.setValue || 0);
    setSettlementAmount(balance);
  };

  const handleSettle = async (e) => {
    e.preventDefault();
    if (!selectedGrn) return;
    
    if (settlementAmount <= 0) {
      alert("Amount must be greater than 0");
      return;
    }
    
    const balance = Number(selectedGrn.grnValue) - Number(selectedGrn.setValue || 0);
    if (settlementAmount > balance) {
      alert(`Amount cannot exceed the remaining balance of Rs. ${balance.toLocaleString()}`);
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post(`${API_URL}/api/grns/${selectedGrn._id}/settle`, {
        amount: Number(settlementAmount)
      });
      alert('Settlement applied successfully!');
      setSelectedGrn(null);
      setSettlementAmount('');
      fetchUnsettledGrns();
    } catch (error) {
      alert(error?.response?.data?.message || 'Failed to settle GRN');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <h2>Settlement G.R.N.</h2>
        <p>Record payments against unsettled Good Receive Notes</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Unsettled GRNs Table */}
        <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Pending Settlements</h3>
          
          {loading ? <p>Loading Unsettled GRNs...</p> : (
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '1rem 0' }}>GRN No</th>
                  <th>Supplier</th>
                  <th>Date</th>
                  <th style={{ textAlign: 'right' }}>Total Value</th>
                  <th style={{ textAlign: 'right' }}>Paid</th>
                  <th style={{ textAlign: 'right', color: 'var(--danger)' }}>Balance</th>
                  <th style={{ textAlign: 'center' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {unsettledGrns.length === 0 ? (
                  <tr><td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>All GRNs are settled!</td></tr>
                ) : unsettledGrns.map(g => {
                  const grnValue = Number(g.grnValue || 0);
                  const setValue = Number(g.setValue || 0);
                  const balance = grnValue - setValue;
                  
                  return (
                    <tr key={g._id} style={{ borderBottom: '1px solid var(--border-color)', background: selectedGrn?._id === g._id ? 'rgba(59, 130, 246, 0.1)' : 'transparent' }}>
                      <td style={{ padding: '1rem 0', fontWeight: 'bold' }}>{g.grnNumber || g.no}</td>
                      <td><span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>{g.supplier || g.supplierCode}</span></td>
                      <td>{new Date(g.createdAt).toLocaleDateString()}</td>
                      <td style={{ textAlign: 'right' }}>{grnValue.toLocaleString()}</td>
                      <td style={{ textAlign: 'right', color: 'var(--success)' }}>{setValue.toLocaleString()}</td>
                      <td style={{ textAlign: 'right', fontWeight: 'bold', color: 'var(--danger)' }}>{balance.toLocaleString()}</td>
                      <td style={{ textAlign: 'center' }}>
                        <button 
                          className="btn btn-secondary" 
                          style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}
                          onClick={() => handleSelectGrn(g)}
                        >
                          Settle
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Settlement Form */}
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', height: 'fit-content', opacity: selectedGrn ? 1 : 0.5, pointerEvents: selectedGrn ? 'auto' : 'none' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Apply Settlement</h3>
          
          {!selectedGrn ? (
            <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)' }}>
              Select a GRN from the list to apply a settlement payment.
            </div>
          ) : (
            <form onSubmit={handleSettle}>
              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>GRN Number</span>
                  <strong>{selectedGrn.grnNumber || selectedGrn.no}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Supplier</span>
                  <strong>{selectedGrn.supplier || selectedGrn.supplierCode}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Total Value</span>
                  <span>Rs. {Number(selectedGrn.grnValue || 0).toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--success)' }}>
                  <span>Already Paid</span>
                  <span>Rs. {Number(selectedGrn.setValue || 0).toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', color: 'var(--danger)', fontSize: '1.2rem', fontWeight: 'bold' }}>
                  <span>Remaining Balance</span>
                  <span>Rs. {(Number(selectedGrn.grnValue || 0) - Number(selectedGrn.setValue || 0)).toLocaleString()}</span>
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Settlement Amount (Rs.)</label>
                <input 
                  type="number" 
                  className="input-field" 
                  style={{ fontSize: '1.5rem', padding: '1rem' }}
                  min="1"
                  max={Number(selectedGrn.grnValue) - Number(selectedGrn.setValue || 0)}
                  value={settlementAmount} 
                  onChange={e => setSettlementAmount(e.target.value)} 
                  required 
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
                disabled={isSubmitting || settlementAmount <= 0 || settlementAmount > (Number(selectedGrn.grnValue) - Number(selectedGrn.setValue || 0))}
              >
                {isSubmitting ? 'Processing...' : 'Post Settlement Payment'}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};

export default SettlementGRN;
