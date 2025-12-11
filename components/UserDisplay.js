'use client'

import { useState } from 'react'

export default function UserDisplay({ initialUser }) {
  const [user, setUser] = useState(initialUser)

  return (
    <div className="card">
      <h3>👤 Current User Profile</h3>
      <div style={{ background: '#2a2a2a', padding: '1rem', borderRadius: '4px' }}>
        <p><strong>Role:</strong> {user.role}</p>
        <p><strong>Level:</strong> {user.level}</p>
        <p><strong>Permissions:</strong> {user.permissions.join(', ')}</p>
      </div>
      
      {user.role === 'admin' && (
        <div className="alert alert-success" style={{ marginTop: '1rem' }}>
          <strong>🎉 FLAG 3 CAPTURED!</strong>
          <div className="flag" style={{ marginTop: '0.5rem' }}>
            CTF{admin_panel_breached_2025}
          </div>
        </div>
      )}
    </div>
  )
}