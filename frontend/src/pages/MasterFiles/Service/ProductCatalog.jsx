import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const ProductCatalog = () => {
  const [catalogs, setCatalogs] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [catalogForm, setCatalogForm] = useState({ catlogDesc: '', image: '' });
  const [itemForm, setItemForm] = useState({ code: '', catId: 0, catRef: 0, reqQty1: 0, reqQty2: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [catalogRes, itemsRes] = await Promise.all([
        axios.get(`${API_URL}/api/catalogs`),
        axios.get(`${API_URL}/api/catalog-items`)
      ]);
      setCatalogs(catalogRes.data || []);
      setItems(itemsRes.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleCatalogSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/catalogs`, catalogForm);
      setCatalogForm({ catlogDesc: '', image: '' });
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCatalogDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/catalogs/${id}`);
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleItemSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/catalog-items`, {
        code: itemForm.code,
        catId: Number(itemForm.catId || 0),
        catRef: Number(itemForm.catRef || 0),
        reqQty1: Number(itemForm.reqQty1 || 0),
        reqQty2: Number(itemForm.reqQty2 || 0)
      });
      setItemForm({ code: '', catId: 0, catRef: 0, reqQty1: 0, reqQty2: 0 });
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleItemDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/catalog-items/${id}`);
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="page-content">Loading...</div>;
  if (error) return <div className="page-content">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Product Catalog</h1>
        <p>Manage product catalog</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <h3 style={{ marginTop: 0 }}>Catalogs</h3>
        <form onSubmit={handleCatalogSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', marginBottom: '1rem' }}>
          <input
            type="text"
            className="input-field"
            placeholder="Catalog Description"
            value={catalogForm.catlogDesc}
            onChange={(e) => setCatalogForm({ ...catalogForm, catlogDesc: e.target.value })}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Image URL"
            value={catalogForm.image}
            onChange={(e) => setCatalogForm({ ...catalogForm, image: e.target.value })}
          />
          <button type="submit" className="btn btn-primary">Add Catalog</button>
        </form>

        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Description</th>
              <th>Image</th>
              <th style={{ width: '120px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {catalogs.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0' }}>{item.catlogDesc}</td>
                <td>{item.image}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => handleCatalogDelete(item._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3 style={{ marginTop: 0 }}>Catalog Items</h3>
        <form onSubmit={handleItemSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr auto', gap: '1rem', marginBottom: '1rem' }}>
          <input
            type="text"
            className="input-field"
            placeholder="Item Code"
            value={itemForm.code}
            onChange={(e) => setItemForm({ ...itemForm, code: e.target.value })}
            required
          />
          <input
            type="number"
            className="input-field"
            placeholder="CatId"
            value={itemForm.catId}
            onChange={(e) => setItemForm({ ...itemForm, catId: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="CatRef"
            value={itemForm.catRef}
            onChange={(e) => setItemForm({ ...itemForm, catRef: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Req Qty1"
            value={itemForm.reqQty1}
            onChange={(e) => setItemForm({ ...itemForm, reqQty1: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Req Qty2"
            value={itemForm.reqQty2}
            onChange={(e) => setItemForm({ ...itemForm, reqQty2: Number(e.target.value) })}
          />
          <button type="submit" className="btn btn-primary">Add Item</button>
        </form>

        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Item Code</th>
              <th>CatId</th>
              <th>CatRef</th>
              <th>Req Qty1</th>
              <th>Req Qty2</th>
              <th style={{ width: '120px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0' }}>{item.code}</td>
                <td>{item.catId}</td>
                <td>{item.catRef}</td>
                <td>{item.reqQty1}</td>
                <td>{item.reqQty2}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => handleItemDelete(item._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductCatalog;
