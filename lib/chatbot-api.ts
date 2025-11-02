// Chatbot API Client
// Menggunakan Azure backend (sama dengan menu generation)
const CHATBOT_API_URL = process.env.NEXT_PUBLIC_CHATBOT_API_URL || process.env.NEXT_PUBLIC_API_URL || 'https://giziasisten.azurewebsites.net'

console.log('🔧 [CHATBOT-API] Using chatbot URL:', CHATBOT_API_URL)
console.log('📍 [CHATBOT-API] Backend location: Azure App Service')

export interface ChatMessage {
  sender: 'user' | 'bot'
  text: string
  timestamp?: string
}

export interface ChatRequest {
  message: string
  conversation_history?: ChatMessage[]
}

export interface ChatResponse {
  status: string
  response: string
  sources_used: number
  has_context: boolean
}

/**
 * Send message to chatbot and get response
 */
export async function sendChatMessage(
  message: string,
  conversationHistory: ChatMessage[] = []
): Promise<ChatResponse> {
  console.log('💬 [CHATBOT-API] Sending message to chatbot...')
  console.log('   Message:', message)
  console.log('   History length:', conversationHistory.length)

  const payload: ChatRequest = {
    message,
    conversation_history: conversationHistory
  }

  try {
    const response = await fetch(`${CHATBOT_API_URL}/api/chatbot/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    console.log(`📥 [CHATBOT-API] Response status: ${response.status}`)

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('❌ [CHATBOT-API] Request failed:', errorData)
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    console.log('✅ [CHATBOT-API] Response received')
    console.log('   Status:', data.status)
    console.log('   Sources used:', data.sources_used)
    console.log('   Has context:', data.has_context)

    return data
  } catch (error) {
    console.error('❌ [CHATBOT-API] Error:', error)
    throw error
  }
}

/**
 * Check chatbot service status
 */
export async function checkChatbotStatus(): Promise<any> {
  console.log('🔍 [CHATBOT-API] Checking chatbot status...')

  try {
    const response = await fetch(`${CHATBOT_API_URL}/api/chatbot/status`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    console.log('✅ [CHATBOT-API] Chatbot status:', data)
    return data
  } catch (error) {
    console.error('❌ [CHATBOT-API] Status check failed:', error)
    throw error
  }
}

/**
 * Test chatbot connection
 */
export async function testChatbot(): Promise<any> {
  console.log('🧪 [CHATBOT-API] Testing chatbot...')

  try {
    const response = await fetch(`${CHATBOT_API_URL}/api/chatbot/test`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    console.log('✅ [CHATBOT-API] Test result:', data)
    return data
  } catch (error) {
    console.error('❌ [CHATBOT-API] Test failed:', error)
    throw error
  }
}
