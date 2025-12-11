'use client'

import { submitUserData } from '../app/actions'
import { useState } from 'react'

export default function VulnerableForm() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    
    const formData = new FormData(e.target)
    const response = await submitUserData(formData)
    
    setResult(response)
    setLoading(false)
  }

  return (
    <div className="card">
      <h3>📝 User Data Submission (Vulnerable Form)</h3>
      <p style={{ color: '#aaa', marginBottom: '1rem' }}>
        This form uses React Server Actions - the attack surface for CVE-2025-55182
      </p>

      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Your Name"
          required 
        />
        
        <input 
          type="email" 
          name="email" 
          placeholder="Your Email"
          required 
        />
        
        <textarea 
          name="message" 
          placeholder="Your Message (Try injecting __proto__ or other payloads)"
          rows="4"
          required
        />
        
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Data'}
        </button>
      </form>

      {result && (
        <div className={`alert ${result.exploit ? 'alert-success' : 'alert-info'}`} style={{ marginTop: '1rem' }}>
          <strong>{result.message}</strong>
          {result.flag && (
            <div className="flag" style={{ marginTop: '1rem' }}>
              {result.flag}
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: '2rem', background: '#2a2a2a', padding: '1rem', borderRadius: '4px' }}>
        <h4>💡 Hint for Flag 2:</h4>
        <p style={{ fontSize: '0.9rem', color: '#aaa' }}>
          The vulnerability is in how React Server Components deserialize payloads.
          Try including prototype pollution patterns in your message field.
        </p>
      </div>
    </div>
  )
}