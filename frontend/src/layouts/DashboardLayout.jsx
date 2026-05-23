import { useState, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const HorizontalMenu = ({ label, items }) => {
  const [show, setShow] = useState(false);
  const [showNested, setShowNested] = useState(null);
  const location = useLocation();
  const timeoutRef = useRef(null);

  const isItemActive = (item) => {
    if (item.to) return location.pathname.includes(item.to);
    if (item.children) return item.children.some(child => isItemActive(child));
    return false;
  };

  const hasActive = items.some(item => isItemActive(item));

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setShow(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setShow(false);
      setShowNested(null);
    }, 100);
  };

  return (
    <div className="menu-category" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <button className={`menu-label ${hasActive ? 'active' : ''}`}>
        {label}
      </button>

      {show && (
        <div className="dropdown-menu">
          {items.map((item, idx) => (
            <div key={idx} className="dropdown-item-wrapper"
              onMouseEnter={() => setShowNested(item.menuKey)}
              onMouseLeave={() => setShowNested(null)}
            >
              {item.children ? (
                <>
                  <button className={`dropdown-item ${isItemActive(item) ? 'active' : ''}`}>
                    {item.label} ▶
                  </button>
                  {showNested === item.menuKey && (
                    <div className="nested-dropdown">
                      {item.children.map((child, cidx) => (
                        child.children ? (
                          <div key={cidx} className="nested-item-wrapper">
                            <button className={`nested-item ${isItemActive(child) ? 'active' : ''}`}>
                              {child.label} ▶
                            </button>
                            <div className="nested-level3">
                              {child.children.map((subchild, sidx) => (
                                <Link
                                  key={sidx}
                                  to={subchild.to}
                                  className={`nested-level3-item ${location.pathname.includes(subchild.to) ? 'active' : ''}`}
                                >
                                  {subchild.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <Link
                            key={cidx}
                            to={child.to}
                            className={`nested-item ${location.pathname.includes(child.to) ? 'active' : ''}`}
                          >
                            {child.label}
                          </Link>
                        )
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.to}
                  className={`dropdown-item ${location.pathname.includes(item.to) ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DashboardLayout = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.type === 'admin';

  const menuItems = [
    {
      label: 'Data Entry',
      menuKey: 'data-entry',
      items: [
        { to: '/dashboard/data-entry/customers', label: 'Customers' },
        { to: '/dashboard/data-entry/items', label: 'Items' },
        { to: '/dashboard/data-entry/suppliers', label: 'Suppliers' },
        { to: '/dashboard/data-entry/grn', label: 'GRN' },
        { to: '/dashboard/data-entry/gtn', label: 'GTN' },
        { to: '/dashboard/data-entry/stock-adjustment', label: 'Stock Adjustment' },
        { to: '/dashboard/data-entry/returns', label: 'Returns' },
        { to: '/dashboard/data-entry/settlement', label: 'Settlement' },
      ]
    },
    {
      label: 'Master Files',
      menuKey: 'master-files',
      items: [
        {
          label: 'Accounting',
          menuKey: 'accounting',
          children: [
            { to: '/dashboard/master-files/accounting/banks', label: 'Banks' },
            { to: '/dashboard/master-files/accounting/bank-account', label: 'Bank Account' },
            { to: '/dashboard/master-files/accounting/payment-type-details', label: 'Payment Type Details' },
            { to: '/dashboard/master-files/accounting/payment-type-group', label: 'Payment Type Group' },
            { to: '/dashboard/master-files/accounting/invoice-note', label: 'Invoice Note' },
          ]
        },
        { to: '/dashboard/master-files/adjustment-types', label: 'Adjustment Types' },
        { to: '/dashboard/master-files/alternative-products', label: 'Alternative products' },
        {
          label: 'Customers',
          menuKey: 'customers',
          children: [
            { to: '/dashboard/master-files/customers/master-file', label: 'Customer Master File' },
            { to: '/dashboard/master-files/customers/category', label: 'Customer Category' },
            { to: '/dashboard/master-files/customers/route', label: 'Route' },
          ]
        },
        {
          label: 'Discounts',
          menuKey: 'discounts',
          children: [
            { to: '/dashboard/master-files/discounts/invoice', label: 'Invoice' },
            { to: '/dashboard/master-files/discounts/settlement', label: 'Settlement' },
            { to: '/dashboard/master-files/discounts/item', label: 'Item' },
            { to: '/dashboard/master-files/discounts/price', label: 'Price' },
          ]
        },
        { to: '/dashboard/master-files/insurance', label: 'Insurance Company' },
        {
          label: 'Service',
          menuKey: 'service',
          children: [
            { to: '/dashboard/master-files/service/bike-details', label: 'Bike Details' },
            { to: '/dashboard/master-files/service/job-types', label: 'Job Types' },
            { to: '/dashboard/master-files/service/job-groups', label: 'Job Groups' },
            { to: '/dashboard/master-files/service/product-catalog', label: 'Product Catalog' },
            { to: '/dashboard/master-files/service/service-group', label: 'Service Group' },
            { to: '/dashboard/master-files/service/service-limit', label: 'Service Limit' },
            { to: '/dashboard/master-files/service/worker-details', label: 'Worker Details' },
          ]
        },
        {
          label: 'Stock master File',
          menuKey: 'stock-master',
          children: [
            { to: '/dashboard/master-files/stock-master/category', label: 'Category Master File' },
            { to: '/dashboard/master-files/stock-master/item', label: 'Item Master File' },
            { to: '/dashboard/master-files/stock-master/item-supplier', label: 'Item Supplier Link' },
            { to: '/dashboard/master-files/stock-master/generic', label: 'Generic' },
            { to: '/dashboard/master-files/stock-master/location', label: 'Location Master File' },
            { to: '/dashboard/master-files/stock-master/pack-sizes', label: 'Pack Sizes' },
            { to: '/dashboard/master-files/stock-master/stores', label: 'Stores' },
            { to: '/dashboard/master-files/stock-master/sub-category', label: 'Sub Category Master File' },
            { to: '/dashboard/master-files/stock-master/warranty', label: 'Warranty Notes' },
          ]
        },
        { to: '/dashboard/master-files/supplier-master', label: 'Supplier Master File' },
        { to: '/dashboard/master-files/update-prices', label: 'Update new Prices' },
      ]
    },
    {
      label: 'Stock Control System',
      menuKey: 'stock-control',
      items: [
        { to: '/dashboard/stock-control-system/create-label', label: 'Create Label' },
        {
          label: 'Damage Claims',
          menuKey: 'damage-claims',
          children: [
            { to: '/dashboard/stock-control-system/damage-claims/return-note', label: 'Return Note' },
            { to: '/dashboard/stock-control-system/damage-claims/claim', label: 'Claim' },
          ]
        },
        { to: '/dashboard/stock-control-system/good-receive-note', label: 'Good Receive Note' },
        { to: '/dashboard/stock-control-system/good-return-note', label: 'Good Return Note' },
        { to: '/dashboard/stock-control-system/good-transfer-note', label: 'Good Transfer Note' },
        { to: '/dashboard/stock-control-system/gtn-locations', label: 'GTN - Locations' },
        { to: '/dashboard/stock-control-system/gtn-items', label: 'GTN - Items' },
        {
          label: 'Purchase Order',
          menuKey: 'purchase-order',
          children: [
            { to: '/dashboard/stock-control-system/purchase-order/with-tred', label: 'With Trend' },
            { to: '/dashboard/stock-control-system/purchase-order/without-trend', label: 'Without Trend' },
            { to: '/dashboard/stock-control-system/purchase-order/dealer-po', label: 'Dealer P.O' },
          ]
        },
        { to: '/dashboard/stock-control-system/stock-adjustment', label: 'Stock Adjustment' },
        { to: '/dashboard/stock-control-system/settlement-grn', label: 'Settlement G.R.N' },
        { to: '/dashboard/stock-control-system/supplier-return', label: 'Supplier Return' },
      ]
    },
    {
      label: 'Sales and Services',
      menuKey: 'sales-services',
      items: [
        { to: '/dashboard/sales-services/customer-returns', label: 'Customer Returns' },
        { to: '/dashboard/sales-services/estimate', label: 'Estimate' },
        { to: '/dashboard/sales-services/expenses', label: 'Expenses' },
        {
          label: 'Free Issues',
          menuKey: 'free-issues',
          children: [
            { to: '/dashboard/sales-services/free-issues/invoice', label: 'Invoice' },
            { to: '/dashboard/sales-services/free-issues/claim', label: 'Claim' },
          ]
        },
        { to: '/dashboard/sales-services/invoice', label: 'Invoice' },
        { to: '/dashboard/sales-services/invoice-pos', label: 'Invoice - POS' },
        { to: '/dashboard/sales-services/invoice-temporary', label: 'Invoice Temporary' },
        { to: '/dashboard/sales-services/product-catalog', label: 'Product Catalog' },
        {
          label: 'Settlements',
          menuKey: 'settlements',
          children: [
            { to: '/dashboard/sales-services/settlements/cash', label: 'Cash' },
            { to: '/dashboard/sales-services/settlements/credit', label: 'Credit' },
            { to: '/dashboard/sales-services/settlements/multiple', label: 'Multiple' },
          ]
        },
        { to: '/dashboard/sales-services/warranty-card-information', label: 'Warranty Card' },
        { to: '/dashboard/sales-services/warranty-claim', label: 'Warranty Claim' },
      ]
    },
    {
      label: 'Production',
      menuKey: 'production',
      items: [
        { to: '/dashboard/production/production-note', label: 'Production Note' },
      ]
    },
    {
      label: 'Reports',
      menuKey: 'reports',
      items: [
        {
          label: 'Stock Reports',
          menuKey: 'stock-reports',
          children: [
            { to: '/dashboard/reports/stock-reports/good-receive-note', label: 'Good Receive Note' },
            { to: '/dashboard/reports/stock-reports/good-return-note', label: 'Good Return Note' },
            { to: '/dashboard/reports/stock-reports/non-moving-report', label: 'Non Moving Report' },
            { to: '/dashboard/reports/stock-reports/bin-card', label: 'Bin Card' },
            { to: '/dashboard/reports/stock-reports/damage-claims', label: 'Damage Claims' },
          ]
        },
        {
          label: 'Sales and Services',
          menuKey: 'reports-sales',
          children: [
            { to: '/dashboard/reports/sales-and-services/invoice', label: 'Invoice' },
            { to: '/dashboard/reports/sales-and-services/estimate', label: 'Estimate' },
            { to: '/dashboard/reports/sales-and-services/daily-sales-analysis', label: 'Daily Sales Analysis' },
            { to: '/dashboard/reports/sales-and-services/job-card', label: 'Job Card' },
          ]
        },
      ]
    },
    {
      label: 'Accounting',
      menuKey: 'accounting-main',
      items: [
        { to: '/dashboard/accounting/bank-deposit-cheque', label: 'Bank Deposit - Cheque' },
        { to: '/dashboard/accounting/bank-deposit-cash', label: 'Bank Deposit - Cash' },
        { to: '/dashboard/accounting/check-reconciliation', label: 'Check Reconciliation' },
        { to: '/dashboard/accounting/price-export-excel', label: 'Price Export to Excel' },
      ]
    },
  ];

  if (isAdmin) {
    menuItems.push({
      label: 'Administration',
      menuKey: 'administration',
      items: [
        { to: '/dashboard/administration/backup-data', label: 'Backup Data' },
        { to: '/dashboard/administration/charge-cash-balance', label: 'Charge Cash Balance' },
        { to: '/dashboard/administration/delete-old-data', label: 'Delete Old Data' },
        { to: '/dashboard/administration/edit-serial-number-status', label: 'Edit Serial Number' },
        { to: '/dashboard/administration/new-user', label: 'New User' },
        { to: '/dashboard/administration/sql-command', label: 'SQL Command' },
        { to: '/dashboard/administration/user-rights', label: 'User Rights' },
      ]
    });
  }

  return (
    <div className="app-container">
      {/* Horizontal Menu Bar */}
      <header className="horizontal-menubar">
        <div className="menu-items">
          {menuItems.map((menu, idx) => (
            <HorizontalMenu
              key={idx}
              label={menu.label}
              items={menu.items}
            />
          ))}
        </div>
        
        <div className="menu-right">
          <div className="avatar-circle">{user.username ? user.username.charAt(0).toUpperCase() : '•'}</div>
          <Link to="/" onClick={() => localStorage.clear()} className="logout-btn">🚪</Link>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="main-content">
        <main className="page-content animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
