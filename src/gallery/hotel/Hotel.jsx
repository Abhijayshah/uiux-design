import { useMemo, useState } from 'react';
import { BedDouble, Calendar, MapPin, Star, Utensils, Sparkles, CheckCircle2 } from 'lucide-react';
import './hotel.css';

// [HELPERS_START]
const SUITES = [
  {
    id: 'pine-loft',
    name: 'Pine Canopy Loft',
    category: 'Standard',
    nightlyRate: 7200,
    capacity: '2 Guests · Valley View',
    amenities: ['Private Balcony', 'Rain Shower', 'Herbal Tea Bar']
  },
  {
    id: 'cedar-suite',
    name: 'Cedar Valley Suite',
    category: 'Signature',
    nightlyRate: 9500,
    capacity: '3 Guests · Fireplace',
    amenities: ['Cedar Wood Deck', 'Soaking Tub', 'Butler Service']
  },
  {
    id: 'heritage-villa',
    name: 'Vana Heritage Villa',
    category: 'Luxury',
    nightlyRate: 15800,
    capacity: '4 Guests · Plunge Pool',
    amenities: ['Heated Plunge Pool', 'Private Courtyard', 'Airport Transfer']
  }
];

function computeStayTariff(nightlyRate, nights, includeBreakfast) {
  const effectiveRate = nightlyRate + (includeBreakfast ? 900 : 0);
  const roomTotal = effectiveRate * Math.max(1, nights);
  const gstRate = effectiveRate <= 7500 ? 0.12 : 0.18;
  const gstAmount = Math.round(roomTotal * gstRate);
  return { effectiveRate, roomTotal, gstRate, gstAmount, grandTotal: roomTotal + gstAmount };
}

function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
// [HELPERS_END]

// [SCREEN_START: overview]
function OverviewScreen({ nights, onNightsChange, guests, onGuestsChange, onExploreSuites }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <section
        className="hotel-card"
        style={{
          background: 'linear-gradient(135deg, var(--surface) 0%, var(--primary-soft) 100%)',
          padding: '26px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}
      >
        <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-text)' }}>
          Mashobra Ridge · Shimla Hills
        </div>
        <h1 className="hotel-serif" style={{ fontSize: '27px', lineHeight: 1.2, margin: 0 }}>
          Slow Mornings Above the Cedar Mist
        </h1>
        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', margin: 0, maxWidth: '580px' }}>
          Vana Heritage Retreat pairs restored Pahadi timber architecture with farm-to-table dining,
          wood-fired suites, and tranquil forest trails.
        </p>

        {/* Docked Stay Quick-Bar */}
        <div
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            padding: '12px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'end',
            gap: '10px'
          }}
        >
          <div style={{ flex: '1 1 130px' }}>
            <label htmlFor="hotel-nights" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
              Stay Duration (Nights)
            </label>
            <input
              id="hotel-nights"
              type="number"
              min={1}
              max={14}
              value={nights}
              onChange={(e) => onNightsChange(Math.min(14, Math.max(1, Number(e.target.value) || 1)))}
              className="hotel-input"
            />
          </div>
          <div style={{ flex: '1 1 130px' }}>
            <label htmlFor="hotel-guests" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
              Guests
            </label>
            <select
              id="hotel-guests"
              value={guests}
              onChange={(e) => onGuestsChange(Number(e.target.value))}
              className="hotel-input"
            >
              {[1, 2, 3, 4].map((g) => (
                <option key={g} value={g}>{g} Guest{g > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={onExploreSuites}
            style={{
              backgroundColor: 'var(--primary)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '9px',
              padding: '10px 18px',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Check Suite Availability
          </button>
        </div>
      </section>

      <div className="hotel-grid-3">
        {[
          { icon: Utensils, title: 'Himachali Hearth Dining', desc: 'Seasonal wood-fired menu sourced from local orchards.' },
          { icon: Sparkles, title: 'Cedar Forest Spa', desc: 'Ayurvedic hot-stone therapies & open-air steam pavilions.' },
          { icon: Star, title: '4.9 / 5 Guest Rating', desc: 'Rated across 620+ verified boutique retreat stays.' }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="hotel-card" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <Icon size={18} style={{ color: 'var(--primary-text)' }} />
              <div style={{ fontWeight: 700, fontSize: '14px' }}>{item.title}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{item.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
// [SCREEN_END: overview]

// [SCREEN_START: rooms]
function RoomsScreen({ includeBreakfast, onToggleBreakfast, onReserveSuite }) {
  const [tierFilter, setTierFilter] = useState('All');

  const visibleSuites = useMemo(
    () => (tierFilter === 'All' ? SUITES : SUITES.filter((s) => s.category === tierFilter)),
    [tierFilter]
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="hotel-card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {['All', 'Standard', 'Signature', 'Luxury'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setTierFilter(cat)}
              style={{
                padding: '6px 12px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                border: '1px solid var(--border-color)',
                backgroundColor: tierFilter === cat ? 'var(--primary)' : 'var(--surface-subtle)',
                color: tierFilter === cat ? '#FFFFFF' : 'var(--text-primary)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
          <input type="checkbox" checked={includeBreakfast} onChange={onToggleBreakfast} />
          Include Orchard Breakfast (+₹900 / night)
        </label>
      </div>

      <div className="hotel-grid-3">
        {visibleSuites.map((suite) => {
          const displayedRate = suite.nightlyRate + (includeBreakfast ? 900 : 0);
          return (
            <article key={suite.id} className="hotel-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-text)' }}>
                  {suite.category} · {suite.capacity}
                </span>
                <h2 className="hotel-serif" style={{ fontSize: '17px', margin: 0 }}>{suite.name}</h2>
                <div>
                  <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--primary-text)' }}>{formatInr(displayedRate)}</span>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}> / night</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {suite.amenities.map((a) => (
                    <span key={a} style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '6px', backgroundColor: 'var(--surface-subtle)', color: 'var(--text-secondary)' }}>
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onReserveSuite(suite.id)}
                style={{
                  width: '100%',
                  backgroundColor: 'var(--primary)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '9px',
                  padding: '9px 12px',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Reserve Suite
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
// [SCREEN_END: rooms]

// [SCREEN_START: reserve]
function ReserveScreen({ selectedSuite, nights, guests, includeBreakfast, onToggleBreakfast }) {
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [checkInDate, setCheckInDate] = useState('2026-12-18');
  const [error, setError] = useState('');
  const [voucher, setVoucher] = useState(null);

  const tariff = useMemo(
    () => computeStayTariff(selectedSuite.nightlyRate, nights, includeBreakfast),
    [selectedSuite.nightlyRate, nights, includeBreakfast]
  );

  const handleConfirm = (e) => {
    e.preventDefault();
    if (guestName.trim().length < 2 || !email.includes('@')) {
      setError('Enter guest full name and a valid email address.');
      return;
    }
    setError('');
    setVoucher({
      code: `VANA-${nights}N-${selectedSuite.id.toUpperCase()}`,
      guestName: guestName.trim(),
      checkInDate,
      total: tariff.grandTotal
    });
  };

  if (voucher) {
    return (
      <div className="hotel-card" role="status" style={{ maxWidth: '520px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--success-bg)', color: 'var(--success-text)', padding: '7px 12px', borderRadius: '8px', fontSize: '12.5px', fontWeight: 700, width: 'fit-content' }}>
          <CheckCircle2 size={15} /> Stay Reservation Confirmed
        </div>
        <h2 className="hotel-serif" style={{ fontSize: '20px', margin: 0 }}>Voucher: {voucher.code}</h2>
        <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          Guest: <strong>{voucher.guestName}</strong> · Check-in: <strong>{voucher.checkInDate}</strong> ({nights} nights, {guests} guests) · Total: <strong>{formatInr(voucher.total)}</strong>
        </div>
        <button
          type="button"
          onClick={() => setVoucher(null)}
          style={{ width: 'fit-content', padding: '8px 14px', borderRadius: '8px', backgroundColor: 'var(--primary)', color: '#FFFFFF', border: 'none', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
        >
          Modify Booking
        </button>
      </div>
    );
  }

  return (
    <div className="hotel-grid-2" style={{ alignItems: 'start' }}>
      <form onSubmit={handleConfirm} noValidate className="hotel-card" style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
        <h1 className="hotel-serif" style={{ fontSize: '19px', margin: 0 }}>Confirm Suite Reservation</h1>

        <div>
          <label htmlFor="hot-guest" style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Primary Guest Name *</label>
          <input id="hot-guest" type="text" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="e.g. Kabir Bedi" className="hotel-input" />
        </div>
        <div>
          <label htmlFor="hot-email" style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Email Address *</label>
          <input id="hot-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="kabir@example.in" className="hotel-input" />
        </div>
        <div>
          <label htmlFor="hot-date" style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Check-In Date</label>
          <input id="hot-date" type="date" value={checkInDate} onChange={(e) => setCheckInDate(e.target.value)} className="hotel-input" />
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
          <input type="checkbox" checked={includeBreakfast} onChange={onToggleBreakfast} />
          Add Orchard Breakfast (+₹900/night)
        </label>

        {error && <span role="alert" style={{ fontSize: '12px', color: 'var(--error-text)' }}>{error}</span>}

        <button
          type="submit"
          style={{
            backgroundColor: 'var(--accent)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          Confirm Reservation ({formatInr(tariff.grandTotal)})
        </button>
      </form>

      <aside className="hotel-card" style={{ display: 'flex', flexDirection: 'column', gap: '9px', fontSize: '13px' }}>
        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-text)', textTransform: 'uppercase' }}>Stay Summary</div>
        <div className="hotel-serif" style={{ fontSize: '17px', fontWeight: 700 }}>{selectedSuite.name}</div>
        <div style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Calendar size={14} /> {nights} Nights · {guests} Guests
        </div>
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
          <span>{formatInr(tariff.effectiveRate)} &times; {nights} nights</span>
          <strong>{formatInr(tariff.roomTotal)}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
          <span>Hospitality GST ({Math.round(tariff.gstRate * 100)}%)</span>
          <span>{formatInr(tariff.gstAmount)}</span>
        </div>
        <div style={{ borderTop: '1px dashed var(--border-color)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 800 }}>
          <span>Total Stay</span>
          <span style={{ color: 'var(--primary-text)' }}>{formatInr(tariff.grandTotal)}</span>
        </div>
      </aside>
    </div>
  );
}
// [SCREEN_END: reserve]

export default function Hotel({
  activeScreen = 'overview',
  onScreenChange,
  previewTheme = 'light',
  device = 'desktop'
}) {
  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(2);
  const [includeBreakfast, setIncludeBreakfast] = useState(true);
  const [selectedSuiteId, setSelectedSuiteId] = useState('cedar-suite');

  const selectedSuite = SUITES.find((s) => s.id === selectedSuiteId) || SUITES[1];

  return (
    <div className="hotel-preview" data-theme={previewTheme} data-device={device}>
      <header className="hotel-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '9px', backgroundColor: 'var(--primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BedDouble size={17} />
          </div>
          <div>
            <div className="hotel-serif" style={{ fontWeight: 700, fontSize: '15px' }}>Vana Heritage Retreat</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={11} /> Mashobra, Himachal Pradesh
            </div>
          </div>
        </div>

        <nav aria-label="Hotel navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'rooms', label: 'Suites & Rooms' },
            { id: 'reserve', label: 'Reserve Stay' }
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
                  color: active ? '#FFFFFF' : 'var(--text-secondary)'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      <div style={{ padding: device === 'mobile' ? '14px' : '20px' }}>
        {activeScreen === 'overview' && (
          <OverviewScreen
            nights={nights}
            onNightsChange={setNights}
            guests={guests}
            onGuestsChange={setGuests}
            onExploreSuites={() => onScreenChange?.('rooms')}
          />
        )}
        {activeScreen === 'rooms' && (
          <RoomsScreen
            includeBreakfast={includeBreakfast}
            onToggleBreakfast={() => setIncludeBreakfast((p) => !p)}
            onReserveSuite={(id) => {
              setSelectedSuiteId(id);
              onScreenChange?.('reserve');
            }}
          />
        )}
        {activeScreen === 'reserve' && (
          <ReserveScreen
            selectedSuite={selectedSuite}
            nights={nights}
            guests={guests}
            includeBreakfast={includeBreakfast}
            onToggleBreakfast={() => setIncludeBreakfast((p) => !p)}
          />
        )}
      </div>
    </div>
  );
}
