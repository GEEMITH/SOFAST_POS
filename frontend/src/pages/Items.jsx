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
    sellingPrice1: 0,
    sellingPrice2: 0,
    bikename: '',
    bikename1: '',
    bikename2: '',
    bikename3: '',
    discount: 0,
    roundOffValue: 0,
    cusWarrantyMonths: 0,
    supWarrantyMonths: 0,
    incentiveAmount: 0,
    freeIssueQty: 0,
    status: 'A'
  });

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
      roundOffValue: item.roundOffValue || 0,
      cusWarrantyMonths: item.cusWarrantyMonths || 0,
      supWarrantyMonths: item.supWarrantyMonths || 0,
      incentiveAmount: item.incentiveAmount || 0,
      freeIssueQty: item.freeIssueQty || 0,
      category: item.category || 'General',
      type: item.type || 'Stock',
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
      status: item.status || 'A'
    });
    setEditingId(item._id);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setFormData({ code: '', description: '', nameSinhala: '', sellingPrice: 0, category: 'General', type: 'Stock' });
    setEditingId(null);
    setShowForm(!showForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        code: formData.code,
        description: formData.description,
        nameSinhala: formData.nameSinhala,
        sellingPrice: formData.sellingPrice,
        category: formData.category,
        type: formData.type,
        barcode: formData.barcode,
        genCode: formData.genCode,
        suppCode: formData.suppCode,
        brand: formData.brand,
        generic: formData.generic,
        reorderLevel: formData.reorderLevel,
        reorderQuantity: formData.reorderQuantity,
        maxQuantity: formData.maxQuantity,
        packSize: formData.packSize,
        masterPack: formData.masterPack,
        oldPrice: formData.oldPrice,
        status: formData.status
      };

      if (editingId) {
        await axios.put(`${API_URL}/api/items/${editingId}`, payload);
      } else {
        payload.locations = [{ locationCode: 'MAIN', quantity: 0 }]; // Initial stock 0
        await axios.post(`${API_URL}/api/items`, payload);
      }

      setShowForm(false);
      setFormData({ code: '', description: '', nameSinhala: '', sellingPrice: 0, category: 'General', type: 'Stock' });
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
        <button className="btn btn-primary" onClick={handleAddNew}>
          {showForm && !editingId ? 'Cancel' : '+ Add New Item'}
        </button>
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
              <label className="input-label">Selling Price 1 (Wholesale)</label>
              <input type="number" className="input-field" value={formData.sellingPrice1} onChange={e => setFormData({...formData, sellingPrice1: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Selling Price 2 (Dealer)</label>
              <input type="number" className="input-field" value={formData.sellingPrice2} onChange={e => setFormData({...formData, sellingPrice2: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Bike Compatibility (Model 1)</label>
              <input type="text" className="input-field" value={formData.bikename} onChange={e => setFormData({...formData, bikename: e.target.value})} placeholder="e.g. Pulsar 150" />
            </div>
            <div className="input-group">
              <label className="input-label">Cus Warranty (Months)</label>
              <input type="number" className="input-field" value={formData.cusWarrantyMonths} onChange={e => setFormData({...formData, cusWarrantyMonths: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Incentive (Rs.)</label>
              <input type="number" className="input-field" value={formData.incentiveAmount} onChange={e => setFormData({...formData, incentiveAmount: Number(e.target.value)})} />
            </div>
            
            <div className="input-group">
              <label className="input-label">Barcode</label>
              <input type="text" className="input-field" value={formData.barcode} onChange={e => setFormData({...formData, barcode: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Brand</label>
              <input type="text" className="input-field" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} />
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
              <label className="input-label">Pack Size</label>
              <input type="text" className="input-field" value={formData.packSize} onChange={e => setFormData({...formData, packSize: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Status</label>
              <select className="input-field" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="A">Active</option>
                <option value="I">Inactive</option>
              </select>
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
                <tr key={i._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0.5rem', fontWeight: 'bold' }}>{i.code}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{i.description}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>Rs. {i.sellingPrice}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{i.nameSinhala || '-'}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem' }} onClick={() => handleEdit(i)}>Edit</button>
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
