"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Send, MessageCircle } from "lucide-react"
import Link from "next/link"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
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
  const messagesEndRef = useRef<HTMLDivElement>(null)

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

  const botResponses: { [key: string]: string } = {
    "kapan harus mulai mpasi":
      "Anak biasanya siap MPASI pada usia 6 bulan. Tanda-tandanya: dapat duduk tegak, hilang refleks dorong, dan tertarik pada makanan orang lain.",
    "anak alergi telur":
      "Jika alergi telur, ada banyak alternatif protein seperti daging, ikan, ayam, tahu, dan kacang-kacangan yang sudah dihancurkan.",
    "porsi mpasi":
      "Mulai dengan 2-3 sendok makan di awal, tingkatkan ke 5-7 sendok pada minggu ke-2, dan normal 3x makan utama plus 2-3x snack seiring pertumbuhan.",
    "cara mendeteksi alergi":
      "Tanda alergi: ruam kulit, pembengkakan bibir/lidah, muntah, diare, batuk, atau sesak napas. Jika ada, hentikan makanan tersebut dan konsultasi dokter.",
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
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const lowerInput = input.toLowerCase()
      let botResponse =
        "Terima kasih atas pertanyaan Anda. Untuk pertanyaan lebih spesifik, silakan konsultasi dengan dokter anak atau ahli gizi profesional."

      for (const [key, value] of Object.entries(botResponses)) {
        if (lowerInput.includes(key)) {
          botResponse = value
          break
        }
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
      setIsLoading(false)
    }, 1000)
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
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle size={28} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Asisten Gizi GATA</h1>
                <p className="text-eastern-blue-100 text-sm">Siap menjawab pertanyaan nutrisi Anda 24/7</p>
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
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <p
                      className={`text-xs mt-2 ${
                        message.sender === "user" ? "text-eastern-blue-100" : "text-eastern-blue-500"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                    </p>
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
