import { NextRequest, NextResponse } from 'next/server'

// Backend API URL - gunakan NEXT_PUBLIC_API_URL atau RAGNY_API_URL
const RAGNY_API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.RAGNY_API_URL || 'https://giziasisten.azurewebsites.net'

console.log('🔧 [API-ROUTE] Backend URL configured:', RAGNY_API_URL)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    console.log('🔄 [PROXY] Forwarding request to Ragny API...')
    console.log('   URL:', `${RAGNY_API_URL}/api/generate-menu`)
    console.log('   Payload:', JSON.stringify(body, null, 2))

    // Add timeout to prevent hanging requests
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 55000) // 55 seconds

    try {
      const response = await fetch(`${RAGNY_API_URL}/api/generate-menu`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      })
      
      clearTimeout(timeoutId)

      console.log('📥 [PROXY] Response status:', response.status)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ [PROXY] API error:', errorText)
        
        // Clean up Azure error HTML
        let cleanError = errorText
        if (errorText.includes('<div')) {
          cleanError = 'Backend service is currently unavailable. Please try again in a few minutes.'
        }
        
        return NextResponse.json(
          { 
            error: 'API request failed',
            detail: cleanError,
            status: response.status 
          },
          { status: response.status }
        )
      }

      const data = await response.json()
      console.log('✅ [PROXY] Success, forwarding response to client')
      
      return NextResponse.json(data)
    } catch (fetchError) {
      clearTimeout(timeoutId)
      
      // Handle timeout
      if (fetchError instanceof Error && fetchError.name === 'AbortError') {
        console.error('❌ [PROXY] Request timeout after 55 seconds')
        return NextResponse.json(
          { 
            error: 'Request timeout',
            detail: 'Backend took too long to respond. Please try again.'
          },
          { status: 504 }
        )
      }
      
      throw fetchError
    }
  } catch (error) {
    console.error('❌ [PROXY] Error:', error)
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        detail: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const response = await fetch(`${RAGNY_API_URL}/api/status`)
    const data = await response.json()
    
    return NextResponse.json({
      status: 'ok',
      ragnyAPI: data
    })
  } catch (error) {
    return NextResponse.json(
      { 
        status: 'error',
        message: 'Failed to connect to Ragny API'
      },
      { status: 500 }
    )
  }
}
