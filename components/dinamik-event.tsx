"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Award, Clock, ChevronRight, Trophy, Sparkles } from "lucide-react"
import { CodeRain } from "./code-rain"
import { FloatingCodeBlocks } from "./floating-code-blocks"
import { Laptop3D } from "./3d-laptop"
import { ParticleNetwork } from "./particle-network"
import { FloatingCubes } from "./cube-3d"
import { ModernCountdown } from "./modern-countdown"
import { ModernAbout } from "./modern-about"
import { ElegantCompetitions } from "./elegant-competitions"

export default function DinamikEvent() {
  return (
    <div className="relative overflow-hidden">
      <CodeRain />
      <ParticleNetwork />
      <FloatingCodeBlocks />
      <HeroSection />
      <CountdownSection />
      <ModernAbout />
      <TimelineSection />
      <CompetitionsSection />
      <FAQSection />
      <RegistrationSection />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dinamik-dark via-dinamik-teal to-dinamik-dark">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern"></div>
        </div>
      </div>

      <FloatingCubes />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="bg-dinamik-lime/20 backdrop-blur-sm border border-dinamik-lime/30 rounded-full px-6 py-2">
                <span className="text-dinamik-lime font-semibold">Annual Event 2025</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              <span className="bg-gradient-to-r from-dinamik-lime via-dinamik-green to-dinamik-lime bg-clip-text text-transparent">
                DINAMIK
              </span>
              <br />
              <span className="text-white">Academic Competition</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl"
            >
              Kompetisi akademik tingkat nasional yang diselenggarakan oleh Program Studi Ilmu Komputer UPI. Ajang untuk
              menunjukkan kreativitas, inovasi, dan kemampuan teknis di bidang teknologi.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <Link href="/auth/register">
                <Button className="bg-gradient-to-r from-dinamik-lime to-dinamik-green hover:opacity-90 text-dinamik-dark font-bold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-dinamik-lime/50 transition-all duration-300 hover:scale-105">
                  Daftar Sekarang
                  <ChevronRight className="ml-2" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button
                  variant="outline"
                  className="border-dinamik-lime text-dinamik-lime hover:bg-dinamik-lime/10 px-8 py-6 text-lg rounded-full bg-transparent"
                >
                  Login
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block"
          >
            <Laptop3D />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          className="w-6 h-10 border-2 border-dinamik-lime rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            className="w-1.5 h-1.5 bg-dinamik-lime rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

function CountdownSection() {
  return <ModernCountdown />
}

function TimelineSection() {
  const timeline = [
    {
      title: "Pendaftaran",
      date: "1 - 15 Maret 2025",
      description: "Pendaftaran peserta dibuka untuk semua kategori lomba",
      icon: Calendar,
    },
    {
      title: "Seleksi",
      date: "16 - 20 Maret 2025",
      description: "Seleksi berkas dan pengumuman peserta yang lolos ke tahap final",
      icon: Users,
    },
    {
      title: "Final",
      date: "25 - 27 Maret 2025",
      description: "Pelaksanaan babak final dan presentasi karya",
      icon: Trophy,
    },
    {
      title: "Pengumuman",
      date: "30 Maret 2025",
      description: "Pengumuman pemenang dan pembagian hadiah",
      icon: Award,
    },
  ]

  return (
    <section
      id="timeline"
      className="py-20 bg-gradient-to-b from-dinamik-dark via-dinamik-teal/30 to-dinamik-dark relative overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Timeline <span className="text-dinamik-lime">Acara</span>
          </h2>
          <p className="text-gray-300 text-lg">Ikuti setiap tahapan kompetisi dengan cermat</p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-dinamik-green via-dinamik-lime to-dinamik-green transform -translate-y-1/2"></div>

              <div className="grid grid-cols-4 gap-4 relative z-10">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -10 }}
                    className="relative"
                  >
                    <motion.div
                      className="relative mx-auto w-20 h-20 mb-6 bg-gradient-to-br from-dinamik-green to-dinamik-teal rounded-full flex items-center justify-center border-4 border-dinamik-dark shadow-lg shadow-dinamik-lime/20"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <item.icon className="text-dinamik-lime w-8 h-8" />
                    </motion.div>

                    <div className="bg-gradient-to-br from-dinamik-green/20 to-dinamik-teal/20 backdrop-blur-sm border border-dinamik-lime/20 rounded-xl p-4 hover:border-dinamik-lime/40 transition-all duration-300">
                      <h3 className="text-dinamik-lime font-bold text-lg mb-2">{item.title}</h3>
                      <p className="text-white/90 text-sm font-medium mb-2">{item.date}</p>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:hidden space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <div className="flex flex-col items-center">
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-br from-dinamik-green to-dinamik-teal rounded-full flex items-center justify-center border-4 border-dinamik-dark shadow-lg shadow-dinamik-lime/20"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <item.icon className="text-dinamik-lime w-6 h-6" />
                  </motion.div>
                  {index < timeline.length - 1 && (
                    <div className="w-1 h-full bg-gradient-to-b from-dinamik-lime to-dinamik-green mt-2"></div>
                  )}
                </div>

                <div className="flex-1 pb-8">
                  <div className="bg-gradient-to-br from-dinamik-green/20 to-dinamik-teal/20 backdrop-blur-sm border border-dinamik-lime/20 rounded-xl p-4">
                    <h3 className="text-dinamik-lime font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-white/90 text-sm font-medium mb-2">{item.date}</p>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function CompetitionsSection() {
  return <ElegantCompetitions />
}

function FAQSection() {
  const faqs = [
    {
      question: "Siapa yang bisa mengikuti DINAMIK?",
      answer:
        "DINAMIK terbuka untuk seluruh mahasiswa aktif dari universitas di Indonesia. Peserta dapat mendaftar secara individu atau tim sesuai dengan ketentuan masing-masing kategori lomba.",
    },
    {
      question: "Bagaimana cara mendaftar?",
      answer:
        'Pendaftaran dilakukan secara online melalui website resmi DINAMIK. Klik tombol "Daftar Sekarang" dan isi formulir pendaftaran dengan lengkap. Setelah itu, tim kami akan mengirimkan konfirmasi melalui email.',
    },
    {
      question: "Apakah ada biaya pendaftaran?",
      answer:
        "Ya, terdapat biaya pendaftaran yang berbeda untuk setiap kategori lomba. Biaya ini digunakan untuk operasional acara dan penyediaan fasilitas bagi peserta. Detail biaya dapat dilihat di guidebook.",
    },
    {
      question: "Berapa banyak kategori yang bisa diikuti?",
      answer:
        "Setiap peserta atau tim diperbolehkan mengikuti maksimal 2 kategori lomba yang berbeda. Namun, pastikan untuk dapat mengatur waktu dan fokus dengan baik.",
    },
  ]

  return (
    <section id="faq" className="py-20 bg-dinamik-dark relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked <span className="text-dinamik-lime">Questions</span>
          </h2>
          <p className="text-gray-300 text-lg">Pertanyaan yang sering diajukan seputar DINAMIK</p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-dinamik-green/10 to-dinamik-teal/10 backdrop-blur-sm border border-dinamik-lime/20 rounded-xl p-6 hover:border-dinamik-lime/40 transition-all duration-300"
            >
              <h3 className="text-dinamik-lime font-bold text-lg mb-3">{faq.question}</h3>
              <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function RegistrationSection() {
  return (
    <section id="registration" className="py-20 bg-dinamik-dark relative overflow-hidden">
      {/* Animated Code Background - Moved from Footer */}
      <div className="absolute inset-0">
        {/* Floating Code Snippets */}
        {["function compete()", "let result = success", "const winner = 'you'", "while (true) { win() }"].map(
          (code, i) => (
            <motion.div
              key={i}
              className="absolute font-mono text-dinamik-lime/10 text-2xl md:text-4xl font-bold"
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
              {code}
            </motion.div>
          ),
        )}

        {/* Animated Symbols */}
        {["{}", "[]", "()", "</>", "=>"].map((symbol, i) => (
          <motion.div
            key={i}
            className="absolute font-mono text-dinamik-green/10 text-5xl md:text-7xl font-bold"
            style={{
              right: `${15 + i * 15}%`,
              top: `${10 + (i % 3) * 30}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
              opacity: [0.05, 0.1, 0.05],
            }}
            transition={{
              duration: 8 + i,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            {symbol}
          </motion.div>
        ))}

        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(227, 239, 38, 0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(7, 102, 83, 0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-dinamik-lime/10 backdrop-blur-sm border border-dinamik-lime/30 rounded-full"
          >
            <Sparkles className="w-5 h-5 text-dinamik-lime" />
            <span className="text-dinamik-lime font-semibold">Bergabunglah Bersama Kami</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Siap Menjadi{" "}
            <span className="bg-gradient-to-r from-dinamik-lime via-dinamik-green to-dinamik-lime bg-clip-text text-transparent">
              Bagian dari DINAMIK?
            </span>
          </h2>

          <p className="text-gray-300 text-lg mb-10 leading-relaxed">
            Daftarkan dirimu sekarang dan tunjukkan kemampuan terbaikmu di ajang kompetisi akademik bergengsi tingkat
            nasional! Raih kesempatan emas untuk berkompetisi dengan talenta terbaik dari seluruh Indonesia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/auth/register">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-dinamik-lime to-dinamik-green hover:opacity-90 text-dinamik-dark font-bold px-10 py-6 text-lg rounded-full shadow-lg shadow-dinamik-lime/30 hover:shadow-dinamik-lime/50 transition-all duration-300">
                  Daftar Sekarang
                  <ChevronRight className="ml-2" />
                </Button>
              </motion.div>
            </Link>
            <Link href="/auth/login">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-2 border-dinamik-lime text-dinamik-lime hover:bg-dinamik-lime/10 px-10 py-6 text-lg rounded-full bg-transparent"
                >
                  Sudah Punya Akun? Login
                </Button>
              </motion.div>
            </Link>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-dinamik-green/10 to-dinamik-teal/10 backdrop-blur-sm border border-dinamik-lime/20 rounded-2xl p-6 hover:border-dinamik-lime/40 transition-all"
            >
              <Clock className="w-10 h-10 text-dinamik-lime mb-3 mx-auto" />
              <h3 className="text-white font-bold mb-2">Pendaftaran</h3>
              <p className="text-gray-400 text-sm">1-15 Maret 2025</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-dinamik-green/10 to-dinamik-teal/10 backdrop-blur-sm border border-dinamik-lime/20 rounded-2xl p-6 hover:border-dinamik-lime/40 transition-all"
            >
              <Users className="w-10 h-10 text-dinamik-lime mb-3 mx-auto" />
              <h3 className="text-white font-bold mb-2">Peserta</h3>
              <p className="text-gray-400 text-sm">Mahasiswa Se-Indonesia</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-dinamik-green/10 to-dinamik-teal/10 backdrop-blur-sm border border-dinamik-lime/20 rounded-2xl p-6 hover:border-dinamik-lime/40 transition-all"
            >
              <Trophy className="w-10 h-10 text-dinamik-lime mb-3 mx-auto" />
              <h3 className="text-white font-bold mb-2">Kategori</h3>
              <p className="text-gray-400 text-sm">4 Kategori Lomba</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
