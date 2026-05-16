import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const GTNLocations = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [fromLocation, setFromLocation] = useState('MAIN');
  const [toLocation, setToLocation] = useState('');
  const [availableItems, setAvailableItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);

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

  const handleFetchLocationStock = () => {
    if (!fromLocation) return;
    
    // Filter items that have stock in the fromLocation
    const filtered = items.filter(item => {
      const loc = item.locations?.find(l => l.locationCode === fromLocation.toUpperCase());
      return loc && loc.quantity > 0;
    }).map(item => {
      const loc = item.locations.find(l => l.locationCode === fromLocation.toUpperCase());
      return {
        itemCode: item.code,
        description: item.description,
        availableQuantity: loc.quantity,
        transferQuantity: loc.quantity, // Default to transferring all
        sellingRate: item.sellPrice || 0
      };
    });
    
    setAvailableItems(filtered);
    setSelectedItems(filtered.map(i => i.itemCode)); // Select all by default
  };

  const handleQuantityChange = (itemCode, value) => {
    setAvailableItems(prev => prev.map(item => {
      if (item.itemCode === itemCode) {
        return { ...item, transferQuantity: Number(value) };
      }
      return item;
    }));
  };

  const toggleSelection = (itemCode) => {
    setSelectedItems(prev => 
      prev.includes(itemCode) 
        ? prev.filter(code => code !== itemCode)
        : [...prev, itemCode]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fromLocation || !toLocation) {
      alert("Please specify From and To locations.");
      return;
    }
    
    const itemsToTransfer = availableItems.filter(item => 
      selectedItems.includes(item.itemCode) && item.transferQuantity > 0
    ).map(item => ({
      itemCode: item.itemCode,
      quantity: item.transferQuantity,
      sellingRate: item.sellingRate,
      discount: 0,
      discount1: 0
    }));

    if (itemsToTransfer.length === 0) {
      alert("No valid items selected for transfer.");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_URL}/api/gtns`, {
        fromLocation: fromLocation.toUpperCase(),
        toLocation: toLocation.toUpperCase(),
        paidBy: 0,
        lineItems: itemsToTransfer
      });
      alert('Bulk GTN Transfer Successful!');
      setToLocation('');
      setAvailableItems([]);
      setSelectedItems([]);
      fetchItems(); // Refresh stock
    } catch (error) {
      alert(error?.response?.data?.message || 'Bulk transfer failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <h2>Goods Transfer Note - Bulk by Locations</h2>
        <p>Transfer all or multiple items from one location to another</p>
      </div>
      
      <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', alignItems: 'flex-end' }}>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">From Location</label>
            <input type="text" className="input-field" placeholder="e.g. MAIN" value={fromLocation} onChange={e => setFromLocation(e.target.value.toUpperCase())} />
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">To Location</label>
            <input type="text" className="input-field" placeholder="e.g. WAREHOUSE" value={toLocation} onChange={e => setToLocation(e.target.value.toUpperCase())} />
          </div>
          <button className="btn btn-secondary" onClick={handleFetchLocationStock} style={{ height: '42px' }}>
            Fetch Stock
          </button>
        </div>
      </div>

      {availableItems.length > 0 && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Stock Available in {fromLocation}</h3>
          
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginBottom: '2rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedItems.length === availableItems.length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedItems(availableItems.map(i => i.itemCode));
                      } else {
                        setSelectedItems([]);
                      }
                    }}
                  />
                </th>
                <th>Item Code</th>
                <th>Description</th>
                <th>Available Qty</th>
                <th>Transfer Qty</th>
              </tr>
            </thead>
            <tbody>
              {availableItems.map(item => (
                <tr key={item.itemCode} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem 0' }}>
                    <input 
                      type="checkbox" 
                      checked={selectedItems.includes(item.itemCode)}
                      onChange={() => toggleSelection(item.itemCode)}
                    />
                  </td>
                  <td>{item.itemCode}</td>
                  <td>{item.description}</td>
                  <td>{item.availableQuantity}</td>
                  <td>
                    <input 
                      type="number" 
                      className="input-field" 
                      style={{ padding: '0.25rem', width: '100px' }}
                      min="1"
                      max={item.availableQuantity}
                      value={item.transferQuantity}
                      onChange={e => handleQuantityChange(item.itemCode, e.target.value)}
                      disabled={!selectedItems.includes(item.itemCode)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              className="btn btn-primary" 
              onClick={handleSubmit} 
              disabled={loading || selectedItems.length === 0}
              style={{ padding: '0.75rem 2rem' }}
            >
              {loading ? 'Processing...' : `Transfer ${selectedItems.length} Items to ${toLocation || 'Destination'}`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GTNLocations;
