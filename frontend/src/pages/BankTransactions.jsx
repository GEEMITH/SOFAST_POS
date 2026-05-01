import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const BankTransactions = () => {
  const [deposits, setDeposits] = useState([]);
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    bankCode: '',
    chequeNo: '',
    date: '',
    amount: 0,
    remark: ''
  });

  const fetchData = async () => {
    try {
      const [depRes, bankRes] = await Promise.all([
        axios.get(`${API_URL}/api/bank-deposits`),
        axios.get(`${API_URL}/api/bank-accounts`)
      ]);
      setDeposits(depRes.data);
      setBanks(bankRes.data);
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
      await axios.post(`${API_URL}/api/bank-deposits`, formData);
      alert('Deposit Recorded!');
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to record deposit');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Bank Deposits & Cheque Handling</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Record Bank Deposit'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <select className="input-field" value={formData.bankCode} onChange={e => setFormData({...formData, bankCode: e.target.value})} required>
              <option value="">Select Bank</option>
              {banks.map(b => <option key={b._id} value={b.code}>{b.description} ({b.code})</option>)}
            </select>
            <input type="text" className="input-field" placeholder="Cheque Number" value={formData.chequeNo} onChange={e => setFormData({...formData, chequeNo: e.target.value})} required />
            <input type="date" className="input-field" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
            <input type="number" className="input-field" placeholder="Amount (Rs.)" value={formData.amount} onChange={e => setFormData({...formData, amount: Number(e.target.value)})} required />
            <input type="text" className="input-field" placeholder="Remark" value={formData.remark} onChange={e => setFormData({...formData, remark: e.target.value})} style={{ gridColumn: 'span 2' }} />
            
            <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Post Deposit</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading Deposits...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Bank</th>
                <th>Cheque No</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {deposits.map(d => (
                <tr key={d._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{d.bankCode}</td>
                  <td>{d.chequeNo}</td>
                  <td>{new Date(d.date).toLocaleDateString()}</td>
                  <td style={{ fontWeight: 'bold' }}>Rs. {d.amount}</td>
                  <td>
                    <span className="badge" style={{ background: 'var(--accent-primary)', color: 'white' }}>Deposited</span>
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

export default BankTransactions;
