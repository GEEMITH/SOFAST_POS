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
// Master Files Imports
import Accounting from './pages/MasterFiles/Accounting';
import AdjustmentTypes from './pages/MasterFiles/AdjustmentTypes';
import AlternativeProducts from './pages/MasterFiles/AlternativeProducts';
import MasterFilesCustomers from './pages/MasterFiles/MasterFilesCustomers';
import Discounts from './pages/MasterFiles/Discounts';
import InsuranceCompany from './pages/MasterFiles/InsuranceCompany';
import Service from './pages/MasterFiles/Service';
import StockMasterFile from './pages/MasterFiles/StockMasterFile';
import SupplierMasterFile from './pages/MasterFiles/SupplierMasterFile';
import UpdatePrices from './pages/MasterFiles/UpdatePrices';
// Accounting Subcategories
import Banks from './pages/MasterFiles/Accounting/Banks';
import BankAccount from './pages/MasterFiles/Accounting/BankAccount';
import PaymentTypeDetails from './pages/MasterFiles/Accounting/PaymentTypeDetails';
import PaymentTypeGroup from './pages/MasterFiles/Accounting/PaymentTypeGroup';
import InvoiceNote from './pages/MasterFiles/Accounting/InvoiceNote';
// Customers Subcategories
import CustomerMasterFile from './pages/MasterFiles/Customers/CustomerMasterFile';
import CustomerCategory from './pages/MasterFiles/Customers/CustomerCategory';
import CustomerRoute from './pages/MasterFiles/Customers/Route';
// Discounts Subcategories
import DiscountInvoice from './pages/MasterFiles/Discounts/DiscountInvoice';
import DiscountSettlement from './pages/MasterFiles/Discounts/DiscountSettlement';
import DiscountItem from './pages/MasterFiles/Discounts/DiscountItem';
import DiscountPrice from './pages/MasterFiles/Discounts/DiscountPrice';
// Service Subcategories
import BikeDetails from './pages/MasterFiles/Service/BikeDetails';
import JobTypes from './pages/MasterFiles/Service/JobTypes';
import JobGroups from './pages/MasterFiles/Service/JobGroups';
import ProductCatalog from './pages/MasterFiles/Service/ProductCatalog';
import ServiceGroup from './pages/MasterFiles/Service/ServiceGroup';
import ServiceLimit from './pages/MasterFiles/Service/ServiceLimit';
import WorkerDetails from './pages/MasterFiles/Service/WorkerDetails';
// Stock Master File Subcategories
import CategoryMasterFile from './pages/MasterFiles/StockMaster/CategoryMasterFile';
import ItemMasterFile from './pages/MasterFiles/StockMaster/ItemMasterFile';
import ItemSupplierLink from './pages/MasterFiles/StockMaster/ItemSupplierLink';
import Generic from './pages/MasterFiles/StockMaster/Generic';
import LocationMasterFile from './pages/MasterFiles/StockMaster/LocationMasterFile';
import PackSizes from './pages/MasterFiles/StockMaster/PackSizes';
import StoresComponent from './pages/MasterFiles/StockMaster/Stores';
import SubCategoryMasterFile from './pages/MasterFiles/StockMaster/SubCategoryMasterFile';
import WarrantyNotes from './pages/MasterFiles/StockMaster/WarrantyNotes';
// Stock Control System Subcategories
import CreateLabel from './pages/MasterFiles/StockControlSystem/CreateLabel';
import GTNLocations from './pages/MasterFiles/StockControlSystem/GTNLocations';
import GTNItems from './pages/MasterFiles/StockControlSystem/GTNItems';
import SettlementGRN from './pages/MasterFiles/StockControlSystem/SettlementGRN';
import SupplierReturn from './pages/MasterFiles/StockControlSystem/SupplierReturn';
import DamageClaimsReturnNote from './pages/MasterFiles/StockControlSystem/DamageClaimsReturnNote';
import DamageClaimsClaim from './pages/MasterFiles/StockControlSystem/DamageClaimsClaim';
import PurchaseOrderWithTred from './pages/MasterFiles/StockControlSystem/PurchaseOrderWithTred';
import PurchaseOrderWithoutTrend from './pages/MasterFiles/StockControlSystem/PurchaseOrderWithoutTrend';
import DealerPO from './pages/MasterFiles/StockControlSystem/DealerPO';
// Sales and Services
import Expenses from './pages/SalesAndServices/Expenses';
import Invoice from './pages/SalesAndServices/Invoice';
import InvoiceTemporary from './pages/SalesAndServices/InvoiceTemporary';
import JobAllocation from './pages/SalesAndServices/JobAllocation';
import LabourAllocation from './pages/SalesAndServices/LabourAllocation';
import Settlements from './pages/SalesAndServices/Settlements';
import WarrantyCardInformation from './pages/SalesAndServices/WarrantyCardInformation';
import WarrantyClaim from './pages/SalesAndServices/WarrantyClaim';
import FreeIssuesInvoice from './pages/SalesAndServices/FreeIssuesInvoice';
import FreeIssuesClaim from './pages/SalesAndServices/FreeIssuesClaim';
import SettlementsCash from './pages/SalesAndServices/SettlementsCash';
import SettlementsCredit from './pages/SalesAndServices/SettlementsCredit';
import SettlementsMultiple from './pages/SalesAndServices/SettlementsMultiple';
import StockReports from './pages/Reports/StockReports';
import SalesAndServicesReports from './pages/Reports/SalesAndServicesReports';
import AccountingReports from './pages/Reports/AccountingReports';
// Stock Reports subpages
import GoodReceiveNote from './pages/Reports/StockReports/GoodReceiveNote';
import GoodReturnNote from './pages/Reports/StockReports/GoodReturnNote';
import GoodTransferNote from './pages/Reports/StockReports/GoodTransferNote';
import ClosingStockReports from './pages/Reports/StockReports/ClosingStockReports';
import Expiry from './pages/Reports/StockReports/Expiry';
import NonMovingReport from './pages/Reports/StockReports/NonMovingReport';
import ReOrderReport from './pages/Reports/StockReports/ReOrderReport';
import StockAdjustment from './pages/Reports/StockReports/StockAdjustment';
import StockAdjustmentNotTaken from './pages/Reports/StockReports/StockAdjustmentNotTaken';
import BinCard from './pages/Reports/StockReports/BinCard';
import SupplierWisePurchase from './pages/Reports/StockReports/SupplierWisePurchase';
import DamageClaims from './pages/Reports/StockReports/DamageClaims';
import PurchasesAndSales from './pages/Reports/StockReports/PurchasesAndSales';
// Good Transfer Note subpages
import GoodTransferNoteNormal from './pages/Reports/StockReports/GoodTransferNoteNormal';
import GoodTransferNoteFullSummary from './pages/Reports/StockReports/GoodTransferNoteFullSummary';
import GoodTransferNoteCustomerWise from './pages/Reports/StockReports/GoodTransferNoteCustomerWise';
// Closing Stock Reports subpages
import ClosingStockCategoryWise from './pages/Reports/StockReports/ClosingStock/CategoryWise';
import ClosingStockCategoryWiseSummaryLocation from './pages/Reports/StockReports/ClosingStock/CategoryWiseSummaryLocation';
import ClosingStockSupplierWise from './pages/Reports/StockReports/ClosingStock/SupplierWise';
import ClosingStockAllStores from './pages/Reports/StockReports/ClosingStock/AllStores';
import ClosingStockGivenDate from './pages/Reports/StockReports/ClosingStock/GivenDate';
// Expiry subpages
import ExpiryReturns from './pages/Reports/StockReports/Expiry/ExpiryReturns';
import ExpirySettlements from './pages/Reports/StockReports/Expiry/ExpirySettlements';
// Re-Order Report subpages
import ReOrderCodeWise from './pages/Reports/StockReports/ReOrder/CodeWise';
import ReOrderCategoryWise from './pages/Reports/StockReports/ReOrder/CategoryWise';
// Supplier Wise Purchase subpages
import SupplierWisePurchaseItemWise from './pages/Reports/StockReports/SupplierWisePurchase/ItemWise';
import SupplierWisePurchaseGRNWise from './pages/Reports/StockReports/SupplierWisePurchase/GRNWise';
// Accounting pages
import BankDepositCheque from './pages/Accounting/BankDepositCheque';
import BankDepositCash from './pages/Accounting/BankDepositCash';
import CheckReconciliation from './pages/Accounting/CheckReconciliation';
import PriceExportExcel from './pages/Accounting/PriceExportExcel';
// Administration pages
import BackupData from './pages/Administration/BackupData';
import ChargeCashBalance from './pages/Administration/ChargeCashBalance';
import DeleteOldData from './pages/Administration/DeleteOldData';
import EditSerialNumberStatus from './pages/Administration/EditSerialNumberStatus';
import NewUser from './pages/Administration/NewUser';
import SQLCommand from './pages/Administration/SQLCommand';
import UserRights from './pages/Administration/UserRights';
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
          <Route path="pos" element={<POS />} />
          <Route path="cash" element={<CashLedger />} />
          <Route path="production" element={<ProductionNotes />} />
          <Route path="reports" element={<ReportsDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="logs" element={<AuditLogs />} />
          <Route path="master-data" element={<MasterData />} />
          {/* Top-level routes removed per user request: items, grn, gtn, free-issues, shipments, suppliers, estimates, purchase-orders, returns, damages, adjustments */}
          <Route path="settings" element={<Settings />} />
          
          {/* Master Files Routes */}
          <Route path="master-files/accounting" element={<Accounting />} />
          <Route path="master-files/accounting/banks" element={<Banks />} />
          <Route path="master-files/accounting/bank-account" element={<BankAccount />} />
          <Route path="master-files/accounting/payment-type-details" element={<PaymentTypeDetails />} />
          <Route path="master-files/accounting/payment-type-group" element={<PaymentTypeGroup />} />
          <Route path="master-files/accounting/invoice-note" element={<InvoiceNote />} />
          <Route path="master-files/adjustment-types" element={<AdjustmentTypes />} />
          <Route path="master-files/alternative-products" element={<AlternativeProducts />} />
          <Route path="master-files/customers" element={<MasterFilesCustomers />} />
          <Route path="master-files/customers/master-file" element={<CustomerMasterFile />} />
          <Route path="master-files/customers/category" element={<CustomerCategory />} />
          <Route path="master-files/customers/route" element={<CustomerRoute />} />
          <Route path="master-files/discounts" element={<Discounts />} />
          <Route path="master-files/discounts/invoice" element={<DiscountInvoice />} />
          <Route path="master-files/discounts/settlement" element={<DiscountSettlement />} />
          <Route path="master-files/discounts/item" element={<DiscountItem />} />
          <Route path="master-files/discounts/price" element={<DiscountPrice />} />
          <Route path="master-files/insurance" element={<InsuranceCompany />} />
          <Route path="master-files/service" element={<Service />} />
          <Route path="master-files/service/bike-details" element={<BikeDetails />} />
          <Route path="master-files/service/job-types" element={<JobTypes />} />
          <Route path="master-files/service/job-groups" element={<JobGroups />} />
          <Route path="master-files/service/product-catalog" element={<ProductCatalog />} />
          <Route path="master-files/service/service-group" element={<ServiceGroup />} />
          <Route path="master-files/service/service-limit" element={<ServiceLimit />} />
          <Route path="master-files/service/worker-details" element={<WorkerDetails />} />
          <Route path="master-files/stock-master" element={<StockMasterFile />} />
          <Route path="master-files/stock-master/category" element={<CategoryMasterFile />} />
          <Route path="master-files/stock-master/item" element={<ItemMasterFile />} />
          <Route path="master-files/stock-master/item-supplier" element={<ItemSupplierLink />} />
          <Route path="master-files/stock-master/generic" element={<Generic />} />
          <Route path="master-files/stock-master/location" element={<LocationMasterFile />} />
          <Route path="master-files/stock-master/pack-sizes" element={<PackSizes />} />
          <Route path="master-files/stock-master/stores" element={<StoresComponent />} />
          <Route path="master-files/stock-master/sub-category" element={<SubCategoryMasterFile />} />
          <Route path="master-files/stock-master/warranty" element={<WarrantyNotes />} />
          <Route path="stock-control-system/create-label" element={<CreateLabel />} />
          <Route path="stock-control-system/damage-claims/return-note" element={<DamageClaimsReturnNote />} />
          <Route path="stock-control-system/damage-claims/claim" element={<DamageClaimsClaim />} />
          <Route path="stock-control-system/good-receive-note" element={<GRN />} />
          <Route path="stock-control-system/good-return-note" element={<Returns />} />
          <Route path="stock-control-system/good-transfer-note" element={<GTN />} />
          <Route path="stock-control-system/gtn-locations" element={<GTNLocations />} />
          <Route path="stock-control-system/gtn-items" element={<GTNItems />} />
          <Route path="stock-control-system/purchase-order/with-tred" element={<PurchaseOrderWithTred />} />
          <Route path="stock-control-system/purchase-order/without-trend" element={<PurchaseOrderWithoutTrend />} />
          <Route path="stock-control-system/purchase-order/dealer-po" element={<DealerPO />} />
          <Route path="stock-control-system/stock-adjustment" element={<StockAdjustments />} />
          <Route path="stock-control-system/settlement-grn" element={<SettlementGRN />} />
          <Route path="stock-control-system/supplier-return" element={<SupplierReturn />} />
          <Route path="sales-services/customer-returns" element={<Returns />} />
          <Route path="sales-services/estimate" element={<Estimates />} />
          <Route path="sales-services/expenses" element={<Expenses />} />
          <Route path="sales-services/free-issues" element={<FreeIssues />} />
          <Route path="sales-services/free-issues/invoice" element={<FreeIssuesInvoice />} />
          <Route path="sales-services/free-issues/claim" element={<FreeIssuesClaim />} />
          <Route path="sales-services/invoice" element={<Invoice />} />
          <Route path="sales-services/invoice-pos" element={<POS />} />
          <Route path="sales-services/invoice-temporary" element={<InvoiceTemporary />} />
          <Route path="sales-services/job-allocation" element={<JobAllocation />} />
          <Route path="sales-services/labour-allocation" element={<LabourAllocation />} />
          <Route path="sales-services/product-catalog" element={<ProductCatalog />} />
          <Route path="sales-services/settlements" element={<Settlements />} />
          <Route path="sales-services/settlements/cash" element={<SettlementsCash />} />
          <Route path="sales-services/settlements/credit" element={<SettlementsCredit />} />
          <Route path="sales-services/settlements/multiple" element={<SettlementsMultiple />} />
          <Route path="sales-services/warranty-card-information" element={<WarrantyCardInformation />} />
          <Route path="sales-services/warranty-claim" element={<WarrantyClaim />} />
          <Route path="production/production-note" element={<ProductionNotes />} />
          <Route path="reports/stock-reports" element={<StockReports />} />
          <Route path="reports/stock-reports/good-receive-note" element={<GoodReceiveNote />} />
          <Route path="reports/stock-reports/good-return-note" element={<GoodReturnNote />} />
          <Route path="reports/stock-reports/good-transfer-note" element={<GoodTransferNote />} />
          <Route path="reports/stock-reports/good-transfer-note/normal" element={<GoodTransferNoteNormal />} />
          <Route path="reports/stock-reports/good-transfer-note/full-summary" element={<GoodTransferNoteFullSummary />} />
          <Route path="reports/stock-reports/good-transfer-note/customer-wise" element={<GoodTransferNoteCustomerWise />} />
          <Route path="reports/stock-reports/closing-stock-reports" element={<ClosingStockReports />} />
          <Route path="reports/stock-reports/closing-stock-reports/category-wise" element={<ClosingStockCategoryWise />} />
          <Route path="reports/stock-reports/closing-stock-reports/category-wise-summary-location" element={<ClosingStockCategoryWiseSummaryLocation />} />
          <Route path="reports/stock-reports/closing-stock-reports/supplier-wise" element={<ClosingStockSupplierWise />} />
          <Route path="reports/stock-reports/closing-stock-reports/all-stores" element={<ClosingStockAllStores />} />
          <Route path="reports/stock-reports/closing-stock-reports/given-date" element={<ClosingStockGivenDate />} />
          <Route path="reports/stock-reports/expiry" element={<Expiry />} />
          <Route path="reports/stock-reports/expiry/expiry-returns" element={<ExpiryReturns />} />
          <Route path="reports/stock-reports/expiry/expiry-settlements" element={<ExpirySettlements />} />
          <Route path="reports/stock-reports/non-moving-report" element={<NonMovingReport />} />
          <Route path="reports/stock-reports/re-order-report" element={<ReOrderReport />} />
          <Route path="reports/stock-reports/re-order-report/code-wise" element={<ReOrderCodeWise />} />
          <Route path="reports/stock-reports/re-order-report/category-wise" element={<ReOrderCategoryWise />} />
          <Route path="reports/stock-reports/stock-adjustment" element={<StockAdjustment />} />
          <Route path="reports/stock-reports/stock-adjustment-not-taken" element={<StockAdjustmentNotTaken />} />
          <Route path="reports/stock-reports/bin-card" element={<BinCard />} />
          <Route path="reports/stock-reports/supplier-wise-purchase" element={<SupplierWisePurchase />} />
          <Route path="reports/stock-reports/supplier-wise-purchase/item-wise" element={<SupplierWisePurchaseItemWise />} />
          <Route path="reports/stock-reports/supplier-wise-purchase/grn-wise" element={<SupplierWisePurchaseGRNWise />} />
          <Route path="reports/stock-reports/damage-claims" element={<DamageClaims />} />
          <Route path="reports/stock-reports/purchases-and-sales" element={<PurchasesAndSales />} />
          <Route path="reports/sales-and-services" element={<SalesAndServicesReports />} />
          <Route path="reports/accounting-reports" element={<AccountingReports />} />
          <Route path="master-files/supplier-master" element={<SupplierMasterFile />} />
          <Route path="master-files/update-prices" element={<UpdatePrices />} />
          
          {/* Accounting Routes */}
          <Route path="accounting/bank-deposit-cheque" element={<BankDepositCheque />} />
          <Route path="accounting/bank-deposit-cash" element={<BankDepositCash />} />
          <Route path="accounting/check-reconciliation" element={<CheckReconciliation />} />
          <Route path="accounting/price-export-excel" element={<PriceExportExcel />} />
          
          {/* Administration Routes */}
          <Route path="administration/backup-data" element={<BackupData />} />
          <Route path="administration/charge-cash-balance" element={<ChargeCashBalance />} />
          <Route path="administration/delete-old-data" element={<DeleteOldData />} />
          <Route path="administration/edit-serial-number-status" element={<EditSerialNumberStatus />} />
          <Route path="administration/new-user" element={<NewUser />} />
          <Route path="administration/sql-command" element={<SQLCommand />} />
          <Route path="administration/user-rights" element={<UserRights />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
