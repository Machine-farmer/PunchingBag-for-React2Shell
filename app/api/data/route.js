import { NextResponse } from 'next/server'

// API route that's part of the attack surface
export async function POST(request) {
  try {
    const body = await request.json()
    
    // Vulnerable to RSC payload injection
    // This endpoint processes serialized data
    
    return NextResponse.json({
      status: 'success',
      data: body,
      hint: 'This endpoint processes serialized React Flight payloads'
    })
  } catch (error) {
    return NextResponse.json({
      error: 'Invalid payload',
      message: error.message
    }, { status: 400 })
  }
}