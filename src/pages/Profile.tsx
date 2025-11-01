import React from 'react'
import Card from '../components/Card'
import { user } from '../data/mock'
import { navigate } from '../router'

export default function Profile() {
    return (
        <div className="container">
            <div className="h1">Profile</div>

            <Card>
                <div className="row" style={{ gap: 16 }}>
                    <img
                        src={user.avatar}
                        alt={user.name}
                        style={{ width: 84, height: 84, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                        <div style={{ fontWeight: 900, fontSize: 22 }}>{user.name}</div>
                        <div className="sub">{user.major}</div>
                        <div className="sub">ID {user.id}</div>
                    </div>
                </div>
            </Card>

            {/* Contact */}
            <div className="section-title">Contact</div>
            <Card>
                <div className="grid two">
                    <div><b>Email</b><div className="sub">{user.email}</div></div>
                    <div><b>Phone</b><div className="sub">{user.phone}</div></div>
                </div>
            </Card>

            {/* Financial */}
            <div className="section-title">Financial</div>
            <Card>
                <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontWeight: 800 }}>Balance</div>
                    <div style={{ fontWeight: 900, fontSize: 20 }}>
                        ${user.balanceUSD.toLocaleString()}
                    </div>
                </div>

                {/* Upcoming notice */}
                <div className="notice" style={{
                    marginTop: 10,
                    background: '#FFF7E6',
                    border: '1px solid #FFE1B3',
                    color: '#9A5B00',
                    padding: '8px 10px',
                    borderRadius: 10,
                    fontWeight: 700
                }}>
                    Upcoming: <span style={{ fontWeight: 900 }}>Third payment</span>
                </div>

                <button className="btn primary" style={{ width: '100%', marginTop: 12 }}>
                    Pay Online
                </button>
            </Card>

            {/* Shortcuts */}
            <div className="grid two" style={{ marginTop: 12 }}>
                <Card onClick={() => alert('Courses coming soon')}>
                    📘 My Courses
                </Card>
                <Card onClick={() => alert('Grades coming soon')}>
                    🅰️ Grades
                </Card>
            </div>

            <div className="grid two" style={{ marginTop: 12 }}>
                <Card onClick={() => navigate('settings')}>⚙️ Settings</Card>
                <Card onClick={() => navigate('help')}>❓ FAQ & Support</Card>
            </div>
        </div>
    )
}
