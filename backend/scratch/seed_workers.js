const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Worker = require('./models/Worker');

dotenv.config();

const seedWorkers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to DB');

    await Worker.insertMany([
      { workerId: 'W-001', name: 'Saman Kumara', role: 'technician', commissionRate: 10 },
      { workerId: 'W-002', name: 'Nimal Perera', role: 'technician', commissionRate: 15 },
      { workerId: 'W-003', name: 'Ruwan Silva', role: 'sales', commissionRate: 5 }
    ]);

    console.log('Workers seeded successfully!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedWorkers();
