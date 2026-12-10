import { useMemo, useState } from 'react';
import {
  FileSpreadsheet,
  FilePlus2,
  PieChart,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Search,
  Building2
} from 'lucide-react';
import './billing.css';

// [HELPERS_START]
const SELLER_PROFILE = {
  name: 'Kaveri Tech Systems Pvt. Ltd.',
  gstin: '04AABCK4512R1Z8',
  stateCode: '04',
  stateLabel: 'Chandigarh (04)'
};

const STATE_OPTIONS = [
  { code: '04', label: 'Chandigarh (04) — Intra-State' },
  { code: '07', label: 'Delhi (07) — Inter-State' },
  { code: '27', label: 'Maharashtra (27) — Inter-State' },
  { code: '29', label: 'Karnataka (29) — Inter-State' }
];

const TAX_RATES = [0, 5, 12, 18, 28];

const GSTIN_REGEX = /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/;

function calculateInvoiceTotals({ items, discountPercent, taxRate, sellerStateCode, customerStateCode }) {
  const subtotal = items.reduce(
    (sum, row) => sum + Math.max(0, Number(row.qty) || 0) * Math.max(0, Number(row.unitPrice) || 0),
    0
  );
  const discountAmount = Math.round((subtotal * (Number(discountPercent) || 0)) / 100);
  const taxableValue = Math.max(0, subtotal - discountAmount);
  const totalTax = Math.round((taxableValue * (Number(taxRate) || 0)) / 100);
  const isIntraState = sellerStateCode === customerStateCode;
  const cgst = isIntraState ? Math.round(totalTax / 2) : 0;
  const sgst = isIntraState ? totalTax - cgst : 0;
  const igst = isIntraState ? 0 : totalTax;
  const grandTotal = taxableValue + cgst + sgst + igst;

  return {
    subtotal,
    discountAmount,
    taxableValue,
    cgst,
    sgst,
    igst,
    totalTax,
    grandTotal,
    isIntraState
  };
}

function formatInrCurrency(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

const INITIAL_INVOICES = [
  {
    id: 'INV-2026-104',
    date: '2026-12-08',
    customerName: 'Apex Retail Mart',
    customerGstin: '04AAACA8821K1Z4',
    customerState: '04',
    taxRate: 18,
    taxableValue: 45000,
    cgst: 4050,
    sgst: 4050,
    igst: 0,
    grandTotal: 53100,
    status: 'Paid'
  },
  {
    id: 'INV-2026-103',
    date: '2026-12-03',
    customerName: 'Zenith Logistics LLP',
    customerGstin: '07AAACZ9912M1Z2',
    customerState: '07',
    taxRate: 18,
    taxableValue: 60000,
    cgst: 0,
    sgst: 0,
    igst: 10800,
    grandTotal: 70800,
    status: 'Pending'
  },
  {
    id: 'INV-2026-102',
    date: '2026-11-22',
    customerName: 'Surya Medical Traders',
    customerGstin: '27AAACS4410P1Z9',
    customerState: '27',
    taxRate: 12,
    taxableValue: 28000,
    cgst: 0,
    sgst: 0,
    igst: 3360,
    grandTotal: 31360,
    status: 'Overdue'
  },
  {
    id: 'INV-2026-101',
    date: '2026-11-15',
    customerName: 'GreenLeaf Organics',
    customerGstin: '04AAACG2109F1Z1',
    customerState: '04',
    taxRate: 5,
    taxableValue: 18000,
    cgst: 450,
    sgst: 450,
    igst: 0,
    grandTotal: 18900,
    status: 'Paid'
  }
];
// [HELPERS_END]

// [SCREEN_START: invoice-list]
function InvoiceListScreen({ invoices, onCreateClick, onTogglePaid }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const kpis = useMemo(() => {
    const totalRevenue = invoices.reduce((s, inv) => s + inv.grandTotal, 0);
    const paidCount = invoices.filter((i) => i.status === 'Paid').length;
    const pendingCount = invoices.filter((i) => i.status === 'Pending').length;
    const overdueCount = invoices.filter((i) => i.status === 'Overdue').length;
    return { totalRevenue, paidCount, pendingCount, overdueCount };
  }, [invoices]);

  const filteredInvoices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return invoices.filter((inv) => {
      const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        inv.id.toLowerCase().includes(q) ||
        inv.customerName.toLowerCase().includes(q) ||
        inv.customerGstin.toLowerCase().includes(q)
      );
    });
  }, [invoices, search, statusFilter]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Billing Ledger &amp; Invoices</h1>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
            Track GST invoices, collections, and overdue balances across Indian states.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateClick}
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--on-accent)',
            border: 'none',
            borderRadius: '9px',
            padding: '9px 14px',
            fontSize: '12.5px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <FilePlus2 size={15} /> Create Invoice
        </button>
      </div>

      {/* KPI Strip */}
      <div className="billing-kpi-grid">
        {[
          { label: 'Total Revenue', val: formatInrCurrency(kpis.totalRevenue), tone: 'var(--primary-text)' },
          { label: 'Paid Invoices', val: kpis.paidCount, tone: 'var(--paid-text)' },
          { label: 'Pending Invoices', val: kpis.pendingCount, tone: 'var(--pending-text)' },
          { label: 'Overdue Invoices', val: kpis.overdueCount, tone: 'var(--overdue-text)' }
        ].map((kpi) => (
          <div key={kpi.label} className="billing-card">
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {kpi.label}
            </div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: kpi.tone, marginTop: '4px' }}>
              {kpi.val}
            </div>
          </div>
        ))}
      </div>

      {/* Search & Status Filters */}
      <div className="billing-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="search"
              aria-label="Search invoices"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search invoice #, customer, or GSTIN..."
              className="billing-input"
              style={{ paddingLeft: '30px' }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {['All', 'Paid', 'Pending', 'Overdue'].map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  style={{
                    padding: '6px 11px',
                    borderRadius: '8px',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: '1px solid var(--border-color)',
                    backgroundColor: active ? 'var(--primary)' : 'var(--surface)',
                    color: active ? 'var(--on-primary)' : 'var(--text-secondary)'
                  }}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Invoice Table */}
        <div className="billing-table-wrap">
          <table className="billing-table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Customer &amp; GSTIN</th>
                <th>Date</th>
                <th>Tax Type</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '20px' }}>
                    No invoices matched your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((inv) => {
                  const statusStyle =
                    inv.status === 'Paid'
                      ? { bg: 'var(--paid-bg)', color: 'var(--paid-text)' }
                      : inv.status === 'Pending'
                        ? { bg: 'var(--pending-bg)', color: 'var(--pending-text)' }
                        : { bg: 'var(--overdue-bg)', color: 'var(--overdue-text)' };

                  return (
                    <tr key={inv.id}>
                      <td style={{ fontFamily: 'monospace', fontWeight: 700 }}>{inv.id}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{inv.customerName}</div>
                        <div style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--text-secondary)' }}>
                          {inv.customerGstin}
                        </div>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>{inv.date}</td>
                      <td style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                        {inv.igst > 0 ? `IGST (${inv.taxRate}%)` : `CGST+SGST (${inv.taxRate}%)`}
                      </td>
                      <td style={{ fontWeight: 700 }}>{formatInrCurrency(inv.grandTotal)}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => onTogglePaid(inv.id)}
                          title="Click to toggle Paid / Pending status"
                          style={{
                            padding: '3px 9px',
                            borderRadius: '999px',
                            fontSize: '11px',
                            fontWeight: 700,
                            border: 'none',
                            cursor: 'pointer',
                            backgroundColor: statusStyle.bg,
                            color: statusStyle.color
                          }}
                        >
                          {inv.status}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
// [SCREEN_END: invoice-list]

// [SCREEN_START: create-invoice]
function CreateInvoiceScreen({ nextInvoiceNumber, onSaveInvoice }) {
  const [customerName, setCustomerName] = useState('Shivalik Distributors');
  const [customerGstin, setCustomerGstin] = useState('04AAACS7182N1Z5');
  const [customerState, setCustomerState] = useState('04');
  const [invoiceNumber, setInvoiceNumber] = useState(nextInvoiceNumber);
  const [invoiceDate, setInvoiceDate] = useState('2026-12-10');
  const [discountPercent, setDiscountPercent] = useState(5);
  const [taxRate, setTaxRate] = useState(18);
  const [rows, setRows] = useState([
    { id: 1, desc: 'Annual Cloud Billing License', qty: 2, unitPrice: 12000 },
    { id: 2, desc: 'GST Compliance Setup Fee', qty: 1, unitPrice: 4500 }
  ]);
  const [errors, setErrors] = useState({});
  const [savedNotice, setSavedNotice] = useState('');

  const totals = useMemo(
    () =>
      calculateInvoiceTotals({
        items: rows,
        discountPercent,
        taxRate,
        sellerStateCode: SELLER_PROFILE.stateCode,
        customerStateCode: customerState
      }),
    [rows, discountPercent, taxRate, customerState]
  );

  const handleRowChange = (rowId, field, value) => {
    setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, [field]: value } : r)));
  };

  const handleAddRow = () => {
    setRows((prev) => [
      ...prev,
      { id: prev.length ? Math.max(...prev.map((r) => r.id)) + 1 : 1, desc: '', qty: 1, unitPrice: 1000 }
    ]);
  };

  const handleRemoveRow = (rowId) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((r) => r.id !== rowId));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'Customer / business name is required.';
    }
    const cleanGstin = customerGstin.trim().toUpperCase();
    if (!GSTIN_REGEX.test(cleanGstin)) {
      nextErrors.customerGstin = 'Enter a valid 15-character GSTIN (e.g. 04AAACS7182N1Z5).';
    }
    if (!invoiceNumber.trim()) {
      nextErrors.invoiceNumber = 'Invoice number is required.';
    }
    if (rows.some((r) => !r.desc.trim() || Number(r.qty) <= 0 || Number(r.unitPrice) < 0)) {
      nextErrors.rows = 'All line items require a description, quantity > 0, and non-negative price.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSaveInvoice({
      id: invoiceNumber.trim(),
      date: invoiceDate,
      customerName: customerName.trim(),
      customerGstin: cleanGstin,
      customerState,
      taxRate,
      taxableValue: totals.taxableValue,
      cgst: totals.cgst,
      sgst: totals.sgst,
      igst: totals.igst,
      grandTotal: totals.grandTotal,
      status: 'Pending'
    });
    setSavedNotice(`Saved ${invoiceNumber.trim()} (${formatInrCurrency(totals.grandTotal)}) to invoice ledger.`);
  };

  return (
    <form onSubmit={handleSave} noValidate className="billing-form-grid">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Business Header */}
        <div className="billing-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--primary-text)', textTransform: 'uppercase' }}>
              Supplier Details
            </div>
            <div style={{ fontWeight: 700, fontSize: '14px' }}>{SELLER_PROFILE.name}</div>
            <div style={{ fontSize: '11.5px', fontFamily: 'monospace', color: 'var(--text-secondary)' }}>
              GSTIN: {SELLER_PROFILE.gstin} · {SELLER_PROFILE.stateLabel}
            </div>
          </div>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '999px',
              backgroundColor: totals.isIntraState ? 'var(--primary-soft)' : 'var(--accent-soft)',
              color: totals.isIntraState ? 'var(--primary-text)' : 'var(--accent-text)'
            }}
          >
            {totals.isIntraState ? 'Intra-State (CGST + SGST)' : 'Inter-State (IGST)'}
          </span>
        </div>

        {/* Customer & Metadata */}
        <div className="billing-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h1 style={{ fontSize: '15px', fontWeight: 700, margin: 0 }}>Customer &amp; Invoice Metadata</h1>

          <div className="billing-2col">
            <div>
              <label htmlFor="bill-cust-name" style={{ fontSize: '11.5px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                Customer Name *
              </label>
              <input
                id="bill-cust-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="billing-input"
              />
              {errors.customerName && (
                <span role="alert" style={{ fontSize: '11px', color: 'var(--overdue-text)' }}>
                  {errors.customerName}
                </span>
              )}
            </div>

            <div>
              <label htmlFor="bill-cust-gstin" style={{ fontSize: '11.5px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                Customer GSTIN *
              </label>
              <input
                id="bill-cust-gstin"
                type="text"
                value={customerGstin}
                onChange={(e) => setCustomerGstin(e.target.value.toUpperCase())}
                className="billing-input"
                style={{ fontFamily: 'monospace' }}
              />
              {errors.customerGstin && (
                <span role="alert" style={{ fontSize: '11px', color: 'var(--overdue-text)' }}>
                  {errors.customerGstin}
                </span>
              )}
            </div>
          </div>

          <div className="billing-2col">
            <div>
              <label htmlFor="bill-inv-no" style={{ fontSize: '11.5px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                Invoice Number *
              </label>
              <input
                id="bill-inv-no"
                type="text"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                className="billing-input"
                style={{ fontFamily: 'monospace' }}
              />
              {errors.invoiceNumber && (
                <span role="alert" style={{ fontSize: '11px', color: 'var(--overdue-text)' }}>
                  {errors.invoiceNumber}
                </span>
              )}
            </div>

            <div>
              <label htmlFor="bill-inv-date" style={{ fontSize: '11.5px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                Invoice Date
              </label>
              <input
                id="bill-inv-date"
                type="date"
                value={invoiceDate}
                onChange={(e) => setInvoiceDate(e.target.value)}
                className="billing-input"
              />
            </div>
          </div>

          <div className="billing-2col">
            <div>
              <label htmlFor="bill-place-supply" style={{ fontSize: '11.5px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                Place of Supply
              </label>
              <select
                id="bill-place-supply"
                value={customerState}
                onChange={(e) => setCustomerState(e.target.value)}
                className="billing-input"
              >
                {STATE_OPTIONS.map((st) => (
                  <option key={st.code} value={st.code}>{st.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="bill-tax-slab" style={{ fontSize: '11.5px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                GST Slab (%)
              </label>
              <select
                id="bill-tax-slab"
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
                className="billing-input"
              >
                {TAX_RATES.map((rate) => (
                  <option key={rate} value={rate}>{rate}% GST</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Line Items */}
        <div className="billing-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '14px', fontWeight: 700, margin: 0 }}>Products &amp; Services</h2>
            <button
              type="button"
              onClick={handleAddRow}
              style={{
                backgroundColor: 'var(--primary-soft)',
                color: 'var(--primary-text)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '5px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <Plus size={13} /> Add Item
            </button>
          </div>

          {errors.rows && (
            <div role="alert" style={{ fontSize: '11.5px', color: 'var(--overdue-text)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <AlertCircle size={13} /> {errors.rows}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {rows.map((row, idx) => (
              <div
                key={row.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.6fr 70px 100px 34px',
                  gap: '6px',
                  alignItems: 'center'
                }}
              >
                <input
                  type="text"
                  aria-label={`Item ${idx + 1} description`}
                  value={row.desc}
                  onChange={(e) => handleRowChange(row.id, 'desc', e.target.value)}
                  placeholder="Service or product"
                  className="billing-input"
                />
                <input
                  type="number"
                  min={1}
                  aria-label={`Item ${idx + 1} quantity`}
                  value={row.qty}
                  onChange={(e) => handleRowChange(row.id, 'qty', Number(e.target.value))}
                  className="billing-input"
                />
                <input
                  type="number"
                  min={0}
                  aria-label={`Item ${idx + 1} unit price`}
                  value={row.unitPrice}
                  onChange={(e) => handleRowChange(row.id, 'unitPrice', Number(e.target.value))}
                  className="billing-input"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveRow(row.id)}
                  disabled={rows.length <= 1}
                  aria-label={`Remove item ${idx + 1}`}
                  style={{
                    height: '34px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--text-secondary)',
                    cursor: rows.length <= 1 ? 'not-allowed' : 'pointer',
                    opacity: rows.length <= 1 ? 0.4 : 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tax Calculation Summary Panel */}
      <aside className="billing-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: 700, margin: 0 }}>Tax &amp; Total Breakdown</h2>

        <div>
          <label htmlFor="bill-discount" style={{ fontSize: '11.5px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
            Invoice Discount (%)
          </label>
          <input
            id="bill-discount"
            type="number"
            min={0}
            max={50}
            value={discountPercent}
            onChange={(e) => setDiscountPercent(Math.min(50, Math.max(0, Number(e.target.value) || 0)))}
            className="billing-input"
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px', borderTop: '1px solid var(--border-color)', paddingTop: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Subtotal</span>
            <span>{formatInrCurrency(totals.subtotal)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--primary-text)' }}>
            <span>Discount ({discountPercent}%)</span>
            <span>&minus;{formatInrCurrency(totals.discountAmount)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
            <span>Taxable Value</span>
            <span>{formatInrCurrency(totals.taxableValue)}</span>
          </div>
          {totals.isIntraState ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>CGST ({taxRate / 2}%)</span>
                <span>{formatInrCurrency(totals.cgst)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>SGST ({taxRate / 2}%)</span>
                <span>{formatInrCurrency(totals.sgst)}</span>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>IGST ({taxRate}%)</span>
              <span>{formatInrCurrency(totals.igst)}</span>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '17px', fontWeight: 800, borderTop: '1px dashed var(--border-color)', paddingTop: '8px', marginTop: '4px' }}>
            <span>Grand Total</span>
            <span style={{ color: 'var(--accent-text)' }}>{formatInrCurrency(totals.grandTotal)}</span>
          </div>
        </div>

        {savedNotice && (
          <div
            role="status"
            style={{
              backgroundColor: 'var(--paid-bg)',
              color: 'var(--paid-text)',
              padding: '8px 10px',
              borderRadius: '8px',
              fontSize: '11.5px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <CheckCircle2 size={14} /> {savedNotice}
          </div>
        )}

        <button
          type="submit"
          style={{
            backgroundColor: 'var(--primary)',
            color: 'var(--on-primary)',
            border: 'none',
            borderRadius: '9px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          Save Invoice to Ledger
        </button>

        <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
          Demo GST rules (CGST+SGST for Chandigarh 04; IGST for other states). Not a replacement for certified tax compliance software.
        </p>
      </aside>
    </form>
  );
}
// [SCREEN_END: create-invoice]

// [SCREEN_START: gst-summary]
function GstSummaryScreen({ invoices }) {
  const [monthFilter, setMonthFilter] = useState('all');

  const filtered = useMemo(() => {
    if (monthFilter === 'all') return invoices;
    return invoices.filter((inv) => inv.date.startsWith(monthFilter));
  }, [invoices, monthFilter]);

  const summary = useMemo(() => {
    return filtered.reduce(
      (acc, inv) => {
        acc.taxable += inv.taxableValue;
        acc.cgst += inv.cgst;
        acc.sgst += inv.sgst;
        acc.igst += inv.igst;
        return acc;
      },
      { taxable: 0, cgst: 0, sgst: 0, igst: 0 }
    );
  }, [filtered]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>GST Summary Report</h1>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
            Consolidated taxable sales and CGST / SGST / IGST liability overview.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          {[
            { id: 'all', label: 'All Periods' },
            { id: '2026-12', label: 'Dec 2026' },
            { id: '2026-11', label: 'Nov 2026' }
          ].map((opt) => {
            const active = monthFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMonthFilter(opt.id)}
                style={{
                  padding: '6px 11px',
                  borderRadius: '8px',
                  fontSize: '11.5px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: active ? 'var(--primary)' : 'var(--surface)',
                  color: active ? 'var(--on-primary)' : 'var(--text-secondary)'
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="billing-kpi-grid">
        {[
          { label: 'Taxable Sales', val: formatInrCurrency(summary.taxable) },
          { label: 'CGST Collected', val: formatInrCurrency(summary.cgst) },
          { label: 'SGST Collected', val: formatInrCurrency(summary.sgst) },
          { label: 'IGST Collected', val: formatInrCurrency(summary.igst) }
        ].map((card) => (
          <div key={card.label} className="billing-card">
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {card.label}
            </div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--primary-text)', marginTop: '4px' }}>
              {card.val}
            </div>
          </div>
        ))}
      </div>

      <div className="billing-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 700, margin: 0 }}>
            Invoice-Level Tax Breakdown ({filtered.length} invoices)
          </h2>
        </div>

        <div className="billing-table-wrap">
          <table className="billing-table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Taxable Value</th>
                <th>CGST</th>
                <th>SGST</th>
                <th>IGST</th>
                <th>Total Tax</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => (
                <tr key={inv.id}>
                  <td style={{ fontFamily: 'monospace', fontWeight: 700 }}>{inv.id}</td>
                  <td>{formatInrCurrency(inv.taxableValue)}</td>
                  <td>{formatInrCurrency(inv.cgst)}</td>
                  <td>{formatInrCurrency(inv.sgst)}</td>
                  <td>{formatInrCurrency(inv.igst)}</td>
                  <td style={{ fontWeight: 700, color: 'var(--accent-text)' }}>
                    {formatInrCurrency(inv.cgst + inv.sgst + inv.igst)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
// [SCREEN_END: gst-summary]

export default function Billing({
  activeScreen = 'invoice-list',
  onScreenChange,
  previewTheme = 'light',
  device = 'desktop'
}) {
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);

  const nextInvoiceNumber = `INV-2026-${101 + invoices.length}`;

  const handleTogglePaid = (id) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === id
          ? { ...inv, status: inv.status === 'Paid' ? 'Pending' : 'Paid' }
          : inv
      )
    );
  };

  const handleSaveInvoice = (newInvoice) => {
    setInvoices((prev) => [newInvoice, ...prev.filter((i) => i.id !== newInvoice.id)]);
  };

  return (
    <div className="billing-preview" data-theme={previewTheme} data-device={device}>
      <div className="billing-shell">
        {/* Financial SaaS Left Sidebar */}
        <aside className="billing-sidebar">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Building2 size={20} />
              <div>
                <div style={{ fontWeight: 800, fontSize: '13.5px', lineHeight: 1.2 }}>
                  KhataBooks GST
                </div>
                <div style={{ fontSize: '10.5px', opacity: 0.8 }}>Billing &amp; Tax Suite</div>
              </div>
            </div>

            <nav aria-label="Billing navigation" className="billing-nav-list">
              {[
                { id: 'invoice-list', label: 'Invoice List', icon: FileSpreadsheet },
                { id: 'create-invoice', label: 'Create Invoice', icon: FilePlus2 },
                { id: 'gst-summary', label: 'GST Summary', icon: PieChart }
              ].map((nav) => {
                const Icon = nav.icon;
                const active = activeScreen === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => onScreenChange?.(nav.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: 'none',
                      textAlign: 'left',
                      backgroundColor: active ? 'rgba(255,255,255,0.18)' : 'transparent',
                      color: '#FFFFFF'
                    }}
                  >
                    <Icon size={15} />
                    <span>{nav.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div style={{ fontSize: '10.5px', opacity: 0.8, borderTop: '1px solid rgba(255,255,255,0.16)', paddingTop: '10px' }}>
            FY 2026–27 · INR (₹)
          </div>
        </aside>

        {/* Main Billing Content */}
        <div style={{ padding: device === 'mobile' ? '12px' : '18px', backgroundColor: 'var(--surface)' }}>
          {activeScreen === 'invoice-list' && (
            <InvoiceListScreen
              invoices={invoices}
              onCreateClick={() => onScreenChange?.('create-invoice')}
              onTogglePaid={handleTogglePaid}
            />
          )}
          {activeScreen === 'create-invoice' && (
            <CreateInvoiceScreen
              nextInvoiceNumber={nextInvoiceNumber}
              onSaveInvoice={handleSaveInvoice}
            />
          )}
          {activeScreen === 'gst-summary' && <GstSummaryScreen invoices={invoices} />}
        </div>
      </div>
    </div>
  );
}
