const CashTransaction = require('../models/CashTransaction');
const DocNumber = require('../models/DocNumber');

// @desc    Get all cash transactions
// @route   GET /api/cash
// @access  Private
const getTransactions = async (req, res) => {
  try {
    const transactions = await CashTransaction.find().sort({ date: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new cash transaction (Expense, Deposit, etc)
// @route   POST /api/cash
// @access  Private
const createTransaction = async (req, res) => {
  try {
    const { documentType, documentRef, amountIn, amountOut, paymentMethod, paymentTypeGroup } = req.body;

    const transactionNo = await DocNumber.generateNextNumber('CSH');

    const transaction = new CashTransaction({
      transactionNo,
      documentType, // e.g., 'EXPENSE', 'BANK_DEPOSIT'
      documentRef,
      amountIn,
      amountOut,
      paymentMethod,
      paymentTypeGroup
    });

    const createdTx = await transaction.save();
    res.status(201).json(createdTx);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getTransactions, createTransaction };
