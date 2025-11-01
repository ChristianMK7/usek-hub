import React from 'react'
import Card from '../components/Card'
import { classes } from '../data/mock'

/* ---------- Monthly Calendar helpers ---------- */
function buildMonth(year: number, month: number) {
    const first = new Date(year, month, 1)
    const startWeekday = (first.getDay() + 6) % 7 // Mon=0..Sun=6
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const cells = 42
    const grid: { date: Date; inMonth: boolean }[] = []
    for (let i = 0; i < cells; i++) {
        const dayNum = i - startWeekday + 1
        const d = new Date(year, month, dayNum)
        grid.push({ date: d, inMonth: d.getMonth() === month })
    }
    return grid
}

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const
type Weekday = typeof WEEK[number]

/* ---------- Weekly schedule helpers ---------- */
const START_H = 7, END_H = 19
const SLOT_MIN = 30
const ROWS = ((END_H - START_H) * 60) / SLOT_MIN

function timeToRow(t: string) {
    const [h, m] = t.split(':').map(Number)
    const mins = h * 60 + m - START_H * 60
    return Math.max(1, Math.round(mins / SLOT_MIN) + 1)
}
function rowLabel(row: number) {
    const mins = (row - 1) * SLOT_MIN + START_H * 60
    const h = Math.floor(mins / 60), m = mins % 60
    const ampm = h >= 12 ? 'pm' : 'am'
    const hh = ((h + 11) % 12) + 1
    const mm = m.toString().padStart(2, '0')
    return `${hh}:${mm}${ampm}`
}

export default function Calendar() {
    // November 2025 (month is 0-based)
    const y = 2025, m = 10
    const grid = buildMonth(y, m)
    const monthLabel = new Date(y, m, 1).toLocaleDateString(undefined, {
        month: 'long', year: 'numeric'
    })

    return (
        <div className="container">
            {/* -------- A) Monthly Events Calendar -------- */}
            <div className="h1">{monthLabel}</div>
            <Card>
                <div className="cal">
                    <div className="cal-head">
                        {WEEK.map(d => <div key={d}>{d}</div>)}
                    </div>

                    <div className="cal-grid">
                        {grid.map((cell, idx) => {
                            const dayNum = cell.date.getDate()
                            const isMuted = !cell.inMonth
                            return (
                                <div key={idx} className={`cal-cell ${isMuted ? 'cal-muted' : ''}`}>
                                    <div className="cal-day">{dayNum}</div>

                                    {/* Example monthly marker */}
                                    {cell.inMonth && dayNum === 10 && (
                                        <div className="pill gold" aria-label="Third Payment Deadline">
                                            Third Payment Deadline
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </Card>

            {/* -------- B) Weekly Class Schedule -------- */}
            <div className="section-title">Class Schedule (Weekly)</div>
            <Card>
                <div className="schedule">
                    {/* Head */}
                    <div className="schedule-head">
                        <div></div>
                        {WEEK.map(d => <div key={d}>{d}</div>)}
                    </div>

                    {/* Grid */}
                    <div
                        className="schedule-grid"
                        style={{ gridTemplateRows: `repeat(${ROWS}, 36px)` }}
                    >
                        {/* Time lane */}
                        {Array.from({ length: ROWS }).map((_, i) => (
                            <div
                                key={`t-${i}`}
                                className="schedule-time"
                                style={{ gridColumn: '1', gridRow: `${i + 1}` }}
                            >
                                {i % 2 === 0 ? rowLabel(i + 1) : ''}
                            </div>
                        ))}

                        {/* Faint day columns */}
                        {WEEK.map((_, col) => (
                            <div
                                key={`col-${col}`}
                                className="schedule-day-col"
                                style={{ gridColumn: `${col + 2}`, gridRow: `1 / ${ROWS + 1}` }}
                            />
                        ))}

                        {/* Class blocks */}
                        {classes.flatMap(c =>
                            c.days.map((d) => {
                                const col = WEEK.indexOf(d as Weekday) + 2
                                const r1 = timeToRow(c.start)
                                const r2 = timeToRow(c.end)
                                return (
                                    <div
                                        key={`${c.code}-${d}`}
                                        className="class-block"
                                        style={{
                                            gridColumn: `${col}`,
                                            gridRow: `${r1} / ${r2}`,
                                            background: c.color
                                        }}
                                    >
                                        {c.code}
                                        <div className="meta">{c.start}–{c.end} </div>
                                    </div>
                                )
                            })
                        )}
                    </div>
                </div>
            </Card>
        </div>
    )
}
