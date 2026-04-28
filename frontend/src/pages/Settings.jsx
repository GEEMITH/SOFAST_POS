import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

const Settings = () => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/api/config`);
        setConfig(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchConfig();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_URL}/api/config`, config);
      alert('System Parameters Updated (Module 16)');
    } catch (error) {
      alert('Update failed');
    }
  };

  if (loading) return <p>Loading Settings...</p>;

  return (
    <div style={{ maxWidth: '800px' }}>
      <h2 style={{ marginBottom: '2rem' }}>System Setup & Parameters (Module 16)</h2>
      
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <form onSubmit={handleUpdate}>
          <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '2rem' }}>🏢 Company Information</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="input-group">
              <label className="input-label">Business Name</label>
              <input type="text" className="input-field" value={config.companyName} onChange={e => setConfig({...config, companyName: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">VAT Number</label>
              <input type="text" className="input-field" value={config.vatNumber || ''} onChange={e => setConfig({...config, vatNumber: e.target.value})} />
            </div>
          </div>

          <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '2rem', color: 'var(--accent-primary)' }}>⚙️ Operational Parameters</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={config.allowNegativeStock} onChange={e => setConfig({...config, allowNegativeStock: e.target.checked})} />
              Allow Negative Stock
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={config.enableSerialTracking} onChange={e => setConfig({...config, enableSerialTracking: e.target.checked})} />
              Enable Serial Number Tracking
            </label>
            <div className="input-group">
              <label className="input-label">Default Labour %</label>
              <input type="number" className="input-field" value={config.defaultLabourPercent || 0} onChange={e => setConfig({...config, defaultLabourPercent: Number(e.target.value)})} />
            </div>
            <div className="input-group">
              <label className="input-label">Rounding Rules</label>
              <select className="input-field" value={config.roundingMethod || 'nearest'} onChange={e => setConfig({...config, roundingMethod: e.target.value})}>
                <option value="nearest">Nearest 1.00</option>
                <option value="up">Always Round Up</option>
                <option value="down">Always Round Down</option>
              </select>
            </div>
          </div>
          <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '2rem', color: 'var(--success)', marginTop: '2rem' }}>🖨️ Printer & Document Setup</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="input-group">
              <label className="input-label">Receipt Printer Name</label>
              <input type="text" className="input-field" value={config.receiptPrinter || ''} onChange={e => setConfig({...config, receiptPrinter: e.target.value})} placeholder="e.g. EPSON-T88" />
            </div>
            <div className="input-group">
              <label className="input-label">Report Printer Name</label>
              <input type="text" className="input-field" value={config.reportPrinter || ''} onChange={e => setConfig({...config, reportPrinter: e.target.value})} placeholder="e.g. HP-LASERJET" />
            </div>
            <div className="input-group">
              <label className="input-label">Invoice Prefix</label>
              <input type="text" className="input-field" value={config.invoicePrefix || 'INV'} onChange={e => setConfig({...config, invoicePrefix: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">GRN Prefix</label>
              <input type="text" className="input-field" value={config.grnPrefix || 'GRN'} onChange={e => setConfig({...config, grnPrefix: e.target.value})} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '2.5rem', width: '100%', padding: '1rem' }}>Save All System Parameters</button>
        </form>
      </div>
    </div>
  );
};

export default Settings;
