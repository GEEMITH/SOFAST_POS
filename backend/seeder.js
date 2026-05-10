'use strict';

const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// ── Models ────────────────────────────────────────────────────────────────────
const User            = require('./models/User');
const Customer        = require('./models/Customer');
const Item            = require('./models/Item');
const DocNumber       = require('./models/DocNumber');
const Supplier        = require('./models/Supplier');
const Location        = require('./models/Location');
const Category        = require('./models/Category');
const SubCategory     = require('./models/SubCategory');
const Brand           = require('./models/Brand');
const Color           = require('./models/Color');
const Model           = require('./models/Model');
const Generic         = require('./models/Generic');
const PackSize        = require('./models/PackSize');
const Store           = require('./models/Store');
const Banks           = require('./models/Banks');
const PaymentType     = require('./models/PaymentType');
const PaymentTypeGroup = require('./models/PaymentTypeGroup');
const CusCategory     = require('./models/CusCategory');
const Route           = require('./models/Route');
const AdjType         = require('./models/AdjType');
const JobType         = require('./models/JobType');
const JobGroup        = require('./models/JobGroup');
const ServiceLimit    = require('./models/ServiceLimit');
const InsuranceCompany = require('./models/InsuranceCompany');
const Bike            = require('./models/Bike');
const Worker          = require('./models/Worker');
const SystemConfig    = require('./models/SystemConfig');

// ── Connection ────────────────────────────────────────────────────────────────
const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGODB_URI);
  console.log(`✔  MongoDB connected: ${conn.connection.host}`);
};

// ── Seed Data ─────────────────────────────────────────────────────────────────

const USERS = [
  {
    username: 'admin',
    password: 'Admin@1234',
    type: 'admin',
    name: 'System Administrator',
    permissions: {
      pages: [
        'pos','customers','items','grn','adjustments','cash',
        'production','reports','estimates','purchase-orders',
        'users','logs','returns','damages','gtn','settings'
      ],
      actions: [
        'delete_item','edit_customer','void_invoice',
        'bulk_import','process_return','clear_logs'
      ]
    }
  },
  {
    username: 'manager',
    password: 'Manager@1234',
    type: 'manager',
    name: 'Store Manager',
    permissions: {
      pages: [
        'pos','customers','items','grn','adjustments','cash',
        'production','reports','estimates','purchase-orders',
        'returns','damages','gtn'
      ],
      actions: ['edit_customer','process_return']
    }
  },
  {
    username: 'cashier',
    password: 'Cashier@1234',
    type: 'cashier',
    name: 'Front Desk Cashier',
    permissions: {
      pages: ['pos','customers','cash'],
      actions: []
    }
  }
];

const CUSTOMERS = [
  {
    customerCode: 'CUS-0001',
    name: 'Walk-in Customer',
    address: 'Colombo',
    telephoneNumbers: ['0112223334'],
    creditLimit: 0,
    category: 'RETAIL'
  },
  {
    customerCode: 'CUS-0002',
    name: 'Perera Autos',
    address: '45 Kandy Road, Kadawatha',
    telephoneNumbers: ['0771234567', '0112345678'],
    creditLimit: 150000,
    creditPeriod: 30,
    category: 'WHOLESALE',
    route: 'RT-01',
    salesRep: 'Sunil'
  },
  {
    customerCode: 'CUS-0003',
    name: 'Silva Motors',
    address: '12 Galle Road, Moratuwa',
    telephoneNumbers: ['0779876543'],
    creditLimit: 75000,
    creditPeriod: 15,
    category: 'WHOLESALE',
    route: 'RT-02'
  },
  {
    customerCode: 'CUS-0004',
    name: 'Nimal Rajapaksa',
    address: 'Nugegoda',
    telephoneNumbers: ['0712223334'],
    creditLimit: 25000,
    category: 'RETAIL'
  }
];

const ITEMS = [
  {
    code: 'ITM-001',
    description: 'Castrol GTX Engine Oil 4L',
    nameSinhala: 'කාස්ට්‍රෝල් එන්ජින් ඔයිල් 4L',
    category: 'LUB',
    brand: 'CASTROL',
    sellingPrice: 12500,
    averageCost: 10000,
    quantity: 50,
    reorderLevel: 10,
    locations: [{ locationCode: 'MAIN', quantity: 50, value: 500000 }],
    status: 'A'
  },
  {
    code: 'ITM-002',
    description: 'Bosch Wiper Blade Set 24"',
    nameSinhala: 'බොශ් වයිපර් බ්ලේඩ්',
    category: 'ACC',
    brand: 'BOSCH',
    sellingPrice: 3500,
    averageCost: 2500,
    quantity: 20,
    reorderLevel: 5,
    locations: [{ locationCode: 'MAIN', quantity: 20, value: 50000 }],
    status: 'A'
  },
  {
    code: 'ITM-003',
    description: 'NGK Spark Plug BKR6E',
    nameSinhala: 'ස්පාර්ක් ප්ලග්',
    category: 'ELC',
    brand: 'NGK',
    sellingPrice: 850,
    averageCost: 650,
    quantity: 100,
    reorderLevel: 20,
    locations: [{ locationCode: 'MAIN', quantity: 100, value: 65000 }],
    status: 'A'
  },
  {
    code: 'ITM-004',
    description: 'Champion Oil Filter',
    nameSinhala: 'ඔයිල් ෆිල්ටර්',
    category: 'FLT',
    brand: 'CHAMPION',
    sellingPrice: 550,
    averageCost: 380,
    quantity: 80,
    reorderLevel: 15,
    locations: [{ locationCode: 'MAIN', quantity: 80, value: 30400 }],
    status: 'A'
  },
  {
    code: 'SRV-001',
    description: 'Full Vehicle Service',
    nameSinhala: 'ෆුල් සර්විස්',
    category: 'SRV',
    sellingPrice: 5000,
    averageCost: 0,
    quantity: 0,
    locations: [],
    itmType: 'service',
    status: 'A'
  },
  {
    code: 'SRV-002',
    description: 'Oil Change Service',
    nameSinhala: 'ඔයිල් චේන්ජ් සර්විස්',
    category: 'SRV',
    sellingPrice: 1500,
    averageCost: 0,
    quantity: 0,
    locations: [],
    itmType: 'service',
    status: 'A'
  }
];

const SUPPLIERS = [
  {
    code: 'SUP-001',
    name: 'Lanka Lubricants (Pvt) Ltd',
    address: 'Colombo 10',
    telephone: '0112667788',
    email: 'sales@lankalub.lk',
    contactPerson: 'Rohan Perera'
  },
  {
    code: 'SUP-002',
    name: 'Auto Parts Direct',
    address: 'Gampaha',
    telephone: '0332456789',
    email: 'info@autopartsdirect.lk',
    contactPerson: 'Priya Fernando'
  },
  {
    code: 'SUP-003',
    name: 'Bosch Lanka',
    address: 'Colombo 3',
    telephone: '0112345678',
    email: 'orders@boschlanka.com',
    contactPerson: 'Kasun Jayawardena'
  }
];

const LOCATIONS = [
  { code: 'MAIN', description: 'Main Warehouse', isMain: true },
  { code: 'SHOP', description: 'Shop Floor',    isMain: false },
  { code: 'STORE2', description: 'Store 2',     isMain: false }
];

const CATEGORIES = [
  { code: 'LUB',  description: 'Lubricants',   discount: 0 },
  { code: 'ACC',  description: 'Accessories',   discount: 0 },
  { code: 'ELC',  description: 'Electrical',    discount: 0 },
  { code: 'FLT',  description: 'Filters',       discount: 0 },
  { code: 'SRV',  description: 'Services',      discount: 0 },
  { code: 'TYR',  description: 'Tyres & Tubes', discount: 0 },
  { code: 'BAT',  description: 'Batteries',     discount: 0 }
];

const SUB_CATEGORIES = [
  { code: 'LUB-ENG', description: 'Engine Oils',     parentCategory: 'LUB', discount: 0 },
  { code: 'LUB-GBX', description: 'Gear Box Oils',   parentCategory: 'LUB', discount: 0 },
  { code: 'ACC-EXT', description: 'Exterior',         parentCategory: 'ACC', discount: 0 },
  { code: 'ACC-INT', description: 'Interior',         parentCategory: 'ACC', discount: 0 },
  { code: 'ELC-IGN', description: 'Ignition System',  parentCategory: 'ELC', discount: 0 },
  { code: 'FLT-OIL', description: 'Oil Filters',      parentCategory: 'FLT', discount: 0 },
  { code: 'FLT-AIR', description: 'Air Filters',      parentCategory: 'FLT', discount: 0 }
];

const BRANDS = [
  { code: 'CASTROL',  description: 'Castrol' },
  { code: 'SHELL',    description: 'Shell' },
  { code: 'MOBIL',    description: 'Mobil' },
  { code: 'BOSCH',    description: 'Bosch' },
  { code: 'NGK',      description: 'NGK' },
  { code: 'CHAMPION', description: 'Champion' },
  { code: 'DENSO',    description: 'Denso' },
  { code: 'HONDA',    description: 'Honda' },
  { code: 'TOYOTA',   description: 'Toyota' }
];

const COLORS = [
  { code: 'WHT', description: 'White' },
  { code: 'BLK', description: 'Black' },
  { code: 'SLV', description: 'Silver' },
  { code: 'RED', description: 'Red' },
  { code: 'BLU', description: 'Blue' }
];

const VEHICLE_MODELS = [
  { code: 'CIVIC',    description: 'Honda Civic' },
  { code: 'COROLLA',  description: 'Toyota Corolla' },
  { code: 'VITZ',     description: 'Toyota Vitz' },
  { code: 'AXIO',     description: 'Toyota Axio' },
  { code: 'AQUA',     description: 'Toyota Aqua' },
  { code: 'SWIFT',    description: 'Suzuki Swift' },
  { code: 'ALTO',     description: 'Suzuki Alto' }
];

const GENERICS = [
  { code: 'GEN-001', description: 'Engine Oil' },
  { code: 'GEN-002', description: 'Gear Oil' },
  { code: 'GEN-003', description: 'Brake Fluid' },
  { code: 'GEN-004', description: 'Coolant' }
];

const PACK_SIZES = [
  { code: '1L',   description: '1 Litre' },
  { code: '4L',   description: '4 Litre' },
  { code: '5L',   description: '5 Litre' },
  { code: 'PCS',  description: 'Pieces' },
  { code: 'SET',  description: 'Set' }
];

const STORES = [
  { code: 'ST-01', description: 'Main Store' },
  { code: 'ST-02', description: 'Sub Store' }
];

const BANKS = [
  { code: 'BOC',  description: 'Bank of Ceylon' },
  { code: 'HNB',  description: 'Hatton National Bank' },
  { code: 'COM',  description: 'Commercial Bank' },
  { code: 'SAM',  description: 'Sampath Bank' },
  { code: 'HSBC', description: 'HSBC' }
];

const PAYMENT_TYPE_GROUPS = [
  { code: 'CASH',   description: 'Cash Payments' },
  { code: 'CARD',   description: 'Card Payments' },
  { code: 'CREDIT', description: 'Credit Payments' }
];

const PAYMENT_TYPES = [
  { code: 'CASH',  description: 'Cash',             groupCode: 'CASH' },
  { code: 'VISA',  description: 'Visa Card',         groupCode: 'CARD' },
  { code: 'MASTER',description: 'Master Card',       groupCode: 'CARD' },
  { code: 'AMEX',  description: 'American Express',  groupCode: 'CARD' },
  { code: 'CREDIT',description: 'Customer Credit',   groupCode: 'CREDIT' },
  { code: 'CHEQUE',description: 'Cheque',            groupCode: 'CREDIT' }
];

const CUS_CATEGORIES = [
  { code: 'RETAIL',    description: 'Retail Customer' },
  { code: 'WHOLESALE', description: 'Wholesale Customer' },
  { code: 'CORPORATE', description: 'Corporate Account' },
  { code: 'VIP',       description: 'VIP Customer' }
];

const ROUTES = [
  { code: 'RT-01', name: 'Colombo North', description: 'Colombo, Kelaniya, Ragama' },
  { code: 'RT-02', name: 'Colombo South', description: 'Moratuwa, Panadura, Kalutara' },
  { code: 'RT-03', name: 'Kandy',         description: 'Kandy, Peradeniya, Katugasthota' },
  { code: 'RT-04', name: 'Gampaha',       description: 'Gampaha, Negombo, Ja-Ela' }
];

const ADJ_TYPES = [
  { code: 'DMG',  description: 'Damaged Goods' },
  { code: 'EXP',  description: 'Expired Goods' },
  { code: 'LOSS', description: 'Stock Loss' },
  { code: 'GAIN', description: 'Stock Gain / Found' },
  { code: 'TFIN', description: 'Transfer In' },
  { code: 'TFOUT',description: 'Transfer Out' }
];

const JOB_TYPES = [
  { code: 'JT-01', description: 'Regular Service' },
  { code: 'JT-02', description: 'Repair Work' },
  { code: 'JT-03', description: 'Warranty Claim' },
  { code: 'JT-04', description: 'Insurance Claim' }
];

const JOB_GROUPS = [
  { jg: 'JG-01', description: 'Oil Change',        itemCode: 'SRV-002', quantity: 1, discount: 0, type: 1 },
  { jg: 'JG-02', description: 'Full Service',       itemCode: 'SRV-001', quantity: 1, discount: 0, type: 1 },
  { jg: 'JG-03', description: 'Brake Service',      itemCode: 'SRV-001', quantity: 1, discount: 0, type: 2 },
  { jg: 'JG-04', description: 'Electrical Repair',  itemCode: 'SRV-001', quantity: 1, discount: 0, type: 2 }
];

const SERVICE_LIMITS = [
  { limit: 3000,  itemCode: 'SRV-002', type: 1 },
  { limit: 5000,  itemCode: 'SRV-001', type: 1 },
  { limit: 10000, itemCode: 'SRV-001', type: 2 }
];

const INSURANCE_COMPANIES = [
  { code: 'CEYINS', name: 'Ceylon Insurance',       address: 'Colombo 3', telephone: '0112697000' },
  { code: 'AIA',    name: 'AIA Insurance Lanka',    address: 'Colombo 2', telephone: '0112308308' },
  { code: 'SRIINS', name: 'Sri Lanka Insurance',    address: 'Colombo 2', telephone: '0112357357' }
];

const BIKES = [
  { code: 'HONDA-CB', description: 'Honda CB Series' },
  { code: 'BAJAJ',    description: 'Bajaj' },
  { code: 'HERO',     description: 'Hero' },
  { code: 'TVS',      description: 'TVS' },
  { code: 'YAMAHA',   description: 'Yamaha' }
];

const WORKERS = [
  { workerId: 'W-001', name: 'Saman Kumara',   role: 'technician', commissionRate: 10, isDefault: true  },
  { workerId: 'W-002', name: 'Nimal Perera',   role: 'technician', commissionRate: 15 },
  { workerId: 'W-003', name: 'Ruwan Silva',    role: 'sales',      commissionRate: 5  },
  { workerId: 'W-004', name: 'Kasun Bandara',  role: 'technician', commissionRate: 12 }
];

const SYSTEM_CONFIG = {
  setup: [
    { key: 'currency',       value: 'LKR',               description: 'Base currency' },
    { key: 'tax_rate',       value: '0',                  description: 'Default tax rate (%)' },
    { key: 'allow_negative', value: 'false',              description: 'Allow negative stock' },
    { key: 'receipt_footer', value: 'Thank you!',         description: 'POS receipt footer text' },
    { key: 'inv_prefix',     value: 'INV',                description: 'Invoice number prefix' }
  ],
  controls: ['pos', 'grn', 'returns', 'damages', 'adjustments'],
  printers: [],
  companyInfo: {
    name:      'Sofast Auto Parts',
    address:   'Colombo, Sri Lanka',
    telephone: '0112345678',
    email:     'info@sofast.lk'
  }
};

const DOC_NUMBERS = [
  { docType: 'INV', prefix: 'INV', currentNumber: 1000, padding: 4 },
  { docType: 'GRN', prefix: 'GRN', currentNumber: 100,  padding: 4 },
  { docType: 'CSH', prefix: 'CSH', currentNumber: 500,  padding: 4 },
  { docType: 'PRD', prefix: 'PRD', currentNumber: 10,   padding: 4 },
  { docType: 'EST', prefix: 'EST', currentNumber: 1,    padding: 4 },
  { docType: 'PO',  prefix: 'PO',  currentNumber: 1,    padding: 4 },
  { docType: 'RTN', prefix: 'RTN', currentNumber: 1,    padding: 4 },
  { docType: 'GTN', prefix: 'GTN', currentNumber: 1,    padding: 4 },
  { docType: 'ADJ', prefix: 'ADJ', currentNumber: 1,    padding: 4 },
  { docType: 'DMG', prefix: 'DMG', currentNumber: 1,    padding: 4 }
];

// ── Seeder ────────────────────────────────────────────────────────────────────

const step = (label, fn) => fn().then(() => console.log(`  ✔  ${label}`));

const importData = async () => {
  try {
    await connectDB();
    console.log('\n🌱  Starting data seed...\n');

    // Clear all collections
    await Promise.all([
      User.deleteMany(),
      Customer.deleteMany(),
      Item.deleteMany(),
      Supplier.deleteMany(),
      Location.deleteMany(),
      Category.deleteMany(),
      SubCategory.deleteMany(),
      Brand.deleteMany(),
      Color.deleteMany(),
      Model.deleteMany(),
      Generic.deleteMany(),
      PackSize.deleteMany(),
      Store.deleteMany(),
      Banks.deleteMany(),
      PaymentType.deleteMany(),
      PaymentTypeGroup.deleteMany(),
      CusCategory.deleteMany(),
      Route.deleteMany(),
      AdjType.deleteMany(),
      JobType.deleteMany(),
      JobGroup.deleteMany(),
      ServiceLimit.deleteMany(),
      InsuranceCompany.deleteMany(),
      Bike.deleteMany(),
      Worker.deleteMany(),
      SystemConfig.deleteMany(),
      DocNumber.deleteMany()
    ]);
    console.log('🗑   Existing data cleared\n');

    // Seed in dependency order
    await step('Users (admin / manager / cashier)',  () => User.create(USERS));
    await step('Customer categories',               () => CusCategory.insertMany(CUS_CATEGORIES));
    await step('Routes',                            () => Route.insertMany(ROUTES));
    await step('Customers',                         () => Customer.insertMany(CUSTOMERS));
    await step('Suppliers',                         () => Supplier.insertMany(SUPPLIERS));
    await step('Locations',                         () => Location.insertMany(LOCATIONS));
    await step('Categories',                        () => Category.insertMany(CATEGORIES));
    await step('Sub-categories',                    () => SubCategory.insertMany(SUB_CATEGORIES));
    await step('Brands',                            () => Brand.insertMany(BRANDS));
    await step('Colors',                            () => Color.insertMany(COLORS));
    await step('Vehicle models',                    () => Model.insertMany(VEHICLE_MODELS));
    await step('Generics',                          () => Generic.insertMany(GENERICS));
    await step('Pack sizes',                        () => PackSize.insertMany(PACK_SIZES));
    await step('Stores',                            () => Store.insertMany(STORES));
    await step('Banks',                             () => Banks.insertMany(BANKS));
    await step('Payment type groups',               () => PaymentTypeGroup.insertMany(PAYMENT_TYPE_GROUPS));
    await step('Payment types',                     () => PaymentType.insertMany(PAYMENT_TYPES));
    await step('Adjustment types',                  () => AdjType.insertMany(ADJ_TYPES));
    await step('Job types',                         () => JobType.insertMany(JOB_TYPES));
    await step('Job groups',                        () => JobGroup.insertMany(JOB_GROUPS));
    await step('Service limits',                    () => ServiceLimit.insertMany(SERVICE_LIMITS));
    await step('Insurance companies',               () => InsuranceCompany.insertMany(INSURANCE_COMPANIES));
    await step('Bikes',                             () => Bike.insertMany(BIKES));
    await step('Workers',                           () => Worker.insertMany(WORKERS));
    await step('Items',                             () => Item.insertMany(ITEMS));
    await step('System config',                     () => SystemConfig.create(SYSTEM_CONFIG));
    await step('Document number generators',        () => DocNumber.insertMany(DOC_NUMBERS));

    console.log('\n✅  Seed complete!\n');
    console.log('  Credentials:');
    console.log('    admin    / Admin@1234');
    console.log('    manager  / Manager@1234');
    console.log('    cashier  / Cashier@1234\n');

    process.exit(0);
  } catch (err) {
    console.error('\n❌  Seed failed:', err.message);
    process.exit(1);
  }
};

importData();
