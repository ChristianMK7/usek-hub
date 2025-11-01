import React, { useState } from 'react'
import Card from '../components/Card'
import { staff } from '../data/mock'

function initials(name: string) {
    const parts = name.trim().split(/\s+/)
    const a = parts[0]?.[0] ?? ''
    const b = parts[parts.length - 1]?.[0] ?? ''
    return (a + b).toUpperCase()
}

export default function Staff() {
    const [open, setOpen] = useState<number | null>(null)

    return (
        <div className="container">
            <div className="h1">Staff</div>

            <div className="staff-list">
                {staff.map((s, i) => (
                    <Card key={s.email} className="person-card">
                        {/* Avatar */}
                        <div
                            className="avatar"
                            style={{
                                display: 'grid',
                                placeItems: 'center',
                                background: '#e8eef7',
                                color: '#0b2a4f',
                                fontWeight: 800,
                                fontSize: 14,
                            }}
                            aria-hidden
                        >
                            {initials(s.name)}
                        </div>

                        {/* Body */}
                        <div className="person-body" style={{ flex: 1, minWidth: 0 }}>
                            <div className="person-name">{s.name}</div>
                            <div className="sub">{s.title} · {s.faculty}</div>
                            <div className="badge">Office {s.office}</div>

                            {/* Details (email + bio) */}
                            <div style={{ marginTop: 8 }}>
                                <a className="email" href={`mailto:${s.email}`}>{s.email}</a>
                            </div>
                            {open === i && s.bio && (
                                <div className="sub" style={{ marginTop: 6 }}>
                                    {s.bio}
                                </div>
                            )}
                        </div>

                        {/* Toggle */}
                        <button
                            className="btn"
                            onClick={() => setOpen(open === i ? null : i)}
                            aria-expanded={open === i}
                            aria-controls={`staff-details-${i}`}
                            style={{ alignSelf: 'flex-start' }}
                        >
                            {open === i ? 'Hide' : 'Details'}
                        </button>
                    </Card>
                ))}
            </div>
        </div>
    )
}
