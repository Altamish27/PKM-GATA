"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Code, Palette, FileText, Sparkles, Trophy, Users, Calendar, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function ElegantCompetitions() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])

  const competitions = [
    {
      id: "cp",
      title: "Competitive Programming",
      tagline: "Code • Compete • Conquer",
      description:
        "Tantang dirimu dalam arena algoritma dan pemrograman. Selesaikan masalah kompleks dengan solusi yang efisien dan elegan.",
      icon: Code,
      accentColor: "dinamik-lime",
      gradient: "from-dinamik-lime/20 via-dinamik-green/20 to-dinamik-teal/20",
      glowColor: "rgba(227, 239, 38, 0.3)",
      prize: "15.000.000",
      maxTeam: 3,
      duration: "3 Hari",
      features: ["Live Coding Challenge", "Real-time Scoring", "Multiple Rounds", "Best Algorithm"],
    },
    {
      id: "uiux",
      title: "UI/UX Design",
      tagline: "Design • Experience • Innovation",
      description:
        "Ciptakan pengalaman digital yang memukau. Padukan estetika visual dengan fungsionalitas yang intuitif untuk pengguna.",
      icon: Palette,
      accentColor: "dinamik-green",
      gradient: "from-dinamik-green/20 via-dinamik-teal/20 to-dinamik-dark/20",
      glowColor: "rgba(7, 102, 83, 0.3)",
      prize: "12.000.000",
      maxTeam: 3,
      duration: "3 Hari",
      features: ["User Research", "Interactive Prototype", "Design System", "Usability Test"],
    },
    {
      id: "poster",
      title: "Poster Design",
      tagline: "Visual • Message • Impact",
      description:
        "Sampaikan pesan kuat melalui visual yang menawan. Kombinasi sempurna antara kreativitas, tipografi, dan komposisi.",
      icon: Sparkles,
      accentColor: "dinamik-teal",
      gradient: "from-dinamik-teal/20 via-dinamik-dark/20 to-dinamik-green/20",
      glowColor: "rgba(12, 52, 44, 0.3)",
      prize: "8.000.000",
      maxTeam: 2,
      duration: "3 Hari",
      features: ["Creative Concept", "Visual Hierarchy", "Color Psychology", "Typography"],
    },
    {
      id: "kti",
      title: "Karya Tulis Ilmiah",
      tagline: "Research • Innovation • Impact",
      description:
        "Tuangkan ide inovatif dalam penelitian ilmiah berkualitas. Kontribusi nyata untuk kemajuan ilmu pengetahuan dan teknologi.",
      icon: FileText,
      accentColor: "dinamik-lime",
      gradient: "from-dinamik-dark/20 via-dinamik-green/20 to-dinamik-lime/20",
      glowColor: "rgba(227, 239, 38, 0.3)",
      prize: "10.000.000",
      maxTeam: 4,
      duration: "3 Hari",
      features: ["Scientific Method", "Data Analysis", "Academic Writing", "Oral Presentation"],
    },
  ]

  return (
    <section ref={sectionRef} id="competitions" className="py-32 bg-dinamik-dark relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dinamik-teal/5 to-transparent" />

        {/* Animated Grid */}
        <motion.div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(227, 239, 38, 0.3) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(227, 239, 38, 0.3) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
          animate={{
            backgroundPosition: ["0px 0px", "50px 50px"],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />

        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(227, 239, 38, 0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(7, 102, 83, 0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.div style={{ opacity, scale }} className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-dinamik-lime/10 backdrop-blur-xl border border-dinamik-lime/20 rounded-full"
          >
            <Trophy className="w-5 h-5 text-dinamik-lime" />
            <span className="text-dinamik-lime font-semibold">Pilih Kategorimu</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="text-white">Empat Arena</span>
            <br />
            <span className="bg-gradient-to-r from-dinamik-lime via-dinamik-green to-dinamik-lime bg-clip-text text-transparent">
              Satu Kesempatan Emas
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            Setiap kategori dirancang untuk menguji kemampuan terbaikmu. Pilih arena yang sesuai dengan passionmu.
          </motion.p>
        </div>

        {/* Competition Cards - Staggered Layout */}
        <div className="max-w-7xl mx-auto space-y-8">
          {competitions.map((comp, index) => (
            <CompetitionCard key={comp.id} competition={comp} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function CompetitionCard({ competition, index }: { competition: any; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative ${isEven ? "md:mr-12" : "md:ml-12"}`}
    >
      <div className="relative bg-gradient-to-br from-dinamik-dark/90 to-dinamik-teal/90 backdrop-blur-2xl border border-dinamik-lime/20 rounded-3xl overflow-hidden group hover:border-dinamik-lime/40 transition-all duration-500">
        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at ${isEven ? "left" : "right"}, ${competition.glowColor} 0%, transparent 70%)`,
          }}
        />

        {/* Background Pattern */}
        <div className={`absolute inset-0 bg-gradient-to-br ${competition.gradient} opacity-50`} />

        {/* Animated Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10">
          <motion.line
            x1="0"
            y1="0"
            x2="100%"
            y2="100%"
            stroke="url(#gradient)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0 }}
            transition={{ duration: 1 }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E3EF26" stopOpacity="0" />
              <stop offset="50%" stopColor="#E3EF26" stopOpacity="1" />
              <stop offset="100%" stopColor="#E3EF26" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Content */}
        <div className={`relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 p-8 md:p-12`}>
          {/* Left Side - Icon & Info */}
          <div className={`md:col-span-5 flex flex-col ${isEven ? "md:order-1" : "md:order-2"}`}>
            <div className="flex-1">
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.8 }}
                className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-${competition.accentColor} to-dinamik-green mb-6 shadow-2xl`}
              >
                <competition.icon className="w-10 h-10 text-dinamik-dark" />
              </motion.div>

              {/* Title */}
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">{competition.title}</h3>

              {/* Tagline */}
              <p className={`text-${competition.accentColor} font-medium mb-4 tracking-wide`}>{competition.tagline}</p>

              {/* Description */}
              <p className="text-gray-300 leading-relaxed mb-6">{competition.description}</p>

              {/* Prize Badge */}
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-dinamik-lime/10 backdrop-blur-sm border border-dinamik-lime/30 rounded-full">
                <Trophy className="w-5 h-5 text-dinamik-lime" />
                <div>
                  <div className="text-xs text-gray-400">Total Hadiah</div>
                  <div className="text-xl font-bold text-dinamik-lime">
                    Rp {Number.parseInt(competition.prize).toLocaleString("id-ID")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Details & CTA */}
          <div className={`md:col-span-7 flex flex-col ${isEven ? "md:order-2" : "md:order-1"}`}>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-dinamik-green/10 backdrop-blur-sm border border-dinamik-lime/20 rounded-2xl p-4 hover:border-dinamik-lime/40 transition-all">
                <Users className="w-5 h-5 text-dinamik-lime mb-2" />
                <div className="text-xs text-gray-400 mb-1">Anggota Tim</div>
                <div className="text-2xl font-bold text-white">{competition.maxTeam} Orang</div>
              </div>

              <div className="bg-dinamik-green/10 backdrop-blur-sm border border-dinamik-lime/20 rounded-2xl p-4 hover:border-dinamik-lime/40 transition-all">
                <Calendar className="w-5 h-5 text-dinamik-lime mb-2" />
                <div className="text-xs text-gray-400 mb-1">Durasi</div>
                <div className="text-2xl font-bold text-white">{competition.duration}</div>
              </div>
            </div>

            {/* Features List */}
            <div className="mb-6">
              <div className="text-sm text-gray-400 mb-4 uppercase tracking-wider">Yang Kamu Dapatkan</div>
              <div className="space-y-3">
                {competition.features.map((feature: string, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 group/item"
                  >
                    <div className="w-6 h-6 rounded-full bg-dinamik-lime/20 flex items-center justify-center group-hover/item:bg-dinamik-lime/30 transition-colors">
                      <Check className="w-4 h-4 text-dinamik-lime" />
                    </div>
                    <span className="text-gray-300 group-hover/item:text-white transition-colors">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-dinamik-lime/30 to-transparent mb-6" />

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={`/auth/register?category=${competition.id}`} className="flex-1">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    className={`w-full bg-gradient-to-r from-${competition.accentColor} to-dinamik-green text-dinamik-dark font-bold py-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all group/btn`}
                  >
                    <span>Daftar Sekarang</span>
                    <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </Link>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="px-8 py-6 border-2 border-dinamik-lime/30 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent rounded-2xl font-semibold"
                >
                  Lihat Detail
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Number Badge */}
        <div className="absolute top-8 right-8 w-16 h-16 rounded-full bg-dinamik-dark/50 backdrop-blur-sm border border-dinamik-lime/20 flex items-center justify-center">
          <span className="text-3xl font-bold text-dinamik-lime/50">0{index + 1}</span>
        </div>
      </div>
    </motion.div>
  )
}
