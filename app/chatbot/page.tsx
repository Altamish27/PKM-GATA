"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Send, MessageCircle, Wifi, WifiOff } from "lucide-react"
import Link from "next/link"
import { sendChatMessage, checkChatbotStatus, type ChatMessage as APIChatMessage } from "@/lib/chatbot-api"
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

// Force dynamic rendering
export const dynamic = 'force-dynamic'

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
  sourcesUsed?: number
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Halo 👋 Saya adalah Asisten Gizi GATA. Ada yang bisa saya bantu tentang MPASI dan gizi anak Anda?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [isCheckingStatus, setIsCheckingStatus] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Check chatbot status on mount
  useEffect(() => {
    const checkStatus = async () => {
      try {
        const status = await checkChatbotStatus()
        setIsConnected(status.ready === true)
        console.log('✅ Chatbot connected:', status)
      } catch (error) {
        console.error('⚠️ Chatbot backend not available:', error)
        // Fallback to demo mode
        setIsConnected(false)
        console.log('📝 Running in demo mode (hardcoded responses)')
      } finally {
        setIsCheckingStatus(false)
      }
    }
    
    checkStatus()
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const quickQuestions = [
    "Kapan harus mulai MPASI?",
    "Anak alergi telur, ada alternatif?",
    "Porsi MPASI yang tepat?",
    "Cara mendeteksi alergi?",
  ]

  // Fallback responses when backend not available
  const getDemoResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase()
    
    if (lowerInput.includes('mpasi') || lowerInput.includes('mulai')) {
      return "Bayi biasanya siap mulai MPASI pada usia 6 bulan 👶 Tanda-tandanya: dapat duduk tegak dengan bantuan, hilang refleks dorong, dan tertarik pada makanan. Selalu konsultasi dengan dokter anak untuk memastikan kesiapan bayi Anda! ✅"
    }
    
    if (lowerInput.includes('alergi') || lowerInput.includes('telur')) {
      return "Jika anak alergi telur 🥚, ada banyak alternatif protein seperti: daging ayam 🍗, ikan 🐟, tahu, tempe, dan kacang-kacangan yang sudah dihancurkan. Perkenalkan satu per satu dengan jarak 3-5 hari untuk monitor reaksi alergi. Konsultasi dengan dokter untuk penanganan yang tepat! 💙"
    }
    
    if (lowerInput.includes('porsi') || lowerInput.includes('banyak')) {
      return "Porsi MPASI disesuaikan dengan usia 🍽️:\n• 6-8 bulan: 2-3 sendok makan, 2-3x sehari\n• 9-11 bulan: 1/2 mangkuk (125ml), 3-4x sehari\n• 12-23 bulan: 3/4-1 mangkuk (175-250ml), 3-4x sehari\nTambah snack bergizi 1-2x sehari. Ikuti tanda lapar-kenyang bayi ya! 👍"
    }
    
    if (lowerInput.includes('deteksi') || lowerInput.includes('tanda')) {
      return "Tanda alergi makanan yang perlu diperhatikan ⚠️:\n• Ruam atau gatal di kulit\n• Pembengkakan bibir/wajah\n• Muntah atau diare\n• Sesak napas atau batuk\n• Rewel berlebihan\n\nJika muncul gejala, STOP makanan tersebut dan segera hubungi dokter! 🏥"
    }
    
    return "Terima kasih atas pertanyaan Anda 🙏 Saat ini chatbot sedang dalam mode demo. Untuk jawaban yang lebih akurat dan personal, pastikan backend API terhubung. Untuk konsultasi mendalam, silakan hubungi dokter anak atau ahli gizi profesional. 💙"
  }

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentInput = input
    setInput("")
    setIsLoading(true)

    try {
      let botResponseText: string
      let sourcesUsed = 0

      if (isConnected) {
        // Try to use backend API
        console.log('🚀 [CHATBOT] Sending message to API...')
        
        const apiHistory: APIChatMessage[] = messages.slice(1).map(msg => ({
          sender: msg.sender,
          text: msg.text
        }))

        const response = await sendChatMessage(currentInput, apiHistory)
        console.log('✅ [CHATBOT] Response received from API')
        
        botResponseText = response.response
        sourcesUsed = response.sources_used
      } else {
        // Fallback to demo mode
        console.log('📝 [CHATBOT] Using demo mode (backend not available)')
        await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate delay
        botResponseText = getDemoResponse(currentInput)
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: "bot",
        timestamp: new Date(),
        sourcesUsed: sourcesUsed
      }

      setMessages((prev) => [...prev, botMessage])
      
    } catch (error) {
      console.error('❌ [CHATBOT] Error:', error)
      
      // Try fallback response
      console.log('🔄 [CHATBOT] Falling back to demo mode')
      const fallbackMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getDemoResponse(currentInput),
        sender: "bot",
        timestamp: new Date(),
      }
      
      setMessages((prev) => [...prev, fallbackMessage])
      setIsConnected(false) // Mark as disconnected for future messages
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickQuestion = (question: string) => {
    setInput(question)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4 flex flex-col">
      <div className="container mx-auto max-w-4xl flex-1 flex flex-col">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-eastern-blue-600 hover:text-eastern-blue-700 mb-8"
        >
          <ChevronLeft size={20} />
          Kembali ke Beranda
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl border-2 border-eastern-blue-100 overflow-hidden flex flex-col h-[700px]"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 px-8 py-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle size={28} className="text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Asisten Gizi GATA</h1>
                  <p className="text-eastern-blue-100 text-sm">
                    {isCheckingStatus 
                      ? "Menghubungkan..." 
                      : isConnected 
                        ? "🟢 Online" 
                        : "🔴 Offline"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {isCheckingStatus ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                ) : isConnected ? (
                  <Wifi className="text-white" size={24} />
                ) : (
                  <WifiOff className="text-red-300" size={24} />
                )}
              </div>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-8 space-y-4 bg-eastern-blue-50/30">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-6 py-4 rounded-2xl ${
                      message.sender === "user"
                        ? "bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white rounded-tr-none shadow-lg"
                        : "bg-white text-eastern-blue-900 rounded-tl-none border-2 border-eastern-blue-200"
                    }`}
                  >
                    {message.sender === "bot" ? (
                      <div className="text-sm leading-relaxed prose prose-sm max-w-none prose-headings:font-bold prose-headings:text-eastern-blue-700 prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-1 prose-strong:text-eastern-blue-700 prose-strong:font-semibold">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {message.text}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                    )}
                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-opacity-20" style={{borderColor: message.sender === "user" ? "rgba(255,255,255,0.3)" : "rgba(0,114,187,0.2)"}}>
                      <p
                        className={`text-xs ${
                          message.sender === "user" ? "text-eastern-blue-100" : "text-eastern-blue-500"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                      {message.sender === "bot" && message.sourcesUsed && message.sourcesUsed > 0 && (
                        <span className="text-xs text-eastern-blue-400 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"/>
                          </svg>
                          {message.sourcesUsed} sumber
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="bg-white border-2 border-eastern-blue-200 text-eastern-blue-900 px-6 py-4 rounded-2xl rounded-tl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-eastern-blue-500 animate-bounce"></div>
                    <div
                      className="w-2 h-2 rounded-full bg-eastern-blue-500 animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 rounded-full bg-eastern-blue-500 animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="px-8 py-6 border-t-2 border-eastern-blue-200 bg-white"
            >
              <p className="text-sm text-eastern-blue-700 font-semibold mb-4">Pertanyaan yang sering diajukan:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {quickQuestions.map((question, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleQuickQuestion(question)}
                    className="text-left p-3 bg-gradient-to-br from-eastern-blue-50 to-eastern-blue-100 hover:from-eastern-blue-100 hover:to-eastern-blue-200 border-2 border-eastern-blue-200 rounded-xl text-sm text-eastern-blue-700 transition-all font-medium"
                  >
                    {question}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Input Area */}
          <div className="border-t-2 border-eastern-blue-200 p-6 bg-white">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Tanya tentang gizi dan MPASI..."
                className="flex-1 px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-white text-eastern-blue-900 placeholder-eastern-blue-400"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!input.trim() || isLoading}
                className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white px-6 py-3 rounded-xl disabled:opacity-50 hover:shadow-lg transition-all"
                title={!isConnected ? "Mode demo - Jawaban terbatas" : "Kirim pesan"}
              >
                <Send size={20} />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
