import { useMemo, useState } from 'react';
import { Pill, AlertTriangle, PackagePlus, Search, ShoppingCart, CheckCircle2 } from 'lucide-react';
import './pharmacy-inventory.css';

// [HELPERS_START]
const INITIAL_BATCHES = [
  { id: 'BCH-4091', name: 'Amoxycillin 500mg Strip', schedule: 'Rx', stock: 42, mrp: 118, daysToExpiry: 190 },
  { id: 'BCH-4104', name: 'Paracetamol 650mg Tab', schedule: 'OTC', stock: 12, mrp: 35, daysToExpiry: 260 },
  { id: 'BCH-3980', name: 'Atorvastatin 10mg Pack', schedule: 'Rx', stock: 28, mrp: 145, daysToExpiry: 14 },
  { id: 'BCH-4012', name: 'ORS Electrolyte Sachet', schedule: 'OTC', stock: 8, mrp: 24, daysToExpiry: 28 },
  { id: 'BCH-4210', name: 'Metformin SR 500mg', schedule: 'Rx', stock: 64, mrp: 92, daysToExpiry: 320 }
];

function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
// [HELPERS_END]

// [SCREEN_START: stock]
function BatchStockScreen({ batches, onRestock }) {
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState('All');

  const kpis = useMemo(
    () => ({
      totalSkus: batches.length,
      lowStock: batches.filter((b) => b.stock <= 15).length,
      expiringSoon: batches.filter((b) => b.daysToExpiry <= 30).length
    }),
    [batches]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return batches.filter((b) => {
      if (filterMode === 'Low Stock' && b.stock > 15) return false;
      if (filterMode === 'Rx Only' && b.schedule !== 'Rx') return false;
      if (!q) return true;
      return b.name.toLowerCase().includes(q) || b.id.toLowerCase().includes(q);
    });
  }, [batches, query, filterMode]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div className="pharmacy-kpi-grid">
        <div className="pharmacy-card">
          <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>Active Batches</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--primary-text)' }}>{kpis.totalSkus}</div>
        </div>
        <div className="pharmacy-card">
          <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>Low Stock (&le;15)</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--accent-text)' }}>{kpis.lowStock}</div>
        </div>
        <div className="pharmacy-card">
          <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>Expiring &le;30 Days</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--alert-text)' }}>{kpis.expiringSoon}</div>
        </div>
      </div>

      <div className="pharmacy-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 200px' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="search"
              aria-label="Search medicine or batch"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search batch code or medicine name..."
              className="pharmacy-input"
              style={{ paddingLeft: '30px' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['All', 'Low Stock', 'Rx Only'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilterMode(mode)}
                style={{
                  padding: '6px 10px',
                  borderRadius: '8px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: filterMode === mode ? 'var(--primary)' : 'var(--surface-subtle)',
                  color: filterMode === mode ? '#FFFFFF' : 'var(--text-primary)'
                }}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="pharmacy-table-wrap">
          <table className="pharmacy-table">
            <thead>
              <tr>
                <th>Batch</th>
                <th>Medicine</th>
                <th>Schedule</th>
                <th>MRP</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((b) => (
                <tr key={b.id}>
                  <td style={{ fontFamily: 'monospace', fontWeight: 700 }}>{b.id}</td>
                  <td style={{ fontWeight: 600 }}>{b.name}</td>
                  <td>
                    <span style={{ fontSize: '10.5px', fontWeight: 700, padding: '2px 7px', borderRadius: '999px', backgroundColor: b.schedule === 'Rx' ? 'var(--accent-soft)' : 'var(--primary-soft)', color: b.schedule === 'Rx' ? 'var(--accent-text)' : 'var(--primary-text)' }}>
                      {b.schedule}
                    </span>
                  </td>
                  <td>{formatInr(b.mrp)}</td>
                  <td style={{ fontWeight: 700, color: b.stock <= 15 ? 'var(--alert-text)' : 'var(--primary-text)' }}>
                    {b.stock} strips
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => onRestock(b.id)}
                      style={{
                        backgroundColor: 'var(--primary-soft)',
                        color: 'var(--primary-text)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '7px',
                        padding: '4px 9px',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <PackagePlus size={12} /> +20
                    </button>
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
// [SCREEN_END: stock]

// [SCREEN_START: expiry]
function ExpiryAlertsScreen({ batches, onQuarantine }) {
  const sorted = useMemo(
    () => [...batches].sort((a, b) => a.daysToExpiry - b.daysToExpiry),
    [batches]
  );

  return (
    <div className="pharmacy-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div>
        <h1 style={{ fontSize: '16px', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <AlertTriangle size={16} style={{ color: 'var(--accent-text)' }} /> Batch Expiry Watchlist
        </h1>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
          Quarantine near-expiry stock before counter dispensing.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {sorted.map((b) => {
          const urgent = b.daysToExpiry <= 30;
          return (
            <div
              key={b.id}
              style={{
                backgroundColor: 'var(--surface-subtle)',
                borderRadius: '10px',
                padding: '10px 12px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '13px' }}>
                  <span style={{ fontFamily: 'monospace' }}>{b.id}</span> · {b.name}
                </div>
                <div style={{ fontSize: '11.5px', color: urgent ? 'var(--alert-text)' : 'var(--text-secondary)', fontWeight: urgent ? 700 : 400 }}>
                  Expires in {b.daysToExpiry} days · {b.stock} strips remaining
                </div>
              </div>

              {urgent && (
                <button
                  type="button"
                  onClick={() => onQuarantine(b.id)}
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '6px 11px',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Quarantine Batch
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
// [SCREEN_END: expiry]

// [SCREEN_START: dispense]
function CounterSaleScreen({ batches, onDispenseSale }) {
  const [cart, setCart] = useState([{ id: 'BCH-4104', name: 'Paracetamol 650mg Tab', mrp: 35, qty: 2, schedule: 'OTC' }]);
  const [patientName, setPatientName] = useState('Rakesh Kumar');
  const [receipt, setReceipt] = useState('');

  const total = cart.reduce((s, item) => s + item.mrp * item.qty, 0);
  const needsRx = cart.some((c) => c.schedule === 'Rx');

  const handleAdd = (batch) => {
    if (batch.stock <= 0) return;
    setReceipt('');
    setCart((prev) => {
      const existing = prev.find((c) => c.id === batch.id);
      if (existing) {
        if (existing.qty >= batch.stock) return prev;
        return prev.map((c) => (c.id === batch.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { id: batch.id, name: batch.name, mrp: batch.mrp, qty: 1, schedule: batch.schedule }];
    });
  };

  const handleCompleteSale = () => {
    if (cart.length === 0 || (needsRx && !patientName.trim())) return;
    onDispenseSale(cart);
    setReceipt(`Dispensed ${cart.reduce((s, c) => s + c.qty, 0)} strips (${formatInr(total)}) & deducted batch stock.`);
    setCart([]);
  };

  return (
    <div className="pharmacy-dispense-layout">
      <section className="pharmacy-card" style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
        <h1 style={{ fontSize: '15px', fontWeight: 800, margin: 0 }}>Quick-Dispense Stock</h1>
        {batches.map((b) => (
          <div
            key={b.id}
            style={{
              backgroundColor: 'var(--surface-subtle)',
              borderRadius: '9px',
              padding: '9px 11px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px'
            }}
          >
            <div>
              <div style={{ fontWeight: 700 }}>{b.name} ({b.schedule})</div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                {b.id} · {formatInr(b.mrp)} · {b.stock} left
              </div>
            </div>
            <button
              type="button"
              disabled={b.stock <= 0}
              onClick={() => handleAdd(b)}
              style={{
                backgroundColor: 'var(--primary)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '7px',
                padding: '6px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: b.stock <= 0 ? 'not-allowed' : 'pointer',
                opacity: b.stock <= 0 ? 0.5 : 1
              }}
            >
              + Add
            </button>
          </div>
        ))}
      </section>

      <aside className="pharmacy-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ShoppingCart size={15} /> Counter Bill
        </h2>

        <div>
          <label htmlFor="pharm-patient" style={{ fontSize: '11.5px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
            Patient Name {needsRx ? '(Required for Rx)' : '(Optional)'}
          </label>
          <input
            id="pharm-patient"
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="pharmacy-input"
          />
        </div>

        {cart.length === 0 ? (
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Select strips from the left list to build counter bill.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px' }}>
            {cart.map((c) => (
              <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{c.name} &times; {c.qty}</span>
                <strong>{formatInr(c.mrp * c.qty)}</strong>
              </div>
            ))}
            <div style={{ borderTop: '1px dashed var(--border-color)', paddingTop: '6px', display: 'flex', justifyContent: 'space-between', fontSize: '15px', fontWeight: 800 }}>
              <span>Total MRP</span>
              <span style={{ color: 'var(--primary-text)' }}>{formatInr(total)}</span>
            </div>
          </div>
        )}

        {receipt && (
          <div role="status" style={{ backgroundColor: 'var(--primary-soft)', color: 'var(--primary-text)', padding: '8px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle2 size={14} /> {receipt}
          </div>
        )}

        <button
          type="button"
          disabled={cart.length === 0 || (needsRx && !patientName.trim())}
          onClick={handleCompleteSale}
          style={{
            backgroundColor: 'var(--primary)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '9px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: cart.length === 0 ? 'not-allowed' : 'pointer',
            opacity: cart.length === 0 ? 0.5 : 1
          }}
        >
          Dispense &amp; Deduct Stock ({formatInr(total)})
        </button>
      </aside>
    </div>
  );
}
// [SCREEN_END: dispense]

export default function PharmacyInventory({
  activeScreen = 'stock',
  onScreenChange,
  previewTheme = 'light',
  device = 'desktop'
}) {
  const [batches, setBatches] = useState(INITIAL_BATCHES);

  const handleRestock = (id) => {
    setBatches((prev) => prev.map((b) => (b.id === id ? { ...b, stock: b.stock + 20 } : b)));
  };

  const handleQuarantine = (id) => {
    setBatches((prev) => prev.filter((b) => b.id !== id));
  };

  const handleDispenseSale = (cartItems) => {
    setBatches((prev) =>
      prev.map((b) => {
        const sold = cartItems.find((c) => c.id === b.id);
        return sold ? { ...b, stock: Math.max(0, b.stock - sold.qty) } : b;
      })
    );
  };

  return (
    <div className="pharmacy-preview" data-theme={previewTheme} data-device={device}>
      <header className="pharmacy-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '8px', backgroundColor: 'var(--primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Pill size={16} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '13.5px' }}>MedVault Dispensary</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Batch Inventory &amp; Counter POS</div>
          </div>
        </div>

        <nav aria-label="Pharmacy navigation" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {[
            { id: 'stock', label: 'Batch Stock' },
            { id: 'expiry', label: 'Expiry Alerts' },
            { id: 'dispense', label: 'Counter Sale' }
          ].map((tab) => {
            const active = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onScreenChange?.(tab.id)}
                style={{
                  padding: '6px 11px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: active ? 'var(--primary)' : 'var(--surface-subtle)',
                  color: active ? '#FFFFFF' : 'var(--text-primary)'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      <div style={{ padding: device === 'mobile' ? '12px' : '16px' }}>
        {activeScreen === 'stock' && (
          <BatchStockScreen batches={batches} onRestock={handleRestock} />
        )}
        {activeScreen === 'expiry' && (
          <ExpiryAlertsScreen batches={batches} onQuarantine={handleQuarantine} />
        )}
        {activeScreen === 'dispense' && (
          <CounterSaleScreen batches={batches} onDispenseSale={handleDispenseSale} />
        )}
      </div>
    </div>
  );
}
