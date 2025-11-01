export type Route = 'home' | 'calendar' | 'student' | 'events' | 'staff' | 'profile' | 'help' | 'settings'

export const parseRoute = (): Route => {
    const h = window.location.hash.replace('#/', '')
    const r = (h || 'home') as Route
    return ['home', 'calendar', 'student', 'events', 'staff', 'profile', 'help', 'settings'].includes(r)
        ? r
        : 'home'
}

export const navigate = (r: Route) => {
    window.location.hash = `/${r}`
}
