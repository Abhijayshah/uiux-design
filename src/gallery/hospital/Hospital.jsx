import { useMemo, useState } from 'react';
import {
  HeartPulse,
  PhoneCall,
  CalendarCheck,
  Search,
  Stethoscope,
  ShieldPlus,
  Clock,
  MapPin,
  Star,
  CheckCircle2,
  AlertCircle,
  UserRound
} from 'lucide-react';
import './hospital.css';

// [HELPERS_START]
const HOSPITAL_SPECIALTIES = [
  { id: 'Cardiology', desc: '24/7 angioplasty, ECG & heart failure clinic', doctorsCount: 6 },
  { id: 'Orthopedics', desc: 'Joint replacement, sports injury & spine care', doctorsCount: 5 },
  { id: 'Pediatrics', desc: 'Neonatal ICU, immunizations & child wellness', doctorsCount: 4 },
  { id: 'Neurology', desc: 'Stroke unit, EEG diagnostics & migraine clinic', doctorsCount: 3 }
];

const DOCTORS_DATA = [
  {
    id: 'dr-meera',
    name: 'Dr. Meera Nair',
    specialty: 'Cardiology',
    qualification: 'MD, DM (Cardiology) · 14 yrs exp',
    fee: 900,
    availability: 'Mon–Sat · 10:00 AM – 04:00 PM'
  },
  {
    id: 'dr-rohan',
    name: 'Dr. Rohan Malhotra',
    specialty: 'Orthopedics',
    qualification: 'MS (Ortho), Fellowship Joint Care · 11 yrs exp',
    fee: 800,
    availability: 'Mon–Fri · 09:30 AM – 02:30 PM'
  },
  {
    id: 'dr-ananya',
    name: 'Dr. Ananya Sen',
    specialty: 'Pediatrics',
    qualification: 'MD (Pediatrics), IAP Fellow · 9 yrs exp',
    fee: 700,
    availability: 'Daily · 10:30 AM – 06:00 PM'
  },
  {
    id: 'dr-vikram',
    name: 'Dr. Vikramjeet Gill',
    specialty: 'Neurology',
    qualification: 'MD, DM (Neurology) · 16 yrs exp',
    fee: 1100,
    availability: 'Tue–Sat · 11:00 AM – 05:00 PM'
  }
];

const HOSPITAL_SERVICES = [
  '24x7 Trauma & Emergency Wing',
  'NABL Accredited Pathology Lab',
  '3T MRI & Digital Radiology',
  'Cashless Insurance Helpdesk'
];

const PATIENT_TESTIMONIALS = [
  {
    name: 'Harpreet Kaur',
    visit: 'Cardiology OPD',
    quote: 'Booked my father’s consultation in two minutes and had zero waiting delay at reception.'
  },
  {
    name: 'Sandeep Verma',
    visit: 'Orthopedics Follow-up',
    quote: 'Transparent ₹800 consultation fee upfront and clear physiotherapy recovery instructions.'
  }
];

const TIME_SLOTS = ['09:30 AM', '11:00 AM', '02:30 PM', '05:00 PM'];

function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
// [HELPERS_END]

// [SCREEN_START: home]
function HomeScreen({ onNavigate, onBookDoctor }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Hero Section */}
      <section className="hospital-hero">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--accent-text)',
              backgroundColor: 'var(--accent-soft)',
              padding: '4px 10px',
              borderRadius: '999px',
              width: 'fit-content'
            }}
          >
            <HeartPulse size={14} /> NABH Accredited Multi-Specialty Care
          </span>

          <h1 style={{ fontSize: '26px', fontWeight: 700, lineHeight: 1.2, margin: 0 }}>
            Compassionate Specialist Care, Without the Waiting Room Uncertainty
          </h1>

          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', margin: 0 }}>
            Arogya Care Hospital connects patients in Chandigarh with senior specialists,
            transparent OPD consultation fees starting at ₹700, and instant slot confirmation.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '4px' }}>
            <button
              type="button"
              onClick={() => onNavigate('book-appointment')}
              className="hospital-btn-accent"
            >
              <CalendarCheck size={15} /> Book Appointment
            </button>
            <button
              type="button"
              onClick={() => onNavigate('find-doctor')}
              className="hospital-btn-outline"
            >
              <Search size={15} /> Find a Doctor
            </button>
          </div>
        </div>

        <div className="hospital-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--primary-text)' }}>
            24x7 Emergency &amp; OPD Highlights
          </div>
          {HOSPITAL_SERVICES.map((service) => (
            <div
              key={service}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12.5px',
                color: 'var(--text-secondary)'
              }}
            >
              <ShieldPlus size={15} style={{ color: 'var(--primary-text)', flexShrink: 0 }} />
              <span>{service}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Medical Specialties */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 700, margin: 0 }}>Medical Specialties</h2>
          <button
            type="button"
            onClick={() => onNavigate('find-doctor')}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--primary-text)',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            View all doctors &rarr;
          </button>
        </div>

        <div className="hospital-grid-4">
          {HOSPITAL_SPECIALTIES.map((spec) => (
            <div key={spec.id} className="hospital-card" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Stethoscope size={16} style={{ color: 'var(--primary-text)' }} />
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  {spec.doctorsCount} Specialists
                </span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '14px' }}>{spec.id}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{spec.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Doctors */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 700, margin: 0 }}>Featured Senior Doctors</h2>
        <div className="hospital-grid-2">
          {DOCTORS_DATA.slice(0, 2).map((doc) => (
            <div key={doc.id} className="hospital-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--primary-soft)',
                    color: 'var(--primary-text)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <UserRound size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14px' }}>{doc.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {doc.specialty} · {formatInr(doc.fee)} OPD
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBookDoctor(doc)}
                className="hospital-btn-primary"
                style={{ padding: '7px 12px', fontSize: '12px' }}
              >
                Book Slot
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials & Contact */}
      <section className="hospital-grid-2">
        <div className="hospital-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, margin: 0 }}>Patient Experiences</h3>
          {PATIENT_TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              style={{
                backgroundColor: 'var(--surface-subtle)',
                padding: '10px 12px',
                borderRadius: '10px',
                fontSize: '12px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px', color: 'var(--accent-text)', fontWeight: 600 }}>
                <Star size={12} fill="currentColor" /> {t.name} · {t.visit}
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>&ldquo;{t.quote}&rdquo;</div>
            </div>
          ))}
        </div>

        <div className="hospital-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, margin: 0 }}>Contact &amp; OPD Hours</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={15} style={{ color: 'var(--primary-text)', flexShrink: 0 }} />
              <span>Sector 16 Medical Avenue, Chandigarh 160015</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PhoneCall size={15} style={{ color: 'var(--accent-text)', flexShrink: 0 }} />
              <span>OPD Helpline: +91 172 555 0140 (Emergency: 108)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={15} style={{ color: 'var(--primary-text)', flexShrink: 0 }} />
              <span>OPD Timings: Mon–Sat, 09:00 AM – 06:30 PM</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
// [SCREEN_END: home]

// [SCREEN_START: find-doctor]
function FindDoctorScreen({ onBookDoctor }) {
  const [query, setQuery] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCTORS_DATA.filter((doc) => {
      const matchesSpec = specialtyFilter === 'All' || doc.specialty === specialtyFilter;
      if (!matchesSpec) return false;
      if (!q) return true;
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.qualification.toLowerCase().includes(q)
      );
    });
  }, [query, specialtyFilter]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="hospital-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>Find a Specialist Doctor</h1>
          <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
            Filter by medical department, compare OPD consultation fees, and book an instant slot.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <div style={{ flex: '1 1 220px', position: 'relative' }}>
            <input
              type="search"
              aria-label="Search doctors"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search doctor name or qualification..."
              className="hospital-input"
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {['All', ...HOSPITAL_SPECIALTIES.map((s) => s.id)].map((spec) => {
              const active = specialtyFilter === spec;
              return (
                <button
                  key={spec}
                  type="button"
                  onClick={() => setSpecialtyFilter(spec)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: '1px solid var(--border-color)',
                    backgroundColor: active ? 'var(--primary)' : 'var(--surface)',
                    color: active ? 'var(--on-primary)' : 'var(--text-secondary)'
                  }}
                >
                  {spec}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filteredDoctors.length > 0 ? (
        <div className="hospital-grid-2">
          {filteredDoctors.map((doc) => (
            <article
              key={doc.id}
              className="hospital-card"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '3px 9px',
                      borderRadius: '999px',
                      backgroundColor: 'var(--primary-soft)',
                      color: 'var(--primary-text)'
                    }}
                  >
                    {doc.specialty}
                  </span>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent-text)' }}>
                    {formatInr(doc.fee)} Fee
                  </span>
                </div>

                <h2 style={{ fontSize: '16px', fontWeight: 700, margin: '4px 0 0' }}>{doc.name}</h2>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>
                  {doc.qualification}
                </p>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                  <Clock size={13} style={{ color: 'var(--primary-text)' }} />
                  <span>{doc.availability}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBookDoctor(doc)}
                className="hospital-btn-accent"
                style={{ width: '100%' }}
              >
                <CalendarCheck size={14} /> Book Appointment
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="hospital-card" style={{ textAlign: 'center', padding: '28px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
            No specialists matched &ldquo;{query}&rdquo;. Clear filters to see all available doctors.
          </p>
        </div>
      )}
    </div>
  );
}
// [SCREEN_END: find-doctor]

// [SCREEN_START: book-appointment]
function BookAppointmentScreen({ preselectedDoctor }) {
  const initialDoc = preselectedDoctor || DOCTORS_DATA[0];
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialty, setSpecialty] = useState(initialDoc.specialty);
  const [doctorId, setDoctorId] = useState(initialDoc.id);
  const [date, setDate] = useState('2026-12-12');
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  const doctorsForSpecialty = useMemo(
    () => DOCTORS_DATA.filter((d) => d.specialty === specialty),
    [specialty]
  );

  const activeDoctor =
    DOCTORS_DATA.find((d) => d.id === doctorId) || doctorsForSpecialty[0] || DOCTORS_DATA[0];

  const handleSpecialtyChange = (nextSpec) => {
    setSpecialty(nextSpec);
    const firstMatch = DOCTORS_DATA.find((d) => d.specialty === nextSpec);
    if (firstMatch) setDoctorId(firstMatch.id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (patientName.trim().length < 2) {
      nextErrors.patientName = 'Enter patient full name (at least 2 characters).';
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
    }
    if (!date) {
      nextErrors.date = 'Select a preferred appointment date.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setConfirmation({
      refId: `ACH-${Math.floor(10000 + Math.random() * 90000)}`,
      patientName: patientName.trim(),
      phone: phone.trim(),
      doctor: activeDoctor,
      date,
      slot
    });
  };

  if (confirmation) {
    return (
      <div
        role="status"
        className="hospital-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          maxWidth: '560px',
          margin: '0 auto'
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'var(--success-bg)',
            color: 'var(--success-text)',
            padding: '8px 12px',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: 700,
            width: 'fit-content'
          }}
        >
          <CheckCircle2 size={16} /> Appointment Confirmed (Simulated)
        </div>

        <h2 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>
          Booking Reference: {confirmation.refId}
        </h2>

        <div
          style={{
            backgroundColor: 'var(--surface-subtle)',
            padding: '14px',
            borderRadius: '12px',
            fontSize: '13px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
          }}
        >
          <div><strong>Patient:</strong> {confirmation.patientName} ({confirmation.phone})</div>
          <div><strong>Specialist:</strong> {confirmation.doctor.name} ({confirmation.doctor.specialty})</div>
          <div><strong>Date &amp; Slot:</strong> {confirmation.date} at {confirmation.slot}</div>
          <div><strong>OPD Consultation Fee:</strong> {formatInr(confirmation.doctor.fee)} (pay at desk)</div>
        </div>

        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setPatientName('');
            setPhone('');
            setNotes('');
          }}
          className="hospital-btn-primary"
          style={{ width: 'fit-content' }}
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="hospital-grid-2" style={{ alignItems: 'start' }}>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="hospital-card"
        style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <h1 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Book OPD Appointment</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label htmlFor="hosp-patient-name" style={{ fontSize: '12px', fontWeight: 600 }}>
            Patient Full Name *
          </label>
          <input
            id="hosp-patient-name"
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="e.g. Aarav Sharma"
            className="hospital-input"
          />
          {errors.patientName && (
            <span role="alert" style={{ fontSize: '11px', color: 'var(--error-text)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <AlertCircle size={12} /> {errors.patientName}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label htmlFor="hosp-phone" style={{ fontSize: '12px', fontWeight: 600 }}>
            Mobile Number (10 digits) *
          </label>
          <input
            id="hosp-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="9876543210"
            className="hospital-input"
          />
          {errors.phone && (
            <span role="alert" style={{ fontSize: '11px', color: 'var(--error-text)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <AlertCircle size={12} /> {errors.phone}
            </span>
          )}
        </div>

        <div className="hospital-grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label htmlFor="hosp-specialty" style={{ fontSize: '12px', fontWeight: 600 }}>
              Specialty
            </label>
            <select
              id="hosp-specialty"
              value={specialty}
              onChange={(e) => handleSpecialtyChange(e.target.value)}
              className="hospital-input"
            >
              {HOSPITAL_SPECIALTIES.map((s) => (
                <option key={s.id} value={s.id}>{s.id}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label htmlFor="hosp-doctor" style={{ fontSize: '12px', fontWeight: 600 }}>
              Doctor
            </label>
            <select
              id="hosp-doctor"
              value={activeDoctor.id}
              onChange={(e) => setDoctorId(e.target.value)}
              className="hospital-input"
            >
              {doctorsForSpecialty.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label htmlFor="hosp-date" style={{ fontSize: '12px', fontWeight: 600 }}>
            Preferred Date *
          </label>
          <input
            id="hosp-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="hospital-input"
          />
          {errors.date && (
            <span role="alert" style={{ fontSize: '11px', color: 'var(--error-text)' }}>
              {errors.date}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '12px', fontWeight: 600 }}>Available Time Slots</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {TIME_SLOTS.map((t) => {
              const selected = slot === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSlot(t)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: '1px solid var(--border-color)',
                    backgroundColor: selected ? 'var(--primary)' : 'var(--surface-subtle)',
                    color: selected ? 'var(--on-primary)' : 'var(--text-primary)'
                  }}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label htmlFor="hosp-notes" style={{ fontSize: '12px', fontWeight: 600 }}>
            Reason for Visit (Optional)
          </label>
          <textarea
            id="hosp-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Brief symptoms or follow-up details..."
            className="hospital-input"
          />
        </div>

        <button type="submit" className="hospital-btn-accent" style={{ marginTop: '4px' }}>
          <CalendarCheck size={15} /> Confirm Appointment
        </button>
      </form>

      <aside className="hospital-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--primary-text)', textTransform: 'uppercase' }}>
          Consultation Summary
        </div>
        <div style={{ fontSize: '16px', fontWeight: 700 }}>{activeDoctor.name}</div>
        <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
          {activeDoctor.qualification}
        </div>
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '13px'
          }}
        >
          <span style={{ color: 'var(--text-secondary)' }}>OPD Fee</span>
          <strong style={{ color: 'var(--accent-text)' }}>{formatInr(activeDoctor.fee)}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Selected Slot</span>
          <strong>{date || '—'} · {slot}</strong>
        </div>
      </aside>
    </div>
  );
}
// [SCREEN_END: book-appointment]

export default function Hospital({
  activeScreen = 'home',
  onScreenChange,
  previewTheme = 'light',
  device = 'desktop'
}) {
  const [selectedDoctor, setSelectedDoctor] = useState(DOCTORS_DATA[0]);

  const handleBookDoctor = (doc) => {
    setSelectedDoctor(doc);
    onScreenChange?.('book-appointment');
  };

  return (
    <div
      className="hospital-preview"
      data-theme={previewTheme}
      data-device={device}
    >
      {/* Hospital Website Top Navigation */}
      <header className="hospital-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '10px',
              backgroundColor: 'var(--primary)',
              color: 'var(--on-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <HeartPulse size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '14px', lineHeight: 1.2 }}>
              Arogya Care Hospital
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
              24x7 Multi-Specialty · Chandigarh
            </div>
          </div>
        </div>

        <nav aria-label="Hospital navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'home', label: 'Home' },
            { id: 'find-doctor', label: 'Find a Doctor' },
            { id: 'book-appointment', label: 'Book Appointment' }
          ].map((item) => {
            const active = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onScreenChange?.(item.id)}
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
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <div style={{ padding: device === 'mobile' ? '14px' : '20px' }}>
        {activeScreen === 'home' && (
          <HomeScreen onNavigate={onScreenChange} onBookDoctor={handleBookDoctor} />
        )}
        {activeScreen === 'find-doctor' && (
          <FindDoctorScreen onBookDoctor={handleBookDoctor} />
        )}
        {activeScreen === 'book-appointment' && (
          <BookAppointmentScreen preselectedDoctor={selectedDoctor} />
        )}
      </div>
    </div>
  );
}
