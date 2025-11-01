import React from 'react'
import Card from '../components/Card'

const faqs = [
    'How do I access the campus Wi-Fi?',
    'Where can I view my grades?',
    'How can I reset my password?'
]

export default function Help() {
    return (
        <div className="container">
            <div className="h1">FAQ & Support</div>
            <Card>
                <input placeholder="How can I access Moodle?" style={{ width: '100%', padding: 12, border: '1px solid #e5e7eb', borderRadius: 12 }} />
            </Card>

            <div className="section-title">Quick Answers</div>
            <div className="list">
                {faqs.map(q => <Card key={q}>{q}</Card>)}
            </div>

            <div className="section-title">Categories</div>
            <div className="grid two">
                <Card>📘 Academics</Card>
                <Card>💳 Finance</Card>
                <Card>💻 E-Learning</Card>
                <Card>👥 Student Services</Card>
            </div>

            <button className="btn primary" style={{ position: 'fixed', right: 16, bottom: 100 }}>💬 Chat</button>
        </div>
    )
}
