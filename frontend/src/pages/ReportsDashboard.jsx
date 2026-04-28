import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const ReportsDashboard = () => {
  const [debtors, setDebtors] = useState([]);
  const [creditors, setCreditors] = useState([]);
  const [stock, setStock] = useState([]);
  const [sales, setSales] = useState([]);
  const [reorderAlerts, setReorderAlerts] = useState([]);
  const [serialHistory, setSerialHistory] = useState(null);
  const [serialSearch, setSerialSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('debtors');

  const fetchReports = async () => {
    setLoading(true);
    try {
      const [debtorsRes, creditorsRes, stockRes, salesRes, reorderRes] = await Promise.all([
        axios.get(`${API_URL}/api/reports/debtors`),
        axios.get(`${API_URL}/api/reports/creditors`),
        axios.get(`${API_URL}/api/reports/stock`),
        axios.get(`${API_URL}/api/reports/sales`),
        axios.get(`${API_URL}/api/reports/reorder-alerts`)
      ]);
      
      setDebtors(debtorsRes.data);
      setCreditors(creditorsRes.data);
      setStock(stockRes.data);
      setSales(salesRes.data);
      setReorderAlerts(reorderRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching Reports', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleExport = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    
    if (activeTab === 'debtors') {
      csvContent += "DEBTORS REPORT\nCustomer,Invoice No,Due Amount\n";
      debtors.forEach(d => csvContent += `"${d.customerName}","${d.invoiceNumber}",${d.outstandingAmount}\n`);
    } else if (activeTab === 'stock') {
      csvContent += "STOCK REPORT\nCode,Description,Qty,Value\n";
      stock.forEach(s => csvContent += `"${s.code}","${s.description}",${s.totalQty},${s.totalValue}\n`);
    } else if (activeTab === 'sales') {
      csvContent += "SALES HISTORY\nDate,Invoice No,Customer,Net Total\n";
      sales.forEach(s => csvContent += `"${new Date(s.date).toLocaleDateString()}","${s.invoiceNumber}","${s.customerName}",${s.netTotal}\n`);
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `sofast_${activeTab}_report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Reporting Center</h2>
        <button className="btn btn-primary" onClick={handleExport}>⬇️ Export Current View to CSV</button>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', flexWrap: 'wrap' }}>
        {['debtors', 'creditors', 'stock', 'sales', 'reorder', 'serial'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{ 
              padding: '0.5rem 1.5rem', 
              background: activeTab === tab ? 'var(--accent-primary)' : 'transparent',
              border: '1px solid var(--accent-primary)',
              color: activeTab === tab ? 'white' : 'var(--accent-primary)',
              borderRadius: '20px',
              cursor: 'pointer',
              textTransform: 'capitalize'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? (
          <p>Loading reports...</p>
        ) : (
          <>
            {activeTab === 'debtors' && (
              <div>
                <h3 style={{ color: 'var(--danger)', marginBottom: '1.5rem' }}>Outstanding Debtors</h3>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <th>Customer</th><th>Invoice No</th><th>Due Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {debtors.map(d => (
                      <tr key={d._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '1rem 0' }}>{d.customerName}</td>
                        <td>{d.invoiceNumber}</td>
                        <td style={{ color: 'var(--danger)', fontWeight: 'bold' }}>Rs. {d.outstandingAmount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'stock' && (
              <div>
                <h3 style={{ color: 'var(--accent-primary)', marginBottom: '1.5rem' }}>Stock Inventory (Module 3)</h3>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <th>Code</th><th>Description</th><th>Qty</th><th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stock.map((s, idx) => (
                      <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '1rem 0' }}>{s.code}</td>
                        <td>{s.description}</td>
                        <td>{s.totalQty}</td>
                        <td style={{ fontWeight: 'bold' }}>Rs. {s.totalValue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'sales' && (
              <div>
                <h3 style={{ color: 'var(--success)', marginBottom: '1.5rem' }}>Sales History (Module 15)</h3>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <th>Date</th><th>Invoice No</th><th>Customer</th><th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.map(s => (
                      <tr key={s._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '1rem 0' }}>{new Date(s.date).toLocaleDateString()}</td>
                        <td>{s.invoiceNumber}</td>
                        <td>{s.customerName}</td>
                        <td style={{ fontWeight: 'bold', color: 'var(--success)' }}>Rs. {s.netTotal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'reorder' && (
              <div>
                <h3 style={{ color: 'var(--danger)', marginBottom: '1.5rem' }}>Low Stock Alerts</h3>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <th>Item Code</th><th>Description</th><th>Current Qty</th><th>Reorder Level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reorderAlerts.map((r, idx) => (
                      <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '1rem 0' }}>{r.code}</td>
                        <td>{r.description}</td>
                        <td style={{ color: 'var(--danger)', fontWeight: 'bold' }}>{r.totalQty}</td>
                        <td>{r.reorderLevel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'serial' && (
              <div>
                <h3 style={{ color: 'var(--accent-primary)', marginBottom: '1.5rem' }}>Serial History Lookup</h3>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                  <input type="text" className="input-field" placeholder="Enter Serial No..." value={serialSearch} onChange={e => setSerialSearch(e.target.value)} />
                  <button className="btn btn-primary" onClick={async () => {
                    const res = await axios.get(`${API_URL}/api/reports/serial/${serialSearch}`);
                    setSerialHistory(res.data);
                  }}>Search</button>
                </div>
                {serialHistory && (
                  <div className="glass-panel" style={{ padding: '1rem' }}>
                    <p><strong>Item Code:</strong> {serialHistory.itemCode}</p>
                    <p><strong>Status:</strong> {serialHistory.status === 0 ? 'In Stock' : 'Sold'}</p>
                    <p><strong>GRN No:</strong> {serialHistory.grnNo}</p>
                    <p><strong>Inv No:</strong> {serialHistory.invoiceNo}</p>
                  </div>
                )}
              </div>
            )}
            {activeTab === 'creditors' && (
              <div>
                <h3 style={{ color: 'var(--warning)', marginBottom: '1.5rem' }}>Outstanding Creditors</h3>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <th>Supplier</th><th>GRN No</th><th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {creditors.map(c => (
                      <tr key={c._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '1rem 0' }}>{c.supplierCode}</td>
                        <td>{c.grnNumber}</td>
                        <td style={{ color: 'var(--warning)', fontWeight: 'bold' }}>Rs. {c.grnValue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ReportsDashboard;
