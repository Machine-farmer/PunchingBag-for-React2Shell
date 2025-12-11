import Logo from '../components/Logo'
import './globals.css'

export const metadata = {
  title: 'PunchingBag - CVE-2025-55182 CTF',
  description: 'Vulnerable Next.js Application for Security Research',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav style={{
          background: '#1a1a1a',
          padding: '1rem 2rem',
          borderBottom: '3px solid #e74c3c',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Logo />
              <h1 style={{ color: '#fff', margin: 0 }}>PunchingBag</h1>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="/" style={{ color: '#aaa', textDecoration: 'none' }}>Home</a>
              <a href="/dashboard" style={{ color: '#aaa', textDecoration: 'none' }}>Dashboard</a>
              <a href="/admin" style={{ color: '#aaa', textDecoration: 'none' }}>Admin</a>
            </div>
          </div>
          <div style={{
            background: '#e74c3c',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            color: '#fff',
            fontSize: '0.8rem'
          }}>
            ⚠️ CVE-2025-55182 Research Lab
          </div>
        </nav>
        {children}
        <footer style={{
          background: '#1a1a1a',
          color: '#888',
          padding: '2rem',
          textAlign: 'center',
          marginTop: '4rem',
          borderTop: '1px solid #333'
        }}>
          <p>🔒 Isolated Security Research Environment | Next.js 15.1.6 | React 19.0.0</p>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
            Intentionally Vulnerable - Authorized Testing Only
          </p>
        </footer>
      </body>
    </html>
  )
}