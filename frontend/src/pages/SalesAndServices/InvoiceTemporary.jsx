import { useEffect, useState } from 'react';
import axios from 'axios';
import API_URL from '../../config';

const defaultLine = {
  itemCode: '',
  description: '',
  quantity: 1,
  unitPrice: 0,
  discount: 0,
  discount1: 0,
  discount2: 0,
  discount2Type: 0,
  worker: '',
  worker1: '',
  worker2: '',
  workerAmt: 0,
  workerAmt1: 0,
  workerAmt2: 0,
  entryType: 0,
  groupCode: '',
  boxNo: '',
  roNo: '',
  machineNo: '',
  tankNo: '',
  incentive: 0,
  freeIssue: 0,
  grnRate: 0,
  returnQty: 0,
  couponNo: '',
  cusWaranty: 0,
  serialNo: ''
};

const InvoiceTemporary = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    cuscode: '',
    customerName: '',
    invType: 'normal',
    invTypeCode: 0,
    invMode: 0,
    date: '',
    meter: 0,
    jobdone: '',
    jobdone1: '',
    subTotal: 0,
    discountTotalBill: 0,
    setDiscount: 0,
    netTotal: 0,
    paidAmount: 0,
    paidby: 1,
    paymentMethod: 'cash',
    cashReceived: 0,
    systemref: '',
    jobsheet: 0,
    lock: 0,
    user: '',
    remark: '',
    printCopy: 0,
    masterPO: '',
    cusPO: '',
    completed: 0,
    computer: '',
    regcus: 0,
    lineItems: [{ ...defaultLine }]
  });

  const fetchInvoices = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/invoices`);
      const filtered = data.filter((inv) => inv.isTemporary);
      setInvoices(filtered);
    } catch (error) {
      console.error('Error fetching temp invoices', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const addLineItem = () => {
    setFormData({ ...formData, lineItems: [...formData.lineItems, { ...defaultLine }] });
  };

  const removeLineItem = (index) => {
    const updated = [...formData.lineItems];
    updated.splice(index, 1);
    setFormData({ ...formData, lineItems: updated });
  };

  const updateLineItem = (index, field, value) => {
    const updated = [...formData.lineItems];
    updated[index][field] = value;
    setFormData({ ...formData, lineItems: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const normalizedLines = formData.lineItems.map((line) => {
      const qty = Number(line.quantity || 0);
      const rate = Number(line.unitPrice || 0);
      const total = qty * rate;
      return {
        ...line,
        itemCode: line.itemCode,
        quantity: qty,
        unitPrice: rate,
        total,
        value: total
      };
    });

    const subTotal = normalizedLines.reduce((sum, line) => sum + Number(line.total || 0), 0);
    const discountTotalBill = Number(formData.discountTotalBill || 0);
    const setDiscount = Number(formData.setDiscount || 0);
    const netTotal = Math.max(0, subTotal - discountTotalBill - setDiscount);

    try {
      await axios.post(`${API_URL}/api/invoices`, {
        ...formData,
        subTotal,
        discountTotalBill,
        setDiscount,
        netTotal,
        paidAmount: Number(formData.paidAmount || 0),
        paidby: Number(formData.paidby || 0),
        cashReceived: Number(formData.cashReceived || 0),
        invTypeCode: Number(formData.invTypeCode || 0),
        invMode: Number(formData.invMode || 0),
        meter: Number(formData.meter || 0),
        jobsheet: Number(formData.jobsheet || 0),
        lock: Number(formData.lock || 0),
        printCopy: Number(formData.printCopy || 0),
        completed: Number(formData.completed || 0),
        regcus: Number(formData.regcus || 0),
        lineItems: normalizedLines,
        paymentMethod: formData.paymentMethod || (Number(formData.paidby) === 1 ? 'cash' : 'credit'),
        isTemporary: true,
        invoiceNumber: `TMP-${Date.now()}`
      });

      setShowForm(false);
      setFormData({
        cuscode: '',
        customerName: '',
        invType: 'normal',
        invTypeCode: 0,
        invMode: 0,
        date: '',
        meter: 0,
        jobdone: '',
        jobdone1: '',
        subTotal: 0,
        discountTotalBill: 0,
        setDiscount: 0,
        netTotal: 0,
        paidAmount: 0,
        paidby: 1,
        paymentMethod: 'cash',
        cashReceived: 0,
        systemref: '',
        jobsheet: 0,
        lock: 0,
        user: '',
        remark: '',
        printCopy: 0,
        masterPO: '',
        cusPO: '',
        completed: 0,
        computer: '',
        regcus: 0,
        lineItems: [{ ...defaultLine }]
      });
      fetchInvoices();
    } catch (error) {
      console.error(error);
      alert('Failed to save temp invoice');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Invoice Temporary</h1>
        <p>Manage temporary invoices</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Temporary Invoice'}
        </button>
      </div>

      {showForm && (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <input type="text" className="input-field" placeholder="Customer Code" value={formData.cuscode} onChange={(e) => setFormData({ ...formData, cuscode: e.target.value })} required />
              <input type="text" className="input-field" placeholder="Customer Name" value={formData.customerName} onChange={(e) => setFormData({ ...formData, customerName: e.target.value })} />
              <select className="input-field" value={formData.invType} onChange={(e) => setFormData({ ...formData, invType: e.target.value })}>
                <option value="normal">Normal</option>
                <option value="POS">POS</option>
                <option value="insurance">Insurance</option>
                <option value="other">Other</option>
              </select>
              <input type="number" className="input-field" placeholder="Invoice Type Code" value={formData.invTypeCode} onChange={(e) => setFormData({ ...formData, invTypeCode: Number(e.target.value) })} />
              <input type="number" className="input-field" placeholder="Invoice Mode" value={formData.invMode} onChange={(e) => setFormData({ ...formData, invMode: Number(e.target.value) })} />
              <input type="date" className="input-field" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
              <input type="number" className="input-field" placeholder="Meter" value={formData.meter} onChange={(e) => setFormData({ ...formData, meter: Number(e.target.value) })} />
              <input type="text" className="input-field" placeholder="Job Done" value={formData.jobdone} onChange={(e) => setFormData({ ...formData, jobdone: e.target.value })} />
              <input type="text" className="input-field" placeholder="Job Done (Alt)" value={formData.jobdone1} onChange={(e) => setFormData({ ...formData, jobdone1: e.target.value })} />
              <input type="text" className="input-field" placeholder="Master PO" value={formData.masterPO} onChange={(e) => setFormData({ ...formData, masterPO: e.target.value })} />
              <input type="text" className="input-field" placeholder="Customer PO" value={formData.cusPO} onChange={(e) => setFormData({ ...formData, cusPO: e.target.value })} />
              <input type="text" className="input-field" placeholder="System Ref" value={formData.systemref} onChange={(e) => setFormData({ ...formData, systemref: e.target.value })} />
              <input type="number" className="input-field" placeholder="Jobsheet" value={formData.jobsheet} onChange={(e) => setFormData({ ...formData, jobsheet: Number(e.target.value) })} />
              <input type="number" className="input-field" placeholder="Print Copy" value={formData.printCopy} onChange={(e) => setFormData({ ...formData, printCopy: Number(e.target.value) })} />
              <input type="number" className="input-field" placeholder="Completed" value={formData.completed} onChange={(e) => setFormData({ ...formData, completed: Number(e.target.value) })} />
              <input type="text" className="input-field" placeholder="Computer" value={formData.computer} onChange={(e) => setFormData({ ...formData, computer: e.target.value })} />
              <input type="number" className="input-field" placeholder="Registered Customer" value={formData.regcus} onChange={(e) => setFormData({ ...formData, regcus: Number(e.target.value) })} />
              <input type="text" className="input-field" placeholder="User" value={formData.user} onChange={(e) => setFormData({ ...formData, user: e.target.value })} />
              <input type="text" className="input-field" placeholder="Remark" value={formData.remark} onChange={(e) => setFormData({ ...formData, remark: e.target.value })} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <input type="number" className="input-field" placeholder="Discount (Bill)" value={formData.discountTotalBill} onChange={(e) => setFormData({ ...formData, discountTotalBill: Number(e.target.value) })} />
              <input type="number" className="input-field" placeholder="Set Discount" value={formData.setDiscount} onChange={(e) => setFormData({ ...formData, setDiscount: Number(e.target.value) })} />
              <input type="number" className="input-field" placeholder="Paid Amount" value={formData.paidAmount} onChange={(e) => setFormData({ ...formData, paidAmount: Number(e.target.value) })} />
              <input type="number" className="input-field" placeholder="Cash Received" value={formData.cashReceived} onChange={(e) => setFormData({ ...formData, cashReceived: Number(e.target.value) })} />
              <select className="input-field" value={formData.paidby} onChange={(e) => setFormData({ ...formData, paidby: Number(e.target.value), paymentMethod: Number(e.target.value) === 1 ? 'cash' : 'credit' })}>
                <option value={1}>Cash</option>
                <option value={0}>Credit</option>
              </select>
              <input type="text" className="input-field" placeholder="Payment Method" value={formData.paymentMethod} onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })} />
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h4 style={{ margin: 0 }}>Temporary Invoice Line Items</h4>
                <button type="button" className="btn btn-secondary" onClick={addLineItem}>+ Add Line</button>
              </div>
              {formData.lineItems.map((line, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '1rem', marginBottom: '0.75rem', background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '0.75rem' }}>
                    <input type="text" className="input-field" placeholder="Item Code" value={line.itemCode} onChange={(e) => updateLineItem(idx, 'itemCode', e.target.value)} required />
                    <input type="text" className="input-field" placeholder="Description" value={line.description} onChange={(e) => updateLineItem(idx, 'description', e.target.value)} />
                    <input type="number" className="input-field" placeholder="Qty" value={line.quantity} onChange={(e) => updateLineItem(idx, 'quantity', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Rate" value={line.unitPrice} onChange={(e) => updateLineItem(idx, 'unitPrice', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Discount" value={line.discount} onChange={(e) => updateLineItem(idx, 'discount', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Discount 1" value={line.discount1} onChange={(e) => updateLineItem(idx, 'discount1', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Discount 2" value={line.discount2} onChange={(e) => updateLineItem(idx, 'discount2', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Discount2 Type" value={line.discount2Type} onChange={(e) => updateLineItem(idx, 'discount2Type', Number(e.target.value))} />
                    <input type="text" className="input-field" placeholder="Worker" value={line.worker} onChange={(e) => updateLineItem(idx, 'worker', e.target.value)} />
                    <input type="text" className="input-field" placeholder="Worker 1" value={line.worker1} onChange={(e) => updateLineItem(idx, 'worker1', e.target.value)} />
                    <input type="text" className="input-field" placeholder="Worker 2" value={line.worker2} onChange={(e) => updateLineItem(idx, 'worker2', e.target.value)} />
                    <input type="number" className="input-field" placeholder="Worker Amt" value={line.workerAmt} onChange={(e) => updateLineItem(idx, 'workerAmt', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Worker Amt 1" value={line.workerAmt1} onChange={(e) => updateLineItem(idx, 'workerAmt1', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Worker Amt 2" value={line.workerAmt2} onChange={(e) => updateLineItem(idx, 'workerAmt2', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Entry Type" value={line.entryType} onChange={(e) => updateLineItem(idx, 'entryType', Number(e.target.value))} />
                    <input type="text" className="input-field" placeholder="Group Code" value={line.groupCode} onChange={(e) => updateLineItem(idx, 'groupCode', e.target.value)} />
                    <input type="text" className="input-field" placeholder="Box No" value={line.boxNo} onChange={(e) => updateLineItem(idx, 'boxNo', e.target.value)} />
                    <input type="text" className="input-field" placeholder="RO No" value={line.roNo} onChange={(e) => updateLineItem(idx, 'roNo', e.target.value)} />
                    <input type="text" className="input-field" placeholder="Machine No" value={line.machineNo} onChange={(e) => updateLineItem(idx, 'machineNo', e.target.value)} />
                    <input type="text" className="input-field" placeholder="Tank No" value={line.tankNo} onChange={(e) => updateLineItem(idx, 'tankNo', e.target.value)} />
                    <input type="number" className="input-field" placeholder="Incentive" value={line.incentive} onChange={(e) => updateLineItem(idx, 'incentive', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Free Issue" value={line.freeIssue} onChange={(e) => updateLineItem(idx, 'freeIssue', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="GRN Rate" value={line.grnRate} onChange={(e) => updateLineItem(idx, 'grnRate', Number(e.target.value))} />
                    <input type="number" className="input-field" placeholder="Return Qty" value={line.returnQty} onChange={(e) => updateLineItem(idx, 'returnQty', Number(e.target.value))} />
                    <input type="text" className="input-field" placeholder="Coupon No" value={line.couponNo} onChange={(e) => updateLineItem(idx, 'couponNo', e.target.value)} />
                    <input type="number" className="input-field" placeholder="Customer Warranty" value={line.cusWaranty} onChange={(e) => updateLineItem(idx, 'cusWaranty', Number(e.target.value))} />
                    <input type="text" className="input-field" placeholder="Serial No" value={line.serialNo} onChange={(e) => updateLineItem(idx, 'serialNo', e.target.value)} />
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <button type="button" className="btn btn-secondary" style={{ width: '100%', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => removeLineItem(idx)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Save Temporary Invoice</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {loading ? <p>Loading temporary invoices...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0' }}>Temp Invoice No</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Paid By</th>
                <th>Net Total</th>
                <th>Paid</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0' }}>{inv.invoiceNumber}</td>
                  <td>{inv.date ? new Date(inv.date).toLocaleDateString() : ''}</td>
                  <td>{inv.customerName || inv.cusname || inv.cuscode}</td>
                  <td>{Number(inv.paidby) === 1 ? 'Cash' : 'Credit'}</td>
                  <td>Rs. {Number(inv.netTotal || 0).toLocaleString()}</td>
                  <td>Rs. {Number(inv.paidAmount || 0).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default InvoiceTemporary;
