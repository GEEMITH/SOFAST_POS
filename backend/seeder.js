const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');

// Load env vars
dotenv.config();

// Load Models
const User = require('./models/User');
const Customer = require('./models/Customer');
const Item = require('./models/Item');
const DocNumber = require('./models/DocNumber');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await connectDB();

    // Clear existing data to prevent duplicates during seeding
    await User.deleteMany();
    await Customer.deleteMany();
    await Item.deleteMany();
    await DocNumber.deleteMany();

    console.log('Old Data Destroyed...');

    // 1. Create Admin User
    const adminUser = await User.create({
      username: 'admin',
      password: 'password123',
      type: 'admin',
      name: 'System Administrator',
      permissions: {
        pages: ['pos', 'customers', 'items', 'grn', 'adjustments', 'cash', 'production', 'reports', 'estimates', 'purchase-orders', 'users', 'logs', 'returns', 'damages', 'gtn', 'settings'],
        actions: ['delete_item', 'edit_customer', 'void_invoice', 'bulk_import', 'process_return', 'clear_logs']
      }
    });

    console.log('Admin User Created (username: admin, password: password123)...');

    // 2. Create Sample Customers
    await Customer.insertMany([
      {
        name: 'Walk-in Customer',
        address: 'Colombo',
        telephoneNumbers: ['0112223334'],
        creditLimit: 0,
        cusCategory: 'Retail'
      },
      {
        name: 'John Doe',
        address: '123 Kandy Road, Kadawatha',
        telephoneNumbers: ['0771234567'],
        creditLimit: 50000,
        cusCategory: 'Wholesale'
      }
    ]);

    console.log('Sample Customers Created...');

    // 3. Create Sample Items
    await Item.insertMany([
      {
        code: 'ITM-001',
        description: 'Castrol Engine Oil 4L',
        nameSinhala: 'එන්ජින් ඔයිල් 4L',
        category: 'Lubricants',
        type: 'Stock',
        sellingPrice: 12500,
        locations: [{ locationCode: 'MAIN', quantity: 50, value: 10000 }]
      },
      {
        code: 'ITM-002',
        description: 'Bosch Wiper Blade Set',
        nameSinhala: 'වයිපර් බ්ලේඩ්',
        category: 'Accessories',
        type: 'Stock',
        sellingPrice: 3500,
        locations: [{ locationCode: 'MAIN', quantity: 20, value: 2500 }]
      },
      {
        code: 'SRV-001',
        description: 'Full Service Charge',
        nameSinhala: 'ෆුල් සර්විස්',
        category: 'Services',
        type: 'Service',
        sellingPrice: 5000,
        locations: [] // Service has no stock
      }
    ]);

    console.log('Sample Inventory Items Created...');

    // 4. Initialize Document Numbers
    await DocNumber.insertMany([
      { docType: 'INV', prefix: 'INV', currentNumber: 1000, padding: 4 },
      { docType: 'GRN', prefix: 'GRN', currentNumber: 100, padding: 4 },
      { docType: 'CSH', prefix: 'CSH', currentNumber: 500, padding: 4 },
      { docType: 'PRD', prefix: 'PRD', currentNumber: 10, padding: 4 },
      { docType: 'EST', prefix: 'EST', currentNumber: 1, padding: 4 },
      { docType: 'PO', prefix: 'PO', currentNumber: 1, padding: 4 }
    ]);

    console.log('Document Number Generators Initialized...');

    console.log('Data Import SUCCESSFUL!');
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error}`);
    process.exit(1);
  }
};

importData();
