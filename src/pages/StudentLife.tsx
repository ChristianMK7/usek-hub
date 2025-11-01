import React, { useMemo, useState } from 'react'
import Card from '../components/Card'
import { discounts, staff } from '../data/mock'

type Pin = {
    id: string
    label: string
    x: number  // % from left
    y: number  // % from top
    desc?: string
}

const PINS_NORTH: Pin[] = [
    { id: 'main-gate', label: 'Main Gate', x: 84, y: 86 },
    { id: 'library', label: 'Library', x: 52, y: 22, desc: 'Open 8:00–18:00' },
    { id: 'registrar', label: 'Registrar', x: 60, y: 38 },
    { id: 'sports-hall', label: 'Sports Hall', x: 16, y: 62 },
]

const PINS_SOUTH: Pin[] = [
    { id: 'auditorium', label: 'Auditorium', x: 23, y: 25 },
    { id: 'cafeteria', label: 'Cafeteria', x: 61, y: 56 },
    { id: 'parking', label: 'Parking', x: 12, y: 82 },
]

export default function StudentLife() {
    const [tab, setTab] = useState<'map' | 'discounts' | 'study' | 'staff'>('map')
    const [view, setView] = useState<'north' | 'south'>('north')
    const pins = view === 'north' ? PINS_NORTH : PINS_SOUTH
    const imgSrc = view === 'north' ? '/campus-north.jpg' : '/campus-south.jpg'

    const grouped = useMemo(() => {
        const map: Record<string, typeof discounts> = {}
        for (const d of discounts) {
            const k = d.category ?? 'Other'
            map[k] = map[k] || []
            map[k].push(d)
        }
        return map
    }, [])

    return (
        <div className="container">
            <div className="h1">Student</div>

            <div className="tabs">
                <button
                    className={`tab-btn ${tab === 'map' ? 'active' : ''}`}
                    onClick={() => setTab('map')}
                >
                    Campus Map
                </button>
                <button
                    className={`tab-btn ${tab === 'study' ? 'active' : ''}`}
                    onClick={() => setTab('study')}
                >
                    Study Rooms
                </button>
                <button
                    className={`tab-btn ${tab === 'discounts' ? 'active' : ''}`}
                    onClick={() => setTab('discounts')}
                >
                    Discounts
                </button>
                <button
                    className={`tab-btn ${tab === 'staff' ? 'active' : ''}`}
                    onClick={() => setTab('staff')}
                >
                    Staff
                </button>
            </div>


            {/* MAP TAB */}
            {tab === 'map' && (
                <>
                    <div className="section-title">Campus Map</div>
                    <Card>
                        <div className="map-toolbar">
                            <span>View:</span>
                            <div className="seg">
                                <button className={view === 'north' ? 'on' : ''} onClick={() => setView('north')}>North</button>
                                <button className={view === 'south' ? 'on' : ''} onClick={() => setView('south')}>South</button>
                            </div>
                        </div>

                        <div className="map-wrap">
                            <img src={imgSrc} className="map-img" alt="USEK Campus" />
                            {pins.map(p => (
                                <button
                                    key={p.id}
                                    className="map-pin"
                                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                                    title={p.label}
                                    onClick={() => alert(`${p.label}${p.desc ? ' — ' + p.desc : ''}`)}
                                >
                                    <span className="dot" />
                                    <span className="caption">{p.label}</span>
                                </button>
                            ))}
                        </div>

                        <div className="sub" style={{ marginTop: 10 }}>
                            Tap a pin to preview. (We can link each to directions or building info later.)
                        </div>
                    </Card>
                </>
            )}

            {/* STUDY ROOMS (stub for now) */}
            {tab === 'study' && (
                <>
                    <div className="section-title">Study Rooms</div>

                    <Card>
                        <div className="sub">Check availability and book a study space.</div>

                        <ul className="bullets">
                            <li>Library – Silent Zone: 20 seats</li>
                            <li>Study Room – Study Zone: 7 seats</li>
                            <li>Business Faculty, Block D – Empty Rooms: 3 rooms</li>
                            <li>Law Faculty, Block B – Empty Rooms: 8 rooms</li>
                            <li>Science Faculty, Block H – Empty Labs: 2 Rooms</li>
                        </ul>

                        <button
                            className="btn primaryy"
                            style={{ width: "100%", marginTop: 12 }}
                            onClick={() => alert("Study Room Booking Coming Soon!")}
                        >
                            Reserve Study Room
                        </button>
                    </Card>
                </>
            )}


            {/* STAFF */}
            {tab === 'staff' && (
                <>
                    <div className="section-title">USEK Staff Directory</div>
                    <Card>
                        <div className="staff-list">
                            {staff.map((s, i) => (
                                <div className="person-card" key={i}>
                                    <img
                                        className="avatar"
                                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=0B2A4F&color=fff`}
                                        alt={s.name}
                                        loading="lazy"
                                    />
                                    <div className="person-body">
                                        <div className="person-name">{s.name}</div>
                                        <div className="meta">{s.title} · {s.faculty}</div>
                                        <div className="meta">Office: {s.office}</div>
                                        <a className="email" href={`mailto:${s.email}`}>{s.email}</a>
                                        {s.bio && <div className="sub" style={{ marginTop: 6 }}>{s.bio}</div>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </>
            )}

            {/* DISCOUNTS */}
            {tab === 'discounts' && (
                <>
                    <div className="section-title">USEK Discounts</div>
                    {Object.entries(grouped).map(([cat, items]) => (
                        <div key={cat} style={{ marginBottom: 18 }}>
                            <div className="h3">{cat}</div>
                            <div className="grid two">
                                {items.map(d => (
                                    <Card key={d.id}>
                                        <div className="discount-card">
                                            <img
                                                className="discount-img"
                                                src={d.img || 'https://via.placeholder.com/140x140?text=Logo'}
                                                alt={d.name}
                                            />
                                            <div className="discount-body">
                                                <div className="discount-name">{d.name}</div>
                                                <div className="sub">{d.offer}</div>
                                                <div className="meta">Location: {d.location}</div>
                                                {d.contact && <div className="meta">Contact: {d.contact}</div>}
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    ))}
                </>
            )}
        </div>
    )
}
