const Customer = require('../models/Customer');

const normalizeCustomerPayload = (payload) => {
  const data = { ...payload };

  if (data.code && !data.customerCode) {
    data.customerCode = data.code;
  }
  if (data.customerCode && !data.code) {
    data.code = data.customerCode;
  }

  if (data.vatNo && !data.vatNumber) {
    data.vatNumber = data.vatNo;
  }
  if (data.vatNumber && !data.vatNo) {
    data.vatNo = data.vatNumber;
  }

  if (data.telephone && !data.telephoneNumbers) {
    data.telephoneNumbers = [data.telephone];
  }
  if (Array.isArray(data.telephoneNumbers) && !data.telephone) {
    data.telephone = data.telephoneNumbers[0] || '';
  }

  if (data.discount !== undefined && data.discountRate === undefined) {
    data.discountRate = data.discount;
  }
  if (data.discountRate !== undefined && data.discount === undefined) {
    data.discount = data.discountRate;
  }

  if (data.completed !== undefined && data.completedStatus === undefined) {
    data.completedStatus = data.completed;
  }
  if (data.completedStatus !== undefined && data.completed === undefined) {
    data.completed = data.completedStatus;
  }

  return data;
};

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private
const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({ notVisible: false }).sort({ createdAt: -1 });
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a customer
// @route   POST /api/customers
// @access  Private
const createCustomer = async (req, res) => {
  try {
    const customer = new Customer(normalizeCustomerPayload(req.body));
    const createdCustomer = await customer.save();
    res.status(201).json(createdCustomer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a customer
// @route   PUT /api/customers/:id
// @access  Private
const updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      normalizeCustomerPayload(req.body),
      { new: true }
    );
    if (customer) {
      res.json(customer);
    } else {
      res.status(404).json({ message: 'Customer not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getCustomers, createCustomer, updateCustomer };
