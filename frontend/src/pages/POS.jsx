import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const POS = () => {
  const [items, setItems] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  
  // Customer Selection State
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);

  useEffect(() => {
    // Fetch items, customers, and workers for quick selection
    const fetchData = async () => {
      try {
        const [itemsRes, customersRes, workersRes] = await Promise.all([
          axios.get(`${API_URL}/api/items`),
          axios.get(`${API_URL}/api/customers`),
          axios.get(`${API_URL}/api/workers`)
        ]);
        setItems(itemsRes.data);
        setCustomers(customersRes.data);
        setWorkers(workersRes.data);
      } catch (error) {
        console.error('Error fetching POS data', error);
      }
    };
    fetchData();
  }, []);

  const addToCart = (item) => {
    const existing = cart.find(i => i.itemCode === item.code);
    if (existing) {
      updateCartItem(existing.itemCode, 'quantity', existing.quantity + 1);
    } else {
      setCart([...cart, { 
        itemCode: item.code, 
        description: item.description, 
        quantity: 1, 
        unitPrice: item.sellingPrice,
        discount: 0,
        discount1: 0, // Tier 2 discount
        discount2: 0, // Tier 3 discount
        worker1: '', 
        workerAmt1: 0, 
        worker2: '',
        workerAmt2: 0,
        worker3: '',
        workerAmt3: 0,
        total: item.sellingPrice
      }]);
    }
  };

  const updateCartItem = (code, field, value) => {
    setCart(cart.map(i => {
      if (i.itemCode === code) {
        const updated = { ...i, [field]: value };
        // Recalculate total with discounts (Module 2.5)
        const priceAfterD1 = updated.unitPrice * (1 - updated.discount / 100);
        const priceAfterD2 = priceAfterD1 * (1 - updated.discount1 / 100);
        const priceAfterD3 = priceAfterD2 * (1 - updated.discount2 / 100);
        updated.total = (priceAfterD3 * updated.quantity).toFixed(2);
        
        // Handle worker commission if worker changed
        if (field === 'worker1') {
          const worker = workers.find(w => w._id === value);
          updated.workerAmt1 = worker ? (updated.total * (worker.commissionRate / 100)).toFixed(2) : 0;
        }
        if (field === 'worker2') {
          const worker = workers.find(w => w._id === value);
          updated.workerAmt2 = worker ? (updated.total * (worker.commissionRate / 100)).toFixed(2) : 0;
        }
        if (field === 'worker3') {
          const worker = workers.find(w => w._id === value);
          updated.workerAmt3 = worker ? (updated.total * (worker.commissionRate / 100)).toFixed(2) : 0;
        }
        
        return updated;
      }
      return i;
    }));
  };

  const calculateTotal = () => cart.reduce((sum, item) => sum + parseFloat(item.total), 0).toFixed(2);

  const [meter, setMeter] = useState('');
  const [remark, setRemark] = useState('');
  const [paymentMode, setPaymentMode] = useState('cash'); // paidby
  const [cashRec, setCashRec] = useState(0);

  const handleCheckout = async () => {
    try {
      const total = calculateTotal();
      const invoiceData = {
        customerId: selectedCustomer ? selectedCustomer._id : undefined,
        customerName: selectedCustomer ? selectedCustomer.name : 'Walk-in Customer',
        invType: 'POS',
        lineItems: cart,
        subTotal: total,
        netTotal: total,
        paidAmount: paymentMode === 'credit' ? 0 : total, 
        paymentMethod: paymentMode,
        meterReading: meter,
        remark: remark,
        cashReceived: cashRec
      };

      await axios.post(`${API_URL}/api/invoices`, invoiceData);
      alert(`Invoice created successfully! Change: Rs. ${Math.max(0, cashRec - total).toFixed(2)}`);
      setCart([]); // Clear cart
      setSelectedCustomer(null); 
      setMeter('');
      setRemark('');
      setCashRec(0);
    } catch (error) {
      console.error(error);
      alert('Failed to create invoice');
    }
  };

  const filteredItems = items.filter(i => 
    (i.description?.toLowerCase().includes(search.toLowerCase())) || 
    (i.code?.toLowerCase().includes(search.toLowerCase()))
  );

  const filteredCustomers = customers.filter(c => 
    (c.name?.toLowerCase().includes(customerSearch.toLowerCase())) || 
    (c.telephoneNumbers && c.telephoneNumbers[0] && c.telephoneNumbers[0].includes(customerSearch))
  );

  return (
    <div style={{ display: 'flex', gap: '2rem', height: '100%' }}>
      {/* Product Selection Area */}
      <div style={{ flex: 2, display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: '1rem' }}>
          <input 
            type="text" 
            placeholder="Search items by code or description..." 
            className="input-field" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem', overflowY: 'auto', paddingRight: '0.5rem' }}>
          {filteredItems.map(item => (
            <div 
              key={item._id} 
              className="glass-panel" 
              style={{ padding: '1rem', cursor: 'pointer', textAlign: 'center', transition: 'transform 0.1s' }}
              onClick={() => addToCart(item)}
              onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{item.description}</div>
              <div style={{ color: 'var(--accent-primary)' }}>Rs. {item.sellingPrice}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart & Checkout Area */}
      <div className="glass-panel" style={{ flex: 1.5, padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
        
        {/* Customer Selection */}
        <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Customer Identification (Module 1)</label>
          {selectedCustomer ? (
            <div style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid var(--accent-primary)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <strong>{selectedCustomer.name}</strong>
                <div style={{ fontSize: '0.8rem' }}>{selectedCustomer.telephoneNumbers?.[0]}</div>
                {selectedCustomer.vehicles?.length > 0 && (
                  <div style={{ fontSize: '0.7rem', color: 'var(--success)', marginTop: '0.2rem' }}>
                    Linked Vehicle: {selectedCustomer.vehicles[0].vehicleNo} ({selectedCustomer.vehicles[0].brand})
                  </div>
                )}
              </div>
              <button onClick={() => setSelectedCustomer(null)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}>✕</button>
            </div>
          ) : (
            <input 
              type="text" className="input-field" placeholder="Search Customer..." 
              value={customerSearch} onChange={(e) => { setCustomerSearch(e.target.value); setShowCustomerDropdown(true); }}
              onFocus={() => setShowCustomerDropdown(true)}
            />
          )}
          {showCustomerDropdown && !selectedCustomer && (
            <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', zIndex: 10, maxHeight: '150px', overflowY: 'auto' }}>
              {filteredCustomers.map(c => (
                <div key={c._id} style={{ padding: '0.5rem', cursor: 'pointer', borderBottom: '1px solid var(--border-color)' }} 
                  onClick={() => { setSelectedCustomer(c); setShowCustomerDropdown(false); }}>
                  {c.name} ({c.telephoneNumbers?.[0]})
                </div>
              ))}
            </div>
          )}
        </div>

        <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Order Details (Module 2)</h3>
        
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {cart.map((c, index) => (
            <div key={index} className="glass-panel" style={{ padding: '0.75rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <strong style={{ fontSize: '0.9rem' }}>{c.description}</strong>
                <strong>Rs. {c.total}</strong>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>Qty</label>
                  <input type="number" className="input-field" style={{ padding: '0.2rem' }} value={c.quantity} onChange={e => updateCartItem(c.itemCode, 'quantity', Number(e.target.value))} />
                </div>
                <div>
                  <label style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>Disc %</label>
                  <input type="number" className="input-field" style={{ padding: '0.2rem' }} value={c.discount} onChange={e => updateCartItem(c.itemCode, 'discount', Number(e.target.value))} />
                </div>
                <div>
                  <label style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>Worker 1</label>
                  <select className="input-field" style={{ padding: '0.2rem', fontSize: '0.7rem' }} value={c.worker1} onChange={e => updateCartItem(c.itemCode, 'worker1', e.target.value)}>
                    <option value="">None</option>
                    {workers.map(w => <option key={w._id} value={w._id}>{w.name}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>Worker 2</label>
                  <select className="input-field" style={{ padding: '0.2rem', fontSize: '0.7rem' }} value={c.worker2} onChange={e => updateCartItem(c.itemCode, 'worker2', e.target.value)}>
                    <option value="">None</option>
                    {workers.map(w => <option key={w._id} value={w._id}>{w.name}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', marginTop: '0.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>Disc 2 %</label>
                  <input type="number" className="input-field" style={{ padding: '0.2rem' }} value={c.discount1} onChange={e => updateCartItem(c.itemCode, 'discount1', Number(e.target.value))} />
                </div>
                <div>
                  <label style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>Disc 3 %</label>
                  <input type="number" className="input-field" style={{ padding: '0.2rem' }} value={c.discount2} onChange={e => updateCartItem(c.itemCode, 'discount2', Number(e.target.value))} />
                </div>
                <div>
                  <label style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>Box/Tank No</label>
                  <input type="text" className="input-field" style={{ padding: '0.2rem' }} value={c.boxNo} onChange={e => updateCartItem(c.itemCode, 'boxNo', e.target.value)} placeholder="Box/Tank #" />
                </div>
              </div>
              {c.worker1Amt > 0 && (
                <div style={{ fontSize: '0.65rem', color: 'var(--success)', marginTop: '0.4rem' }}>
                  Commission: Rs. {c.worker1Amt}
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
             <input type="text" className="input-field" placeholder="Meter Reading" value={meter} onChange={e => setMeter(e.target.value)} />
             <select className="input-field" value={paymentMode} onChange={e => setPaymentMode(e.target.value)}>
               <option value="cash">Cash</option>
               <option value="credit">Credit</option>
               <option value="cheque">Cheque</option>
               <option value="card">Card</option>
             </select>
             <input type="number" className="input-field" placeholder="Cash Received" value={cashRec} onChange={e => setCashRec(Number(e.target.value))} style={{ gridColumn: 'span 2' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            <span>Net Total:</span>
            <span style={{ color: 'var(--success)' }}>Rs. {calculateTotal()}</span>
          </div>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '1rem', fontSize: '1.2rem', background: 'var(--success)' }}
            onClick={handleCheckout}
            disabled={cart.length === 0}
          >
            Checkout (Pay)
          </button>
        </div>
      </div>
    </div>
  );
};

export default POS;
