import { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_URL from './config';
import DashboardLayout from './layouts/DashboardLayout';
import Customers from './pages/Customers';
import Items from './pages/Items';
import POS from './pages/POS';
import GRN from './pages/GRN';
import StockAdjustments from './pages/StockAdjustments';
import CashLedger from './pages/CashLedger';
import ProductionNotes from './pages/ProductionNotes';
import ReportsDashboard from './pages/ReportsDashboard';
import Estimates from './pages/Estimates';
import PurchaseOrders from './pages/PurchaseOrders';
import UserManagement from './pages/UserManagement';
import AuditLogs from './pages/AuditLogs';
import Returns from './pages/Returns';
import Damages from './pages/Damages';
import GTN from './pages/GTN';
import Settings from './pages/Settings';
import DashboardHome from './pages/DashboardHome';
import ServiceJobs from './pages/ServiceJobs';
import BankTransactions from './pages/BankTransactions';
import FreeIssues from './pages/FreeIssues';
import MasterData from './pages/MasterData';
import ShipmentOrders from './pages/ShipmentOrders';
import Suppliers from './pages/Suppliers';
import './index.css';

function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${API_URL}/api/auth/login`, { username, password });
      // Save full user info for permission checks
      localStorage.setItem('user', JSON.stringify(data));
      localStorage.setItem('token', data.token);
      navigate('/dashboard/pos');
    } catch (error) {
      alert('Login failed: Invalid credentials');
    }
  };

  return (
    <div className="app-container" style={{ alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>SoFast POS</h1>
          <p>Sign in to your account</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label className="input-label" htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username" 
              className="input-field" 
              placeholder="admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label className="input-label" htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              className="input-field" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.75rem' }}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="customers" element={<Customers />} />
          <Route path="items" element={<Items />} />
          <Route path="pos" element={<POS />} />
          <Route path="grn" element={<GRN />} />
          <Route path="adjustments" element={<StockAdjustments />} />
          <Route path="cash" element={<CashLedger />} />
          <Route path="production" element={<ProductionNotes />} />
          <Route path="reports" element={<ReportsDashboard />} />
          <Route path="estimates" element={<Estimates />} />
          <Route path="purchase-orders" element={<PurchaseOrders />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="logs" element={<AuditLogs />} />
          <Route path="returns" element={<Returns />} />
          <Route path="damages" element={<Damages />} />
          <Route path="gtn" element={<GTN />} />
          <Route path="jobs" element={<ServiceJobs />} />
          <Route path="banks" element={<BankTransactions />} />
          <Route path="free-issues" element={<FreeIssues />} />
          <Route path="master-data" element={<MasterData />} />
          <Route path="shipments" element={<ShipmentOrders />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
