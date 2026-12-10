import { useMemo, useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Building2,
  HeartHandshake,
  AlertCircle,
  Search
} from 'lucide-react';
import './health-insurance.css';

// [HELPERS_START]
const INSURANCE_PLANS = [
  {
    id: 'essential',
    name: 'Essential Care',
    badge: 'Value',
    baseMonthly: 640,
    claimRatio: '97.4%',
    roomCap: 'Single Private Room',
    ncbBonus: '25% per claim-free year',
    maternity: 'Not included',
    restoration: '100% once a year'
  },
  {
    id: 'family-plus',
    name: 'Family Shield Plus',
    badge: 'Popular',
    baseMonthly: 980,
    claimRatio: '98.8%',
    roomCap: 'No Room Rent Capping',
    ncbBonus: '50% up to 100%',
    maternity: 'After 24 months',
    restoration: 'Unlimited restoration'
  },
  {
    id: 'platinum',
    name: 'Zero-Deduct Platinum',
    badge: 'Comprehensive',
    baseMonthly: 1490,
    claimRatio: '99.2%',
    roomCap: 'Suite / Any Room',
    ncbBonus: '100% cumulative',
    maternity: 'Covered + Newborn',
    restoration: 'Unlimited + Consumables'
  }
];

const NETWORK_HOSPITALS = [
  { name: 'Arogya Care Multi-Specialty', city: 'Chandigarh', cashless: 'Instant e-Card' },
  { name: 'Fortis Heart Institute', city: 'Mohali', cashless: '24x7 Desk' },
  { name: 'Indraprastha Metro Hospital', city: 'Delhi', cashless: 'Instant e-Card' },
  { name: 'Sahyadri Surgical Center', city: 'Mumbai', cashless: '24x7 Desk' }
];

function computeMonthlyPremium(baseMonthly, familySize, coverLakhs, riders) {
  const familyMultiplier = familySize === 'self' ? 1 : familySize === 'couple' ? 1.65 : 2.1;
  const coverMultiplier = coverLakhs === 5 ? 1 : coverLakhs === 10 ? 1.45 : 1.95;
  const riderCost = (riders.critical ? 240 : 0) + (riders.opd ? 190 : 0);
  return Math.round(baseMonthly * familyMultiplier * coverMultiplier + riderCost);
}

function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
// [HELPERS_END]

// [SCREEN_START: plans]
function PlansScreen({
  familySize,
  onFamilyChange,
  coverLakhs,
  onCoverChange,
  riders,
  selectedPlanId,
  onSelectPlan
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <section
        className="insurance-card"
        style={{
          background: 'linear-gradient(135deg, var(--surface) 0%, var(--primary-soft) 100%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-text)' }}>
            98.8% Cashless Claim Settlement · 12,400+ Hospitals
          </span>
          <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--primary-text)' }}>
            Sec 80D Tax Eligible
          </span>
        </div>
        <h1 style={{ fontSize: '22px', fontWeight: 700, margin: 0 }}>
          Tailored Health Coverage for Your Family
        </h1>

        <div className="insurance-grid-2">
          <div>
            <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Who needs coverage?
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {[
                { id: 'self', label: 'Self (1 Adult)' },
                { id: 'couple', label: 'Couple (2 Adults)' },
                { id: 'family', label: 'Family (2A + 2C)' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onFamilyChange(opt.id)}
                  style={{
                    padding: '7px 11px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: '1px solid var(--border-color)',
                    backgroundColor: familySize === opt.id ? 'var(--primary)' : 'var(--surface)',
                    color: familySize === opt.id ? 'var(--on-primary)' : 'var(--text-primary)'
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Sum Insured
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {[5, 10, 25].map((lakh) => (
                <button
                  key={lakh}
                  type="button"
                  onClick={() => onCoverChange(lakh)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: '1px solid var(--border-color)',
                    backgroundColor: coverLakhs === lakh ? 'var(--accent)' : 'var(--surface)',
                    color: coverLakhs === lakh ? 'var(--on-accent)' : 'var(--text-primary)'
                  }}
                >
                  ₹{lakh} Lakh
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="insurance-grid-3">
        {INSURANCE_PLANS.map((plan) => {
          const monthly = computeMonthlyPremium(plan.baseMonthly, familySize, coverLakhs, riders);
          const selected = selectedPlanId === plan.id;
          return (
            <article
              key={plan.id}
              className="insurance-card"
              style={{
                borderColor: selected ? 'var(--primary)' : 'var(--border-color)',
                borderWidth: selected ? '2px' : '1px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontSize: '10.5px',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '999px',
                      backgroundColor: 'var(--primary-soft)',
                      color: 'var(--primary-text)'
                    }}
                  >
                    {plan.badge}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--accent-text)', fontWeight: 700 }}>
                    {plan.claimRatio} Settled
                  </span>
                </div>
                <h2 style={{ fontSize: '16px', fontWeight: 700, margin: 0 }}>{plan.name}</h2>
                <div>
                  <span style={{ fontSize: '22px', fontWeight: 800 }}>{formatInr(monthly)}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}> / month</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li>{plan.roomCap}</li>
                  <li>NCB: {plan.ncbBonus}</li>
                  <li>{plan.restoration}</li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(plan.id)}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: '9px',
                  border: 'none',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: selected ? 'var(--accent)' : 'var(--primary)',
                  color: '#FFFFFF'
                }}
              >
                {selected ? 'Selected · Get Quote' : 'Choose Plan'}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
// [SCREEN_END: plans]

// [SCREEN_START: compare]
function CompareScreen({ familySize, coverLakhs, riders, onToggleRider, onProceed }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="insurance-card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Compare Policy Benefits</h1>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
            Toggle optional riders to recalculate ₹{coverLakhs}L coverage estimates live.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, backgroundColor: 'var(--surface-subtle)', padding: '6px 10px', borderRadius: '8px', cursor: 'pointer' }}>
            <input type="checkbox" checked={riders.critical} onChange={() => onToggleRider('critical')} />
            Critical Illness (+₹240/mo)
          </label>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, backgroundColor: 'var(--surface-subtle)', padding: '6px 10px', borderRadius: '8px', cursor: 'pointer' }}>
            <input type="checkbox" checked={riders.opd} onChange={() => onToggleRider('opd')} />
            OPD &amp; Lab Rider (+₹190/mo)
          </label>
        </div>
      </div>

      <div className="insurance-card insurance-table-wrap">
        <table className="insurance-table">
          <thead>
            <tr>
              <th>Benefit</th>
              {INSURANCE_PLANS.map((p) => (
                <th key={p.id}>{p.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Monthly Premium</strong></td>
              {INSURANCE_PLANS.map((p) => (
                <td key={p.id} style={{ fontWeight: 800, color: 'var(--primary-text)' }}>
                  {formatInr(computeMonthlyPremium(p.baseMonthly, familySize, coverLakhs, riders))}
                </td>
              ))}
            </tr>
            <tr>
              <td>Room Rent</td>
              {INSURANCE_PLANS.map((p) => <td key={p.id}>{p.roomCap}</td>)}
            </tr>
            <tr>
              <td>No-Claim Bonus</td>
              {INSURANCE_PLANS.map((p) => <td key={p.id}>{p.ncbBonus}</td>)}
            </tr>
            <tr>
              <td>Maternity Cover</td>
              {INSURANCE_PLANS.map((p) => <td key={p.id}>{p.maternity}</td>)}
            </tr>
            <tr>
              <td>Sum Restoration</td>
              {INSURANCE_PLANS.map((p) => <td key={p.id}>{p.restoration}</td>)}
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={onProceed}
          style={{
            backgroundColor: 'var(--accent)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 16px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          Proceed to Instant Quote &rarr;
        </button>
      </div>
    </div>
  );
}
// [SCREEN_END: compare]

// [SCREEN_START: quote]
function QuoteScreen({ selectedPlan, familySize, coverLakhs, riders }) {
  const [proposerName, setProposerName] = useState('');
  const [pincode, setPincode] = useState('160015');
  const [mobile, setMobile] = useState('');
  const [cityQuery, setCityQuery] = useState('');
  const [errors, setErrors] = useState({});
  const [quoteId, setQuoteId] = useState('');

  const monthly = computeMonthlyPremium(selectedPlan.baseMonthly, familySize, coverLakhs, riders);
  const annual = Math.round(monthly * 12 * 0.92);

  const matchingHospitals = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    return NETWORK_HOSPITALS.filter(
      (h) => !q || h.city.toLowerCase().includes(q) || h.name.toLowerCase().includes(q)
    );
  }, [cityQuery]);

  const handleGenerateQuote = (e) => {
    e.preventDefault();
    const nextErr = {};
    if (proposerName.trim().length < 2) nextErr.proposerName = 'Enter proposer full name.';
    if (!/^\d{6}$/.test(pincode.trim())) nextErr.pincode = 'Enter a valid 6-digit pincode.';
    if (!/^[6-9]\d{9}$/.test(mobile.trim())) nextErr.mobile = 'Enter a valid 10-digit mobile number.';
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;
    setQuoteId(`SUR-${coverLakhs}L-${pincode.trim()}`);
  };

  return (
    <div className="insurance-grid-2" style={{ alignItems: 'start' }}>
      <form onSubmit={handleGenerateQuote} noValidate className="insurance-card" style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
        <h1 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Generate Instant Policy Quote</h1>
        <div style={{ fontSize: '12px', color: 'var(--primary-text)', fontWeight: 600 }}>
          {selectedPlan.name} · ₹{coverLakhs}L Cover · {formatInr(monthly)}/mo ({formatInr(annual)}/yr)
        </div>

        <div>
          <label htmlFor="ins-name" style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
            Proposer Full Name *
          </label>
          <input id="ins-name" type="text" value={proposerName} onChange={(e) => setProposerName(e.target.value)} placeholder="e.g. Neha Kapoor" className="insurance-input" />
          {errors.proposerName && <span role="alert" style={{ fontSize: '11px', color: 'var(--error-text)' }}><AlertCircle size={11} style={{ display: 'inline' }} /> {errors.proposerName}</span>}
        </div>

        <div className="insurance-grid-2">
          <div>
            <label htmlFor="ins-pin" style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
              Pincode *
            </label>
            <input id="ins-pin" type="text" value={pincode} onChange={(e) => setPincode(e.target.value)} className="insurance-input" />
            {errors.pincode && <span role="alert" style={{ fontSize: '11px', color: 'var(--error-text)' }}>{errors.pincode}</span>}
          </div>
          <div>
            <label htmlFor="ins-mob" style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
              Mobile *
            </label>
            <input id="ins-mob" type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="9876543210" className="insurance-input" />
            {errors.mobile && <span role="alert" style={{ fontSize: '11px', color: 'var(--error-text)' }}>{errors.mobile}</span>}
          </div>
        </div>

        {quoteId && (
          <div role="status" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)', padding: '10px', borderRadius: '9px', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle2 size={15} /> Quote Locked: {quoteId} (Educational demo only)
          </div>
        )}

        <button
          type="submit"
          style={{
            backgroundColor: 'var(--primary)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          Lock Annual Quote ({formatInr(annual)}/yr)
        </button>
      </form>

      <aside className="insurance-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ fontWeight: 700, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Building2 size={16} style={{ color: 'var(--primary-text)' }} /> Cashless Hospital Locator
        </div>
        <div style={{ position: 'relative' }}>
          <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="search"
            aria-label="Filter cashless hospitals by city"
            value={cityQuery}
            onChange={(e) => setCityQuery(e.target.value)}
            placeholder="Filter by city (Chandigarh, Delhi, Mumbai)..."
            className="insurance-input"
            style={{ paddingLeft: '28px' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {matchingHospitals.map((h) => (
            <div key={h.name} style={{ backgroundColor: 'var(--surface-subtle)', padding: '9px 11px', borderRadius: '9px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
              <div>
                <div style={{ fontWeight: 700 }}>{h.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{h.city}</div>
              </div>
              <span style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--accent-text)' }}>{h.cashless}</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
// [SCREEN_END: quote]

export default function HealthInsurance({
  activeScreen = 'plans',
  onScreenChange,
  previewTheme = 'light',
  device = 'desktop'
}) {
  const [familySize, setFamilySize] = useState('family');
  const [coverLakhs, setCoverLakhs] = useState(10);
  const [riders, setRiders] = useState({ critical: false, opd: true });
  const [selectedPlanId, setSelectedPlanId] = useState('family-plus');

  const selectedPlan =
    INSURANCE_PLANS.find((p) => p.id === selectedPlanId) || INSURANCE_PLANS[1];

  return (
    <div className="insurance-preview" data-theme={previewTheme} data-device={device}>
      <header className="insurance-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '9px', backgroundColor: 'var(--primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheck size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '14px' }}>Suraksha Shield Health</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <HeartHandshake size={12} /> Cashless Family Protection
            </div>
          </div>
        </div>

        <nav aria-label="Insurance navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'plans', label: 'Plan Finder' },
            { id: 'compare', label: 'Compare Cover' },
            { id: 'quote', label: 'Instant Quote' }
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
        {activeScreen === 'plans' && (
          <PlansScreen
            familySize={familySize}
            onFamilyChange={setFamilySize}
            coverLakhs={coverLakhs}
            onCoverChange={setCoverLakhs}
            riders={riders}
            selectedPlanId={selectedPlanId}
            onSelectPlan={(id) => {
              setSelectedPlanId(id);
              onScreenChange?.('quote');
            }}
          />
        )}
        {activeScreen === 'compare' && (
          <CompareScreen
            familySize={familySize}
            coverLakhs={coverLakhs}
            riders={riders}
            onToggleRider={(key) => setRiders((prev) => ({ ...prev, [key]: !prev[key] }))}
            onProceed={() => onScreenChange?.('quote')}
          />
        )}
        {activeScreen === 'quote' && (
          <QuoteScreen
            selectedPlan={selectedPlan}
            familySize={familySize}
            coverLakhs={coverLakhs}
            riders={riders}
          />
        )}
      </div>
    </div>
  );
}
