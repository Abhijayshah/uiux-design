import { useMemo, useState } from 'react';
import { KeyRound, Sparkles, Receipt, CheckCircle2, Plus } from 'lucide-react';
import './hotel-management.css';

// [HELPERS_START]
const INITIAL_ROOMS = [
  { room: '101', type: 'Deluxe', status: 'Occupied', guest: 'Anil Deshmukh', nights: 2, rate: 5500, charges: 1200, housekeeper: 'Sunita', vip: true },
  { room: '102', type: 'Deluxe', status: 'Clean', guest: '—', nights: 0, rate: 5500, charges: 0, housekeeper: 'Sunita', vip: false },
  { room: '103', type: 'Suite', status: 'Dirty', guest: 'Checked Out', nights: 0, rate: 9200, charges: 0, housekeeper: 'Ramesh', vip: true },
  { room: '201', type: 'Suite', status: 'Occupied', guest: 'Meenakshi Iyer', nights: 3, rate: 9200, charges: 2450, housekeeper: 'Ramesh', vip: false },
  { room: '202', type: 'Executive', status: 'Clean', guest: '—', nights: 0, rate: 7100, charges: 0, housekeeper: 'Kavita', vip: false },
  { room: '203', type: 'Executive', status: 'Dirty', guest: 'Checked Out', nights: 0, rate: 7100, charges: 0, housekeeper: 'Kavita', vip: false }
];

function computeFolioTotal(room) {
  return room.rate * room.nights + room.charges;
}

function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
// [HELPERS_END]

// [SCREEN_START: rack]
function RoomRackScreen({ rooms, selectedRoomNo, onSelectRoom, onCheckIn, onCheckOut }) {
  const [filterStatus, setFilterStatus] = useState('All');
  const [walkInGuest, setWalkInGuest] = useState('Pranav Joshi');

  const visibleRooms = useMemo(
    () => (filterStatus === 'All' ? rooms : rooms.filter((r) => r.status === filterStatus)),
    [rooms, filterStatus]
  );

  const selectedRoom = rooms.find((r) => r.room === selectedRoomNo) || rooms[0];

  return (
    <div className="pms-rack-layout">
      <section className="pms-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <h1 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>Front-Desk Room Rack</h1>
          <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
            {['All', 'Occupied', 'Clean', 'Dirty'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilterStatus(st)}
                style={{
                  padding: '5px 10px',
                  borderRadius: '7px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: filterStatus === st ? 'var(--primary)' : 'var(--surface-subtle)',
                  color: filterStatus === st ? '#FFFFFF' : 'var(--text-primary)'
                }}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="pms-room-grid">
          {visibleRooms.map((r) => {
            const isSelected = r.room === selectedRoom.room;
            const badge =
              r.status === 'Clean'
                ? { bg: 'var(--clean-bg)', color: 'var(--clean-text)' }
                : r.status === 'Occupied'
                  ? { bg: 'var(--primary-soft)', color: 'var(--primary-text)' }
                  : { bg: 'var(--dirty-bg)', color: 'var(--dirty-text)' };

            return (
              <button
                key={r.room}
                type="button"
                onClick={() => onSelectRoom(r.room)}
                style={{
                  padding: '10px',
                  borderRadius: '10px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                  backgroundColor: 'var(--surface-subtle)',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontFamily: 'monospace', fontSize: '14px' }}>RM {r.room}</strong>
                  <span style={{ fontSize: '10px', fontWeight: 700, padding: '2px 7px', borderRadius: '999px', backgroundColor: badge.bg, color: badge.color }}>
                    {r.status}
                  </span>
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>{r.type} · {formatInr(r.rate)}</div>
                <div style={{ fontSize: '11.5px', fontWeight: 600 }}>{r.guest}</div>
              </button>
            );
          })}
        </div>
      </section>

      <aside className="pms-card" style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
        <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--primary-text)' }}>
          Room {selectedRoom.room} Drawer ({selectedRoom.type})
        </div>
        <div style={{ fontSize: '14px', fontWeight: 700 }}>Status: {selectedRoom.status}</div>
        <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
          Guest: <strong style={{ color: 'var(--text-primary)' }}>{selectedRoom.guest}</strong>
        </div>
        <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
          Tariff: {formatInr(selectedRoom.rate)} / night
        </div>

        {selectedRoom.status === 'Clean' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--border-color)', paddingTop: '10px' }}>
            <input
              type="text"
              aria-label="Check-in guest name"
              value={walkInGuest}
              onChange={(e) => setWalkInGuest(e.target.value)}
              placeholder="Guest full name"
              className="pms-input"
            />
            <button
              type="button"
              onClick={() => walkInGuest.trim() && onCheckIn(selectedRoom.room, walkInGuest.trim())}
              style={{
                backgroundColor: 'var(--primary)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                padding: '9px 12px',
                fontSize: '12.5px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Check In Guest (2 Nights)
            </button>
          </div>
        )}

        {selectedRoom.status === 'Occupied' && (
          <button
            type="button"
            onClick={() => onCheckOut(selectedRoom.room)}
            style={{
              backgroundColor: 'var(--accent)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '8px',
              padding: '9px 12px',
              fontSize: '12.5px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Check Out &amp; Mark Dirty
          </button>
        )}

        {selectedRoom.status === 'Dirty' && (
          <div style={{ fontSize: '12px', color: 'var(--dirty-text)', fontWeight: 600 }}>
            Send to Housekeeping tab to mark Room {selectedRoom.room} Clean &amp; Ready.
          </div>
        )}
      </aside>
    </div>
  );
}
// [SCREEN_END: rack]

// [SCREEN_START: housekeeping]
function HousekeepingScreen({ rooms, onMarkClean }) {
  const dirtyRooms = rooms.filter((r) => r.status === 'Dirty');

  return (
    <div className="pms-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div>
        <h1 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>Housekeeping Turnover Queue</h1>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
          Rooms cleared here sync immediately to the Front-Desk Room Rack.
        </p>
      </div>

      {dirtyRooms.length === 0 ? (
        <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: 'var(--clean-bg)', color: 'var(--clean-text)', fontSize: '13px', fontWeight: 700 }}>
          All checkout rooms are inspected and clean!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {dirtyRooms.map((r) => (
            <div
              key={r.room}
              style={{
                backgroundColor: 'var(--surface-subtle)',
                borderRadius: '10px',
                padding: '11px 13px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <strong style={{ fontFamily: 'monospace' }}>Room {r.room}</strong>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>{r.type}</span>
                  {r.vip && (
                    <span style={{ fontSize: '10px', fontWeight: 700, padding: '2px 7px', borderRadius: '999px', backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}>
                      VIP Arrival Priority
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Assigned Attendant: {r.housekeeper}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onMarkClean(r.room)}
                style={{
                  backgroundColor: 'var(--primary)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <CheckCircle2 size={14} /> Mark Clean
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
// [SCREEN_END: housekeeping]

// [SCREEN_START: folios]
function FoliosScreen({ rooms, onAddCharge }) {
  const occupied = rooms.filter((r) => r.status === 'Occupied');
  const [extraAmount, setExtraAmount] = useState(650);

  return (
    <div className="pms-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <h1 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>In-House Guest Folios ({occupied.length})</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
          <span>Quick Incidental (₹):</span>
          <input
            type="number"
            min={100}
            step={50}
            aria-label="Incidental charge amount"
            value={extraAmount}
            onChange={(e) => setExtraAmount(Math.max(100, Number(e.target.value) || 100))}
            className="pms-input"
            style={{ width: '90px' }}
          />
        </div>
      </div>

      {occupied.map((r) => (
        <div
          key={r.room}
          style={{
            backgroundColor: 'var(--surface-subtle)',
            borderRadius: '10px',
            padding: '12px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
            fontSize: '12.5px'
          }}
        >
          <div>
            <div style={{ fontWeight: 800 }}>Room {r.room} &mdash; {r.guest}</div>
            <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
              Room ({r.nights}N &times; {formatInr(r.rate)}) + Incidentals ({formatInr(r.charges)})
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <strong style={{ fontSize: '15px', color: 'var(--primary-text)' }}>
              {formatInr(computeFolioTotal(r))}
            </strong>
            <button
              type="button"
              onClick={() => onAddCharge(r.room, extraAmount)}
              style={{
                backgroundColor: 'var(--accent)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                padding: '6px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <Plus size={13} /> Post Dining/Spa
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
// [SCREEN_END: folios]

export default function HotelManagement({
  activeScreen = 'rack',
  onScreenChange,
  previewTheme = 'light',
  device = 'desktop'
}) {
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [selectedRoomNo, setSelectedRoomNo] = useState('101');

  const handleCheckIn = (roomNo, guestName) => {
    setRooms((prev) =>
      prev.map((r) =>
        r.room === roomNo
          ? { ...r, status: 'Occupied', guest: guestName, nights: 2, charges: 0 }
          : r
      )
    );
  };

  const handleCheckOut = (roomNo) => {
    setRooms((prev) =>
      prev.map((r) =>
        r.room === roomNo ? { ...r, status: 'Dirty', guest: 'Checked Out', nights: 0, charges: 0 } : r
      )
    );
  };

  const handleMarkClean = (roomNo) => {
    setRooms((prev) =>
      prev.map((r) => (r.room === roomNo ? { ...r, status: 'Clean', guest: '—' } : r))
    );
  };

  const handleAddCharge = (roomNo, amount) => {
    setRooms((prev) =>
      prev.map((r) => (r.room === roomNo ? { ...r, charges: r.charges + amount } : r))
    );
  };

  return (
    <div className="pms-preview" data-theme={previewTheme} data-device={device}>
      <header className="pms-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '8px', backgroundColor: 'var(--primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <KeyRound size={16} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '13.5px' }}>Atithi PMS Console</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Front-Desk Property Operations</div>
          </div>
        </div>

        <nav aria-label="Hotel PMS navigation" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {[
            { id: 'rack', label: 'Room Rack', icon: KeyRound },
            { id: 'housekeeping', label: 'Housekeeping', icon: Sparkles },
            { id: 'folios', label: 'Guest Folios', icon: Receipt }
          ].map((tab) => {
            const Icon = tab.icon;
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
                  color: active ? '#FFFFFF' : 'var(--text-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <Icon size={13} /> {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      <div style={{ padding: device === 'mobile' ? '12px' : '16px' }}>
        {activeScreen === 'rack' && (
          <RoomRackScreen
            rooms={rooms}
            selectedRoomNo={selectedRoomNo}
            onSelectRoom={setSelectedRoomNo}
            onCheckIn={handleCheckIn}
            onCheckOut={handleCheckOut}
          />
        )}
        {activeScreen === 'housekeeping' && (
          <HousekeepingScreen rooms={rooms} onMarkClean={handleMarkClean} />
        )}
        {activeScreen === 'folios' && (
          <FoliosScreen rooms={rooms} onAddCharge={handleAddCharge} />
        )}
      </div>
    </div>
  );
}
