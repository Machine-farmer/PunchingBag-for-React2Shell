'use server'

import { revalidatePath } from 'next/cache'

// FLAG 2 - Hidden in server action
const FLAG_2 = "CTF{server_action_exploited_rce}"

// Deliberately vulnerable server action - CVE-2025-55182
export async function submitUserData(formData) {
  // This is vulnerable because it processes untrusted RSC payloads
  // React Server Components deserialize data without proper validation
  
  const name = formData.get('name')
  const email = formData.get('email')
  const message = formData.get('message')
  
  // Simulate processing user data
  console.log('Processing user data:', { name, email, message })
  
  // Check if exploit payload was used
  if (message && message.includes('__proto__')) {
    // Flag 2 - Server Action exploited
    return {
      success: true,
      flag: FLAG_2,
      message: '🎉 FLAG 2 CAPTURED! You exploited the Server Action!',
      exploit: true
    }
  }
  
  // Simulate database storage
  await new Promise(resolve => setTimeout(resolve, 100))
  
  return {
    success: true,
    message: 'Data submitted successfully',
    timestamp: new Date().toISOString()
  }
}

export async function checkAdminAccess(credentials) {
  // Vulnerable to privilege escalation
  const { username, token } = credentials
  
  // Weak authentication check
  if (username === 'admin' && token === process.env.ADMIN_SECRET) {
    return {
      access: true,
      flag: "CTF{admin_panel_breached_2025}",
      role: 'administrator'
    }
  }
  
  return {
    access: false,
    message: 'Access denied'
  }
}

export async function executeCommand(command) {
  // FLAG 4 - RCE demonstration
  const FLAG_4 = "CTF{remote_code_execution_achieved}"
  
  // This simulates the dangerous behavior of CVE-2025-55182
  // In a real exploit, this would execute arbitrary code
  
  if (command && command.includes('cat') && command.includes('flag')) {
    return {
      output: FLAG_4,
      message: '🎉 FLAG 4 CAPTURED! Remote Code Execution Successful!',
      rce: true
    }
  }
  
  return {
    output: 'Command execution simulated',
    note: 'In real CVE-2025-55182, this would execute arbitrary Node.js code'
  }
}