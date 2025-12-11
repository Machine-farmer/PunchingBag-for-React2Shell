'use client'

import { useState } from 'react'
import { checkAdminAccess, executeCommand } from '../actions'

export default function AdminPanel() {
  const [accessGranted, setAccessGranted] = useState(false)
  const [flag3, setFlag3] = useState(null)
  const [commandResult, setCommandResult] = useState(null)

  async function attemptAccess(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    
    const result = await checkAdminAccess({
      username: formData.get('username'),
      token: formData.get('token')
    })
    
    if (result.access) {
      setAccessGranted(true)
      setFlag3(result.flag)
    } else {
      alert('Access denied!')
    }
  }

  async function runCommand(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    const result = await executeCommand(formData.get('command'))
    setCommandResult(result)
  }

  return (
    <div className="container">
      <h2>🔐 Admin Panel</h2>
      
      {!accessGranted ? (
        <div className="card">
          <h3>Authentication Required</h3>
          <p style={{ color: '#aaa', marginBottom: '1rem' }}>
            Hint: Check the .env.local file or exploit the vulnerability to extract credentials
          </p>
          
          <form onSubmit={attemptAccess}>
            <input 
              type="text" 
              name="username" 
              placeholder="Username"
              required 
            />
            <input 
              type="text" 
              name="token" 
              placeholder="Admin Token"
              required 
            />
            <button type="submit" className="btn btn-danger">
              Access Admin Panel
            </button>
          </form>
        </div>
      ) : (
        <>
          <div className="alert alert-success">
            <h3>🎉 FLAG 3 CAPTURED!</h3>
            <div className="flag">{flag3}</div>
          </div>

          <div className="card">
            <h3>⚙️ Admin Console - Command Execution</h3>
            <p style={{ color: '#aaa', marginBottom: '1rem' }}>
              This simulates the RCE capability of CVE-2025-55182
            </p>
            
            <form onSubmit={runCommand}>
              <input 
                type="text" 
                name="command" 
                placeholder="Enter command (try: cat /flag.txt)"
              />
              <button type="submit" className="btn btn-danger">
                Execute Command
              </button>
            </form>

            {commandResult && (
              <div className={`alert ${commandResult.rce ? 'alert-success' : 'alert-info'}`} style={{ marginTop: '1rem' }}>
                <strong>Output:</strong>
                <pre style={{ marginTop: '0.5rem' }}>{commandResult.output}</pre>
                {commandResult.message && <p>{commandResult.message}</p>}
              </div>
            )}
          </div>

          <div className="card">
            <h3>🌍 Environment Variables</h3>
            <p style={{ color: '#aaa', marginBottom: '1rem' }}>
              In a real exploit, you would extract these via RCE
            </p>
            <button 
              className="btn btn-primary"
              onClick={() => alert(`FLAG 5: ${process.env.FLAG_ENV || 'CTF{env_secrets_exposed_2025}'}`)}
            >
              Dump Environment
            </button>
          </div>
        </>
      )}
    </div>
  )
}