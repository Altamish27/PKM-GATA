"use client"

import type React from "react"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Code, Palette, FileText, Sparkles, Trophy, Users, Calendar, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function ModernCompetitions() {
  const competitions = [
    {
      id: "cp",
      title: "Competitive Programming",
      shortTitle: "CP",
      description:
        "Uji kemampuan algoritma dan pemrogramanmu dalam menyelesaikan berbagai permasalahan komputasi yang menantang.",
      detailedDesc:
        "Berkompetisi dalam menyelesaikan masalah algoritma kompleks dengan efisien. Tingkatkan logical thinking dan problem-solving skills.",
      icon: Code,
      gradient: "from-dinamik-lime via-dinamik-green to-dinamik-teal",
      bgPattern: "code",
      prize: "15 Juta",
      maxTeam: "3 Orang",
      duration: "3 Hari",
      participants: "150+",
      features: ["Live Coding", "Algorithm Challenge", "Time-based Contest", "Real-time Leaderboard"],
    },
    {
      id: "uiux",
      title: "UI/UX Design",
      shortTitle: "Design",
      description:
        "Tunjukkan kreativitasmu dalam merancang antarmuka yang menarik, intuitif, dan user-friendly untuk aplikasi digital.",
      detailedDesc:
        "Ciptakan pengalaman pengguna yang luar biasa melalui desain yang intuitif dan estetis. Gabungkan seni dan fungsionalitas.",
      icon: Palette,
      gradient: "from-dinamik-green via-dinamik-teal to-dinamik-dark",
      bgPattern: "design",
      prize: "12 Juta",
      maxTeam: "3 Orang",
      duration: "3 Hari",
      participants: "120+",
      features: ["User Research", "Wireframing", "Prototyping", "Usability Testing"],
    },
    {
      id: "poster",
      title: "Poster Design",
      shortTitle: "Poster",
      description:
        "Ciptakan desain poster yang eye-catching dan komunikatif untuk menyampaikan pesan dengan visual yang kuat.",
      detailedDesc:
        "Ekspresikan ide kreatifmu dalam bentuk visual yang powerful. Kombinasi tipografi, warna, dan komposisi yang sempurna.",
      icon: Sparkles,
      gradient: "from-dinamik-teal via-dinamik-dark to-dinamik-green",
      bgPattern: "poster",
      prize: "8 Juta",
      maxTeam: "2 Orang",
      duration: "3 Hari",
      participants: "100+",
      features: ["Visual Communication", "Typography", "Color Theory", "Creative Concept"],
    },
    {
      id: "kti",
      title: "Karya Tulis Ilmiah",
      shortTitle: "KTI",
      description:
        "Tuangkan ide inovatif dan hasil risetmu dalam bentuk karya tulis ilmiah yang berkualitas dan berdampak.",
      detailedDesc:
        "Sajikan penelitian dan ide inovatif dalam format akademik yang sistematis. Kontribusi nyata untuk pengembangan ilmu pengetahuan.",
      icon: FileText,
      gradient: "from-dinamik-dark via-dinamik-teal to-dinamik-lime",
      bgPattern: "research",
      prize: "10 Juta",
      maxTeam: "4 Orang",
      duration: "3 Hari",
      participants: "80+",
      features: ["Research Methodology", "Data Analysis", "Scientific Writing", "Innovation"],
    },
  ]

  return (
    <section id="competitions" className="py-32 bg-dinamik-dark relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dinamik-teal/5 via-transparent to-dinamik-green/5" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />

        {/* Floating Gradient Orbs */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 rounded-full"
            style={{
              background: `radial-gradient(circle, rgba(227, 239, 38, ${0.1 - i * 0.02}) 0%, transparent 70%)`,
              left: `${i * 25}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
              x: [0, 30, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-dinamik-lime/10 backdrop-blur-sm border border-dinamik-lime/30 rounded-full"
          >
            <Trophy className="w-5 h-5 text-dinamik-lime" />
            <span className="text-dinamik-lime font-semibold">Kategori Lomba</span>
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-dinamik-lime to-white bg-clip-text text-transparent">
              Pilih
            </span>
            <br />
            <span className="text-dinamik-lime">Kategorimu</span>
          </h2>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Empat kategori menantang menunggu untuk menguji kemampuan dan kreativitasmu. Tunjukkan talenta terbaikmu!
          </p>
        </motion.div>

        {/* Competition Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {competitions.map((comp, index) => (
            <CompetitionCard key={comp.id} competition={comp} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col items-center gap-4 p-8 bg-gradient-to-br from-dinamik-green/10 to-dinamik-teal/10 backdrop-blur-sm border border-dinamik-lime/20 rounded-3xl">
            <p className="text-gray-300 text-lg">
              Belum yakin? <span className="text-dinamik-lime font-bold">Download guidebook</span> untuk info lengkap
            </p>
            <Button className="bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold px-8 py-3 rounded-full hover:opacity-90 transition-all">
              Download Guidebook
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function CompetitionCard({ competition, index }: { competition: any; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]), { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    mouseX.set(e.clientX - centerX)
    mouseY.set(e.clientY - centerY)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1000px",
      }}
      className="relative group"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative"
      >
        {/* Main Card */}
        <div className="relative bg-gradient-to-br from-dinamik-dark/95 to-dinamik-teal/95 backdrop-blur-xl border-2 border-dinamik-lime/20 rounded-3xl overflow-hidden group-hover:border-dinamik-lime/40 transition-all duration-500">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <BackgroundPattern type={competition.bgPattern} />
          </div>

          {/* Gradient Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${competition.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
          />

          {/* Glow Effect */}
          <motion.div
            className="absolute -inset-[100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            animate={{
              rotate: isHovered ? 360 : 0,
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            style={{
              background: `conic-gradient(from 0deg, transparent 0deg, rgba(227, 239, 38, 0.1) 90deg, transparent 180deg)`,
            }}
          />

          {/* Content Container */}
          <div className="relative z-10 p-8" style={{ transform: "translateZ(50px)" }}>
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${competition.gradient} flex items-center justify-center shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <competition.icon className="w-8 h-8 text-dinamik-dark" />
                </motion.div>

                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{competition.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Users className="w-4 h-4" />
                    <span>{competition.participants} Peserta</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-gray-400 mb-1">Total Hadiah</div>
                <div className="text-2xl font-bold text-dinamik-lime">{competition.prize}</div>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 leading-relaxed mb-6">{competition.description}</p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <StatBadge icon={Users} label="Tim" value={competition.maxTeam} />
              <StatBadge icon={Calendar} label="Durasi" value={competition.duration} />
              <StatBadge icon={Trophy} label="Hadiah" value={competition.prize.split(" ")[0]} />
            </div>

            {/* Features */}
            <div className="mb-6">
              <div className="text-xs text-gray-400 mb-3 uppercase tracking-wider">Key Features</div>
              <div className="grid grid-cols-2 gap-2">
                {competition.features.map((feature: string, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-dinamik-lime" />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-dinamik-lime/30 to-transparent mb-6" />

            {/* Detailed Description */}
            <p className="text-sm text-gray-400 leading-relaxed mb-6">{competition.detailedDesc}</p>

            {/* CTA Buttons */}
            <div className="flex gap-3">
              <Link href={`/auth/register?category=${competition.id}`} className="flex-1">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    className={`w-full bg-gradient-to-r ${competition.gradient} text-dinamik-dark font-bold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all`}
                  >
                    Daftar Sekarang
                    <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </motion.div>
              </Link>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="px-6 py-6 border-dinamik-lime/30 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent rounded-xl"
                >
                  Detail
                </Button>
              </motion.div>
            </div>
          </div>

          {/* 3D Shadow */}
          <motion.div
            className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-[90%] h-8 bg-dinamik-lime/10 blur-2xl rounded-full"
            animate={{
              scale: isHovered ? [1, 1.1, 1] : 1,
              opacity: isHovered ? [0.3, 0.5, 0.3] : 0.3,
            }}
            transition={{
              duration: 2,
              repeat: isHovered ? Number.POSITIVE_INFINITY : 0,
            }}
            style={{ transform: "translateZ(-50px)" }}
          />
        </div>

        {/* Floating Badge */}
        <motion.div
          className="absolute -top-4 -right-4 z-20"
          animate={{
            y: isHovered ? [0, -10, 0] : 0,
            rotate: isHovered ? [0, 5, 0] : 0,
          }}
          transition={{
            duration: 2,
            repeat: isHovered ? Number.POSITIVE_INFINITY : 0,
          }}
          style={{ transform: "translateZ(100px)" }}
        >
          <div
            className={`px-4 py-2 bg-gradient-to-r ${competition.gradient} rounded-full shadow-lg border-2 border-dinamik-dark`}
          >
            <div className="text-dinamik-dark font-bold text-sm">{competition.shortTitle}</div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function StatBadge({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="bg-dinamik-green/10 backdrop-blur-sm border border-dinamik-lime/20 rounded-xl p-3 hover:border-dinamik-lime/40 transition-all">
      <Icon className="w-4 h-4 text-dinamik-lime mb-1" />
      <div className="text-xs text-gray-400 mb-1">{label}</div>
      <div className="text-sm font-bold text-white">{value}</div>
    </div>
  )
}

function BackgroundPattern({ type }: { type: string }) {
  if (type === "code") {
    return (
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-dinamik-lime/10 font-mono text-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          >
            {
              ["const", "let", "function", "return", "=>", "if", "else", "for", "while", "{}"][
                Math.floor(Math.random() * 10)
              ]
            }
          </motion.div>
        ))}
      </div>
    )
  }

  if (type === "design") {
    return (
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          >
            <div className="w-8 h-8 rounded-lg border-2 border-dinamik-lime/20" />
          </motion.div>
        ))}
      </div>
    )
  }

  if (type === "poster") {
    return (
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          >
            <Sparkles className="w-12 h-12 text-dinamik-lime" />
          </motion.div>
        ))}
      </div>
    )
  }

  if (type === "research") {
    return (
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-dinamik-lime/10 font-serif text-lg"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.05, 0.15, 0.05],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          >
            {["α", "β", "θ", "∑", "∫", "∂", "∞", "π", "√", "±", "≠", "≈"][i % 12]}
          </motion.div>
        ))}
      </div>
    )
  }

  return null
}
