import { useMemo, useState } from 'react';
import {
  UtensilsCrossed,
  Users,
  Plus,
  Minus,
  Trash2,
  ChefHat,
  CreditCard,
  Banknote,
  Smartphone,
  CheckCircle2,
  Percent
} from 'lucide-react';
import './restaurant-pos.css';

// [HELPERS_START]
const INITIAL_TABLES = [
  { id: 'T1', label: 'Table 01', seats: 4, status: 'occupied', kitchenSent: true },
  { id: 'T2', label: 'Table 02', seats: 2, status: 'available', kitchenSent: false },
  { id: 'T3', label: 'Table 03', seats: 6, status: 'occupied', kitchenSent: true },
  { id: 'T4', label: 'Table 04', seats: 4, status: 'reserved', kitchenSent: false },
  { id: 'T5', label: 'Table 05', seats: 2, status: 'available', kitchenSent: false },
  { id: 'T6', label: 'Table 06', seats: 4, status: 'occupied', kitchenSent: false },
  { id: 'T7', label: 'Table 07', seats: 8, status: 'reserved', kitchenSent: false },
  { id: 'T8', label: 'Table 08', seats: 4, status: 'available', kitchenSent: false }
];

const MENU_CATEGORIES = ['All', 'Starters', 'Mains', 'Breads', 'Beverages'];

const MENU_ITEMS = [
  { id: 'm1', name: 'Paneer Tikka Platter', category: 'Starters', price: 295, veg: true },
  { id: 'm2', name: 'Crispy Corn Pepper', category: 'Starters', price: 225, veg: true },
  { id: 'm3', name: 'Dal Tadka Handi', category: 'Mains', price: 260, veg: true },
  { id: 'm4', name: 'Kadai Paneer Bowl', category: 'Mains', price: 320, veg: true },
  { id: 'm5', name: 'Butter Garlic Naan', category: 'Breads', price: 75, veg: true },
  { id: 'm6', name: 'Tandoori Roti (2 pcs)', category: 'Breads', price: 60, veg: true },
  { id: 'm7', name: 'Fresh Masala Chaas', category: 'Beverages', price: 95, veg: true },
  { id: 'm8', name: 'Cold Brew Iced Tea', category: 'Beverages', price: 135, veg: true }
];

const INITIAL_ORDERS = {
  T1: [
    { itemId: 'm1', name: 'Paneer Tikka Platter', price: 295, qty: 1 },
    { itemId: 'm5', name: 'Butter Garlic Naan', price: 75, qty: 3 }
  ],
  T3: [
    { itemId: 'm3', name: 'Dal Tadka Handi', price: 260, qty: 2 },
    { itemId: 'm4', name: 'Kadai Paneer Bowl', price: 320, qty: 1 },
    { itemId: 'm7', name: 'Fresh Masala Chaas', price: 95, qty: 4 }
  ],
  T6: [
    { itemId: 'm2', name: 'Crispy Corn Pepper', price: 225, qty: 1 },
    { itemId: 'm8', name: 'Cold Brew Iced Tea', price: 135, qty: 2 }
  ]
};

function computeOrderTotals(cartItems, discountPercent) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = Math.round(taxableAmount * 0.05); // 5% Restaurant GST (2.5% CGST + 2.5% SGST)
  const grandTotal = taxableAmount + taxAmount;
  return { subtotal, discountAmount, taxableAmount, taxAmount, grandTotal };
}

function formatRupees(value) {
  return `₹${value.toLocaleString('en-IN')}`;
}
// [HELPERS_END]

// [SCREEN_START: tables]
function TablesScreen({ tables, ordersByTable, activeTableId, onSelectTable }) {
  const stats = useMemo(() => {
    return {
      total: tables.length,
      available: tables.filter((t) => t.status === 'available').length,
      occupied: tables.filter((t) => t.status === 'occupied').length,
      reserved: tables.filter((t) => t.status === 'reserved').length
    };
  }, [tables]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="pos-kpi-row">
        {[
          { label: 'Total Tables', value: stats.total, tone: 'var(--text-primary)' },
          { label: 'Available', value: stats.available, tone: 'var(--accent-text)' },
          { label: 'Occupied', value: stats.occupied, tone: 'var(--primary-text)' },
          { label: 'Reserved', value: stats.reserved, tone: 'var(--reserved-text)' }
        ].map((kpi) => (
          <div key={kpi.label} className="pos-card">
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {kpi.label}
            </div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: kpi.tone, marginTop: '2px' }}>
              {kpi.value}
            </div>
          </div>
        ))}
      </div>

      <div className="pos-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h1 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>Dining Floor Overview</h1>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
              Tap any table to open or edit its live kitchen order.
            </p>
          </div>
        </div>

        <div className="pos-table-grid">
          {tables.map((table) => {
            const cart = ordersByTable[table.id] || [];
            const totals = computeOrderTotals(cart, 0);
            const isSelected = activeTableId === table.id;

            const statusBadge =
              table.status === 'available'
                ? { bg: 'var(--accent-soft)', color: 'var(--accent-text)', text: 'Available' }
                : table.status === 'occupied'
                  ? { bg: 'var(--primary-soft)', color: 'var(--primary-text)', text: 'Occupied' }
                  : { bg: 'var(--reserved-bg)', color: 'var(--reserved-text)', text: 'Reserved' };

            return (
              <button
                key={table.id}
                type="button"
                onClick={() => onSelectTable(table.id)}
                style={{
                  backgroundColor: 'var(--surface-subtle)',
                  border: isSelected
                    ? '2px solid var(--primary)'
                    : '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '12px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  minHeight: '112px',
                  justifyContent: 'space-between',
                  color: 'var(--text-primary)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontWeight: 800, fontSize: '15px' }}>{table.id}</span>
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '999px',
                      backgroundColor: statusBadge.bg,
                      color: statusBadge.color
                    }}
                  >
                    {statusBadge.text}
                  </span>
                </div>

                <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Users size={12} /> {table.seats} Seats
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '6px', display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 700 }}>
                  <span>{cart.reduce((s, i) => s + i.qty, 0)} items</span>
                  <span style={{ color: cart.length ? 'var(--primary-text)' : 'var(--text-secondary)' }}>
                    {cart.length ? formatRupees(totals.grandTotal) : 'Empty'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
// [SCREEN_END: tables]

// [SCREEN_START: order]
function OrderScreen({
  activeTable,
  cart,
  discountPercent,
  onDiscountChange,
  onAddItem,
  onUpdateQty,
  onClearCart,
  onSendToKitchen,
  onGoToPayment,
  kitchenAlert
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleMenu = useMemo(
    () =>
      selectedCategory === 'All'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((m) => m.category === selectedCategory),
    [selectedCategory]
  );

  const totals = useMemo(
    () => computeOrderTotals(cart, discountPercent),
    [cart, discountPercent]
  );

  return (
    <div className="pos-order-layout">
      {/* Category Sidebar */}
      <aside className="pos-card" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '2px' }}>
          Categories
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {MENU_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  flex: '1 1 100px',
                  padding: '9px 10px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  textAlign: 'left',
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: active ? 'var(--primary)' : 'var(--surface-subtle)',
                  color: active ? 'var(--on-primary)' : 'var(--text-primary)'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Menu Grid */}
      <section className="pos-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '15px', fontWeight: 800, margin: 0 }}>
            Menu Items ({visibleMenu.length})
          </h1>
          <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--primary-text)' }}>
            Active: {activeTable.label}
          </span>
        </div>

        <div className="pos-menu-grid">
          {visibleMenu.map((item) => {
            const inCart = cart.find((c) => c.itemId === item.id);
            return (
              <div
                key={item.id}
                style={{
                  backgroundColor: 'var(--surface-subtle)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  padding: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}
              >
                <div>
                  <div style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--accent-text)', textTransform: 'uppercase' }}>
                    {item.category}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '13.5px', marginTop: '2px' }}>
                    {item.name}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ fontWeight: 800, fontSize: '14px' }}>{formatRupees(item.price)}</span>
                  {inCart ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name}`}
                        onClick={() => onUpdateQty(item.id, -1)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          border: '1px solid var(--border-color)',
                          backgroundColor: 'var(--surface)',
                          color: 'var(--text-primary)',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ minWidth: '22px', textAlign: 'center', fontWeight: 800, fontSize: '13px' }}>
                        {inCart.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name}`}
                        onClick={() => onUpdateQty(item.id, 1)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          border: 'none',
                          backgroundColor: 'var(--primary)',
                          color: 'var(--on-primary)',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onAddItem(item)}
                      className="pos-touch-btn"
                      style={{
                        minHeight: '34px',
                        padding: '6px 12px',
                        backgroundColor: 'var(--accent)',
                        color: 'var(--on-accent)',
                        fontSize: '12px'
                      }}
                    >
                      <Plus size={14} /> Add
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Order Summary Cart */}
      <aside className="pos-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: '14px' }}>{activeTable.label} Order</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
              {activeTable.kitchenSent ? 'Kitchen Ticket Sent' : 'Draft Ticket'}
            </div>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={onClearCart}
              aria-label="Clear cart"
              style={{
                background: 'none',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '5px 8px',
                fontSize: '11px',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <Trash2 size={12} /> Clear
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div style={{ padding: '20px 8px', textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)' }}>
            No items added for {activeTable.label}. Tap items on the menu to begin.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '210px', overflowY: 'auto' }}>
            {cart.map((entry) => (
              <div
                key={entry.itemId}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12.5px'
                }}
              >
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{entry.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                    {formatRupees(entry.price)} &times; {entry.qty}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <button
                    type="button"
                    aria-label={`Remove one ${entry.name}`}
                    onClick={() => onUpdateQty(entry.itemId, -1)}
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--text-primary)',
                      cursor: 'pointer'
                    }}
                  >
                    &minus;
                  </button>
                  <button
                    type="button"
                    aria-label={`Add one ${entry.name}`}
                    onClick={() => onUpdateQty(entry.itemId, 1)}
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--text-primary)',
                      cursor: 'pointer'
                    }}
                  >
                    +
                  </button>
                  <strong style={{ minWidth: '54px', textAlign: 'right' }}>
                    {formatRupees(entry.price * entry.qty)}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Discount selector */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Percent size={13} /> Discount
          </span>
          <div style={{ display: 'flex', gap: '4px' }}>
            {[0, 5, 10, 15].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => onDiscountChange(pct)}
                style={{
                  padding: '4px 8px',
                  borderRadius: '6px',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: discountPercent === pct ? 'var(--primary)' : 'var(--surface-subtle)',
                  color: discountPercent === pct ? 'var(--on-primary)' : 'var(--text-primary)'
                }}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '12.5px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Subtotal</span>
            <span>{formatRupees(totals.subtotal)}</span>
          </div>
          {totals.discountAmount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-text)' }}>
              <span>Discount ({discountPercent}%)</span>
              <span>&minus;{formatRupees(totals.discountAmount)}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>GST (5%)</span>
            <span>{formatRupees(totals.taxAmount)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', fontWeight: 800, paddingTop: '4px', borderTop: '1px dashed var(--border-color)' }}>
            <span>Total</span>
            <span>{formatRupees(totals.grandTotal)}</span>
          </div>
        </div>

        {kitchenAlert && (
          <div
            role="status"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-text)',
              padding: '8px 10px',
              borderRadius: '8px',
              fontSize: '11.5px',
              fontWeight: 700
            }}
          >
            {kitchenAlert}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            type="button"
            disabled={cart.length === 0}
            onClick={onSendToKitchen}
            className="pos-touch-btn"
            style={{
              backgroundColor: 'var(--primary)',
              color: 'var(--on-primary)',
              opacity: cart.length === 0 ? 0.5 : 1,
              cursor: cart.length === 0 ? 'not-allowed' : 'pointer'
            }}
          >
            <ChefHat size={16} /> Send to Kitchen
          </button>

          <button
            type="button"
            disabled={cart.length === 0}
            onClick={onGoToPayment}
            className="pos-touch-btn"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--on-accent)',
              opacity: cart.length === 0 ? 0.5 : 1,
              cursor: cart.length === 0 ? 'not-allowed' : 'pointer'
            }}
          >
            <CreditCard size={16} /> Proceed to Payment
          </button>
        </div>
      </aside>
    </div>
  );
}
// [SCREEN_END: order]

// [SCREEN_START: payment]
function PaymentScreen({
  activeTable,
  cart,
  discountPercent,
  paymentMethod,
  onSelectPaymentMethod,
  onConfirmPayment,
  paymentReceipt,
  onBackToTables
}) {
  const totals = useMemo(
    () => computeOrderTotals(cart, discountPercent),
    [cart, discountPercent]
  );

  if (paymentReceipt) {
    return (
      <div className="pos-card" role="status" style={{ maxWidth: '520px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'var(--accent-soft)',
            color: 'var(--accent-text)',
            padding: '8px 12px',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '13px',
            width: 'fit-content'
          }}
        >
          <CheckCircle2 size={16} /> Payment Settled &middot; Table Marked Available
        </div>

        <h2 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>
          Receipt #{paymentReceipt.receiptNo}
        </h2>
        <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div><strong>Table:</strong> {paymentReceipt.tableLabel}</div>
          <div><strong>Payment Mode:</strong> {paymentReceipt.method}</div>
          <div><strong>Amount Paid:</strong> {formatRupees(paymentReceipt.amount)} (incl. 5% GST)</div>
        </div>

        <button
          type="button"
          onClick={onBackToTables}
          className="pos-touch-btn"
          style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)', width: 'fit-content' }}
        >
          Return to Tables Floor
        </button>
      </div>
    );
  }

  return (
    <div className="pos-payment-layout">
      <section className="pos-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h1 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>
          Bill Summary &mdash; {activeTable.label}
        </h1>

        {cart.length === 0 ? (
          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            No active items on {activeTable.label}. Add items in the Order screen first.
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px' }}>
              {cart.map((item) => (
                <div key={item.itemId} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>
                    {item.name} &times; {item.qty}
                  </span>
                  <strong>{formatRupees(item.price * item.qty)}</strong>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Subtotal</span>
                <span>{formatRupees(totals.subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-text)' }}>
                <span>Discount ({discountPercent}%)</span>
                <span>&minus;{formatRupees(totals.discountAmount)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>CGST (2.5%)</span>
                <span>{formatRupees(Math.floor(totals.taxAmount / 2))}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>SGST (2.5%)</span>
                <span>{formatRupees(Math.ceil(totals.taxAmount / 2))}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '17px', fontWeight: 800, borderTop: '1px dashed var(--border-color)', paddingTop: '8px' }}>
                <span>Final Payable</span>
                <span style={{ color: 'var(--primary-text)' }}>{formatRupees(totals.grandTotal)}</span>
              </div>
            </div>
          </>
        )}
      </section>

      <section className="pos-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: 800, margin: 0 }}>Select Payment Method</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
          {[
            { id: 'Cash', icon: Banknote },
            { id: 'UPI', icon: Smartphone },
            { id: 'Card', icon: CreditCard }
          ].map((m) => {
            const Icon = m.icon;
            const selected = paymentMethod === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectPaymentMethod(m.id)}
                className="pos-touch-btn"
                style={{
                  flexDirection: 'column',
                  minHeight: '70px',
                  backgroundColor: selected ? 'var(--primary-soft)' : 'var(--surface-subtle)',
                  color: selected ? 'var(--primary-text)' : 'var(--text-primary)',
                  borderColor: selected ? 'var(--primary)' : 'var(--border-color)'
                }}
              >
                <Icon size={18} />
                <span style={{ fontSize: '12px' }}>{m.id}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={cart.length === 0}
          onClick={() => onConfirmPayment(totals.grandTotal)}
          className="pos-touch-btn"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--on-accent)',
            minHeight: '48px',
            fontSize: '14px',
            opacity: cart.length === 0 ? 0.5 : 1,
            cursor: cart.length === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          <CheckCircle2 size={17} /> Confirm Payment ({formatRupees(totals.grandTotal)})
        </button>
      </section>
    </div>
  );
}
// [SCREEN_END: payment]

export default function RestaurantPOS({
  activeScreen = 'tables',
  onScreenChange,
  previewTheme = 'light',
  device = 'desktop'
}) {
  const [tables, setTables] = useState(INITIAL_TABLES);
  const [ordersByTable, setOrdersByTable] = useState(INITIAL_ORDERS);
  const [discountsByTable, setDiscountsByTable] = useState({ T1: 0, T3: 5, T6: 0 });
  const [activeTableId, setActiveTableId] = useState('T1');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [kitchenAlert, setKitchenAlert] = useState('');
  const [paymentReceipt, setPaymentReceipt] = useState(null);

  const activeTable = tables.find((t) => t.id === activeTableId) || tables[0];
  const activeCart = ordersByTable[activeTableId] || [];
  const activeDiscount = discountsByTable[activeTableId] || 0;

  const handleSelectTable = (tableId) => {
    setActiveTableId(tableId);
    setKitchenAlert('');
    setPaymentReceipt(null);
    onScreenChange?.('order');
  };

  const handleAddItem = (menuItem) => {
    setPaymentReceipt(null);
    setOrdersByTable((prev) => {
      const current = prev[activeTableId] || [];
      const existing = current.find((c) => c.itemId === menuItem.id);
      const updated = existing
        ? current.map((c) => (c.itemId === menuItem.id ? { ...c, qty: c.qty + 1 } : c))
        : [...current, { itemId: menuItem.id, name: menuItem.name, price: menuItem.price, qty: 1 }];
      return { ...prev, [activeTableId]: updated };
    });
    setTables((prev) =>
      prev.map((t) => (t.id === activeTableId && t.status !== 'occupied' ? { ...t, status: 'occupied' } : t))
    );
  };

  const handleUpdateQty = (itemId, delta) => {
    setOrdersByTable((prev) => {
      const current = prev[activeTableId] || [];
      const updated = current
        .map((c) => (c.itemId === itemId ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0);
      return { ...prev, [activeTableId]: updated };
    });
  };

  const handleClearCart = () => {
    setOrdersByTable((prev) => ({ ...prev, [activeTableId]: [] }));
    setKitchenAlert('');
  };

  const handleSendToKitchen = () => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === activeTableId ? { ...t, status: 'occupied', kitchenSent: true } : t
      )
    );
    setKitchenAlert(`KOT sent to kitchen for ${activeTable.label}.`);
  };

  const handleConfirmPayment = (amount) => {
    setPaymentReceipt({
      receiptNo: `KOT-${Math.floor(1000 + Math.random() * 9000)}`,
      tableLabel: activeTable.label,
      method: paymentMethod,
      amount
    });
    setOrdersByTable((prev) => ({ ...prev, [activeTableId]: [] }));
    setDiscountsByTable((prev) => ({ ...prev, [activeTableId]: 0 }));
    setTables((prev) =>
      prev.map((t) =>
        t.id === activeTableId ? { ...t, status: 'available', kitchenSent: false } : t
      )
    );
    setKitchenAlert('');
  };

  return (
    <div className="pos-preview" data-theme={previewTheme} data-device={device}>
      <header className="pos-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '8px',
              backgroundColor: 'var(--primary)',
              color: 'var(--on-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <UtensilsCrossed size={16} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '13.5px' }}>SpiceRoute Kitchen POS</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
              Active Terminal: {activeTable.label}
            </div>
          </div>
        </div>

        <nav aria-label="POS sections" style={{ display: 'flex', gap: '6px' }}>
          {[
            { id: 'tables', label: 'Tables' },
            { id: 'order', label: 'Order' },
            { id: 'payment', label: 'Payment' }
          ].map((tab) => {
            const active = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setPaymentReceipt(null);
                  onScreenChange?.(tab.id);
                }}
                style={{
                  padding: '7px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: active ? 'var(--primary)' : 'var(--surface-subtle)',
                  color: active ? 'var(--on-primary)' : 'var(--text-primary)'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      <div style={{ padding: device === 'mobile' ? '12px' : '16px' }}>
        {activeScreen === 'tables' && (
          <TablesScreen
            tables={tables}
            ordersByTable={ordersByTable}
            activeTableId={activeTableId}
            onSelectTable={handleSelectTable}
          />
        )}
        {activeScreen === 'order' && (
          <OrderScreen
            activeTable={activeTable}
            cart={activeCart}
            discountPercent={activeDiscount}
            onDiscountChange={(pct) =>
              setDiscountsByTable((prev) => ({ ...prev, [activeTableId]: pct }))
            }
            onAddItem={handleAddItem}
            onUpdateQty={handleUpdateQty}
            onClearCart={handleClearCart}
            onSendToKitchen={handleSendToKitchen}
            onGoToPayment={() => onScreenChange?.('payment')}
            kitchenAlert={kitchenAlert}
          />
        )}
        {activeScreen === 'payment' && (
          <PaymentScreen
            activeTable={activeTable}
            cart={activeCart}
            discountPercent={activeDiscount}
            paymentMethod={paymentMethod}
            onSelectPaymentMethod={setPaymentMethod}
            onConfirmPayment={handleConfirmPayment}
            paymentReceipt={paymentReceipt}
            onBackToTables={() => {
              setPaymentReceipt(null);
              onScreenChange?.('tables');
            }}
          />
        )}
      </div>
    </div>
  );
}
