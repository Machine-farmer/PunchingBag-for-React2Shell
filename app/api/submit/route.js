import { NextResponse } from 'next/server'

export async function POST(request) {
  const body = await request.json()
  
  // Check for exploitation attempts
  if (body.exploit === true || body.__proto__) {
    return NextResponse.json({
      message: 'Exploit detected!',
      flag: 'CTF{api_route_compromised}',
      details: 'You successfully crafted a malicious payload'
    })
  }
  
  return NextResponse.json({
    status: 'processed',
    timestamp: new Date().toISOString()
  })
}