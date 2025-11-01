import React from 'react'
import Card from '../components/Card'
import { classes, announcements, user, events } from '../data/mock'

export default function Home() {
    const todayStr = new Date().toLocaleDateString(undefined, {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    })

    // ---- TEMP: pretend today is Tuesday (so only Tue classes appear) ----
    const TODAY: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun' = 'Tue'
    const todayClasses = classes.filter((c) => c.days.includes(TODAY))

    // ---- Upcoming events (soonest first, date >= today) ----
    const now = new Date()
    const toDate = (s: string) => new Date(s) // your strings are like "October 30, 2025"
    const upcoming = events
        .filter((e) => toDate(e.date).getTime() >= new Date(now.toDateString()).getTime())
        .sort((a, b) => +toDate(a.date) - +toDate(b.date))
        .slice(0, 3) // show the next three

    return (
        <div className="container">
            <div className="h1">Good Morning, {user.name.split(' ')[0]} 🌞</div>
            <div className="sub">{todayStr}</div>

            {/* Today's Classes */}
            <div className="section-title">Today’s Classes</div>
            <Card>
                <div className="list">
                    {todayClasses.length === 0 && (
                        <div className="sub">No classes today 🎉</div>
                    )}
                    {todayClasses.map((c) => (
                        <div key={c.code} className="list-item">
                            <div className="badge">⏰ {c.start} - {c.end}</div>
                            <div>
                                <div style={{ fontWeight: 800 }}>
                                    {c.code} — {c.title}
                                </div>
                                <div className="meta">{c.location}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Announcements */}
            <div className="section-title">Announcements</div>
            <div className="grid">
                {announcements.map((a, i) => (
                    <Card key={i}>
                        <div style={{ fontWeight: 700, marginBottom: 6 }}>{a.title}</div>
                        <div className="sub">{a.body}</div>
                    </Card>
                ))}
            </div>

            {/* Upcoming Events (replaces "Events & Discounts") */}
            <div className="section-title">Upcoming Events</div>
            <div className="grid">
                {upcoming.length === 0 && (
                    <Card><div className="sub">No upcoming events yet.</div></Card>
                )}
                {upcoming.map((e) => (
                    <Card key={e.id}>
                        <div className="event-card">
                            <img className="thumb" src={e.img} alt={e.title} />
                            <div style={{ flex: 1 }}>
                                <div className="event-title">{e.title}</div>
                                <div className="sub">{e.date}</div>
                                <div className="sub">{e.desc}</div>
                            </div>
                            <button className="btn">{e.cta}</button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
