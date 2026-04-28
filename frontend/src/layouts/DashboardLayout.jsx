import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.type === 'admin';
  const pages = user.permissions?.pages || [];

  const hasAccess = (page) => isAdmin || pages.includes(page);
  const isActive = (path) => location.pathname.includes(path);

  const NavItem = ({ to, icon, label, accessKey, color }) => {
    if (accessKey && !hasAccess(accessKey)) return null;
    const active = isActive(to);
    
    return (
      <Link 
        to={to} 
        className={`nav-item ${active ? 'active' : ''}`}
        title={isCollapsed ? label : ''}
        style={{ borderLeft: active ? `4px solid ${color || 'var(--accent-primary)'}` : 'none' }}
      >
        <span className="nav-icon">{icon}</span>
        {!isCollapsed && <span className="nav-label">{label}</span>}
      </Link>
    );
  };

  return (
    <div className={`app-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Sidebar */}
      <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          {!isCollapsed && (
            <div className="animate-fade-in">
              <h2 className="text-gradient" style={{ margin: 0, fontSize: '1.5rem' }}>SoFast</h2>
              <span className="user-badge">{user.username}</span>
            </div>
          )}
          <button className="toggle-btn" onClick={() => setIsCollapsed(!isCollapsed)}>
            {isCollapsed ? '➡️' : '⬅️'}
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <NavItem to="/dashboard" icon="🏠" label="Home Overview" color="var(--success)" />
          <NavItem to="/dashboard/pos" icon="🛒" label="Point of Sale" accessKey="pos" color="var(--accent-primary)" />
          
          <div className="nav-divider">Inventory</div>
          <NavItem to="/dashboard/customers" icon="👥" label="Customers" accessKey="customers" />
          <NavItem to="/dashboard/items" icon="📦" label="Items" accessKey="items" />
          <NavItem to="/dashboard/grn" icon="📥" label="GRN" accessKey="grn" />
          <NavItem to="/dashboard/gtn" icon="🚚" label="GTN" accessKey="gtn" />
          <NavItem to="/dashboard/free-issues" icon="🎁" label="Free Issues" accessKey="free-issues" />
          <NavItem to="/dashboard/shipments" icon="🚢" label="Shipments" accessKey="shipments" />
          <NavItem to="/dashboard/suppliers" icon="🚚" label="Suppliers" accessKey="suppliers" />

          <div className="nav-divider">Transactions</div>
          <NavItem to="/dashboard/purchase-orders" icon="📝" label="Orders" accessKey="purchase-orders" />
          <NavItem to="/dashboard/estimates" icon="📋" label="Quotes" accessKey="estimates" />
          <NavItem to="/dashboard/returns" icon="↩️" label="Returns" accessKey="returns" />
          <NavItem to="/dashboard/damages" icon="💥" label="Damages" accessKey="damages" />
          <NavItem to="/dashboard/adjustments" icon="⚖️" label="Adjustments" accessKey="adjustments" />

          <div className="nav-divider">Finance & Production</div>
          <NavItem to="/dashboard/cash" icon="💰" label="Ledger" accessKey="cash" />
          <NavItem to="/dashboard/banks" icon="🏛️" label="Bank Deposits" accessKey="banks" />
          <NavItem to="/dashboard/production" icon="🏭" label="Production" accessKey="production" />
          <NavItem to="/dashboard/jobs" icon="🛠️" label="Service Jobs" accessKey="jobs" />
          <NavItem to="/dashboard/reports" icon="📊" label="Reports" accessKey="reports" />

          {isAdmin && (
            <>
              <div className="nav-divider">Administration</div>
              <NavItem to="/dashboard/users" icon="🔑" label="Users" />
              <NavItem to="/dashboard/master-data" icon="🗄️" label="Master Data" />
              <NavItem to="/dashboard/logs" icon="📜" label="Logs" />
              <NavItem to="/dashboard/settings" icon="⚙️" label="Setup" />
            </>
          )}

          <div style={{ marginTop: 'auto' }}>
            <Link to="/" onClick={() => localStorage.clear()} className="nav-item logout">
              <span className="nav-icon">🚪</span>
              {!isCollapsed && <span className="nav-label">Logout</span>}
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        <header className="topbar">
          <div className="search-container">
            <span style={{ fontSize: '1.2rem' }}>🔍</span>
            <input type="text" className="search-bar" placeholder="Global Search (Items, Customers, Invoices)..." />
          </div>
          
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <div className="notification-bell" title="Stock Alerts">
              🔔
              <span className="notification-dot"></span>
            </div>

            <div className="breadcrumb" style={{ display: isCollapsed ? 'none' : 'flex' }}>
              <span style={{ color: 'var(--text-muted)' }}>Dashboard</span>
              <span style={{ margin: '0 0.5rem' }}>/</span>
              <span style={{ textTransform: 'capitalize' }}>{location.pathname.split('/').pop().replace('-', ' ') || 'Overview'}</span>
            </div>
            
            <div className="avatar-circle">
              {user.username?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="page-content animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
