import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../config';

const CustomerMasterFile = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [repOptions, setRepOptions] = useState([]);
  const [routeOptions, setRouteOptions] = useState([]);
  const [brandOptions, setBrandOptions] = useState([]);
  const [modelOptions, setModelOptions] = useState([]);
  const [colorOptions, setColorOptions] = useState([]);
  
  const [formData, setFormData] = useState({
    // Basic Info - Section 1
    code: '',
    name: '',
    address: '',
    telephone: '',
    cusGtn: false,
    dob: '',
    rep: '',
    route: '',
    accNo: '',
    targetAmount: 0,
    discount: 0,
    creditLimit: 0,
    dueAmount: 0,
    creditPeriod: 0,
    notes: '',
    // Vehicle Info - Section 2
    brand: '',
    model: '',
    color: '',
    vehicleNo: '',
    chassisNo: '',
    engineNo: '',
    datePurchased: '',
    yearMake: '',
    serviceDate1: '',
    meter1: '',
    loyaltyId: '',
    use2Price: false,
    vatNumber: ''
  });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      await Promise.all([
        fetchCustomers(),
        fetchRepOptions(),
        fetchRouteOptions(),
        fetchBrandOptions(),
        fetchModelOptions(),
        fetchColorOptions()
      ]);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    const response = await axios.get(`${API_URL}/api/customers`);
    setData(response.data || []);
  };

  const fetchRepOptions = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/workers`);
      setRepOptions(response.data || []);
    } catch (err) {
      console.log('Rep options fetch error:', err.message);
    }
  };

  const fetchRouteOptions = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/routes`);
      setRouteOptions(response.data || []);
    } catch (err) {
      console.log('Route options fetch error:', err.message);
    }
  };

  const fetchBrandOptions = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/brands`);
      setBrandOptions(response.data || []);
    } catch (err) {
      console.log('Brand options fetch error:', err.message);
    }
  };

  const fetchModelOptions = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/models`);
      setModelOptions(response.data || []);
    } catch (err) {
      console.log('Model options fetch error:', err.message);
    }
  };

  const fetchColorOptions = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/colors`);
      setColorOptions(response.data || []);
    } catch (err) {
      console.log('Color options fetch error:', err.message);
    }
  };

  const handleCancel = () => {
    setFormData({
      code: '',
      name: '',
      address: '',
      telephone: '',
      cusGtn: false,
      dob: '',
      rep: '',
      route: '',
      accNo: '',
      targetAmount: 0,
      discount: 0,
      creditLimit: 0,
      dueAmount: 0,
      creditPeriod: 0,
      notes: '',
      brand: '',
      model: '',
      color: '',
      vehicleNo: '',
      chassisNo: '',
      engineNo: '',
      datePurchased: '',
      yearMake: '',
      serviceDate1: '',
      meter1: '',
      loyaltyId: '',
      use2Price: false,
      vatNumber: ''
    });
    setEditingId(null);
  };

  const handleDelete = async () => {
    if (!editingId) {
      setError('Please select a customer to delete');
      return;
    }
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await axios.delete(`${API_URL}/api/customers/${editingId}`);
        handleCancel();
        fetchCustomers();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const customerData = {
        code: formData.code,
        name: formData.name,
        address: formData.address,
        telephone: formData.telephone,
        cusGtn: formData.cusGtn ? 1 : 0,
        dob: formData.dob ? new Date(formData.dob) : null,
        rep: formData.rep,
        route: formData.route,
        accNo: formData.accNo,
        targetAmount: Number(formData.targetAmount || 0),
        discount: Number(formData.discount || 0),
        creditLimit: Number(formData.creditLimit || 0),
        dueAmount: Number(formData.dueAmount || 0),
        creditPeriod: Number(formData.creditPeriod || 0),
        notes: formData.notes,
        brand: formData.brand,
        model: formData.model,
        color: formData.color,
        vehicleNo: formData.vehicleNo,
        chassisNo: formData.chassisNo,
        engineNo: formData.engineNo,
        datePurchased: formData.datePurchased ? new Date(formData.datePurchased) : null,
        yearMake: Number(formData.yearMake || 0),
        serviceDate1: formData.serviceDate1 ? new Date(formData.serviceDate1) : null,
        meter1: Number(formData.meter1 || 0),
        loyaltyId: formData.loyaltyId,
        use2Price: formData.use2Price ? 1 : 0,
        vatNumber: formData.vatNumber
      };

      if (editingId) {
        await axios.put(`${API_URL}/api/customers/${editingId}`, customerData);
      } else {
        await axios.post(`${API_URL}/api/customers`, customerData);
      }

      handleCancel();
      fetchCustomers();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="page-content">Loading...</div>;
  if (error) return <div className="page-content">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Customer Master File</h1>
        <p>Manage customer master data</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit}>
          {/* Section 1: Customer Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            <input
              type="text"
              className="input-field"
              placeholder="Code"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              required
            />
            <input
              type="text"
              className="input-field"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <input
              type="text"
              className="input-field"
              placeholder="Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              style={{ gridColumn: 'span 2' }}
            />
            <input
              type="text"
              className="input-field"
              placeholder="Telephone No"
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                id="gtnAllowed"
                checked={formData.cusGtn}
                onChange={(e) => setFormData({ ...formData, cusGtn: e.target.checked })}
                style={{ width: '20px', height: '20px', cursor: 'pointer' }}
              />
              <label htmlFor="gtnAllowed" style={{ cursor: 'pointer', margin: 0 }}>G.T.N Allowed</label>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>DOB</label>
              <input
                type="date"
                className="input-field"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              />
            </div>
            <select
              className="input-field"
              value={formData.rep}
              onChange={(e) => setFormData({ ...formData, rep: e.target.value })}
              style={{ cursor: 'pointer' }}
            >
              <option value="">Select Rep</option>
              {repOptions.map((item) => (
                <option key={item._id} value={item._id}>{item.name || item.code}</option>
              ))}
            </select>
            <select
              className="input-field"
              value={formData.route}
              onChange={(e) => setFormData({ ...formData, route: e.target.value })}
              style={{ cursor: 'pointer' }}
            >
              <option value="">Select Route</option>
              {routeOptions.map((item) => (
                <option key={item._id} value={item._id}>{item.name || item.code}</option>
              ))}
            </select>
            <input
              type="text"
              className="input-field"
              placeholder="Account No"
              value={formData.accNo}
              onChange={(e) => setFormData({ ...formData, accNo: e.target.value })}
            />
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>Target Amount</label>
              <input
                type="number"
                className="input-field"
                value={formData.targetAmount}
                onChange={(e) => setFormData({ ...formData, targetAmount: Number(e.target.value) })}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>Discount</label>
              <input
                type="number"
                className="input-field"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>Credit Limit</label>
              <input
                type="number"
                className="input-field"
                value={formData.creditLimit}
                onChange={(e) => setFormData({ ...formData, creditLimit: Number(e.target.value) })}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>Due Amount</label>
              <input
                type="number"
                className="input-field"
                value={formData.dueAmount}
                onChange={(e) => setFormData({ ...formData, dueAmount: Number(e.target.value) })}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>Credit Period (Days)</label>
              <input
                type="number"
                className="input-field"
                value={formData.creditPeriod}
                onChange={(e) => setFormData({ ...formData, creditPeriod: Number(e.target.value) })}
              />
            </div>
            <textarea
              className="input-field"
              placeholder="Description / Notes"
              value={formData.notes || ''}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              style={{ gridColumn: 'span 2', minHeight: '100px', resize: 'vertical' }}
            />
          </div>

          {/* Separator Line */}
          <div style={{ 
            borderTop: '2px solid var(--border-color)', 
            margin: '2rem 0',
            opacity: 0.5
          }}></div>

          {/* Section 2: Vehicle & Additional Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <select
              className="input-field"
              value={formData.brand}
              onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
              style={{ cursor: 'pointer' }}
            >
              <option value="">Select Brand</option>
              {brandOptions.map((item) => (
                <option key={item._id} value={item._id}>{item.name || item.code}</option>
              ))}
            </select>
            <select
              className="input-field"
              value={formData.model}
              onChange={(e) => setFormData({ ...formData, model: e.target.value })}
              style={{ cursor: 'pointer' }}
            >
              <option value="">Select Mode</option>
              {modelOptions.map((item) => (
                <option key={item._id} value={item._id}>{item.name || item.code}</option>
              ))}
            </select>
            <select
              className="input-field"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              style={{ cursor: 'pointer' }}
            >
              <option value="">Select Colour</option>
              {colorOptions.map((item) => (
                <option key={item._id} value={item._id}>{item.name || item.code}</option>
              ))}
            </select>
            <input
              type="text"
              className="input-field"
              placeholder="Vehicle No"
              value={formData.vehicleNo}
              onChange={(e) => setFormData({ ...formData, vehicleNo: e.target.value })}
            />
            <input
              type="text"
              className="input-field"
              placeholder="Chassis No"
              value={formData.chassisNo}
              onChange={(e) => setFormData({ ...formData, chassisNo: e.target.value })}
            />
            <input
              type="text"
              className="input-field"
              placeholder="Engine No"
              value={formData.engineNo}
              onChange={(e) => setFormData({ ...formData, engineNo: e.target.value })}
            />
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>Purchased on</label>
              <input
                type="date"
                className="input-field"
                value={formData.datePurchased}
                onChange={(e) => setFormData({ ...formData, datePurchased: e.target.value })}
              />
            </div>
            <input
              type="text"
              className="input-field"
              placeholder="Year of Make"
              value={formData.yearMake}
              onChange={(e) => setFormData({ ...formData, yearMake: e.target.value })}
            />
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>1st Service Date</label>
              <input
                type="date"
                className="input-field"
                value={formData.serviceDate1}
                onChange={(e) => setFormData({ ...formData, serviceDate1: e.target.value })}
              />
            </div>
            <input
              type="text"
              className="input-field"
              placeholder="1st Meter Reading"
              value={formData.meter1}
              onChange={(e) => setFormData({ ...formData, meter1: e.target.value })}
            />
            <input
              type="text"
              className="input-field"
              placeholder="Loyalty ID"
              value={formData.loyaltyId}
              onChange={(e) => setFormData({ ...formData, loyaltyId: e.target.value })}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                id="use2Price"
                checked={formData.use2Price}
                onChange={(e) => setFormData({ ...formData, use2Price: e.target.checked })}
                style={{ width: '20px', height: '20px', cursor: 'pointer' }}
              />
              <label htmlFor="use2Price" style={{ cursor: 'pointer', margin: 0 }}>Use 2nd Price</label>
            </div>
            <input
              type="text"
              className="input-field"
              placeholder="VAT Number"
              value={formData.vatNumber}
              onChange={(e) => setFormData({ ...formData, vatNumber: e.target.value })}
            />
            <div style={{ gridColumn: 'span 2', display: 'flex', gap: '0.8rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={handleCancel} style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>Cancel</button>
              <button type="button" className="btn btn-danger" onClick={handleDelete} style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>Delete</button>
              <button type="button" className="btn btn-info" onClick={() => window.location.reload()} style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>New</button>
              <button type="submit" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>Save</button>
            </div>
          </div>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0' }}>Code</th>
              <th>Name</th>
              <th>Description</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }} onClick={() => {
                setEditingId(item._id);
                setFormData({
                  code: item.code || '',
                  name: item.name || '',
                  address: item.address || '',
                  telephone: item.telephone || '',
                  cusGtn: item.cusGtn ? true : false,
                  dob: item.dob ? item.dob.split('T')[0] : '',
                  rep: item.rep || '',
                  route: item.route || '',
                  accNo: item.accNo || '',
                  targetAmount: item.targetAmount || 0,
                  discount: item.discount || 0,
                  creditLimit: item.creditLimit || 0,
                  dueAmount: item.dueAmount || 0,
                  creditPeriod: item.creditPeriod || 0,
                  notes: item.notes || '',
                  brand: item.brand || '',
                  model: item.model || '',
                  color: item.color || '',
                  vehicleNo: item.vehicleNo || '',
                  chassisNo: item.chassisNo || '',
                  engineNo: item.engineNo || '',
                  datePurchased: item.datePurchased ? item.datePurchased.split('T')[0] : '',
                  yearMake: item.yearMake || '',
                  serviceDate1: item.serviceDate1 ? item.serviceDate1.split('T')[0] : '',
                  meter1: item.meter1 || '',
                  loyaltyId: item.loyaltyId || '',
                  use2Price: item.use2Price ? true : false,
                  vatNumber: item.vatNumber || ''
                });
                window.scrollTo(0, 0);
              }}>
                <td style={{ padding: '1rem 0' }}>{item.code}</td>
                <td>{item.name}</td>
                <td style={{ maxWidth: '300px', whiteSpace: 'normal' }}>{item.notes || '-'}</td>
                <td>{item.address || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerMasterFile;
