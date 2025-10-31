import { NextRequest, NextResponse } from 'next/server'

const RAGNY_API_URL = process.env.RAGNY_API_URL || 'https://giziasisten.azurewebsites.net'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    console.log('🔄 [PROXY] Forwarding request to Ragny API...')
    console.log('   URL:', `${RAGNY_API_URL}/api/generate-menu`)
    console.log('   Payload:', JSON.stringify(body, null, 2))

    const response = await fetch(`${RAGNY_API_URL}/api/generate-menu`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(body),
    })

    console.log('📥 [PROXY] Response status:', response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ [PROXY] API error:', errorText)
      
      return NextResponse.json(
        { 
          error: 'API request failed',
          detail: errorText,
          status: response.status 
        },
        { status: response.status }
      )
    }

    const data = await response.json()
    console.log('✅ [PROXY] Success, forwarding response to client')
    
    return NextResponse.json(data)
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
