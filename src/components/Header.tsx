import React from 'react'

export default function Header({ title, right }: { title?: string; right?: React.ReactNode }) {
    return (
        <div className="header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px' }}>
            <div style={{ fontWeight: 900, color: 'var(--usek-blue)' }}>{title ?? 'USEK Hub'}</div>
            <div>{right}</div>
        </div>
    )
}
