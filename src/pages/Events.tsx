import React from 'react'
import Card from '../components/Card'
import { events } from '../data/mock'

export default function Events() {
    return (
        <div className="container">
            <div className="h1">Events</div>
            <div className="list">
                {events.map(e => (
                    <Card key={e.id}>
                        <div className="event-card">
                            <img className="thumb" src={e.img} alt={e.title} />
                            <div style={{ flex: 1 }}>
                                <div className="event-title">{e.title}</div>
                                <div className="sub">{e.date}</div>
                                <div className="sub">{e.desc}</div>
                            </div>
                            <button className="btn primary">{e.cta}</button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
