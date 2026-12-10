import { useMemo, useState } from 'react';
import { ShoppingBag, Star, Plus, Minus, Trash2, Tag, Truck, CheckCircle2 } from 'lucide-react';
import './online-store.css';

// [HELPERS_START]
const STORE_PRODUCTS = [
  {
    id: 'desk-mat',
    name: 'Merino Wool Desk Mat',
    category: 'Deskware',
    price: 1499,
    rating: '4.9',
    stock: 18,
    finishes: ['Charcoal Felt', 'Warm Oat'],
    desc: '4mm dense acoustic merino felt desk pad with anti-slip cork backing.'
  },
  {
    id: 'mag-stand',
    name: 'Walnut Aluminum Riser',
    category: 'Deskware',
    price: 3299,
    rating: '4.8',
    stock: 9,
    finishes: ['Smoked Walnut', 'Natural Oak'],
    desc: 'CNC-milled monitor shelf raising posture height by 88mm with hidden tray.'
  },
  {
    id: 'studio-dac',
    name: 'Kala Portable USB-C DAC',
    category: 'Audio',
    price: 2799,
    rating: '4.7',
    stock: 14,
    finishes: ['Matte Slate', 'Brushed Silver'],
    desc: '32-bit audiophile dongle DAC with braided Kevlar cable for IEMs.'
  },
  {
    id: 'tech-pouch',
    name: 'Waxed Canvas Tech Folio',
    category: 'Carry',
    price: 1899,
    rating: '4.8',
    stock: 22,
    finishes: ['Olive Canvas', 'Obsidian'],
    desc: 'Weather-resistant organizer with elastic loops for GaN chargers and SSDs.'
  },
  {
    id: 'keycap-set',
    name: 'PBT Keycap Set (Devanagari)',
    category: 'Deskware',
    price: 2499,
    rating: '4.9',
    stock: 6,
    finishes: ['Sandstone', 'Graphite'],
    desc: 'Dye-sublimated 135-key Cherry profile keycaps compatible with 65%–100% boards.'
  },
  {
    id: 'tote-pack',
    name: 'Commuter 18L Laptop Tote',
    category: 'Carry',
    price: 3899,
    rating: '4.8',
    stock: 11,
    finishes: ['Sandstone Tan', 'Jet Black'],
    desc: 'Padded 16-inch laptop sleeve with magnetic quick-access bottle pocket.'
  }
];

function computeCartTotals(cart, promoCode) {
  const subtotal = cart.reduce((s, item) => s + item.price * item.qty, 0);
  const promoApplied = promoCode.trim().toUpperCase() === 'FESTIVE10';
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount === 0 || afterDiscount >= 1999 ? 0 : 99;
  return { subtotal, promoApplied, discount, shipping, total: afterDiscount + shipping };
}

function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
// [HELPERS_END]

// [SCREEN_START: catalog]
function CatalogScreen({ onInspectProduct, onQuickAdd }) {
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(4000);

  const filtered = useMemo(
    () =>
      STORE_PRODUCTS.filter(
        (p) => (category === 'All' || p.category === category) && p.price <= maxPrice
      ),
    [category, maxPrice]
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div
        className="store-card"
        style={{
          backgroundColor: 'var(--accent-soft)',
          color: 'var(--accent-text)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 14px',
          fontSize: '12px',
          fontWeight: 700
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Tag size={14} /> Use code <code style={{ fontFamily: 'monospace' }}>FESTIVE10</code> for 10% off · Free shipping above ₹1,999
        </span>
      </div>

      <div className="store-catalog-layout">
        <aside className="store-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Category
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {['All', 'Deskware', 'Audio', 'Carry'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  style={{
                    flex: '1 1 80px',
                    padding: '6px 9px',
                    borderRadius: '7px',
                    fontSize: '12px',
                    fontWeight: 600,
                    textAlign: 'left',
                    cursor: 'pointer',
                    border: '1px solid var(--border-color)',
                    backgroundColor: category === cat ? 'var(--primary)' : 'var(--surface-subtle)',
                    color: category === cat ? 'var(--on-primary)' : 'var(--text-primary)'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Max Price</span>
              <span>{formatInr(maxPrice)}</span>
            </div>
            <input
              type="range"
              min={1500}
              max={4000}
              step={250}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="Maximum price filter"
              style={{ width: '100%', marginTop: '6px' }}
            />
          </div>
        </aside>

        <div className="store-grid-3">
          {filtered.map((product) => (
            <article key={product.id} className="store-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div
                  style={{
                    height: '76px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--surface-subtle)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px'
                  }}
                >
                  <span style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                    {product.category}
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-text)', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                    <Star size={11} fill="currentColor" /> {product.rating}
                  </span>
                </div>

                <h2 style={{ fontSize: '14px', fontWeight: 700, margin: 0 }}>{product.name}</h2>
                <div style={{ fontWeight: 800, fontSize: '15px' }}>{formatInr(product.price)}</div>
              </div>

              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  onClick={() => onInspectProduct(product.id)}
                  style={{
                    flex: 1,
                    padding: '7px 8px',
                    borderRadius: '8px',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--surface-subtle)',
                    color: 'var(--text-primary)'
                  }}
                >
                  Inspect
                </button>
                <button
                  type="button"
                  onClick={() => onQuickAdd(product, product.finishes[0])}
                  style={{
                    flex: 1,
                    padding: '7px 8px',
                    borderRadius: '8px',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: 'none',
                    backgroundColor: 'var(--primary)',
                    color: 'var(--on-primary)'
                  }}
                >
                  + Add
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
// [SCREEN_END: catalog]

// [SCREEN_START: product]
function ProductDetailScreen({ product, onAddToCart }) {
  const [selectedFinish, setSelectedFinish] = useState(product.finishes[0]);
  const [pincode, setPincode] = useState('160015');
  const [etaMsg, setEtaMsg] = useState('Express delivery in 2 business days to 160015.');
  const [addedFeedback, setAddedFeedback] = useState('');

  const checkEta = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setEtaMsg('Enter a valid 6-digit Indian pincode.');
      return;
    }
    setEtaMsg(`Estimated delivery in 2–3 days for pincode ${pincode.trim()}.`);
  };

  return (
    <div className="store-grid-2" style={{ alignItems: 'start' }}>
      <div
        className="store-card"
        style={{
          minHeight: '240px',
          backgroundColor: 'var(--surface-subtle)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-text)' }}>
          {product.category} · {product.stock} units in stock
        </span>
        <div style={{ padding: '24px 0', textAlign: 'center' }}>
          <div style={{ fontSize: '19px', fontWeight: 800 }}>{product.name}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Selected Finish: <strong>{selectedFinish}</strong>
          </div>
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
          1-year KalaCraft replacement warranty
        </div>
      </div>

      <div className="store-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 800, margin: 0 }}>{product.name}</h1>
        <div style={{ fontSize: '22px', fontWeight: 800 }}>{formatInr(product.price)}</div>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>{product.desc}</p>

        <div>
          <div style={{ fontSize: '11.5px', fontWeight: 700, marginBottom: '6px' }}>Select Finish</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {product.finishes.map((fin) => (
              <button
                key={fin}
                type="button"
                onClick={() => setSelectedFinish(fin)}
                style={{
                  padding: '7px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: selectedFinish === fin ? 'var(--primary)' : 'var(--surface-subtle)',
                  color: selectedFinish === fin ? 'var(--on-primary)' : 'var(--text-primary)'
                }}
              >
                {fin}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={checkEta} style={{ display: 'flex', gap: '6px' }}>
          <input
            type="text"
            aria-label="Delivery pincode"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            className="store-input"
            placeholder="Pincode"
          />
          <button
            type="submit"
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--text-primary)',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            Check ETA
          </button>
        </form>
        <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Truck size={14} /> {etaMsg}
        </div>

        {addedFeedback && (
          <div role="status" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--success-text)' }}>
            {addedFeedback}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            onAddToCart(product, selectedFinish);
            setAddedFeedback(`Added ${product.name} (${selectedFinish}) to bag.`);
          }}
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
          Add to Bag &mdash; {formatInr(product.price)}
        </button>
      </div>
    </div>
  );
}
// [SCREEN_END: product]

// [SCREEN_START: checkout]
function CheckoutScreen({ cart, onUpdateQty, onRemove, onClearCart }) {
  const [promoCode, setPromoCode] = useState('FESTIVE10');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState('');

  const totals = useMemo(() => computeCartTotals(cart, promoCode), [cart, promoCode]);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (customerName.trim().length < 2 || address.trim().length < 5) {
      setError('Enter recipient name and delivery street address.');
      return;
    }
    setError('');
    setOrderId(`KC-${totals.total}`);
    onClearCart();
  };

  if (orderId) {
    return (
      <div className="store-card" role="status" style={{ maxWidth: '500px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--success-bg)', color: 'var(--success-text)', padding: '7px 12px', borderRadius: '8px', fontSize: '12.5px', fontWeight: 700, width: 'fit-content' }}>
          <CheckCircle2 size={15} /> Order Placed (Simulated)
        </div>
        <h2 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>Order Reference: {orderId}</h2>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
          Shipping to {customerName} at {address}.
        </p>
      </div>
    );
  }

  return (
    <div className="store-grid-2" style={{ alignItems: 'start' }}>
      <section className="store-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h1 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>Shopping Bag ({cart.reduce((s, c) => s + c.qty, 0)})</h1>
        {cart.length === 0 ? (
          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', padding: '14px 0' }}>
            Your shopping bag is empty. Add items from the Storefront.
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', fontSize: '12.5px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{item.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  {item.finish} · {formatInr(item.price)}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <button type="button" aria-label={`Decrease ${item.name}`} onClick={() => onUpdateQty(item.key, -1)} style={{ width: '26px', height: '26px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--surface-subtle)', color: 'var(--text-primary)', cursor: 'pointer' }}><Minus size={12} /></button>
                <span style={{ minWidth: '18px', textAlign: 'center', fontWeight: 700 }}>{item.qty}</span>
                <button type="button" aria-label={`Increase ${item.name}`} onClick={() => onUpdateQty(item.key, 1)} style={{ width: '26px', height: '26px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--surface-subtle)', color: 'var(--text-primary)', cursor: 'pointer' }}><Plus size={12} /></button>
                <button type="button" aria-label={`Remove ${item.name}`} onClick={() => onRemove(item.key)} style={{ marginLeft: '4px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><Trash2 size={14} /></button>
              </div>
            </div>
          ))
        )}

        <div>
          <label htmlFor="store-promo" style={{ fontSize: '11.5px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
            Promo Code (Try FESTIVE10)
          </label>
          <input id="store-promo" type="text" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} className="store-input" style={{ fontFamily: 'monospace' }} />
        </div>
      </section>

      <form onSubmit={handlePlaceOrder} noValidate className="store-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12.5px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: 800, margin: 0 }}>Delivery &amp; Summary</h2>
        <input type="text" aria-label="Full Name" placeholder="Recipient Full Name *" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="store-input" />
        <input type="text" aria-label="Delivery Address" placeholder="Street, City & Pincode *" value={address} onChange={(e) => setAddress(e.target.value)} className="store-input" />
        {error && <span role="alert" style={{ fontSize: '11.5px', color: 'var(--error-text)' }}>{error}</span>}

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '8px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}><span>Subtotal</span><span>{formatInr(totals.subtotal)}</span></div>
          {totals.promoApplied && <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success-text)' }}><span>FESTIVE10 (10%)</span><span>&minus;{formatInr(totals.discount)}</span></div>}
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}><span>Shipping</span><span>{totals.shipping === 0 ? 'FREE' : formatInr(totals.shipping)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 800, borderTop: '1px dashed var(--border-color)', paddingTop: '6px' }}>
            <span>Payable</span>
            <span>{formatInr(totals.total)}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={cart.length === 0}
          style={{
            backgroundColor: 'var(--primary)',
            color: 'var(--on-primary)',
            border: 'none',
            borderRadius: '9px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: cart.length === 0 ? 'not-allowed' : 'pointer',
            opacity: cart.length === 0 ? 0.5 : 1
          }}
        >
          Place Order ({formatInr(totals.total)})
        </button>
      </form>
    </div>
  );
}
// [SCREEN_END: checkout]

export default function OnlineStore({
  activeScreen = 'catalog',
  onScreenChange,
  previewTheme = 'light',
  device = 'desktop'
}) {
  const [selectedProductId, setSelectedProductId] = useState('desk-mat');
  const [cart, setCart] = useState([
    { key: 'desk-mat::Charcoal Felt', id: 'desk-mat', name: 'Merino Wool Desk Mat', finish: 'Charcoal Felt', price: 1499, qty: 1 }
  ]);

  const activeProduct =
    STORE_PRODUCTS.find((p) => p.id === selectedProductId) || STORE_PRODUCTS[0];

  const handleAddToCart = (product, finish) => {
    const key = `${product.id}::${finish}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.key === key);
      if (existing) {
        return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { key, id: product.id, name: product.name, finish, price: product.price, qty: 1 }];
    });
  };

  const handleUpdateQty = (key, delta) => {
    setCart((prev) =>
      prev.map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c)).filter((c) => c.qty > 0)
    );
  };

  const totalCount = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <div className="store-preview" data-theme={previewTheme} data-device={device}>
      <header className="store-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '8px', backgroundColor: 'var(--primary)', color: 'var(--on-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShoppingBag size={16} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '14px' }}>KalaCraft Goods</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Deskware &amp; Carry Studio</div>
          </div>
        </div>

        <nav aria-label="Online Store navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'catalog', label: 'Storefront' },
            { id: 'product', label: 'Product Detail' },
            { id: 'checkout', label: `Bag (${totalCount})` }
          ].map((tab) => {
            const active = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onScreenChange?.(tab.id)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: active ? 'var(--primary)' : 'transparent',
                  color: active ? 'var(--on-primary)' : 'var(--text-secondary)'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      <div style={{ padding: device === 'mobile' ? '12px' : '18px' }}>
        {activeScreen === 'catalog' && (
          <CatalogScreen
            onInspectProduct={(id) => {
              setSelectedProductId(id);
              onScreenChange?.('product');
            }}
            onQuickAdd={handleAddToCart}
          />
        )}
        {activeScreen === 'product' && (
          <ProductDetailScreen key={activeProduct.id} product={activeProduct} onAddToCart={handleAddToCart} />
        )}
        {activeScreen === 'checkout' && (
          <CheckoutScreen
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onRemove={(key) => setCart((prev) => prev.filter((c) => c.key !== key))}
            onClearCart={() => setCart([])}
          />
        )}
      </div>
    </div>
  );
}
