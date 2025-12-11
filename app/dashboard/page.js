import VulnerableForm from '../../components/VulnerableForm'
import UserDisplay from '../../components/UserDisplay'

export default function Dashboard() {
  // FLAG 1 - Found through basic recon
  const FLAG_1 = "CTF{reconnaissance_complete_2025}"
  
  const currentUser = {
    role: 'guest',
    level: 1,
    permissions: ['read']
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '2rem' }}>📊 User Dashboard</h2>
      
      <div className="alert alert-success">
        <h3>🎉 FLAG 1 CAPTURED!</h3>
        <p>You discovered the dashboard - reconnaissance complete!</p>
        <div className="flag">
          {FLAG_1}
        </div>
      </div>

      <UserDisplay initialUser={currentUser} />
      
      <VulnerableForm />

      <div className="card">
        <h3>🔍 Debug Information (Helpful for CTF)</h3>
        <pre>
{`Application Stack:
- Next.js: 15.1.6 (Vulnerable)
- React: 19.0.0 (Vulnerable)
- Server Components: Enabled
- Server Actions: Enabled

Attack Surface:
- POST /dashboard (Server Action endpoint)
- React Flight Protocol (RSC serialization)
- Unsafe deserialization of user input

Exploitation Path:
1. Intercept Server Action request
2. Modify RSC payload structure
3. Inject malicious serialized objects
4. Trigger prototype pollution or RCE`}
        </pre>
      </div>
    </div>
  )
}