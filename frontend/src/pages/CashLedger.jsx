import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const CashLedger = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(null); // 'EXPENSE' or 'BANK_DEPOSIT'
  const [formData, setFormData] = useState({ documentRef: '', amount: 0, paymentMethod: 'cash' });

  const fetchTransactions = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/cash`);
      setTransactions(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching Transactions', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/cash`, {
        documentType: showForm,
        documentRef: formData.documentRef,
        amountIn: showForm === 'BANK_DEPOSIT' ? formData.amount : 0,
        amountOut: showForm === 'EXPENSE' ? formData.amount : 0,
        paymentMethod: formData.paymentMethod,
        paymentTypeGroup: showForm
      });
      setShowForm(null);
      setFormData({ documentRef: '', amount: 0, paymentMethod: 'cash' });
      fetchTransactions();
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating transaction');
      console.error(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Cash & Ledger Transactions</h2>
        <div>
          <button 
            className="btn btn-secondary" 
            style={{ marginRight: '1rem' }}
            onClick={() => setShowForm(showForm === 'EXPENSE' ? null : 'EXPENSE')}
          >
            {showForm === 'EXPENSE' ? 'Cancel' : '+ Record Expense'}
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(showForm === 'BANK_DEPOSIT' ? null : 'BANK_DEPOSIT')}
          >
            {showForm === 'BANK_DEPOSIT' ? 'Cancel' : '+ Bank Deposit'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h3>{showForm === 'EXPENSE' ? 'Record Expense (Cash Out)' : 'Record Bank Deposit (Cash In)'}</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Reference / Description</label>
              <input type="text" className="input-field" value={formData.documentRef} onChange={e => setFormData({...formData, documentRef: e.target.value})} required placeholder="e.g. Utility Bill" />
            </div>
            <div className="input-group">
              <label className="input-label">Amount (Rs.)</label>
              <input type="number" className="input-field" value={formData.amount} onChange={e => setFormData({...formData, amount: Number(e.target.value)})} required min="1" />
            </div>
            <div className="input-group">
              <label className="input-label">Payment Method</label>
              <select className="input-field" value={formData.paymentMethod} onChange={e => setFormData({...formData, paymentMethod: e.target.value})}>
                <option value="cash">Cash</option>
                <option value="cheque">Cheque</option>
                <option value="transfer">Bank Transfer</option>
              </select>
            </div>
            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className={showForm === 'EXPENSE' ? 'btn btn-secondary' : 'btn btn-primary'}>
                Post {showForm === 'EXPENSE' ? 'Expense' : 'Deposit'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? (
          <p>Loading Transactions...</p>
        ) : transactions.length === 0 ? (
          <p>No Cash Transactions found.</p>
        ) : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Trans No</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Type</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Ref Doc</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Amount In</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Amount Out</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0.5rem', fontWeight: 'bold' }}>{t.transactionNo}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.5rem', 
                      borderRadius: '4px', 
                      background: (t.documentType === 'INVOICE' || t.documentType === 'BANK_DEPOSIT') ? 'rgba(16, 185, 129, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                      color: (t.documentType === 'INVOICE' || t.documentType === 'BANK_DEPOSIT') ? 'var(--success)' : 'var(--accent-primary)'
                    }}>
                      {t.documentType}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 0.5rem' }}>{t.documentRef}</td>
                  <td style={{ padding: '1rem 0.5rem', color: 'var(--success)' }}>{t.amountIn > 0 ? `Rs. ${t.amountIn}` : '-'}</td>
                  <td style={{ padding: '1rem 0.5rem', color: 'var(--danger)' }}>{t.amountOut > 0 ? `Rs. ${t.amountOut}` : '-'}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{new Date(t.createdAt || t.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default CashLedger;
