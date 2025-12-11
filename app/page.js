import Link from 'next/link'

export default function Home() {
  return (
    <div className="container">
      <div className="card">
        <div className="alert alert-danger">
          <h2 style={{ marginBottom: '1rem' }}>⚠️ CVE-2025-55182 Security Research Laboratory</h2>
          <p>
            This is an intentionally vulnerable Next.js 15.1.6 application for authorized security testing.
            The system contains the real CVE-2025-55182 (React2Shell) vulnerability.
          </p>
        </div>

        <h3 style={{ marginBottom: '1rem' }}>🎯 CTF Challenge: Capture 5 Flags</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <div className="card" style={{ background: '#2a2a2a' }}>
            <h4>🚩 Flag 1: Basic Recon</h4>
            <p style={{ fontSize: '0.9rem', color: '#aaa' }}>
              Discover the application structure and identify the vulnerability
            </p>
          </div>
          
          <div className="card" style={{ background: '#2a2a2a' }}>
            <h4>🚩 Flag 2: Server Action Exploit</h4>
            <p style={{ fontSize: '0.9rem', color: '#aaa' }}>
              Exploit the Server Action with a crafted payload
            </p>
          </div>
          
          <div className="card" style={{ background: '#2a2a2a' }}>
            <h4>🚩 Flag 3: Admin Access</h4>
            <p style={{ fontSize: '0.9rem', color: '#aaa' }}>
              Bypass authentication and access the admin panel
            </p>
          </div>
          
          <div className="card" style={{ background: '#2a2a2a' }}>
            <h4>🚩 Flag 4: RCE Achievement</h4>
            <p style={{ fontSize: '0.9rem', color: '#aaa' }}>
              Execute arbitrary code on the server
            </p>
          </div>
          
          <div className="card" style={{ background: '#2a2a2a' }}>
            <h4>🚩 Flag 5: Environment Secrets</h4>
            <p style={{ fontSize: '0.9rem', color: '#aaa' }}>
              Extract hidden environment variables
            </p>
          </div>
        </div>

        <div className="alert alert-info">
          <h3>📚 Vulnerability Information</h3>
          <p><strong>CVE ID:</strong> CVE-2025-55182 (React2Shell)</p>
          <p><strong>Type:</strong> Remote Code Execution via Unsafe Deserialization</p>
          <p><strong>CVSS Score:</strong> 10.0 (Critical)</p>
          <p><strong>Affected:</strong> React Server Components in Next.js 15.1.6</p>
          <p><strong>Vector:</strong> Malicious React Server Action payloads</p>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h3>🚀 Getting Started</h3>
          <ol style={{ marginLeft: '1.5rem', marginTop: '1rem' }}>
            <li>Explore the <Link href="/dashboard" style={{ color: '#3498db' }}>Dashboard</Link> to understand the application</li>
            <li>Examine Server Actions in the form submission</li>
            <li>Craft a malicious RSC payload to exploit the deserialization flaw</li>
            <li>Use tools like Burp Suite, curl, or custom scripts</li>
            <li>Extract flags hidden throughout the application</li>
          </ol>
        </div>

        <div style={{ marginTop: '2rem', background: '#2a2a2a', padding: '1rem', borderRadius: '4px' }}>
          <h4>🔧 Exploitation Hints</h4>
          <pre style={{ background: '#0a0a0a', padding: '1rem', borderRadius: '4px', overflow: 'auto' }}>
{`# The vulnerability lies in React Server Components
# Server Actions accept untrusted input without validation
# Look for forms that use server-side actions

# Key endpoints to investigate:
POST /dashboard (form submission)
POST /api/data
POST /api/submit

# Useful tools:
- Burp Suite (capture and modify requests)
- curl (craft custom payloads)
- Browser DevTools (inspect network traffic)

# The exploit involves:
1. Intercepting Server Action requests
2. Modifying the React Flight payload
3. Injecting malicious serialized data
4. Triggering unsafe deserialization`}
          </pre>
        </div>
      </div>

      <div className="card">
        <h3>⚖️ Legal Notice</h3>
        <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
          This system is for authorized security research and educational purposes only.
          Ensure you have explicit permission before testing. Do not use these techniques
          on production systems or without authorization.
        </p>
      </div>
    </div>
  )
}