import './globals.css'

export const metadata = {
    title: 'Fidore - Personal Habit Tracker',
    description: 'Track your daily medicines, hair care, and self-care habits',
    themeColor: '#0f172a',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'black-translucent',
        title: 'Fidore',
    },
}

export const viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: 'cover',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            </head>
            <body className="antialiased min-h-screen min-h-dvh safe-bottom">
                {children}
            </body>
        </html>
    )
}
