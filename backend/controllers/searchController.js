const Item = require('../models/Item');
const Customer = require('../models/Customer');
const Invoice = require('../models/Invoice');
const Job = require('../models/Job');

// @desc    Global Search
// @route   GET /api/search
const globalSearch = async (req, res) => {
  const { q } = req.query;
  if (!q) return res.json({ results: [] });

  try {
    const regex = new RegExp(q, 'i');

    const [items, customers, invoices, jobs] = await Promise.all([
      Item.find({ $or: [{ code: regex }, { description: regex }] }).limit(10),
      Customer.find({ $or: [{ name: regex }, { customerCode: regex }, { "vehicleDetails.registrationNo": regex }] }).limit(10),
      Invoice.find({ invoiceNumber: regex }).limit(10),
      Job.find({ $or: [{ jobNo: regex }, { vehicleNo: regex }, { customerName: regex }] }).limit(10)
    ]);

    const results = [
      ...items.map(i => ({ type: 'Item', title: i.description, subtitle: i.code, link: `/dashboard/items?code=${i.code}` })),
      ...customers.map(c => ({ type: 'Customer', title: c.name, subtitle: c.customerCode, link: `/dashboard/customers?id=${c._id}` })),
      ...invoices.map(inv => ({ type: 'Invoice', title: `Inv: ${inv.invoiceNumber}`, subtitle: inv.customerName, link: `/dashboard/pos?ref=${inv.invoiceNumber}` })),
      ...jobs.map(j => ({ type: 'Job', title: `Job: ${j.jobNo}`, subtitle: `${j.vehicleNo} - ${j.customerName}`, link: `/dashboard/jobs?no=${j.jobNo}` }))
    ];

    res.json({ results });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { globalSearch };
