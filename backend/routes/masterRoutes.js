const express = require('express');
const router = express.Router();
const masterController = require('../controllers/masterController');

// Import all related models
const Color = require('../models/Color');
const JobGroup = require('../models/JobGroup');
const JobType = require('../models/JobType');
const CusCategory = require('../models/CusCategory');
const AdjType = require('../models/AdjType');
const Brand = require('../models/Brand');
const Model = require('../models/Model');
const ServiceLimit = require('../models/ServiceLimit');
const Location = require('../models/Location');
const Bank = require('../models/Bank');
const Banks = require('../models/Banks');
const PaymentType = require('../models/PaymentType');
const PaymentTypeGroup = require('../models/PaymentTypeGroup');
const Route = require('../models/Route');
const GroupDetail = require('../models/GroupDetail');
const Discount = require('../models/Discount');
const DiscountItem = require('../models/DiscountItem');
const DiscountPrice = require('../models/DiscountPrice');
const InsuranceCompany = require('../models/InsuranceCompany');
const Bike = require('../models/Bike');
const Catalog = require('../models/Catalog');
const CatalogItem = require('../models/CatalogItem');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const Generic = require('../models/Generic');
const PackSize = require('../models/PackSize');
const Store = require('../models/Store');
const WarrantyNote = require('../models/WarrantyNote');
const ItemSupplier = require('../models/ItemSupplier');
const Supplier = require('../models/Supplier');
const Label = require('../models/Label');

// Model Map for generic routing
const modelMap = {
  '/api/colors': Color,
  '/api/job-groups': JobGroup,
  '/api/job-types': JobType,
  '/api/cus-categories': CusCategory,
  '/api/adj-types': AdjType,
  '/api/brands': Brand,
  '/api/models': Model,
  '/api/service-limits': ServiceLimit,
  '/api/locations': Location,
  '/api/banks': Banks,
  '/api/payment-types': PaymentType,
  '/api/payment-type-groups': PaymentTypeGroup,
  '/api/routes': Route,
  '/api/alternative-products': GroupDetail,
  '/api/discounts': Discount,
  '/api/discount-items': DiscountItem,
  '/api/discount-prices': DiscountPrice,
  '/api/insurance-companies': InsuranceCompany,
  '/api/bikes': Bike,
  '/api/catalogs': Catalog,
  '/api/catalog-items': CatalogItem,
  '/api/categories': Category,
  '/api/sub-categories': SubCategory,
  '/api/generics': Generic,
  '/api/pack-sizes': PackSize,
  '/api/stores': Store,
  '/api/warranty-notes': WarrantyNote,
  '/api/item-suppliers': ItemSupplier,
  '/api/suppliers': Supplier,
  '/api/labels': Label
};

// Middleware to attach the correct model based on base URL
router.use((req, res, next) => {
  const model = modelMap[req.baseUrl];
  if (!model) {
    return res.status(404).json({ message: `No model found for ${req.baseUrl}` });
  }
  req.Model = model;
  next();
});

router.route('/')
  .get(masterController.getAll)
  .post(masterController.create);

router.route('/:id')
  .put(masterController.update)
  .delete(masterController.remove);

module.exports = router;
