import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import BottomNav from './components/BottomNav'
import { parseRoute, Route } from './router'

import Home from './pages/Home'
import Calendar from './pages/Calendar'
import StudentLife from './pages/StudentLife'
import Profile from './pages/Profile'
import Staff from './pages/Staff'
import Events from './pages/Events'
import Help from './pages/Help'
import Settings from './pages/Settings'

export default function App() {
    const [route, setRoute] = useState<Route>(parseRoute())
    useEffect(() => {
        const onHash = () => setRoute(parseRoute())
        window.addEventListener('hashchange', onHash)
        return () => window.removeEventListener('hashchange', onHash)
    }, [])

    const page = {
        home: <Home />,
        calendar: <Calendar />,
        student: <StudentLife />,
        events: <Events />,
        staff: <Staff />,
        profile: <Profile />,
        help: <Help />,
        settings: <Settings />
    }[route]

    return (
        <>
            <Header title="USEK Hub" />
            {page}
            <BottomNav current={route} />
        </>
    )
}
