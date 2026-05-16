import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const NavItem = ({ to, icon, label, accessKey, color, hasAccess, isActive, isCollapsed }) => {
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

const SubmenuItem = ({ item, depth = 1, expandedMenus, isActive, toggleMenu, isCollapsed }) => {
  if (!item) return null;

  if (item.children) {
    // It's a toggle
    const isExpanded = expandedMenus[item.menuKey];
    const hasActiveChild = item.children.some(child => {
      if (child.to) return isActive(child.to);
      if (child.children) return child.children.some(c => isActive(c.to));
      return false;
    });

    return (
      <>
        <button
          className={`nav-item submenu-toggle ${isExpanded || hasActiveChild ? 'active' : ''}`}
          onClick={(e) => { e.preventDefault(); toggleMenu(item.menuKey); }}
          title={isCollapsed ? item.label : ''}
          style={{ 
            borderLeft: (isExpanded || hasActiveChild) ? '4px solid var(--accent-primary)' : 'none',
            cursor: 'pointer',
            paddingLeft: `${1.5 + (depth - 1) * 1.5}rem`
          }}
        >
          <span className="nav-icon">{item.icon}</span>
          {!isCollapsed && (
            <>
              <span className="nav-label">{item.label}</span>
              <span className="submenu-arrow">
                {isExpanded ? '▼' : '▶'}
              </span>
            </>
          )}
        </button>
        {isExpanded && !isCollapsed && (
          <div className="submenu" style={{ paddingLeft: `${1.5 + (depth - 1) * 1.5}rem` }}>
            {item.children.map((child, idx) => (
              <SubmenuItem 
                key={idx} 
                item={child} 
                depth={depth + 1} 
                expandedMenus={expandedMenus}
                isActive={isActive}
                toggleMenu={toggleMenu}
                isCollapsed={isCollapsed}
              />
            ))}
          </div>
        )}
      </>
    );
  } else if (item.to) {
    // It's a link
    return (
      <Link
        to={item.to}
        className={`submenu-item ${isActive(item.to) ? 'active' : ''}`}
        style={{ 
          borderLeft: isActive(item.to) ? '4px solid var(--accent-primary)' : 'none',
          paddingLeft: `${1.5 + (depth - 1) * 1.5}rem`
        }}
      >
        <span className="submenu-icon">{item.icon}</span>
        <span className="submenu-label">{item.label}</span>
      </Link>
    );
  }
  return null;
};

const SubMenuToggle = ({ icon, label, menuKey, items, expandedMenus, isActive, toggleMenu, isCollapsed }) => {
  const isExpanded = expandedMenus[menuKey];
  const hasActiveChild = items.some(child => {
    if (child.to) return isActive(child.to);
    if (child.children) return child.children.some(c => isActive(c.to));
    return false;
  });
  
  return (
    <>
      <button
        className={`nav-item submenu-toggle ${isExpanded || hasActiveChild ? 'active' : ''}`}
        onClick={(e) => { e.preventDefault(); toggleMenu(menuKey); }}
        title={isCollapsed ? label : ''}
        style={{ 
          borderLeft: (isExpanded || hasActiveChild) ? '4px solid var(--accent-primary)' : 'none',
          cursor: 'pointer'
        }}
      >
        <span className="nav-icon">{icon}</span>
        {!isCollapsed && (
          <>
            <span className="nav-label">{label}</span>
            <span className="submenu-arrow">
              {isExpanded ? '▼' : '▶'}
            </span>
          </>
        )}
      </button>
      {isExpanded && !isCollapsed && (
        <div className="submenu">
          {items.map((item, idx) => (
            <SubmenuItem 
              key={idx} 
              item={item} 
              depth={1} 
              expandedMenus={expandedMenus}
              isActive={isActive}
              toggleMenu={toggleMenu}
              isCollapsed={isCollapsed}
            />
          ))}
        </div>
      )}
    </>
  );
};

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.type === 'admin';
  const pages = user.permissions?.pages || [];

  const hasAccess = (page) => isAdmin || pages.includes(page);
  const isActive = (path) => location.pathname.includes(path);

  const toggleMenu = (menuKey) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuKey]: !prev[menuKey]
    }));
  };

  const commonProps = { hasAccess, isActive, isCollapsed, toggleMenu, expandedMenus };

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
          <NavItem to="/dashboard" icon="🏠" label="Home Overview" color="var(--success)" {...commonProps} />
          <NavItem to="/dashboard/pos" icon="🛒" label="Point of Sale" accessKey="pos" color="var(--accent-primary)" {...commonProps} />
          
          <div className="nav-divider">Inventory</div>
          <SubMenuToggle
            icon="📋"
            label="Master Files"
            menuKey="master-files"
            {...commonProps}
            items={[
              {
                icon: '💳',
                label: 'Accounting',
                menuKey: 'accounting',
                children: [
                  { to: '/dashboard/master-files/accounting/banks', icon: '🏦', label: 'Banks' },
                  { to: '/dashboard/master-files/accounting/bank-account', icon: '💰', label: 'Bank Account' },
                  { to: '/dashboard/master-files/accounting/payment-type-details', icon: '💳', label: 'Payment Type Details' },
                  { to: '/dashboard/master-files/accounting/payment-type-group', icon: '📊', label: 'Payment Type Group' },
                  { to: '/dashboard/master-files/accounting/invoice-note', icon: '📝', label: 'Invoice Note' },
                ]
              },
              { to: '/dashboard/master-files/adjustment-types', icon: '⚖️', label: 'Adjustment Types' },
              { to: '/dashboard/master-files/alternative-products', icon: '🔄', label: 'Alternative products - Grouping' },
              {
                icon: '👥',
                label: 'Customers',
                menuKey: 'customers',
                children: [
                  { to: '/dashboard/master-files/customers/master-file', icon: '👤', label: 'Customer Master File' },
                  { to: '/dashboard/master-files/customers/category', icon: '📂', label: 'Customer Category' },
                  { to: '/dashboard/master-files/customers/route', icon: '🗺️', label: 'Route' },
                ]
              },
              {
                icon: '💰',
                label: 'Discounts',
                menuKey: 'discounts',
                children: [
                  { to: '/dashboard/master-files/discounts/invoice', icon: '📄', label: 'Invoice' },
                  { to: '/dashboard/master-files/discounts/settlement', icon: '✓', label: 'Settlement' },
                  { to: '/dashboard/master-files/discounts/item', icon: '📦', label: 'Item' },
                  { to: '/dashboard/master-files/discounts/price', icon: '💲', label: 'Price' },
                ]
              },
              { to: '/dashboard/master-files/insurance', icon: '🛡️', label: 'Insurance Company' },
              {
                icon: '🔧',
                label: 'Service',
                menuKey: 'service',
                children: [
                  { to: '/dashboard/master-files/service/bike-details', icon: '🏍️', label: 'Bike Details' },
                  { to: '/dashboard/master-files/service/job-types', icon: '📋', label: 'Job Types' },
                  { to: '/dashboard/master-files/service/job-groups', icon: '👥', label: 'Job Groups' },
                  { to: '/dashboard/master-files/service/product-catalog', icon: '📚', label: 'Product Catalog' },
                  { to: '/dashboard/master-files/service/service-group', icon: '🎯', label: 'Service Group' },
                  { to: '/dashboard/master-files/service/service-limit', icon: '⏱️', label: 'Service Limit' },
                  { to: '/dashboard/master-files/service/worker-details', icon: '👨‍🔧', label: 'Worker Details' },
                ]
              },
              {
                icon: '📦',
                label: 'Stock master File',
                menuKey: 'stock-master',
                children: [
                  { to: '/dashboard/master-files/stock-master/category', icon: '📂', label: 'Category Master File' },
                  { to: '/dashboard/master-files/stock-master/item', icon: '📦', label: 'Item Master File' },
                  { to: '/dashboard/master-files/stock-master/item-supplier', icon: '🔗', label: 'Item Supplier Link' },
                  { to: '/dashboard/master-files/stock-master/generic', icon: '🏷️', label: 'Generic' },
                  { to: '/dashboard/master-files/stock-master/location', icon: '📍', label: 'Location Master File' },
                  { to: '/dashboard/master-files/stock-master/pack-sizes', icon: '📏', label: 'Pack Sizes' },
                  { to: '/dashboard/master-files/stock-master/stores', icon: '🏪', label: 'Stores' },
                  { to: '/dashboard/master-files/stock-master/sub-category', icon: '📁', label: 'Sub Category Master File' },
                  { to: '/dashboard/master-files/stock-master/warranty', icon: '✔️', label: 'Warranty Notes' },
                ]
              },
              { to: '/dashboard/master-files/supplier-master', icon: '🚚', label: 'Supplier Master File' },
              { to: '/dashboard/master-files/update-prices', icon: '💲', label: 'Update new Prices' },
            ]}
          />
          <SubMenuToggle
            icon="🧾"
            label="Stock Control System"
            menuKey="stock-control-system"
            {...commonProps}
            items={[
              { to: '/dashboard/stock-control-system/create-label', icon: '🏷️', label: 'Create Lable' },
              {
                icon: '💥',
                label: 'Damage Claims',
                menuKey: 'stock-control-damage-claims',
                children: [
                  { to: '/dashboard/stock-control-system/damage-claims/return-note', icon: '↩️', label: 'Return Note' },
                  { to: '/dashboard/stock-control-system/damage-claims/claim', icon: '📄', label: 'Claim' },
                ]
              },
              { to: '/dashboard/stock-control-system/good-receive-note', icon: '📥', label: 'Good Receive Note' },
              { to: '/dashboard/stock-control-system/good-return-note', icon: '↩️', label: 'Good Return Note' },
              { to: '/dashboard/stock-control-system/good-transfer-note', icon: '🚚', label: 'Good Transfer Note' },
              { to: '/dashboard/stock-control-system/gtn-locations', icon: '📍', label: 'Good Transfer Note - Locations' },
              { to: '/dashboard/stock-control-system/gtn-items', icon: '📦', label: 'Good Transfer Note - Items' },
              {
                icon: '📝',
                label: 'Purchase Order',
                menuKey: 'stock-control-purchase-order',
                children: [
                  { to: '/dashboard/stock-control-system/purchase-order/with-tred', icon: '📈', label: 'With Trend' },
                  { to: '/dashboard/stock-control-system/purchase-order/without-trend', icon: '📉', label: 'Without Trend' },
                  { to: '/dashboard/stock-control-system/purchase-order/dealer-po', icon: '🏪', label: 'Dealer P.O' },
                ]
              },
              { to: '/dashboard/stock-control-system/stock-adjustment', icon: '⚖️', label: 'Stock Adjustment' },
              { to: '/dashboard/stock-control-system/settlement-grn', icon: '✅', label: 'Settlement G.R.N' },
              { to: '/dashboard/stock-control-system/supplier-return', icon: '↪️', label: 'Supplier Return' },
            ]}
          />
          <SubMenuToggle
            icon="💼"
            label="Sales and Services"
            menuKey="sales-and-services"
            {...commonProps}
            items={[
              { to: '/dashboard/sales-services/customer-returns', icon: '↩️', label: 'Customer Returns' },
              { to: '/dashboard/sales-services/estimate', icon: '📋', label: 'Estimate' },
              { to: '/dashboard/sales-services/expenses', icon: '💸', label: 'Expenses' },
              {
                icon: '🎁',
                label: 'Free Issues',
                menuKey: 'sales-services-free-issues',
                children: [
                  { to: '/dashboard/sales-services/free-issues/invoice', icon: '🧾', label: 'Invoice' },
                  { to: '/dashboard/sales-services/free-issues/claim', icon: '📄', label: 'Claim' },
                ]
              },
              { to: '/dashboard/sales-services/invoice', icon: '🧾', label: 'Invoice' },
              { to: '/dashboard/sales-services/invoice-pos', icon: '🛒', label: 'Invoice - POS' },
              { to: '/dashboard/sales-services/invoice-temporary', icon: '🗓️', label: 'Invoice Temporary' },
              { to: '/dashboard/sales-services/job-allocation', icon: '🧰', label: 'Job Allocation' },
              { to: '/dashboard/sales-services/labour-allocation', icon: '👷', label: 'Labour Allocation' },
              { to: '/dashboard/sales-services/product-catalog', icon: '📚', label: 'Product Catalog' },
              {
                icon: '✅',
                label: 'Settlements',
                menuKey: 'sales-services-settlements',
                children: [
                  { to: '/dashboard/sales-services/settlements/cash', icon: '💵', label: 'Cash' },
                  { to: '/dashboard/sales-services/settlements/credit', icon: '💳', label: 'Credit' },
                  { to: '/dashboard/sales-services/settlements/multiple', icon: '🧮', label: 'Multiple' },
                ]
              },
              { to: '/dashboard/sales-services/warranty-card-information', icon: '💳', label: 'Warranty Card Information' },
              { to: '/dashboard/sales-services/warranty-claim', icon: '🛡️', label: 'Warranty Claim' },
            ]}
          />

          <div className="nav-divider">Finance & Production</div>
          <SubMenuToggle
            icon="🏭"
            label="Production"
            menuKey="production"
            {...commonProps}
            items={[
              { to: '/dashboard/production/production-note', icon: '📝', label: 'Production Note' },
            ]}
          />
          <SubMenuToggle
            icon="📊"
            label="Reports"
            menuKey="reports"
            {...commonProps}
            items={[
              {
                icon: '📦',
                label: 'Stock Reports',
                menuKey: 'reports-stock-reports',
                children: [
                  { to: '/dashboard/reports/stock-reports/good-receive-note', icon: '📥', label: 'Good Receive Note' },
                  { to: '/dashboard/reports/stock-reports/good-return-note', icon: '↩️', label: 'Good Return Note' },
                  {
                    icon: '🚚',
                    label: 'Good Transfer Note',
                    menuKey: 'reports-stock-good-transfer-note',
                    children: [
                      { to: '/dashboard/reports/stock-reports/good-transfer-note/normal', icon: '📄', label: 'Normal' },
                      { to: '/dashboard/reports/stock-reports/good-transfer-note/full-summary', icon: '📊', label: 'Full Summary' },
                      { to: '/dashboard/reports/stock-reports/good-transfer-note/customer-wise', icon: '👥', label: 'Customer Wise' },
                    ]
                  },
                  {
                    icon: '📊',
                    label: 'Closing Stock Reports',
                    menuKey: 'reports-stock-closing-stock',
                    children: [
                      { to: '/dashboard/reports/stock-reports/closing-stock-reports/category-wise', icon: '📂', label: 'Category Wise' },
                      { to: '/dashboard/reports/stock-reports/closing-stock-reports/category-wise-summary-location', icon: '📍', label: 'Category Wise Summary Location Wise' },
                      { to: '/dashboard/reports/stock-reports/closing-stock-reports/supplier-wise', icon: '🚚', label: 'Supplier Wise' },
                      { to: '/dashboard/reports/stock-reports/closing-stock-reports/all-stores', icon: '🏪', label: 'All Stores' },
                      { to: '/dashboard/reports/stock-reports/closing-stock-reports/given-date', icon: '📅', label: 'Given Date' },
                    ]
                  },
                  {
                    icon: '⏳',
                    label: 'Expiry',
                    menuKey: 'reports-stock-expiry',
                    children: [
                      { to: '/dashboard/reports/stock-reports/expiry/expiry-returns', icon: '↩️', label: 'Expiry Returns' },
                      { to: '/dashboard/reports/stock-reports/expiry/expiry-settlements', icon: '✅', label: 'Expiry Settlements' },
                    ]
                  },
                  { to: '/dashboard/reports/stock-reports/non-moving-report', icon: '🛑', label: 'None Moving Report' },
                  {
                    icon: '🔁',
                    label: 'Re-Order Report',
                    menuKey: 'reports-stock-reorder',
                    children: [
                      { to: '/dashboard/reports/stock-reports/re-order-report/code-wise', icon: '🔢', label: 'Code Wise' },
                      { to: '/dashboard/reports/stock-reports/re-order-report/category-wise', icon: '📂', label: 'Category Wise' },
                    ]
                  },
                  { to: '/dashboard/reports/stock-reports/stock-adjustment', icon: '⚖️', label: 'Stock Adjustment' },
                  { to: '/dashboard/reports/stock-reports/stock-adjustment-not-taken', icon: '❗', label: 'Stock Adjustment Not Taken' },
                  { to: '/dashboard/reports/stock-reports/bin-card', icon: '🗂️', label: 'Bin Card' },
                  {
                    icon: '🚚',
                    label: 'Supplier Wise Purchase',
                    menuKey: 'reports-stock-supplier-wise',
                    children: [
                      { to: '/dashboard/reports/stock-reports/supplier-wise-purchase/item-wise', icon: '📦', label: 'Item Wise' },
                      { to: '/dashboard/reports/stock-reports/supplier-wise-purchase/grn-wise', icon: '📥', label: 'G.R.N Wise' },
                    ]
                  },
                  { to: '/dashboard/reports/stock-reports/damage-claims', icon: '💥', label: 'Damage Claims' },
                  { to: '/dashboard/reports/stock-reports/purchases-and-sales', icon: '🧾', label: 'Purchases and Sales' },
                ]
              },
              {
                icon: '🧾',
                label: 'Sales and Services',
                menuKey: 'reports-sales-and-services',
                children: [
                  { to: '/dashboard/reports/sales-and-services/invoice', icon: '🧾', label: 'Invoice' },
                  { to: '/dashboard/reports/sales-and-services/estimate', icon: '📋', label: 'Estimate' },
                  { to: '/dashboard/reports/sales-and-services/daily-sales-analysis', icon: '📈', label: 'Daily Sales Analysis' },
                  { to: '/dashboard/reports/sales-and-services/settlements-details', icon: '✅', label: 'Settlements Details' },
                  { to: '/dashboard/reports/sales-and-services/job-card', icon: '🧾', label: 'Job Card' },
                  { to: '/dashboard/reports/sales-and-services/servicing-summary', icon: '🔧', label: 'Servicing Summary' },
                  { to: '/dashboard/reports/sales-and-services/returns-report', icon: '↩️', label: 'Returns Report' },
                  { to: '/dashboard/reports/sales-and-services/discount', icon: '💸', label: 'Discount' },
                  { to: '/dashboard/reports/sales-and-services/top-selling-items', icon: '🔥', label: 'Top Selling Items Report' },
                  { to: '/dashboard/reports/sales-and-services/free-service-details', icon: '🎁', label: 'Free Service Details Report' },
                  { to: '/dashboard/reports/sales-and-services/warranty-details', icon: '🛡️', label: 'Warranty Details Report' },
                  { to: '/dashboard/reports/sales-and-services/worker-wise-service', icon: '👷', label: 'Worker wise Service' },
                  { to: '/dashboard/reports/sales-and-services/free-issues', icon: '🎁', label: 'Free Issues' },
                  { to: '/dashboard/reports/sales-and-services/back-order-summary', icon: '📦', label: 'Back Order Summary' },
                  { to: '/dashboard/reports/sales-and-services/not-purchased-customer-report', icon: '❓', label: 'Not Purchased Customer Report' },
                  { to: '/dashboard/reports/sales-and-services/customer-returns', icon: '↩️', label: 'Customer Returns' },
                ]
              },
                  {
                    icon: '📚',
                    label: 'Accounting Reports',
                    menuKey: 'reports-accounting-reports',
                    children: [
                      {
                        icon: '🧾',
                        label: 'Cheque Details Settlements',
                        menuKey: 'reports-accounting-cheque-details',
                        children: [
                          { to: '/dashboard/reports/accounting-reports/cheque-details-settlements/details', icon: '📄', label: 'Details' },
                          { to: '/dashboard/reports/accounting-reports/cheque-details-settlements/summary', icon: '📊', label: 'Summary' },
                        ]
                      },
                      { to: '/dashboard/reports/accounting-reports/cash-refund-report', icon: '💵', label: 'Cash Refund Report' },
                      { to: '/dashboard/reports/accounting-reports/daily-cash-flow-report', icon: '📈', label: 'Daily Cash Flow Report' },
                      { to: '/dashboard/reports/accounting-reports/daily-payments-report', icon: '💳', label: 'Daily Payments Report' },
                      { to: '/dashboard/reports/accounting-reports/dated-cheque-payments', icon: '📅', label: 'Dated Cheque Report - Payments' },
                      { to: '/dashboard/reports/accounting-reports/dated-cheque-settlement', icon: '📅', label: 'Dated Cheque Report - Settlement' },
                      {
                        icon: '👥',
                        label: 'Debtor Details Report',
                        menuKey: 'reports-accounting-debtor-details',
                        children: [
                          { to: '/dashboard/reports/accounting-reports/debtor-details-report/all', icon: '📄', label: 'All' },
                          { to: '/dashboard/reports/accounting-reports/debtor-details-report/category-wise', icon: '📂', label: 'Category Wise' },
                          { to: '/dashboard/reports/accounting-reports/debtor-details-report/given-date', icon: '📅', label: 'Given Date' },
                          { to: '/dashboard/reports/accounting-reports/debtor-details-report/with-settlements', icon: '✅', label: 'With Settlements' },
                        ]
                      },
                      { to: '/dashboard/reports/accounting-reports/cash-balance-sheet', icon: '📊', label: 'Cash Balance Sheet' },
                      {
                        icon: '📌',
                        label: 'Creditor Report',
                        menuKey: 'reports-accounting-creditor-report',
                        children: [
                          { to: '/dashboard/reports/accounting-reports/creditor-report/with-settlement', icon: '🧾', label: 'Creditor Details - With Settlement' },
                          { to: '/dashboard/reports/accounting-reports/creditor-report/not-settled-summary', icon: '⚠️', label: 'Creditor - Not Settled - Summary' },
                        ]
                      },
                      {
                        icon: '🏦',
                        label: 'Bank Deposit',
                        menuKey: 'reports-accounting-bank-deposit',
                        children: [
                          { to: '/dashboard/reports/accounting-reports/bank-deposit/cheque', icon: '🧾', label: 'Bank Deposit - Cheque' },
                          { to: '/dashboard/reports/accounting-reports/bank-deposit/cash', icon: '💵', label: 'Bank Deposit - Cash' },
                        ]
                      },
                      { to: '/dashboard/reports/accounting-reports/collection-details', icon: '📥', label: 'Collection Details' },
                      { to: '/dashboard/reports/accounting-reports/daily-transactions', icon: '🗓️', label: 'Daily Transactions' },
                      { to: '/dashboard/reports/accounting-reports/bank-account', icon: '🏦', label: 'Bank Account' },
                      { to: '/dashboard/reports/accounting-reports/profit-and-loss-account', icon: '📈', label: 'Profit and Loss Account' },
                    ]
                  },
            ]}
          />

          <div className="nav-divider">Accounting</div>
          <SubMenuToggle
            icon="💰"
            label="Accounting"
            menuKey="accounting"
            {...commonProps}
            items={[
              { to: '/dashboard/accounting/bank-deposit-cheque', icon: '🏦', label: 'Bank Deposit - Cheque' },
              { to: '/dashboard/accounting/bank-deposit-cash', icon: '💵', label: 'Bank Deposit - Cash' },
              { to: '/dashboard/accounting/check-reconciliation', icon: '✓', label: 'Check Reconciliation' },
              { to: '/dashboard/accounting/price-export-excel', icon: '📊', label: 'Price Export to Excel' },
            ]}
          />

          {isAdmin && (
            <>
              <div className="nav-divider">Administration</div>
              <SubMenuToggle
                icon="⚙️"
                label="Administration"
                menuKey="administration"
                {...commonProps}
                items={[
                  { to: '/dashboard/administration/backup-data', icon: '💾', label: 'Backup Data' },
                  { to: '/dashboard/administration/charge-cash-balance', icon: '💳', label: 'Charge Cash Balance' },
                  { to: '/dashboard/administration/delete-old-data', icon: '🗑️', label: 'Delete Old Data' },
                  { to: '/dashboard/administration/edit-serial-number-status', icon: '🏷️', label: 'Edit Serial Number Status' },
                  { to: '/dashboard/administration/new-user', icon: '👤', label: 'New User' },
                  { to: '/dashboard/administration/sql-command', icon: '⚡', label: 'SQL Command' },
                  { to: '/dashboard/administration/user-rights', icon: '🔐', label: 'User Rights' },
                ]}
              />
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
