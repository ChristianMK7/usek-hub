import React from 'react'
import { navigate, Route } from '../router'

const items: { key: Route; label: string; icon: string }[] = [
    { key: 'home', label: 'Home', icon: '🏠' },
    { key: 'calendar', label: 'Calendar', icon: '📅' },
    { key: 'student', label: 'Student', icon: '🎓' },
    { key: 'events', label: 'Events', icon: '🎉' },
    { key: 'profile', label: 'Profile', icon: '👤' },
]

export default function BottomNav({ current }: { current: Route }) {
    return (
        <nav className="bottom-nav">
            <div className="wrap">
                {items.map(it => (
                    <button
                        key={it.key}
                        className={current === it.key ? 'active' : ''}
                        onClick={() => navigate(it.key)}
                        aria-label={it.label}
                        aria-current={current === it.key ? 'page' : undefined}
                    >
                        <div style={{ fontSize: 20, lineHeight: 1 }}>{it.icon}</div>
                        <span className="label">{it.label}</span>

                    </button>
                ))}
            </div>
        </nav>
    )
}
