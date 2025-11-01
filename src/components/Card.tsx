import React from 'react'

type CardProps = {
    children: React.ReactNode
    onClick?: () => void
    style?: React.CSSProperties
    className?: string
}

export default function Card({ children, onClick, style, className }: CardProps) {
    return (
        <div
            className={`card ${onClick ? 'clickable' : ''} ${className || ''}`}
            style={style}
            onClick={onClick}
        >
            {children}
        </div>
    )
}
