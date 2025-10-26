"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Apple, Users, Heart, Utensils, ChevronRight, Sparkles, BookOpen, Droplets } from "lucide-react"
import { Shapes3DBg } from "./3d-shapes-bg"

export default function GataEvent() {
  return (
    <div className="relative overflow-hidden">
      <HeroSection />
      <FeaturesSection />
      <BenefitsSection />
      <TimelineSection />
      <EducationSection />
      <FAQSection />
      <CTASection />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern"></div>
        </div>
      </div>

      <Shapes3DBg />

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
              <div className="bg-eastern-blue-100 backdrop-blur-sm border border-eastern-blue-300 rounded-full px-6 py-2">
                <span className="text-eastern-blue-700 font-semibold">Nutrisi Terbaik Untuk Buah Hati</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              <span className="bg-gradient-to-r from-eastern-blue-600 via-eastern-blue-500 to-eastern-blue-600 bg-clip-text text-transparent">
                GATA
              </span>
              <br />
              <span className="text-eastern-blue-900">Panduan MPASI Cerdas</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl md:text-2xl text-eastern-blue-700 mb-8 max-w-2xl"
            >
              Platform interaktif yang membantu ibu memberikan rekomendasi menu MPASI yang sehat, personal, dan
              disesuaikan dengan pangan lokal.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <Link href="/onboarding">
                <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white font-bold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-eastern-blue-500/50 transition-all duration-300 hover:scale-105">
                  Mulai Sekarang
                  <ChevronRight className="ml-2" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button
                  variant="outline"
                  className="border-eastern-blue-300 text-eastern-blue-600 hover:bg-eastern-blue-50 px-8 py-6 text-lg rounded-full bg-white"
                >
                  Masuk Akun
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block relative h-96"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-eastern-blue-100/50 to-eastern-blue-200/50 rounded-3xl" />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          className="w-6 h-10 border-2 border-eastern-blue-500 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            className="w-1.5 h-1.5 bg-eastern-blue-500 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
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
      icon: BookOpen,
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
          <h2 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">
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
              <h3 className="text-eastern-blue-900 font-bold text-lg mb-3">{feature.title}</h3>
              <p className="text-eastern-blue-700 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BenefitsSection() {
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Mengapa GATA?</h2>
            <ul className="space-y-4">
              {[
                "Rekomendasi berbasis data ilmiah WHO dan Kemenkes",
                "Mudah digunakan untuk semua jenis ibu dan orang tua",
                "Hemat waktu dalam menyiapkan menu MPASI harian",
                "Pantau kesehatan dan perkembangan nutrisi anak",
                "Akses kapan saja dan di mana saja melalui smartphone",
              ].map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 text-white"
                >
                  <div className="w-6 h-6 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-white"></div>
                  </div>
                  {benefit}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20"
          >
            <div className="space-y-4">
              <motion.div className="bg-white/20 rounded-2xl p-6 border border-white/30" whileHover={{ scale: 1.05 }}>
                <div className="flex items-center gap-4 mb-3">
                  <Users className="w-8 h-8 text-white" />
                  <div>
                    <h4 className="text-white font-bold">500K+</h4>
                    <p className="text-white/80 text-sm">Ibu Terpuaskan</p>
                  </div>
                </div>
              </motion.div>
              <motion.div className="bg-white/20 rounded-2xl p-6 border border-white/30" whileHover={{ scale: 1.05 }}>
                <div className="flex items-center gap-4 mb-3">
                  <Heart className="w-8 h-8 text-white" />
                  <div>
                    <h4 className="text-white font-bold">1M+</h4>
                    <p className="text-white/80 text-sm">Anak Terdukung</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function TimelineSection() {
  const steps = [
    {
      title: "Isi Data Anak",
      description: "Masukkan usia, berat badan, tinggi, dan informasi kesehatan anak Anda",
      icon: Users,
    },
    {
      title: "Deteksi Alergi",
      description: "Catat bahan makanan yang menyebabkan alergi atau tidak cocok",
      icon: Heart,
    },
    {
      title: "Pilih Pangan Lokal",
      description: "Pilih jenis pangan lokal yang tersedia di sekitar Anda",
      icon: Apple,
    },
    {
      title: "Dapatkan Menu",
      description: "Terima rekomendasi menu MPASI yang personal dan sehat",
      icon: Utensils,
    },
  ]

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">
            Cara Menggunakan <span className="text-eastern-blue-600">GATA</span>
          </h2>
          <p className="text-eastern-blue-700 text-lg">Langkah mudah menuju menu MPASI yang sempurna</p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-eastern-blue-300 via-eastern-blue-500 to-eastern-blue-300 transform -translate-y-1/2"></div>

              <div className="grid grid-cols-4 gap-4 relative z-10">
                {steps.map((step, index) => (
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
                      className="relative mx-auto w-20 h-20 mb-6 bg-gradient-to-br from-eastern-blue-200 to-eastern-blue-400 rounded-full flex items-center justify-center border-4 border-white shadow-lg shadow-eastern-blue-300/30"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <step.icon className="text-eastern-blue-700 w-8 h-8" />
                    </motion.div>

                    <div className="bg-gradient-to-br from-eastern-blue-50 to-eastern-blue-100 border border-eastern-blue-200 rounded-xl p-4 hover:border-eastern-blue-400 transition-all duration-300">
                      <h3 className="text-eastern-blue-900 font-bold text-lg mb-2">{step.title}</h3>
                      <p className="text-eastern-blue-700 text-sm">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:hidden space-y-8">
            {steps.map((step, index) => (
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
                    className="w-16 h-16 bg-gradient-to-br from-eastern-blue-200 to-eastern-blue-400 rounded-full flex items-center justify-center border-4 border-white shadow-lg shadow-eastern-blue-300/30"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <step.icon className="text-eastern-blue-700 w-6 h-6" />
                  </motion.div>
                  {index < steps.length - 1 && (
                    <div className="w-1 h-12 bg-gradient-to-b from-eastern-blue-500 to-eastern-blue-300 mt-2"></div>
                  )}
                </div>

                <div className="flex-1 pb-8 pt-2">
                  <div className="bg-gradient-to-br from-eastern-blue-50 to-eastern-blue-100 border border-eastern-blue-200 rounded-xl p-4">
                    <h3 className="text-eastern-blue-900 font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-eastern-blue-700 text-sm">{step.description}</p>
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

function EducationSection() {
  const topics = [
    {
      title: "Pentingnya MPASI",
      description: "Memahami peran MPASI dalam pertumbuhan dan perkembangan anak",
    },
    {
      title: "Nutrisi Seimbang",
      description: "Panduan lengkap kebutuhan gizi anak berdasarkan usia",
    },
    {
      title: "Pengenalan Alergi",
      description: "Cara mengenali dan mengatasi alergi makanan pada anak",
    },
    {
      title: "Resep MPASI",
      description: "Koleksi resep MPASI yang sehat dan lezat untuk anak",
    },
  ]

  return (
    <section id="edukasi" className="py-20 bg-gradient-to-b from-eastern-blue-50 to-white relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">
            Pusat <span className="text-eastern-blue-600">Edukasi</span>
          </h2>
          <p className="text-eastern-blue-700 text-lg">
            Pelajari semua yang perlu Anda ketahui tentang MPASI dan gizi anak
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topics.map((topic, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl border border-eastern-blue-100 transition-all duration-300 cursor-pointer"
            >
              <BookOpen className="w-10 h-10 text-eastern-blue-500 mb-4 group-hover:text-eastern-blue-600 transition-colors" />
              <h3 className="text-eastern-blue-900 font-bold text-lg mb-2 group-hover:text-eastern-blue-700">
                {topic.title}
              </h3>
              <p className="text-eastern-blue-600 text-sm leading-relaxed">{topic.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const faqs = [
    {
      question: "Kapan anak siap menerima MPASI?",
      answer:
        "Anak biasanya siap menerima MPASI pada usia 6 bulan. Tanda-tandanya termasuk dapat duduk tegak dan tertarik pada makanan orang lain.",
    },
    {
      question: "Bagaimana cara mengetahui anak alergi terhadap makanan?",
      answer:
        "Tanda-tanda alergi makanan meliputi ruam kulit, pembengkakan bibir, muntah, atau diare. Segera konsultasikan dengan dokter jika Anda mencurigai alergi.",
    },
    {
      question: "Apakah GATA memberikan konsultasi langsung dengan dokter?",
      answer:
        "GATA menyediakan rekomendasi berdasarkan data ilmiah. Untuk konsultasi medis mendalam, silakan hubungi dokter anak atau ahli gizi Anda.",
    },
    {
      question: "Berapa lama data anak saya disimpan?",
      answer:
        "Data anak Anda disimpan dengan aman sesuai dengan standar keamanan data internasional. Anda dapat menghapus data kapan saja melalui pengaturan akun.",
    },
  ]

  return (
    <section id="faq" className="py-20 bg-white relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">
            Pertanyaan yang <span className="text-eastern-blue-600">Sering Diajukan</span>
          </h2>
          <p className="text-eastern-blue-700 text-lg">Cari jawaban atas pertanyaan umum tentang GATA</p>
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
              className="bg-gradient-to-br from-eastern-blue-50 to-white border border-eastern-blue-200 rounded-xl p-6 hover:border-eastern-blue-400 transition-all duration-300"
            >
              <h3 className="text-eastern-blue-900 font-bold text-lg mb-3">{faq.question}</h3>
              <p className="text-eastern-blue-700 leading-relaxed">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-20 bg-eastern-blue-50 relative overflow-hidden">
      <div className="absolute inset-0">
        {["Mulai Sekarang", "Menu Sehat", "Gizi Anak", "MPASI Terbaik"].map((text, i) => (
          <motion.div
            key={i}
            className="absolute font-mono text-eastern-blue-200/10 text-2xl md:text-4xl font-bold"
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-eastern-blue-100 border border-eastern-blue-300 rounded-full"
          >
            <Sparkles className="w-5 h-5 text-eastern-blue-600" />
            <span className="text-eastern-blue-700 font-semibold">Siap Memulai Perjalanan?</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold text-eastern-blue-900 mb-6">
            Berikan <span className="text-eastern-blue-600">Nutrisi Terbaik</span> untuk Buah Hati Anda
          </h2>

          <p className="text-eastern-blue-700 text-lg mb-10 leading-relaxed">
            Mulai sekarang dan dapatkan rekomendasi menu MPASI yang personal, sehat, dan disesuaikan dengan pangan
            lokal. Mendukung pertumbuhan optimal anak dimulai dari sini!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/onboarding">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white font-bold px-10 py-6 text-lg rounded-full shadow-lg shadow-eastern-blue-500/30 hover:shadow-eastern-blue-500/50 transition-all duration-300">
                  Mulai Sekarang
                  <ChevronRight className="ml-2" />
                </Button>
              </motion.div>
            </Link>
            <Link href="/#fitur">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-2 border-eastern-blue-500 text-eastern-blue-600 hover:bg-eastern-blue-50 px-10 py-6 text-lg rounded-full bg-white"
                >
                  Pelajari Lebih Lanjut
                </Button>
              </motion.div>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl border border-eastern-blue-200 p-6 hover:border-eastern-blue-400 transition-all"
            >
              <Apple className="w-10 h-10 text-eastern-blue-500 mb-3 mx-auto" />
              <h3 className="text-eastern-blue-900 font-bold mb-2">Menu Personal</h3>
              <p className="text-eastern-blue-600 text-sm">Disesuaikan untuk anak Anda</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl border border-eastern-blue-200 p-6 hover:border-eastern-blue-400 transition-all"
            >
              <Heart className="w-10 h-10 text-eastern-blue-500 mb-3 mx-auto" />
              <h3 className="text-eastern-blue-900 font-bold mb-2">Nutrisi Sehat</h3>
              <p className="text-eastern-blue-600 text-sm">Didukung oleh ahli gizi</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl border border-eastern-blue-200 p-6 hover:border-eastern-blue-400 transition-all"
            >
              <Droplets className="w-10 h-10 text-eastern-blue-500 mb-3 mx-auto" />
              <h3 className="text-eastern-blue-900 font-bold mb-2">Hidrasi Cukup</h3>
              <p className="text-eastern-blue-600 text-sm">Pantau asupan cairan anak</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
