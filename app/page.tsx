"use client"

import Link from "next/link"
import Image from "next/image"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Apple, BookOpen, Heart, ChevronRight, Sparkles, Users, Leaf, ArrowRight, MessageCircle, Send, X } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { sendChatMessage, checkChatbotStatus } from "@/lib/chatbot-api"
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Halo! 👋 Saya Asisten Gizi GATA. Ada yang bisa saya bantu tentang MPASI dan gizi anak?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Check chatbot status on mount
  useEffect(() => {
    const checkStatus = async () => {
      try {
        const status = await checkChatbotStatus()
        setIsConnected(status.ready === true)
      } catch (error) {
        console.log('⚠️ Chatbot backend not available, using demo mode')
        setIsConnected(false)
      }
    }
    if (chatOpen) {
      checkStatus()
    }
  }, [chatOpen])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    if (chatOpen) {
      scrollToBottom()
    }
  }, [messages, chatOpen])

  const getDemoResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase()
    
    if (lowerInput.includes('mpasi') || lowerInput.includes('mulai')) {
      return "**Kapan Mulai MPASI?** 👶\n\nBayi biasanya siap mulai MPASI pada **usia 6 bulan**. Tanda-tanda kesiapan:\n\n• Dapat duduk tegak dengan bantuan\n• Hilang refleks dorong lidah\n• Tertarik pada makanan\n\n💡 Selalu konsultasi dengan dokter anak!"
    }
    
    if (lowerInput.includes('alergi') || lowerInput.includes('telur')) {
      return "**Alternatif Protein untuk Alergi Telur** 🥚\n\nJika anak alergi telur, gunakan:\n\n• Daging ayam giling 🍗\n• Ikan salmon/tuna 🐟\n• Tahu & tempe\n• Kacang-kacangan (halus)\n\n⚠️ Perkenalkan satu per satu dengan jarak 3-5 hari!"
    }
    
    if (lowerInput.includes('porsi') || lowerInput.includes('banyak')) {
      return "**Porsi MPASI Sesuai Usia** 🍽️\n\n• **6-8 bulan**: 2-3 sdm, 2-3x/hari\n• **9-11 bulan**: 125ml, 3-4x/hari\n• **12-23 bulan**: 175-250ml, 3-4x/hari\n\n💡 Tambah snack 1-2x sehari!"
    }
    
    return "Terima kasih! 🙏 Untuk jawaban lebih detail, pastikan backend chatbot terhubung. Atau kunjungi halaman chatbot lengkap untuk konsultasi lebih lanjut!"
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

      if (isConnected) {
        const apiHistory = messages.slice(1).map(msg => ({
          sender: msg.sender,
          text: msg.text
        }))

        const response = await sendChatMessage(currentInput, apiHistory)
        botResponseText = response.response
      } else {
        await new Promise(resolve => setTimeout(resolve, 1000))
        botResponseText = getDemoResponse(currentInput)
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: "bot",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
      
    } catch (error) {
      console.error('❌ [CHATBOT] Error:', error)
      const fallbackMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getDemoResponse(currentInput),
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, fallbackMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <main className="min-h-screen bg-white overflow-hidden">
      <HeroSection />
      <FeaturesSection />
      <EducationSection />
      <MenuPreviewSection />
      <InputSection />

      {/* Floating Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white shadow-2xl hover:shadow-eastern-blue-500/50 flex items-center justify-center transition-all"
        aria-label="Open chatbot"
      >
        <MessageCircle size={28} />
      </motion.button>

      {/* Chat Dialog */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 z-50 w-[380px] h-[500px] bg-white rounded-2xl shadow-2xl border-2 border-eastern-blue-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">Asisten GATA</h3>
                  <p className="text-xs text-white/80">
                    {isConnected ? "🟢 Online" : "🔴 Offline"}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setChatOpen(false)} 
                className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                aria-label="Close chatbot"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto bg-eastern-blue-50/30 space-y-3">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                        message.sender === "user"
                          ? "bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white rounded-tr-none"
                          : "bg-white text-eastern-blue-900 rounded-tl-none border border-eastern-blue-200 shadow-sm"
                      }`}
                    >
                      {message.sender === "bot" ? (
                        <div className="text-sm leading-relaxed prose prose-sm max-w-none prose-headings:text-eastern-blue-700 prose-headings:text-sm prose-headings:font-semibold prose-headings:mt-2 prose-headings:mb-1 prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-li:my-0.5 prose-strong:text-eastern-blue-700 prose-strong:font-semibold">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {message.text}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <p className="text-sm leading-relaxed">{message.text}</p>
                      )}
                      <p className={`text-xs mt-2 ${message.sender === "user" ? "text-white/70" : "text-eastern-blue-400"}`}>
                        {message.timestamp.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="flex justify-start"
                >
                  <div className="bg-white border border-eastern-blue-200 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-eastern-blue-500 animate-bounce"></div>
                      <div className="w-2 h-2 rounded-full bg-eastern-blue-500 animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                      <div className="w-2 h-2 rounded-full bg-eastern-blue-500 animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-eastern-blue-200 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tanya tentang MPASI..."
                  disabled={isLoading}
                  className="flex-1 px-4 py-2.5 border border-eastern-blue-200 rounded-xl text-sm focus:outline-none focus:border-eastern-blue-500 focus:ring-2 focus:ring-eastern-blue-200 disabled:bg-gray-50 disabled:cursor-not-allowed"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={isLoading || !input.trim()}
                  className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white p-2.5 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Send message"
                >
                  <Send size={20} />
                </button>
              </div>
              <div className="mt-2 text-center">
                <Link 
                  href="/chatbot" 
                  className="text-xs text-eastern-blue-600 hover:text-eastern-blue-700 hover:underline"
                  onClick={() => setChatOpen(false)}
                >
                  Buka halaman chatbot lengkap →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })
  
  // Transform untuk gambar - pindah posisi lebih cepat
  const topImageY = useTransform(scrollYProgress, [0, 1], [0, 400])
  const topImageX = useTransform(scrollYProgress, [0, 1], [0, 300])
  
  const bottomImageY = useTransform(scrollYProgress, [0, 1], [0, -500])
  const bottomImageX = useTransform(scrollYProgress, [0, 1], [0, -300])

  const galleryImages = [
    { 
      position: "top-left", 
      image: "/mpasi/1.png", 
      alt: "MPASI Sehat 1", 
      transforms: { 
        y: topImageY,
        x: topImageX
      } 
    },
    { 
      position: "bottom-right", 
      image: "/mpasi/2.png", 
      alt: "MPASI Sehat 2", 
      transforms: { 
        y: bottomImageY,
        x: bottomImageX
      } 
    },
  ]

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Low Opacity */}
      <div className="absolute inset-0">
        <Image
          src="/herobg/hero.jpg"
          alt="Hero Background"
          fill
          className="object-cover opacity-15"
          priority
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-eastern-blue-50/80 to-eastern-blue-100/80">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-grid-pattern"></div>
        </div>
      </div>

      {/* Animasi Galeri dengan Parallax */}
      <div className="absolute inset-0 pointer-events-none">
        {galleryImages.map((img, idx) => (
          <motion.div
            key={idx}
            style={{ 
              y: img.transforms.y,
              x: img.transforms.x
            }}
            className={`absolute w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white shadow-xl border-4 border-eastern-blue-200 flex items-center justify-center overflow-hidden
              ${img.position === "top-left" ? "top-10 left-5 md:top-20 md:left-10" : ""}
              ${img.position === "bottom-right" ? "bottom-10 right-5 md:bottom-20 md:right-10" : ""}
            `}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.9, 1, 1, 0.9],
              rotate: [0, 20, -20, 0],
            }}
            transition={{
              duration: 3,
              delay: idx * 1.5,
              repeat: Number.POSITIVE_INFINITY,
              times: [0, 0.3, 0.7, 1],
              ease: "easeInOut"
            }}
          >
            <Image
              src={img.image}
              alt={img.alt}
              width={120}
              height={120}
              className="w-full h-full object-cover rounded-xl"
            />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
         

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl mb-6"
          >
            <span className="bg-gradient-to-r from-eastern-blue-600 via-eastern-blue-500 to-eastern-blue-600 bg-clip-text text-transparent font-bold">
              GATA
            </span>
            <br />
            <span className="text-eastern-blue-900 text-3xl md:text-5xl">Gizi Asisten Terpadu Anak</span>
          </motion.h1>

        
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/menu-plan">
              <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white font-normal px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-eastern-blue-500/50 transition-all duration-300 hover:scale-105">
                Rekomendasi Menu 
          
              </Button>
            </Link>
          
          </motion.div>
        </div>
      </div>

    
    </section>
  )
}

function FeaturesSection() {
  const features = [
    {
      icon: Apple,
      title: "Rekomendasi Personal",
      description: "Menu MPASI yang disesuaikan dengan usia, berat badan, dan kebutuhan nutrisi anak Anda",
    },
    {
      icon: Leaf,
      title: "Pangan Lokal",
      description: "Alternatif makanan berdasarkan pangan lokal yang tersedia di daerah Anda",
    },
    {
      icon: Heart,
      title: "Pantau Alergi",
      description: "Fitur lengkap untuk mencatat dan menghindari makanan pemicu alergi anak",
    },
    {
      icon: BookOpen,
      title: "Edukasi Gizi",
      description: "Panduan lengkap tentang gizi, ASI, dan MPASI dari pakar kesehatan",
    },
  ]

  return (
    <section id="fitur" className="py-20 bg-gradient-to-b from-eastern-blue-50 via-white to-eastern-blue-50 relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-eastern-blue-900 mb-4">
            Fitur <span className="text-eastern-blue-600">Unggulan</span>
          </h2>
          <p className="text-eastern-blue-700 text-lg">Lengkapi kebutuhan gizi anak Anda dengan fitur-fitur canggih</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl border border-eastern-blue-100 transition-all duration-300"
            >
              <motion.div
                className="w-14 h-14 rounded-full bg-gradient-to-br from-eastern-blue-200 to-eastern-blue-300 flex items-center justify-center mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <feature.icon className="w-7 h-7 text-eastern-blue-700" />
              </motion.div>
              <h3 className="text-eastern-blue-900 text-lg mb-3">{feature.title}</h3>
              <p className="text-eastern-blue-700 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-eastern-blue-400 rounded-full opacity-20"
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-eastern-blue-700 rounded-full opacity-20"
          animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl text-white mb-6">
            Kenapa GATA <span className="text-eastern-blue-200">Penting?</span>
          </h2>

          <p className="text-xl text-eastern-blue-100 mb-8 leading-relaxed">
            Stunting adalah masalah gizi serius yang mempengaruhi pertumbuhan dan perkembangan anak. Pemberian MPASI
            yang tepat sejak usia 6 bulan adalah kunci pencegahan stunting.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
            >
              <Heart className="w-10 h-10 text-eastern-blue-200 mx-auto mb-4" />
              <h3 className="text-white text-lg mb-2">Gizi Seimbang</h3>
              <p className="text-eastern-blue-100">Protein, vitamin, mineral yang tepat untuk pertumbuhan optimal</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
            >
              <Users className="w-10 h-10 text-eastern-blue-200 mx-auto mb-4" />
              <h3 className="text-white text-lg mb-2">Monitoring Rutin</h3>
              <p className="text-eastern-blue-100">Pantau perkembangan anak melalui tracking berat dan tinggi badan</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
            >
              <BookOpen className="w-10 h-10 text-eastern-blue-200 mx-auto mb-4" />
              <h3 className="text-white text-lg mb-2">Edukasi Orang Tua</h3>
              <p className="text-eastern-blue-100">Pengetahuan lengkap tentang nutrisi dan pola makan sehat anak</p>
            </motion.div>
          </div>

          <Link href="/edukasi">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-12">
              <Button className="bg-white text-eastern-blue-600 hover:bg-eastern-blue-50 font-normal px-10 py-6 text-lg rounded-full">
                Pelajari Lebih Lanjut
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function MenuPreviewSection() {
  const previewData = [
    {
      day: "Senin",
      time: "08:00",
      menu: "Bubur beras putih, Daging ayam, Wortel",
      nutrition: "170 kcal • 8g protein",
    },
    {
      day: "Senin",
      time: "12:00",
      menu: "Nasi putih, Ikan gabus, Bayam",
      nutrition: "200 kcal • 10g protein",
    },
    {
      day: "Senin",
      time: "15:00",
      menu: "Bubur jagung, Susu formula",
      nutrition: "140 kcal • 5g protein",
    },
  ]

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl text-eastern-blue-900 mb-4">Rekomendasi Menu MPASI Anda</h2>
          <p className="text-eastern-blue-700 text-lg">Contoh rekomendasi menu personal untuk anak 6 bulan</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-2xl border-2 border-eastern-blue-100 overflow-hidden">
            <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 px-8 py-6">
              <h3 className="text-2xl text-white">Menu Rekomendasi</h3>
              <p className="text-eastern-blue-100 text-sm mt-1">Preview untuk 1 hari penuh</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-eastern-blue-50 border-b-2 border-eastern-blue-100">
                    <th className="px-6 py-4 text-left text-eastern-blue-900 text-subheading text-sm">Hari</th>
                    <th className="px-6 py-4 text-left text-eastern-blue-900 text-subheading text-sm">Jam</th>
                    <th className="px-6 py-4 text-left text-eastern-blue-900 text-subheading text-sm">Menu Makanan</th>
                    <th className="px-6 py-4 text-left text-eastern-blue-900 text-subheading text-sm">Nutrisi</th>
                  </tr>
                </thead>
                <tbody>
                  {previewData.map((row, idx) => (
                    <motion.tr
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className="border-b border-eastern-blue-100 hover:bg-eastern-blue-50/50 transition-colors"
                    >
                      <td className="px-6 py-4 text-subheading text-eastern-blue-900 text-sm">{row.day}</td>
                      <td className="px-6 py-4 text-eastern-blue-700 text-sm text-subheading">{row.time}</td>
                      <td className="px-6 py-4 text-eastern-blue-700 text-sm">{row.menu}</td>
                      <td className="px-6 py-4 text-eastern-blue-600 text-sm bg-eastern-blue-50/30">{row.nutrition}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-8 py-6 bg-eastern-blue-50 flex justify-between items-center">
              <p className="text-eastern-blue-700 text-subheading">Total Kalori Harian: 510 kcal</p>
              <Link href="/menu-plan">
                <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white hover:opacity-90">
                  Lihat Lengkap →
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function InputSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-eastern-blue-50 to-white relative overflow-hidden">
      <div className="absolute inset-0">
        {["Menu Personal", "Gizi Sehat", "Anak Sehat", "Tumbuh Optimal"].map((text, i) => (
          <motion.div
            key={i}
            className="absolute font-mono text-eastern-blue-100/20 text-2xl md:text-4xl font-bold"
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            {text}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl text-eastern-blue-900 mb-4">
            Mulai <span className="text-eastern-blue-600">Sekarang</span>
          </h2>
          <p className="text-eastern-blue-700 text-lg">
            Isi data anak Anda dan dapatkan rekomendasi menu MPASI yang personal dalam hitungan detik
          </p>
        </motion.div>

        <Link href="/menu-plan">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-gradient-to-br from-eastern-blue-50 to-eastern-blue-100 border-2 border-eastern-blue-300 rounded-3xl p-8 hover:border-eastern-blue-500 transition-all cursor-pointer hover:shadow-xl">
              <div className="flex items-center justify-center gap-4">
             
                <div className="text-left">
                  <h3 className="text-2xl text-eastern-blue-900">Dapatkan Rekomendasi Menu</h3>
                  <p className="text-eastern-blue-700">Klik untuk mulai membuat profil anak Anda</p>
                </div>
                <ChevronRight className="w-6 h-6 text-eastern-blue-600 ml-auto" />
              </div>
            </div>
          </motion.div>
        </Link>
      </div>
    </section>
  )
}
