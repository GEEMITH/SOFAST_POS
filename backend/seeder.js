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
const GRN             = require('./models/GRN');
const GTN             = require('./models/GTN');
const StockAdjustment = require('./models/StockAdjustment');
const ReturnNote      = require('./models/ReturnNote');

// ── Connection ────────────────────────────────────────────────────────────────
const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGODB_URI);
  console.log(`✔  MongoDB connected: ${conn.connection.host}`);
  try {
    await conn.connection.db.collection('gtns').dropIndex('gtnNumber_1');
    console.log('✔  Dropped stale gtnNumber_1 index');
  } catch (err) {
    // Stale index might not exist, safe to ignore
  }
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
    contactPerson: 'Rohan Perera',
    dueAmount: 0
  },
  {
    code: 'SUP-002',
    name: 'Auto Parts Direct',
    address: 'Gampaha',
    telephone: '0332456789',
    email: 'info@autopartsdirect.lk',
    contactPerson: 'Priya Fernando',
    dueAmount: 43900
  },
  {
    code: 'SUP-003',
    name: 'Bosch Lanka',
    address: 'Colombo 3',
    telephone: '0112345678',
    email: 'orders@boschlanka.com',
    contactPerson: 'Kasun Jayawardena',
    dueAmount: 15000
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

const GRNS = [
  {
    no: 101,
    grnNumber: 'GRN-0101',
    supplierCode: 'SUP-001',
    supplier: 'SUP-001',
    supplierInvoiceNo: 'INV-7890',
    invoice: 'INV-7890',
    grnValue: 200000,
    setValue: 200000,
    returnValue: 0,
    paidBy: 1, // Cash
    userCode: 'admin',
    time: '10:30 AM',
    date: new Date('2026-05-15T10:30:00Z'),
    isPosted: true,
    paymentStatus: 'paid',
    lineItems: [
      {
        no: 1,
        code: 'ITM-001',
        itemCode: 'ITM-001',
        description: 'Castrol GTX Engine Oil 4L',
        quantity: 20,
        unitPrice: 10000,
        sellPrice: 12500,
        locationCode: 'MAIN',
        totalValue: 200000
      }
    ]
  },
  {
    no: 102,
    grnNumber: 'GRN-0102',
    supplierCode: 'SUP-002',
    supplier: 'SUP-002',
    supplierInvoiceNo: 'INV-9901',
    invoice: 'INV-9901',
    grnValue: 43900,
    setValue: 0,
    returnValue: 0,
    paidBy: 0, // Credit
    userCode: 'admin',
    time: '02:15 PM',
    date: new Date('2026-05-20T14:15:00Z'),
    isPosted: true,
    paymentStatus: 'pending',
    lineItems: [
      {
        no: 1,
        code: 'ITM-003',
        itemCode: 'ITM-003',
        description: 'NGK Spark Plug BKR6E',
        quantity: 50,
        unitPrice: 650,
        sellPrice: 850,
        locationCode: 'MAIN',
        totalValue: 32500
      },
      {
        no: 2,
        code: 'ITM-004',
        itemCode: 'ITM-004',
        description: 'Champion Oil Filter',
        quantity: 30,
        unitPrice: 380,
        sellPrice: 550,
        locationCode: 'MAIN',
        totalValue: 11400
      }
    ]
  },
  {
    no: 103,
    grnNumber: 'GRN-0103',
    supplierCode: 'SUP-003',
    supplier: 'SUP-003',
    supplierInvoiceNo: 'INV-B882',
    invoice: 'INV-B882',
    grnValue: 25000,
    setValue: 10000,
    returnValue: 0,
    paidBy: 0, // Credit
    userCode: 'manager',
    time: '11:00 AM',
    date: new Date('2026-05-22T11:00:00Z'),
    isPosted: true,
    paymentStatus: 'partial',
    lineItems: [
      {
        no: 1,
        code: 'ITM-002',
        itemCode: 'ITM-002',
        description: 'Bosch Wiper Blade Set 24"',
        quantity: 10,
        unitPrice: 2500,
        sellPrice: 3500,
        locationCode: 'MAIN',
        totalValue: 25000
      }
    ]
  }
];

const GTNS = [
  {
    no: 'GTN-0001',
    fromLocation: 'MAIN',
    customerCode: 'SHOP',
    customerName: 'Shop Floor',
    date: new Date('2026-05-24T09:00:00Z'),
    totalValue: 71000,
    paidAmount: 0,
    paidBy: 0,
    userCode: 'admin',
    lineItems: [
      {
        itemCode: 'ITM-001',
        description: 'Castrol GTX Engine Oil 4L',
        quantity: 5,
        sellingRate: 12500,
        SellingRate: 12500,
        discount: 0,
        value: 62500
      },
      {
        itemCode: 'ITM-003',
        description: 'NGK Spark Plug BKR6E',
        quantity: 10,
        sellingRate: 850,
        SellingRate: 850,
        discount: 0,
        value: 8500
      }
    ]
  },
  {
    no: 'GTN-0002',
    fromLocation: 'MAIN',
    customerCode: 'STORE2',
    customerName: 'Store 2',
    date: new Date('2026-05-25T15:30:00Z'),
    totalValue: 10500,
    paidAmount: 0,
    paidBy: 0,
    userCode: 'manager',
    lineItems: [
      {
        itemCode: 'ITM-002',
        description: 'Bosch Wiper Blade Set 24"',
        quantity: 3,
        sellingRate: 3500,
        SellingRate: 3500,
        discount: 0,
        value: 10500
      }
    ]
  }
];

const STOCK_ADJUSTMENTS = [
  {
    adjustmentNumber: 'ADJ-0001',
    adjType: 'physical-count',
    locationCode: 'MAIN',
    totalVarianceValue: 20000,
    isPosted: true,
    date: new Date('2026-05-23T11:45:00Z'),
    lineItems: [
      {
        itemCode: 'ITM-001',
        systemQty: 40,
        physicalQty: 42,
        varianceQty: 2,
        unitValue: 10000
      }
    ]
  },
  {
    adjustmentNumber: 'ADJ-0002',
    adjType: 'damage',
    locationCode: 'MAIN',
    totalVarianceValue: -760,
    isPosted: true,
    date: new Date('2026-05-24T16:20:00Z'),
    lineItems: [
      {
        itemCode: 'ITM-004',
        systemQty: 80,
        physicalQty: 78,
        varianceQty: -2,
        unitValue: 380
      }
    ]
  }
];

const RETURNS = [
  {
    returnNo: 'RTN-0001',
    originalInvoiceNo: 'INV-1000',
    customerCode: 'CUS-0003',
    customerName: 'Silva Motors',
    date: new Date('2026-05-25T14:00:00Z'),
    returnType: 'customer_return',
    totalValue: 12500,
    isActiveInStock: true,
    userCode: 'cashier',
    lineItems: [
      {
        itemCode: 'ITM-001',
        quantity: 1,
        unitPrice: 12500,
        costPrice: 10000,
        isDamage: false
      }
    ]
  },
  {
    returnNo: 'RTN-0002',
    originalInvoiceNo: 'INV-1002',
    customerCode: 'CUS-0001',
    customerName: 'Walk-in Customer',
    date: new Date('2026-05-26T09:15:00Z'),
    returnType: 'damage_return',
    totalValue: 1700,
    isActiveInStock: true,
    userCode: 'admin',
    lineItems: [
      {
        itemCode: 'ITM-003',
        quantity: 2,
        unitPrice: 850,
        costPrice: 650,
        isDamage: true,
        damageCode: 'DMG-01',
        remark: 'Defective electrode'
      }
    ]
  }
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
      DocNumber.deleteMany(),
      GRN.deleteMany(),
      GTN.deleteMany(),
      StockAdjustment.deleteMany(),
      ReturnNote.deleteMany()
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
    await step('Goods Received Notes (GRN)',         () => GRN.insertMany(GRNS));
    await step('Goods Transfer Notes (GTN)',         () => GTN.insertMany(GTNS));
    await step('Stock Adjustments',                 () => StockAdjustment.insertMany(STOCK_ADJUSTMENTS));
    await step('Customer Returns',                  () => ReturnNote.insertMany(RETURNS));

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
