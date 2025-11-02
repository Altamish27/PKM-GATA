import { NextRequest, NextResponse } from 'next/server'

// Backend API URL - gunakan NEXT_PUBLIC_MENU_API_URL untuk Azure backend
// Fallback ke NEXT_PUBLIC_API_URL untuk backward compatibility
const MENU_BACKEND_URL = process.env.NEXT_PUBLIC_MENU_API_URL || process.env.NEXT_PUBLIC_API_URL || 'https://giziasisten.azurewebsites.net'

console.log('🔧 [MENU-API-ROUTE] Menu backend URL configured:', MENU_BACKEND_URL)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    console.log('🔄 [MENU-API-ROUTE] Forwarding request to Azure backend...')
    console.log('   URL:', `${MENU_BACKEND_URL}/api/generate-menu`)
    console.log('   Payload:', JSON.stringify(body, null, 2))

    // Tanpa timeout - biarkan request selesai sampai dapat response
    const response = await fetch(`${MENU_BACKEND_URL}/api/generate-menu`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(body),
    })

    console.log('📥 [MENU-API-ROUTE] Response status:', response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ [MENU-API-ROUTE] API error:', errorText)
      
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
    console.log('✅ [MENU-API-ROUTE] Success, forwarding response to client')
    
    return NextResponse.json(data)
  } catch (error) {
    console.error('❌ [MENU-API-ROUTE] Error:', error)
    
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
    console.log('🏥 [MENU-API-ROUTE] Health check to Azure backend')
    const response = await fetch(`${MENU_BACKEND_URL}/api/status`)
    const data = await response.json()
    
    return NextResponse.json({
      status: 'ok',
      menuAPI: data,
      backend_url: MENU_BACKEND_URL
    })
  } catch (error) {
    return NextResponse.json(
      { 
        status: 'error',
        message: 'Failed to connect to Menu API (Azure)',
        backend_url: MENU_BACKEND_URL
      },
      { status: 500 }
    )
  }
}
