import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const Items = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ 
    code: '', 
    description: '', 
    nameSinhala: '', 
    sellingPrice: 0,
    sellingPrice1: 0,
    sellingPrice2: 0,
    bikename: '',
    bikename1: '',
    bikename2: '',
    bikename3: '',
    discount: 0,
    discountRs: 0,
    roundOffValue: 0,
    roundOff: 0,
    roundDirection: 0,
    roundOffApply: 0,
    cusWarrantyMonths: 0,
    supWarrantyMonths: 0,
    incentiveAmount: 0,
    freeIssueQty: 0,
    category: 'General',
    subCategory: '',
    productLine: '',
    productGroup: 0,
    catId: 0,
    catRef: 0,
    itmType: 'stock',
    barcode: '',
    genCode: '',
    suppCode: '',
    brand: '',
    generic: '',
    reorderLevel: 0,
    reorderQuantity: 0,
    maxQuantity: 0,
    packSize: '',
    masterPack: 0,
    oldPrice: 0,
    location: '',
    quantity: 0,
    value: 0,
    status: 'A',
    status1: '',
    note: '',
    remark: '',
    color: 0,
    colorRemark: ''
    ,
    bulkItem: false,
    decimalNotAllow: false,
    costChange: false,
    showInPO: false,
    allowBelowCost: false,
    lastGrnPrice: 0,
    lastGrn: ''
  });


  // selected item for top-level actions
  const [selectedItemId, setSelectedItemId] = useState(null);

  const fetchItems = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/items`);
      setItems(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching items', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleEdit = (item) => {
    setFormData({
      code: item.code,
      description: item.description,
      nameSinhala: item.nameSinhala || '',
      sellingPrice: item.sellingPrice,
      sellingPrice1: item.sellingPrice1 || 0,
      sellingPrice2: item.sellingPrice2 || 0,
      bikename: item.bikeNames?.[0] || '',
      bikename1: item.bikeNames?.[1] || '',
      bikename2: item.bikeNames?.[2] || '',
      bikename3: item.bikeNames?.[3] || '',
      discount: item.discount || 0,
      discountRs: item.discountRs || 0,
      roundOffValue: item.roundOffValue || 0,
      roundOff: item.roundOff || 0,
      roundDirection: item.roundDirection || 0,
      roundOffApply: item.roundOffApply || 0,
      cusWarrantyMonths: item.cusWarrantyMonths || 0,
      supWarrantyMonths: item.supWarrantyMonths || 0,
      incentiveAmount: item.incentiveAmount || 0,
      freeIssueQty: item.freeIssueQty || 0,
      category: item.category || 'General',
      subCategory: item.subCategory || '',
      productLine: item.productLine || '',
      productGroup: item.productGroup || 0,
      catId: item.catId || 0,
      catRef: item.catRef || 0,
      itmType: item.itmType || 'stock',
      barcode: item.barcode || '',
      genCode: item.genCode || '',
      suppCode: item.suppCode || '',
      brand: item.brand || '',
      generic: item.generic || '',
      reorderLevel: item.reorderLevel || 0,
      reorderQuantity: item.reorderQuantity || 0,
      maxQuantity: item.maxQuantity || 0,
      packSize: item.packSize || '',
      masterPack: item.masterPack || 0,
      oldPrice: item.oldPrice || 0,
      location: item.location || '',
      quantity: item.quantity || 0,
      value: item.value || 0,
      status: item.status || 'A',
      status1: item.status1 || '',
      note: item.note || '',
      remark: item.remark || '',
      color: item.color || 0,
      colorRemark: item.colorRemark || '',
      bulkItem: item.bulkItem || false,
      decimalNotAllow: item.decimalNotAllow || false,
      costChange: item.costChange || false,
      showInPO: item.showInPO || false,
      allowBelowCost: item.allowBelowCost || false,
      lastGrnPrice: item.lastGrnPrice || 0,
      lastGrn: item.lastGrn || ''
    });
    setEditingId(item._id);
    setShowForm(true);
    setSelectedItemId(item._id);
  };

  const handleAddNew = () => {
    setFormData({ 
      code: '', 
      description: '', 
      nameSinhala: '', 
      sellingPrice: 0,
      sellingPrice1: 0,
      sellingPrice2: 0,
      bikename: '',
      bikename1: '',
      bikename2: '',
      bikename3: '',
      discount: 0,
      discountRs: 0,
      roundOffValue: 0,
      roundOff: 0,
      roundDirection: 0,
      roundOffApply: 0,
      cusWarrantyMonths: 0,
      supWarrantyMonths: 0,
      incentiveAmount: 0,
      freeIssueQty: 0,
      category: 'General',
      subCategory: '',
      productLine: '',
      productGroup: 0,
      catId: 0,
      catRef: 0,
      itmType: 'stock',
      barcode: '',
      genCode: '',
      suppCode: '',
      brand: '',
      generic: '',
      reorderLevel: 0,
      reorderQuantity: 0,
      maxQuantity: 0,
      packSize: '',
      masterPack: 0,
      oldPrice: 0,
      location: '',
      quantity: 0,
      value: 0,
      status: 'A',
      status1: '',
      note: '',
      remark: '',
      color: 0,
      colorRemark: ''
      ,
      bulkItem: false,
      decimalNotAllow: false,
      costChange: false,
      showInPO: false,
      allowBelowCost: false,
      lastGrnPrice: 0,
      lastGrn: ''
    });
    setEditingId(null);
    setSelectedItemId(null);
    setShowForm(!showForm);
  };

  const handleDeleteSelected = async () => {
    const id = selectedItemId || editingId;
    if (!id) return alert('Select an item to delete (click Edit or a row)');
    if (!confirm('Delete selected item?')) return;
    try {
      await axios.delete(`${API_URL}/api/items/${id}`);
      setSelectedItemId(null);
      setEditingId(null);
      fetchItems();
    } catch (err) {
      console.error(err);
      alert('Failed to delete item');
    }
  };

  const exportToExcel = () => {
    // simple CSV export
    const headers = ['code','description','sellingPrice','quantity','category','brand','generic'];
    const rows = items.map(i => headers.map(h => (`"${(i[h] ?? '').toString().replace(/"/g,'""')}"`)).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'items_export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        code: formData.code,
        description: formData.description,
        nameSinhala: formData.nameSinhala,
        sellingPrice: formData.sellingPrice,
        sellingPrice1: formData.sellingPrice1,
        sellingPrice2: formData.sellingPrice2,
        discount: formData.discount,
        discountRs: formData.discountRs,
        roundOffValue: formData.roundOffValue,
        roundOff: formData.roundOff,
        roundDirection: formData.roundDirection,
        roundOffApply: formData.roundOffApply,
        cusWarrantyMonths: formData.cusWarrantyMonths,
        supWarrantyMonths: formData.supWarrantyMonths,
        incentiveAmount: formData.incentiveAmount,
        freeIssueQty: formData.freeIssueQty,
        category: formData.category,
        subCategory: formData.subCategory,
        productLine: formData.productLine,
        productGroup: formData.productGroup,
        catId: formData.catId,
        catRef: formData.catRef,
        itmType: formData.itmType,
        barcode: formData.barcode,
        bulkItem: formData.bulkItem,
        decimalNotAllow: formData.decimalNotAllow,
        costChange: formData.costChange,
        showInPO: formData.showInPO,
        allowBelowCost: formData.allowBelowCost,
        lastGrnPrice: formData.lastGrnPrice,
        lastGrn: formData.lastGrn,
        genCode: formData.genCode,
        suppCode: formData.suppCode,
        brand: formData.brand,
        generic: formData.generic,
        bikeNames: [formData.bikename, formData.bikename1, formData.bikename2, formData.bikename3],
        reorderLevel: formData.reorderLevel,
        reorderQuantity: formData.reorderQuantity,
        maxQuantity: formData.maxQuantity,
        packSize: formData.packSize,
        masterPack: formData.masterPack,
        oldPrice: formData.oldPrice,
        location: formData.location,
        quantity: formData.quantity,
        value: formData.value,
        status: formData.status,
        status1: formData.status1,
        note: formData.note,
        remark: formData.remark,
        color: formData.color,
        colorRemark: formData.colorRemark
      };

      if (editingId) {
        await axios.put(`${API_URL}/api/items/${editingId}`, payload);
      } else {
        payload.locations = [{ locationCode: 'MAIN', quantity: 0 }]; // Initial stock 0
        await axios.post(`${API_URL}/api/items`, payload);
      }

      setShowForm(false);
      setFormData({ 
        code: '', 
        description: '', 
        nameSinhala: '', 
        sellingPrice: 0,
        sellingPrice1: 0,
        sellingPrice2: 0,
        bikename: '',
        bikename1: '',
        bikename2: '',
        bikename3: '',
        discount: 0,
        discountRs: 0,
        roundOffValue: 0,
        roundOff: 0,
        roundDirection: 0,
        roundOffApply: 0,
        cusWarrantyMonths: 0,
        supWarrantyMonths: 0,
        incentiveAmount: 0,
        freeIssueQty: 0,
        category: 'General',
        subCategory: '',
        productLine: '',
        productGroup: 0,
        catId: 0,
        catRef: 0,
        itmType: 'stock',
        barcode: '',
        genCode: '',
        suppCode: '',
        brand: '',
        generic: '',
        reorderLevel: 0,
        reorderQuantity: 0,
        maxQuantity: 0,
        packSize: '',
        masterPack: 0,
        oldPrice: 0,
        location: '',
        quantity: 0,
        value: 0,
        status: 'A',
        status1: '',
        note: '',
        remark: '',
        color: 0,
        colorRemark: '',
        bulkItem: false,
        decimalNotAllow: false,
        costChange: false,
        showInPO: false,
        allowBelowCost: false,
        lastGrnPrice: 0,
        lastGrn: ''
      });
      setEditingId(null);
      fetchItems(); // Refresh list
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving item');
      console.error(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Inventory Items</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-secondary" onClick={handleAddNew}>New</button>
          <button className="btn btn-secondary" onClick={handleDeleteSelected}>Delete</button>
          <button className="btn btn-primary" onClick={() => { setShowForm(true); }}>{editingId ? 'Save' : 'Save'}</button>
          <button className="btn btn-secondary" onClick={() => window.alert('Open Link / Item-Supplier link')}>Link</button>
          <button className="btn btn-secondary" onClick={exportToExcel}>Excel</button>
        </div>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h3>{editingId ? 'Edit Item' : 'Create New Item'}</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Item Code</label>
              <input type="text" className="input-field" value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} required disabled={!!editingId} placeholder="ITM-001" />
            </div>
            <div className="input-group">
              <label className="input-label">Description (English)</label>
              <input type="text" className="input-field" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
            </div>
            <div className="input-group">
              <label className="input-label">Name (Sinhala)</label>
              <input type="text" className="input-field" value={formData.nameSinhala} onChange={e => setFormData({...formData, nameSinhala: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Selling Price (Rs.)</label>
              <input type="number" className="input-field" value={formData.sellingPrice} onChange={e => setFormData({...formData, sellingPrice: Number(e.target.value)})} required />
            </div>
            <div className="input-group">
              <label className="input-label">Category</label>
              <select className="input-field" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option value="General">General</option>
                <option value="Lubricants">Lubricants</option>
                <option value="Accessories">Accessories</option>
                <option value="Services">Services</option>
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Item Type</label>
              <select className="input-field" value={formData.itmType} onChange={e => setFormData({...formData, itmType: e.target.value})}>
                <option value="stock">Stock</option>
                <option value="service">Service</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Sub Category</label>
              <input type="text" className="input-field" value={formData.subCategory} onChange={e => setFormData({...formData, subCategory: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Selling Price 1 (Wholesale)</label>
              <input type="number" className="input-field" value={formData.sellingPrice1} onChange={e => setFormData({...formData, sellingPrice1: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Selling Price 2 (Dealer)</label>
              <input type="number" className="input-field" value={formData.sellingPrice2} onChange={e => setFormData({...formData, sellingPrice2: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Discount (%)</label>
              <input type="number" className="input-field" value={formData.discount} onChange={e => setFormData({...formData, discount: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Round Off Value</label>
              <input type="number" className="input-field" value={formData.roundOffValue} onChange={e => setFormData({...formData, roundOffValue: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Bike Compatibility (Model 1)</label>
              <input type="text" className="input-field" value={formData.bikename} onChange={e => setFormData({...formData, bikename: e.target.value})} placeholder="e.g. Pulsar 150" />
            </div>
            <div className="input-group">
              <label className="input-label">Bike Compatibility (Model 2)</label>
              <input type="text" className="input-field" value={formData.bikename1} onChange={e => setFormData({...formData, bikename1: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Bike Compatibility (Model 3)</label>
              <input type="text" className="input-field" value={formData.bikename2} onChange={e => setFormData({...formData, bikename2: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Bike Compatibility (Model 4)</label>
              <input type="text" className="input-field" value={formData.bikename3} onChange={e => setFormData({...formData, bikename3: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Cus Warranty (Months)</label>
              <input type="number" className="input-field" value={formData.cusWarrantyMonths} onChange={e => setFormData({...formData, cusWarrantyMonths: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Sup Warranty (Months)</label>
              <input type="number" className="input-field" value={formData.supWarrantyMonths} onChange={e => setFormData({...formData, supWarrantyMonths: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Incentive (Rs.)</label>
              <input type="number" className="input-field" value={formData.incentiveAmount} onChange={e => setFormData({...formData, incentiveAmount: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Free Issue Qty</label>
              <input type="number" className="input-field" value={formData.freeIssueQty} onChange={e => setFormData({...formData, freeIssueQty: Number(e.target.value)})} />
            </div>
            
            <div className="input-group">
              <label className="input-label">Barcode</label>
              <input type="text" className="input-field" value={formData.barcode} onChange={e => setFormData({...formData, barcode: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Bulk Item</label>
              <input type="checkbox" className="input-field" checked={!!formData.bulkItem} onChange={e => setFormData({...formData, bulkItem: e.target.checked})} />
            </div>
            <div className="input-group">
              <label className="input-label">Decimal Not Allow</label>
              <input type="checkbox" className="input-field" checked={!!formData.decimalNotAllow} onChange={e => setFormData({...formData, decimalNotAllow: e.target.checked})} />
            </div>
            <div className="input-group">
              <label className="input-label">Cost Change Allowed</label>
              <input type="checkbox" className="input-field" checked={!!formData.costChange} onChange={e => setFormData({...formData, costChange: e.target.checked})} />
            </div>
            <div className="input-group">
              <label className="input-label">Show in P.O. (STK 0)</label>
              <input type="checkbox" className="input-field" checked={!!formData.showInPO} onChange={e => setFormData({...formData, showInPO: e.target.checked})} />
            </div>
            <div className="input-group">
              <label className="input-label">Allow Inv Below Cost</label>
              <input type="checkbox" className="input-field" checked={!!formData.allowBelowCost} onChange={e => setFormData({...formData, allowBelowCost: e.target.checked})} />
            </div>
            <div className="input-group">
              <label className="input-label">Last GRN Price</label>
              <input type="number" className="input-field" value={formData.lastGrnPrice || 0} onChange={e => setFormData({...formData, lastGrnPrice: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Last GRN</label>
              <input type="text" className="input-field" value={formData.lastGrn || ''} onChange={e => setFormData({...formData, lastGrn: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Gen Code</label>
              <input type="text" className="input-field" value={formData.genCode} onChange={e => setFormData({...formData, genCode: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Supplier Code</label>
              <input type="text" className="input-field" value={formData.suppCode} onChange={e => setFormData({...formData, suppCode: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Brand</label>
              <input type="text" className="input-field" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Generic</label>
              <input type="text" className="input-field" value={formData.generic} onChange={e => setFormData({...formData, generic: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Reorder Level</label>
              <input type="number" className="input-field" value={formData.reorderLevel} onChange={e => setFormData({...formData, reorderLevel: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Reorder Qty</label>
              <input type="number" className="input-field" value={formData.reorderQuantity} onChange={e => setFormData({...formData, reorderQuantity: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Max Qty</label>
              <input type="number" className="input-field" value={formData.maxQuantity} onChange={e => setFormData({...formData, maxQuantity: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Pack Size</label>
              <input type="text" className="input-field" value={formData.packSize} onChange={e => setFormData({...formData, packSize: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Master Pack</label>
              <input type="number" className="input-field" value={formData.masterPack} onChange={e => setFormData({...formData, masterPack: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Old Price</label>
              <input type="number" className="input-field" value={formData.oldPrice} onChange={e => setFormData({...formData, oldPrice: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Location</label>
              <input type="text" className="input-field" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Quantity</label>
              <input type="number" className="input-field" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Value</label>
              <input type="number" className="input-field" value={formData.value} onChange={e => setFormData({...formData, value: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Status</label>
              <select className="input-field" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="A">Active</option>
                <option value="Y">Yes</option>
                <option value="N">No</option>
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Status 1</label>
              <input type="text" className="input-field" value={formData.status1} onChange={e => setFormData({...formData, status1: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Round Off</label>
              <input type="number" className="input-field" value={formData.roundOff} onChange={e => setFormData({...formData, roundOff: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Round Direction</label>
              <input type="number" className="input-field" value={formData.roundDirection} onChange={e => setFormData({...formData, roundDirection: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Round Off Apply</label>
              <input type="number" className="input-field" value={formData.roundOffApply} onChange={e => setFormData({...formData, roundOffApply: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Discount (Rs.)</label>
              <input type="number" className="input-field" value={formData.discountRs} onChange={e => setFormData({...formData, discountRs: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Product Line</label>
              <input type="text" className="input-field" value={formData.productLine} onChange={e => setFormData({...formData, productLine: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Product Group</label>
              <input type="number" className="input-field" value={formData.productGroup} onChange={e => setFormData({...formData, productGroup: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Cat Id</label>
              <input type="number" className="input-field" value={formData.catId} onChange={e => setFormData({...formData, catId: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Cat Ref</label>
              <input type="number" className="input-field" value={formData.catRef} onChange={e => setFormData({...formData, catRef: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Color</label>
              <input type="number" className="input-field" value={formData.color} onChange={e => setFormData({...formData, color: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Color Remark</label>
              <input type="text" className="input-field" value={formData.colorRemark} onChange={e => setFormData({...formData, colorRemark: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Note</label>
              <input type="text" className="input-field" value={formData.note} onChange={e => setFormData({...formData, note: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Remark</label>
              <input type="text" className="input-field" value={formData.remark} onChange={e => setFormData({...formData, remark: e.target.value})} />
            </div>
            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Item</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? (
          <p>Loading items...</p>
        ) : items.length === 0 ? (
          <p>No items found. Create one!</p>
        ) : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Code</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Description</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Selling Price</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Sinhala Name</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr
                  key={i._id}
                  onClick={() => setSelectedItemId(i._id)}
                  style={{
                    borderBottom: '1px solid var(--border-color)',
                    backgroundColor: selectedItemId === i._id ? 'rgba(59, 130, 246, 0.06)' : 'transparent',
                    cursor: 'pointer'
                  }}
                >
                  <td style={{ padding: '1rem 0.5rem', fontWeight: 'bold' }}>{i.code}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{i.description}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>Rs. {i.sellingPrice}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{i.nameSinhala || '-'}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem' }} onClick={(e) => { e.stopPropagation(); handleEdit(i); }}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Items;
