import React, { useState } from 'react'
import Card from '../components/Card'
import { useTheme } from '../theme'

export default function Settings() {
    const [push, setPush] = useState(true)
    const [email, setEmail] = useState(true)
    const [theme, setTheme, toggleTheme] = useTheme()

    return (
        <div className="container">
            <div className="h1">Settings</div>

            <Card>
                <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div style={{ fontWeight: 800 }}>Push Notifications</div>
                        <div className="sub">Announcements, events, and reminders</div>
                    </div>
                    <input type="checkbox" checked={push} onChange={e => setPush(e.target.checked)} />
                </div>
            </Card>

            <Card>
                <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div style={{ fontWeight: 800 }}>Email Notifications</div>
                        <div className="sub">Weekly digest and payment notices</div>
                    </div>
                    <input type="checkbox" checked={email} onChange={e => setEmail(e.target.checked)} />
                </div>
            </Card>

            <Card>
                <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div style={{ fontWeight: 800 }}>Dark Mode</div>
                        <div className="sub">Appearance: {theme === 'dark' ? 'Dark' : 'Light'}</div>
                    </div>
                    <input
                        type="checkbox"
                        checked={theme === 'dark'}
                        onChange={() => toggleTheme()}
                        aria-label="Toggle dark mode"
                    />
                </div>
            </Card>
        </div>
    )
}
