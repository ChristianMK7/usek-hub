export const user = {
    name: 'Yasmina Zoorob',
    major: 'Management Student',
    id: '202112845',
    email: 'yasmina.r.zoorob@net.usek.edu.lb',
    phone: '+961 70 223 876',
    balanceUSD: 2150,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=256&h=256&fit=crop&crop=faces'
}

export type ClassItem = {
    code: string
    title: string
    days: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[]
    time: string                   // human label (kept for lists)
    location: string
    start: string                  // "HH:MM" 24h
    end: string                    // "HH:MM" 24h
    color: string                  // CSS color for block
}

export const classes: ClassItem[] = [
    { code: 'GEMG230', title: 'Transition into the Workforce', days: ['Tue', 'Thu'], time: '11:00 AM', location: 'Bldg H, Room H108', start: '11:00', end: '12:15', color: '#60a5fa' },
    { code: 'MATH210', title: 'Calculus I', days: ['Mon', 'Fri'], time: '8:00 AM', location: 'Bldg D, Room D118', start: '08:00', end: '09:15', color: '#34d399' },
    { code: 'STA220', title: 'Statistics', days: ['Mon', 'Fri'], time: '9:30 AM', location: 'Bldg B, Room B101', start: '09:30', end: '10:45', color: '#f59e0b' },
]

export const announcements = [
    { title: 'Holly Jolly Campus - Apply by Nov 10', body: 'Student entrepreneurs: one-day Christmas market on Dec 4. Submit your info to SAO.' },
    { title: 'Journey to Well-Being (Oct 30)', body: 'Immersive wellness day 9:30 till 3:00 on USEK Campus. Check the attached program.' },
    { title: 'Midterm Week', body: 'Midterms start next week on 13 October. Good luck!' },
    { title: 'Welcome to the Fall Semester!', body: 'Your courses are now in your calendar.' },
]

export const events = [
    {
        id: 'outdoors', title: 'USEK Outdoors Festival', date: 'June 10, 2026',
        desc: 'Open-air music, student clubs, food stalls, art exhibits', cta: 'RSVP',
        img: 'https://images.unsplash.com/photo-1687575635638-f651830393e7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470'
    },
    {
        id: 'green', title: 'Green USEK Week', date: 'April 25, 2026',
        desc: 'Environmental awareness, recycling workshops, sustainability talks', cta: 'Participate',
        img: 'https://images.unsplash.com/photo-1598732487039-70e1cbf1614d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470'
    },
    {
        id: 'tryouts', title: 'Basketball Tryouts', date: 'May 2, 2026',
        desc: 'Join the USEK Sports Hall tryouts', cta: 'Sign Up',
        img: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1190'
    },
    {
        id: 'holly-jolly', title: 'Holly Jolly Campus (Market Day)', date: 'December 4, 2025',
        desc: 'One-day festive event * Student business booths * Parade * Santa photos', cta: 'Apply',
        img: 'https://plus.unsplash.com/premium_photo-1701454740269-633e9e0a3912?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735'
    },
    {
        id: 'wellbeing', title: 'Journey to Well-Being', date: 'October 30, 2025',
        desc: '6 sensory-based zones * 9:30 a.m. - 3:00 p.m. * at USEK Campus', cta: 'Learn More',
        img: 'https://images.unsplash.com/photo-1522075782449-e45a34f1ddfb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470'
    }
]

export const staff = [
    { name: 'Alexander Nassar', title: 'Director', faculty: 'Faculty of Sciences', office: 'H118', email: 'alex.nassar@usek.edu.lb' },
    { name: 'Barbara Mansour', title: 'Administrative Assistant', faculty: 'Faculty of Engineering', office: 'C215', email: 'barbara.mansour@usek.edu.lb' },
    { name: 'Josephine Haddad', title: 'Professor', faculty: 'Faculty of Business', office: 'D412', email: 'j.haddad@usek.edu.lb', bio: 'Professor of marketing and management. Office Hours: Mon–Wed 10:00–13:00.' },
    { name: 'Michael Ghosn', title: 'IT Specialist', faculty: 'Faculty of Letters', office: 'D420', email: 'm.ghosn@usek.edu.lb' },
]

export type Discount = {
    id: string
    name: string
    offer: string
    location: string
    contact?: string
    category?: string
    img?: string
}

export const discounts: Discount[] = [
    { id: 'khandwich', name: 'Khandwich', offer: '20% discount on all menu items', location: 'Jbeil', contact: '09-541 341', img: '/discounts/khandwich.jpg', category: 'Food' },
    { id: 'manouche-bros', name: 'Manouche bros', offer: '20% discount on all menu items', location: 'Jbeil', contact: '09-541 241', img: '/discounts/manouche-bros.jpg', category: 'Food' },
    { id: 'khan-jbeil', name: 'Khan Jbeil', offer: '20% discount on all menu items', location: 'Jbeil', contact: '09-544 533', img: '/discounts/khan-jbeil.jpg', category: 'Food' },
    { id: 'bistro-veronica', name: 'Bistro Veronica', offer: '20% discount on all menu items', location: 'Jbeil', contact: '81-895 795', img: '/discounts/bistro-veronica.jpg', category: 'Food' },
    { id: 'teta-therese', name: 'Teta Therese (Lebanese Cloud Kitchen)', offer: '15% on all items (excl. special offers)', location: 'Jbeil Highway, Byblos', contact: '71-932 962', img: '/discounts/teta-therese.jpg', category: 'Food' },
    { id: 'richeese', name: 'Richeese Diner', offer: '15% on all items (excl. ongoing offers)', location: 'Jbeil Highway, Byblos', contact: '70-258 228', img: '/discounts/richeese.jpg', category: 'Food' },

    { id: 'lets-padel', name: 'Let’s Padel', offer: '25% on court bookings • $20/h before 4PM', location: 'Hazmieh Hoops Club', contact: '78-952 231', img: '/discounts/lets-padel.jpg', category: 'Sports' },
    { id: 'good-day-darling', name: 'Good Day Darling', offer: '20% on all packages • 20% on coffee/food', location: 'Kaslik', contact: '71-467 033', img: '/discounts/good-day-darling.jpg', category: 'Cafe' },
    { id: 'pilates-pulse', name: 'Pilates Pulse Studio', offer: '10% on all packages', location: 'Ballouneh', contact: '79-317 817', img: '/discounts/pilates-pulse.jpg', category: 'Fitness' },
    { id: 'rove', name: 'ROVE Pilates Studio', offer: '50% off on both sessions (two-person booking)', location: 'Portemilio Hotel & Resort, Kaslik', contact: '81-152 433', img: '/discounts/rove.jpg', category: 'Fitness' },

    { id: 'hairlab', name: 'HairLab', offer: '30% discount on all services', location: 'Acropolis Hotel, Kaslik', img: '/discounts/hairlab.jpg', category: 'Beauty' },
    { id: 'v-beauty', name: 'V. Beauty by Vera Younes', offer: '20% on makeup, tattoo & laser hair removal', location: 'Jbeil, Mastita', contact: '03-769 084', img: '/discounts/v-beauty.jpg', category: 'Beauty' },
    { id: 'kiko-lounge', name: 'Kiko Beauty Lounge', offer: 'Monthly packages • 20–40% value', location: 'Centre Val de Zouk, Kaslik', contact: '81-573 445', img: '/discounts/kiko-lounge.jpg', category: 'Beauty' },
    { id: 'l-beauty', name: 'L Beauty Space', offer: '20% discount on all services', location: 'Kaslik, Main Street (Rabih Daccache Salon, 2nd floor)', contact: '03-505 654', img: '/discounts/l-beauty-space.jpg', category: 'Beauty' },
    { id: 'catch-a-fade', name: 'Catch a Fade', offer: '30% discount on all services', location: 'Kaslik', img: '/discounts/catch-a-fade.jpg', category: 'Barbershop' },

    { id: 'roksar', name: 'Roksar Clinic', offer: '50% discount on all services', location: 'Jounieh, Dbaye', contact: '81-353 226, 03-630 724', img: '/discounts/roksar.jpg', category: 'Clinic' },
    { id: 'fady-habib', name: 'Fady Habib', offer: '50% discount on all hair care', location: 'Adonis – next to Pizza Montana', contact: '70-074 103', img: '/discounts/fady-habib.jpg', category: 'Beauty' },
    { id: 'boutique-de-beaute', name: 'Boutique de Beauté by Cynthia', offer: '20% first-visit • Loyalty card', location: 'Kaslik', contact: '79-198 898', img: '/discounts/boutique-de-beaute.jpg', category: 'Beauty' },
    { id: 'kiko-clinic', name: 'Kiko Beauty Clinic', offer: '25% discount on all services', location: 'Kaslik', contact: '81-573 445', img: '/discounts/kiko-clinic.jpg', category: 'Clinic' },
]
