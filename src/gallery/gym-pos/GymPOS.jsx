import { useMemo, useState } from 'react';
import { Dumbbell, UserCheck, CreditCard, Search, CheckCircle2, RefreshCw } from 'lucide-react';
import './gym-pos.css';

// [HELPERS_START]
const INITIAL_MEMBERS = [
  { id: 'MEM-104', name: 'Kabir Gill', plan: 'Annual Pro', status: 'Active', locker: 'L-18', expiry: '2027-06-15', checkedInToday: true },
  { id: 'MEM-108', name: 'Riya Bansal', plan: 'Quarterly Transformation', status: 'Expiring', locker: 'L-04', expiry: '2026-12-14', checkedInToday: false },
  { id: 'MEM-112', name: 'Manav Sethi', plan: 'Monthly Pass', status: 'Active', locker: 'L-22', expiry: '2027-01-04', checkedInToday: false },
  { id: 'MEM-119', name: 'Simranjeet Kaur', plan: 'Quarterly Transformation', status: 'Frozen', locker: '—', expiry: '2026-12-09', checkedInToday: false }
];

const GYM_PLANS = [
  { id: 'monthly', name: 'Monthly Pass', duration: '30 Days', price: 2400, perks: 'Full floor + cardio zone' },
  { id: 'quarterly', name: 'Quarterly Transformation', duration: '90 Days', price: 6500, perks: 'Floor + InBody scan + 2 PT sessions' },
  { id: 'annual', name: 'Annual Pro', duration: '365 Days', price: 18000, perks: 'All access + dedicated locker + steam' },
  { id: 'pt-pack', name: '10-Session PT Pack', duration: 'Add-on', price: 7500, perks: '1-on-1 certified strength coach' }
];

function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
// [HELPERS_END]

// [SCREEN_START: checkin]
function CheckInScreen({ members, onCheckIn }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const stats = useMemo(
    () => ({
      total: members.length,
      checkedIn: members.filter((m) => m.checkedInToday).length,
      active: members.filter((m) => m.status === 'Active').length,
      attention: members.filter((m) => m.status !== 'Active').length
    }),
    [members]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      const okStatus = statusFilter === 'All' || m.status === statusFilter;
      if (!okStatus) return false;
      if (!q) return true;
      return m.name.toLowerCase().includes(q) || m.id.toLowerCase().includes(q);
    });
  }, [members, query, statusFilter]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div className="gym-kpi-row">
        {[
          { label: 'Total Members', val: stats.total, tone: 'var(--text-primary)' },
          { label: 'Checked-In Today', val: stats.checkedIn, tone: 'var(--accent-text)' },
          { label: 'Active Passes', val: stats.active, tone: 'var(--accent-text)' },
          { label: 'Expiring / Frozen', val: stats.attention, tone: 'var(--primary-text)' }
        ].map((k) => (
          <div key={k.label} className="gym-card">
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{k.label}</div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: k.tone }}>{k.val}</div>
          </div>
        ))}
      </div>

      <div className="gym-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 200px' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="search"
              aria-label="Search member ID or name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Scan MEM ID or type member name..."
              className="gym-input"
              style={{ paddingLeft: '30px' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {['All', 'Active', 'Expiring', 'Frozen'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                style={{
                  padding: '6px 10px',
                  borderRadius: '8px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: statusFilter === s ? 'var(--primary)' : 'var(--surface-subtle)',
                  color: statusFilter === s ? '#FFFFFF' : 'var(--text-primary)'
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {visible.map((m) => {
            const badge =
              m.status === 'Active'
                ? { bg: 'var(--accent-soft)', color: 'var(--accent-text)' }
                : m.status === 'Expiring'
                  ? { bg: 'var(--warn-bg)', color: 'var(--warn-text)' }
                  : { bg: 'var(--primary-soft)', color: 'var(--primary-text)' };

            return (
              <div
                key={m.id}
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '11.5px', fontWeight: 700, color: 'var(--text-secondary)' }}>{m.id}</span>
                    <strong style={{ fontSize: '13.5px' }}>{m.name}</strong>
                    <span style={{ fontSize: '10.5px', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', backgroundColor: badge.bg, color: badge.color }}>
                      {m.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {m.plan} · Locker: {m.locker} · Exp: {m.expiry}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onCheckIn(m.id)}
                  style={{
                    padding: '8px 13px',
                    borderRadius: '8px',
                    border: 'none',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    backgroundColor: m.checkedInToday ? 'var(--accent-soft)' : 'var(--accent)',
                    color: m.checkedInToday ? 'var(--accent-text)' : '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  <UserCheck size={14} /> {m.checkedInToday ? 'Checked In' : 'Check In'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
// [SCREEN_END: checkin]

// [SCREEN_START: plans]
function MembershipPlansScreen({ selectedPlanId, onSelectPlan }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div className="gym-card">
        <h1 style={{ fontSize: '17px', fontWeight: 800, margin: 0 }}>Memberships &amp; PT Packages</h1>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '3px 0 0' }}>
          Select a package to pre-load into the front-desk renewal terminal.
        </p>
      </div>

      <div className="gym-grid-2">
        {GYM_PLANS.map((plan) => {
          const active = selectedPlanId === plan.id;
          return (
            <div
              key={plan.id}
              className="gym-card"
              style={{
                borderColor: active ? 'var(--primary)' : 'var(--border-color)',
                borderWidth: active ? '2px' : '1px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '10px'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-text)' }}>{plan.duration}</span>
                  <strong style={{ fontSize: '17px' }}>{formatInr(plan.price)}</strong>
                </div>
                <div style={{ fontWeight: 800, fontSize: '15px', marginTop: '4px' }}>{plan.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '3px' }}>{plan.perks}</div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(plan.id)}
                style={{
                  backgroundColor: 'var(--primary)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Assign for Renewal
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
// [SCREEN_END: plans]

// [SCREEN_START: renewals]
function RenewalsScreen({ members, selectedPlan, onRenewMember }) {
  const renewalQueue = members.filter((m) => m.status !== 'Active');
  const [targetMemberId, setTargetMemberId] = useState(
    renewalQueue[0]?.id || members[0].id
  );
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [discount, setDiscount] = useState(0);
  const [notice, setNotice] = useState('');

  const effectiveTarget = members.find((m) => m.id === targetMemberId) || members[0];
  const payable = Math.max(0, selectedPlan.price - discount);

  const handleRenew = () => {
    onRenewMember(effectiveTarget.id, selectedPlan.name);
    setNotice(`Renewed ${effectiveTarget.name} (${selectedPlan.name}) via ${paymentMode} for ${formatInr(payable)}.`);
  };

  return (
    <div className="gym-grid-2" style={{ alignItems: 'start' }}>
      <section className="gym-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h1 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>Renewal Queue ({renewalQueue.length})</h1>
        {renewalQueue.length === 0 ? (
          <div style={{ fontSize: '12.5px', color: 'var(--accent-text)', fontWeight: 600 }}>
            All members currently hold Active memberships!
          </div>
        ) : (
          renewalQueue.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setTargetMemberId(m.id)}
              style={{
                padding: '10px',
                borderRadius: '9px',
                textAlign: 'left',
                cursor: 'pointer',
                border: targetMemberId === m.id ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                backgroundColor: 'var(--surface-subtle)',
                color: 'var(--text-primary)'
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '13px' }}>{m.name} ({m.id})</div>
              <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                Current: {m.plan} · Status: {m.status}
              </div>
            </button>
          ))
        )}
      </section>

      <section className="gym-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <RefreshCw size={15} /> Process Renewal Checkout
        </h2>
        <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
          Member: <strong style={{ color: 'var(--text-primary)' }}>{effectiveTarget.name}</strong> · Package:{' '}
          <strong style={{ color: 'var(--text-primary)' }}>{selectedPlan.name}</strong>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          {[0, 300, 500].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDiscount(d)}
              style={{
                flex: 1,
                padding: '6px',
                borderRadius: '7px',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
                border: '1px solid var(--border-color)',
                backgroundColor: discount === d ? 'var(--primary)' : 'var(--surface-subtle)',
                color: discount === d ? '#FFFFFF' : 'var(--text-primary)'
              }}
            >
              {d === 0 ? 'No Promo' : `-${formatInr(d)}`}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          {['UPI', 'Card', 'Cash'].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setPaymentMode(mode)}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                border: '1px solid var(--border-color)',
                backgroundColor: paymentMode === mode ? 'var(--accent)' : 'var(--surface-subtle)',
                color: paymentMode === mode ? '#FFFFFF' : 'var(--text-primary)'
              }}
            >
              {mode}
            </button>
          ))}
        </div>

        {notice && (
          <div role="status" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)', padding: '9px', borderRadius: '8px', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle2 size={14} /> {notice}
          </div>
        )}

        <button
          type="button"
          onClick={handleRenew}
          style={{
            backgroundColor: 'var(--primary)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '9px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          <CreditCard size={15} /> Collect {formatInr(payable)} &amp; Activate
        </button>
      </section>
    </div>
  );
}
// [SCREEN_END: renewals]

export default function GymPOS({
  activeScreen = 'checkin',
  onScreenChange,
  previewTheme = 'light',
  device = 'desktop'
}) {
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [selectedPlanId, setSelectedPlanId] = useState('quarterly');

  const selectedPlan = GYM_PLANS.find((p) => p.id === selectedPlanId) || GYM_PLANS[1];

  const handleCheckIn = (memberId) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, checkedInToday: true } : m))
    );
  };

  const handleRenewMember = (memberId, planName) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === memberId ? { ...m, status: 'Active', plan: planName, expiry: '2027-12-10' } : m
      )
    );
  };

  return (
    <div className="gym-preview" data-theme={previewTheme} data-device={device}>
      <header className="gym-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '8px', backgroundColor: 'var(--primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Dumbbell size={16} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '13.5px' }}>IronPulse Club Desk</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Front-Desk Gym POS</div>
          </div>
        </div>

        <nav aria-label="Gym POS navigation" style={{ display: 'flex', gap: '6px' }}>
          {[
            { id: 'checkin', label: 'Check-In Desk' },
            { id: 'plans', label: 'Memberships' },
            { id: 'renewals', label: 'Renewals' }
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
        {activeScreen === 'checkin' && (
          <CheckInScreen members={members} onCheckIn={handleCheckIn} />
        )}
        {activeScreen === 'plans' && (
          <MembershipPlansScreen
            selectedPlanId={selectedPlanId}
            onSelectPlan={(id) => {
              setSelectedPlanId(id);
              onScreenChange?.('renewals');
            }}
          />
        )}
        {activeScreen === 'renewals' && (
          <RenewalsScreen
            members={members}
            selectedPlan={selectedPlan}
            onRenewMember={handleRenewMember}
          />
        )}
      </div>
    </div>
  );
}
