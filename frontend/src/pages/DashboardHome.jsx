import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const DashboardHome = () => {
  const [stats, setStats] = useState({
    todaySales: 0,
    activeOrders: 0,
    lowStockCount: 0,
    totalCustomers: 0
  });
  const [recentSales, setRecentSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [salesRes, customersRes, itemsRes, ordersRes] = await Promise.all([
          axios.get(`${API_URL}/api/reports/sales`),
          axios.get(`${API_URL}/api/customers`),
          axios.get(`${API_URL}/api/items`),
          axios.get(`${API_URL}/api/pos`) // Purchase Orders
        ]);

        // Calculate Stats
        const today = new Date().toISOString().split('T')[0];
        const todaySales = salesRes.data
          .filter(s => s.createdAt?.startsWith(today))
          .reduce((sum, s) => sum + s.netTotal, 0);

        const lowStock = itemsRes.data.filter(i => {
          const qty = i.locations.reduce((sum, l) => sum + l.quantity, 0);
          return qty < 10; // Low stock threshold
        });

        setStats({
          todaySales,
          activeOrders: ordersRes.data.filter(o => !o.isCompleted).length,
          lowStockCount: lowStock.length,
          totalCustomers: customersRes.data.length
        });

        setRecentSales(salesRes.data.slice(0, 5));
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div>Initializing Dashboard...</div>;

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem' }}>Welcome Back, {JSON.parse(localStorage.getItem('user'))?.username}</h2>
      
      {/* Quick Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '5px solid var(--accent-primary)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Today's Sales</p>
          <h3 style={{ fontSize: '1.75rem', margin: '0.5rem 0' }}>LKR {stats.todaySales.toLocaleString()}</h3>
          <span style={{ color: 'var(--success)', fontSize: '0.8rem' }}>↑ Live Updates</span>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '5px solid var(--warning)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Low Stock Items</p>
          <h3 style={{ fontSize: '1.75rem', margin: '0.5rem 0' }}>{stats.lowStockCount}</h3>
          <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>Attention Required</span>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '5px solid var(--accent-secondary)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Pending POs</p>
          <h3 style={{ fontSize: '1.75rem', margin: '0.5rem 0' }}>{stats.activeOrders}</h3>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Supplier Shipments</span>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '5px solid var(--success)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Customers</p>
          <h3 style={{ fontSize: '1.75rem', margin: '0.5rem 0' }}>{stats.totalCustomers}</h3>
          <span style={{ color: 'var(--success)', fontSize: '0.8rem' }}>Loyal Base</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        {/* Recent Transactions */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h4 style={{ marginBottom: '1.5rem' }}>Recent Invoices</h4>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '0.75rem 0' }}>Inv No</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentSales.map(sale => (
                <tr key={sale._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem 0' }}>{sale.invoiceNumber}</td>
                  <td>{sale.customerName}</td>
                  <td>LKR {sale.netTotal.toLocaleString()}</td>
                  <td><span className="badge" style={{ background: 'var(--success)' }}>Paid</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick Actions */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h4 style={{ marginBottom: '1.5rem' }}>Quick Actions</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button className="btn btn-primary" style={{ width: '100%' }}>🆕 Create New Invoice</button>
            <button className="btn btn-secondary" style={{ width: '100%' }}>📥 Receive Goods</button>
            <button className="btn btn-secondary" style={{ width: '100%' }}>📊 Generate Stock Report</button>
          </div>
          
          <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>💡 Tip: Use Ctrl + F to quickly find customers in any screen.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
