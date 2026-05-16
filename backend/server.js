const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Import Routes
const authRoutes = require('./routes/authRoutes');
const customerRoutes = require('./routes/customerRoutes');
const itemRoutes = require('./routes/itemRoutes');
const invoiceRoutes = require('./routes/invoiceRoutes');
const grnRoutes = require('./routes/grnRoutes');
const adjustmentRoutes = require('./routes/adjustmentRoutes');
const cashRoutes = require('./routes/cashRoutes');
const productionRoutes = require('./routes/productionRoutes');
const reportRoutes = require('./routes/reportRoutes');
const workerRoutes = require('./routes/workerRoutes');
const estimateRoutes = require('./routes/estimateRoutes');
const poRoutes = require('./routes/poRoutes');
const logRoutes = require('./routes/logRoutes');
const returnRoutes = require('./routes/returnRoutes');
const damageRoutes = require('./routes/damageRoutes');
const gtnRoutes = require('./routes/gtnRoutes');
const configRoutes = require('./routes/configRoutes');
const searchRoutes = require('./routes/searchRoutes');
const shipmentRoutes = require('./routes/shipmentRoutes');
const jobRoutes = require('./routes/jobRoutes');
const invoiceNoteRoutes = require('./routes/invoiceNoteRoutes');
const bankAccountRoutes = require('./routes/bankAccountRoutes');
const damageClaimReturnNoteRoutes = require('./routes/damageClaimReturnNoteRoutes');
const claimRoutes = require('./routes/claimRoutes');
const supplierReturnRoutes = require('./routes/supplierReturnRoutes');

// API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/grns', grnRoutes);
app.use('/api/adjustments', adjustmentRoutes);
app.use('/api/cash', cashRoutes);
app.use('/api/production', productionRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/workers', workerRoutes);
app.use('/api/estimates', estimateRoutes);
app.use('/api/pos', poRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/returns', returnRoutes);
app.use('/api/damages', damageRoutes);
app.use('/api/gtns', gtnRoutes);
app.use('/api/claims', claimRoutes);
app.use('/api/config', configRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/shipments', shipmentRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/invoice-notes', invoiceNoteRoutes);
app.use('/api/bank-accounts', bankAccountRoutes);
app.use('/api/damage-claim-return-notes', damageClaimReturnNoteRoutes);
app.use('/api/supplier-returns', supplierReturnRoutes);

// Master Data Routes (Generic)
const masterRoutes = require('./routes/masterRoutes');
app.use('/api/colors', masterRoutes);
app.use('/api/job-groups', masterRoutes);
app.use('/api/job-types', masterRoutes);
app.use('/api/cus-categories', masterRoutes);
app.use('/api/adj-types', masterRoutes);
app.use('/api/brands', masterRoutes);
app.use('/api/models', masterRoutes);
app.use('/api/service-limits', masterRoutes);
app.use('/api/locations', masterRoutes);
app.use('/api/banks', masterRoutes);
app.use('/api/payment-types', masterRoutes);
app.use('/api/payment-type-groups', masterRoutes);
app.use('/api/routes', masterRoutes);
app.use('/api/alternative-products', masterRoutes);
app.use('/api/discounts', masterRoutes);
app.use('/api/discount-items', masterRoutes);
app.use('/api/discount-prices', masterRoutes);
app.use('/api/insurance-companies', masterRoutes);
app.use('/api/bikes', masterRoutes);
app.use('/api/catalogs', masterRoutes);
app.use('/api/catalog-items', masterRoutes);
app.use('/api/categories', masterRoutes);
app.use('/api/sub-categories', masterRoutes);
app.use('/api/generics', masterRoutes);
app.use('/api/pack-sizes', masterRoutes);
app.use('/api/stores', masterRoutes);
app.use('/api/warranty-notes', masterRoutes);
app.use('/api/item-suppliers', masterRoutes);
app.use('/api/suppliers', masterRoutes);
app.use('/api/labels', masterRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
