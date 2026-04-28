import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const initialForm = { 
    customerCode: '',
    name: '', 
    telephone: '',
    telephone1: '',
    creditLimit: 0, 
    category: 'Retail',
    address: '',
    vatNumber: '',
    meter1: 0,
    serviceDate1: '',
    accNo: '',
    rep: '',
    cusGtn: 0,
    isBadDebtor: false,
    route: '',
    creditPeriod: 0,
    targetAmount: 0,
    use2Price: 0,
    loyaltyId: '',
    dob: '',
    notVisible: false,
    vehicles: [] 
  };

  const [formData, setFormData] = useState(initialForm);

  const fetchCustomers = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/customers`);
      setCustomers(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching customers', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleEdit = (customer) => {
    setFormData({
      customerCode: customer.customerCode || '',
      name: customer.name,
      telephone: customer.telephoneNumbers?.[0] || '',
      telephone1: customer.telephone1 || '',
      creditLimit: customer.creditLimit,
      category: customer.category || 'Retail',
      address: customer.address || '',
      vatNumber: customer.vatNumber || '',
      meter1: customer.meter1 || 0,
      serviceDate1: customer.serviceDate1 ? new Date(customer.serviceDate1).toISOString().split('T')[0] : '',
      accNo: customer.accNo || '',
      rep: customer.rep || '',
      cusGtn: customer.cusGtn || 0,
      isBadDebtor: customer.isBadDebtor || false,
      route: customer.route || '',
      creditPeriod: customer.creditPeriod || 0,
      targetAmount: customer.targetAmount || 0,
      use2Price: customer.use2Price || 0,
      loyaltyId: customer.loyaltyId || '',
      dob: customer.dob ? new Date(customer.dob).toISOString().split('T')[0] : '',
      notVisible: customer.notVisible || false,
      vehicles: customer.vehicles || []
    });
    setEditingId(customer._id);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setFormData(initialForm);
    setEditingId(null);
    setShowForm(!showForm);
  };

  const addVehicle = () => {
    setFormData({
      ...formData,
      vehicles: [...formData.vehicles, { brand: '', model: '', vehicleNo: '', yearOfMake: '', color: '' }]
    });
  };

  const removeVehicle = (index) => {
    const newVehicles = [...formData.vehicles];
    newVehicles.splice(index, 1);
    setFormData({ ...formData, vehicles: newVehicles });
  };

  const updateVehicle = (index, field, value) => {
    const newVehicles = [...formData.vehicles];
    newVehicles[index][field] = value;
    setFormData({ ...formData, vehicles: newVehicles });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        customerCode: formData.customerCode,
        name: formData.name,
        telephoneNumbers: [formData.telephone],
        telephone1: formData.telephone1,
        creditLimit: formData.creditLimit,
        category: formData.category,
        address: formData.address,
        vatNumber: formData.vatNumber,
        meter1: formData.meter1,
        serviceDate1: formData.serviceDate1,
        accNo: formData.accNo,
        rep: formData.rep,
        cusGtn: formData.cusGtn,
        isBadDebtor: formData.isBadDebtor,
        route: formData.route,
        creditPeriod: formData.creditPeriod,
        targetAmount: formData.targetAmount,
        use2Price: formData.use2Price,
        loyaltyId: formData.loyaltyId,
        dob: formData.dob,
        notVisible: formData.notVisible,
        vehicles: formData.vehicles
      };

      if (editingId) {
        await axios.put(`${API_URL}/api/customers/${editingId}`, payload);
      } else {
        await axios.post(`${API_URL}/api/customers`, payload);
      }
      
      setShowForm(false);
      setFormData(initialForm);
      setEditingId(null);
      fetchCustomers();
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving customer');
      console.error(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Customer Management</h2>
        <button className="btn btn-primary" onClick={handleAddNew}>
          {showForm && !editingId ? 'Cancel' : '+ Add New Customer'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem', maxHeight: '80vh', overflowY: 'auto' }}>
          <h3>{editingId ? 'Edit Customer' : 'Create New Customer'}</h3>
          <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="input-group">
                <label className="input-label">Name</label>
                <input type="text" className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div className="input-group">
                <label className="input-label">Telephone</label>
                <input type="text" className="input-field" value={formData.telephone} onChange={e => setFormData({...formData, telephone: e.target.value})} required />
              </div>
              <div className="input-group">
                <label className="input-label">Address</label>
                <input type="text" className="input-field" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">VAT Number</label>
                <input type="text" className="input-field" value={formData.vatNumber} onChange={e => setFormData({...formData, vatNumber: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">Credit Limit (Rs.)</label>
                <input type="number" className="input-field" value={formData.creditLimit} onChange={e => setFormData({...formData, creditLimit: Number(e.target.value)})} />
              </div>
              <div className="input-group">
                <label className="input-label">Category</label>
                <select className="input-field" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  <option value="Retail">Retail</option>
                  <option value="Wholesale">Wholesale</option>
                  <option value="Corporate">Corporate</option>
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">Customer Code</label>
                <input type="text" className="input-field" value={formData.customerCode} onChange={e => setFormData({...formData, customerCode: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">Meter 1</label>
                <input type="number" className="input-field" value={formData.meter1} onChange={e => setFormData({...formData, meter1: Number(e.target.value)})} />
              </div>
              <div className="input-group">
                <label className="input-label">Last Service Date</label>
                <input type="date" className="input-field" value={formData.serviceDate1} onChange={e => setFormData({...formData, serviceDate1: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">Account No</label>
                <input type="text" className="input-field" value={formData.accNo} onChange={e => setFormData({...formData, accNo: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">Sales Rep</label>
                <input type="text" className="input-field" value={formData.rep} onChange={e => setFormData({...formData, rep: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">Credit Period (Days)</label>
                <input type="number" className="input-field" value={formData.creditPeriod} onChange={e => setFormData({...formData, creditPeriod: Number(e.target.value)})} />
              </div>
              <div className="input-group">
                <label className="input-label">Route</label>
                <input type="text" className="input-field" value={formData.route} onChange={e => setFormData({...formData, route: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">Loyalty ID</label>
                <input type="text" className="input-field" value={formData.loyaltyId} onChange={e => setFormData({...formData, loyaltyId: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">DOB</label>
                <input type="date" className="input-field" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} />
              </div>
              <div className="input-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
                <input type="checkbox" checked={formData.isBadDebtor} onChange={e => setFormData({...formData, isBadDebtor: e.target.checked})} />
                <label className="input-label" style={{ marginBottom: 0 }}>Mark as Bad Debtor</label>
              </div>
            </div>

            {/* Vehicles Section - Feature 1.2 */}
            <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ color: 'var(--accent-primary)' }}>Vehicle Information</h4>
                <button type="button" className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem' }} onClick={addVehicle}>+ Add Vehicle</button>
              </div>
              
              {formData.vehicles.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No vehicles registered for this customer.</p>
              ) : (
                formData.vehicles.map((v, idx) => (
                  <div key={idx} className="glass-panel" style={{ padding: '1rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.02)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                      <div className="input-group">
                        <label className="input-label" style={{ fontSize: '0.7rem' }}>Vehicle No</label>
                        <input type="text" className="input-field" style={{ padding: '0.4rem' }} value={v.vehicleNo} onChange={e => updateVehicle(idx, 'vehicleNo', e.target.value)} placeholder="WP ABC-1234" />
                      </div>
                      <div className="input-group">
                        <label className="input-label" style={{ fontSize: '0.7rem' }}>Brand</label>
                        <input type="text" className="input-field" style={{ padding: '0.4rem' }} value={v.brand} onChange={e => updateVehicle(idx, 'brand', e.target.value)} placeholder="Toyota" />
                      </div>
                      <div className="input-group">
                        <label className="input-label" style={{ fontSize: '0.7rem' }}>Model</label>
                        <input type="text" className="input-field" style={{ padding: '0.4rem' }} value={v.model} onChange={e => updateVehicle(idx, 'model', e.target.value)} placeholder="Corolla" />
                      </div>
                      <div className="input-group">
                        <label className="input-label" style={{ fontSize: '0.7rem' }}>Year</label>
                        <input type="number" className="input-field" style={{ padding: '0.4rem' }} value={v.yearOfMake} onChange={e => updateVehicle(idx, 'yearOfMake', e.target.value)} />
                      </div>
                      <div className="input-group">
                        <label className="input-label" style={{ fontSize: '0.7rem' }}>Color</label>
                        <input type="text" className="input-field" style={{ padding: '0.4rem' }} value={v.color} onChange={e => updateVehicle(idx, 'color', e.target.value)} />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                        <button type="button" className="btn btn-secondary" style={{ width: '100%', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => removeVehicle(idx)}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Customer & Vehicles</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? (
          <p>Loading customers...</p>
        ) : customers.length === 0 ? (
          <p>No customers found.</p>
        ) : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Name</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Telephone</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Vehicles</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Credit Limit</th>
                <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0.5rem' }}>{c.name}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{c.telephoneNumbers?.[0] || 'N/A'}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    {c.vehicles?.length > 0 ? (
                      <span className="badge" style={{ background: 'rgba(59, 130, 246, 0.2)', color: 'var(--accent-primary)' }}>
                        {c.vehicles.length} Vehicle(s)
                      </span>
                    ) : '-'}
                  </td>
                  <td style={{ padding: '1rem 0.5rem' }}>Rs. {c.creditLimit}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem' }} onClick={() => handleEdit(c)}>Edit</button>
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

export default Customers;
