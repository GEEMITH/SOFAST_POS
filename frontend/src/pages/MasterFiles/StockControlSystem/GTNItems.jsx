import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const GTNItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [selectedItemCode, setSelectedItemCode] = useState('');
  const [itemDetails, setItemDetails] = useState(null);
  
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [transferQuantity, setTransferQuantity] = useState(1);
  const [paidBy, setPaidBy] = useState(0);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/items`);
      setItems(data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleItemSelect = (e) => {
    const code = e.target.value;
    setSelectedItemCode(code);
    
    if (code) {
      const selected = items.find(i => i.code === code);
      setItemDetails(selected);
      // Auto-select the first location that has quantity > 0 as default FromLocation
      const availableLoc = selected?.locations?.find(l => l.quantity > 0);
      setFromLocation(availableLoc ? availableLoc.locationCode : '');
    } else {
      setItemDetails(null);
      setFromLocation('');
    }
  };

  const getMaxQuantity = () => {
    if (!itemDetails || !fromLocation) return 0;
    const loc = itemDetails.locations?.find(l => l.locationCode === fromLocation);
    return loc ? loc.quantity : 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedItemCode || !fromLocation || !toLocation || transferQuantity <= 0) {
      alert("Please fill in all required fields correctly.");
      return;
    }

    if (transferQuantity > getMaxQuantity()) {
      alert(`Cannot transfer ${transferQuantity}. Only ${getMaxQuantity()} available in ${fromLocation}.`);
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_URL}/api/gtns`, {
        fromLocation: fromLocation,
        toLocation: toLocation.toUpperCase(),
        paidBy: paidBy,
        lineItems: [{
          itemCode: itemDetails.code,
          quantity: transferQuantity,
          sellingRate: itemDetails.sellPrice || 0,
          discount: 0,
          discount1: 0
        }]
      });
      alert(`Successfully transferred ${transferQuantity}x ${itemDetails.description} to ${toLocation}`);
      setToLocation('');
      setTransferQuantity(1);
      
      // Refresh items to update stock displays
      await fetchItems();
      
      // Re-find the selected item to update the UI
      const updatedItem = (await axios.get(`${API_URL}/api/items`)).data.find(i => i.code === selectedItemCode);
      setItemDetails(updatedItem);
      
    } catch (error) {
      alert(error?.response?.data?.message || 'Item transfer failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <h2>Goods Transfer Note - By Item</h2>
        <p>Transfer specific items rapidly between locations</p>
      </div>
      
      <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div className="input-group">
          <label className="input-label">Select Item to Transfer</label>
          <select className="input-field" style={{ fontSize: '1.1rem', padding: '0.75rem' }} value={selectedItemCode} onChange={handleItemSelect}>
            <option value="">-- Choose Item --</option>
            {items.map(i => (
              <option key={i._id} value={i.code}>{i.description} ({i.code})</option>
            ))}
          </select>
        </div>
      </div>

      {itemDetails && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
          
          <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Current Stock Distribution</h3>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Item Code</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{itemDetails.code}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Description</div>
              <div style={{ fontSize: '1rem' }}>{itemDetails.description}</div>
            </div>

            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '0.75rem 0' }}>Location</th>
                  <th style={{ textAlign: 'right' }}>Available Qty</th>
                </tr>
              </thead>
              <tbody>
                {itemDetails.locations && itemDetails.locations.length > 0 ? (
                  itemDetails.locations.map(loc => (
                    <tr key={loc.locationCode} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '0.75rem 0', fontWeight: 'bold' }}>{loc.locationCode}</td>
                      <td style={{ textAlign: 'right', color: loc.quantity > 0 ? 'var(--success)' : 'inherit' }}>{loc.quantity}</td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="2" style={{ padding: '1rem 0', textAlign: 'center' }}>No stock data available</td></tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Execute Transfer</h3>
            
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div className="input-group" style={{ marginBottom: 0 }}>
                  <label className="input-label">Source (From Location)</label>
                  <select className="input-field" value={fromLocation} onChange={e => setFromLocation(e.target.value)} required>
                    <option value="">-- Select Source --</option>
                    {itemDetails.locations?.filter(l => l.quantity > 0).map(loc => (
                      <option key={loc.locationCode} value={loc.locationCode}>{loc.locationCode} ({loc.quantity} available)</option>
                    ))}
                  </select>
                </div>
                
                <div className="input-group" style={{ marginBottom: 0 }}>
                  <label className="input-label">Destination (To Location)</label>
                  <input type="text" className="input-field" placeholder="e.g. WAREHOUSE" value={toLocation} onChange={e => setToLocation(e.target.value.toUpperCase())} required />
                </div>

                <div className="input-group" style={{ marginBottom: 0 }}>
                  <label className="input-label">Transfer Quantity</label>
                  <input 
                    type="number" 
                    className="input-field" 
                    min="1" 
                    max={getMaxQuantity()} 
                    value={transferQuantity} 
                    onChange={e => setTransferQuantity(Number(e.target.value))} 
                    required 
                  />
                  <small style={{ color: 'var(--text-muted)', marginTop: '0.5rem', display: 'block' }}>
                    Max available: {getMaxQuantity()}
                  </small>
                </div>

                <div className="input-group" style={{ marginBottom: 0 }}>
                  <label className="input-label">Transfer Type</label>
                  <select className="input-field" value={paidBy} onChange={e => setPaidBy(Number(e.target.value))}>
                    <option value={0}>Internal Transfer (Credit)</option>
                    <option value={1}>External/Cash Transfer</option>
                  </select>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
                disabled={loading || !fromLocation || !toLocation || transferQuantity <= 0 || transferQuantity > getMaxQuantity()}
              >
                {loading ? 'Processing...' : `Transfer ${transferQuantity}x ${itemDetails.code} to ${toLocation || 'Destination'}`}
              </button>
            </form>
          </div>
          
        </div>
      )}
    </div>
  );
};

export default GTNItems;
