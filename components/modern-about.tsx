"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Award, Target, Users, Zap, TrendingUp, Globe, Sparkles, Code2 } from "lucide-react"

export function ModernAbout() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8])

  return (
    <section ref={containerRef} id="about" className="py-32 bg-dinamik-dark relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dinamik-teal/10 via-transparent to-dinamik-green/10" />

        {/* Floating Code Symbols */}
        {["{}", "[]", "</>", "( )", "=>", "&&"].map((symbol, i) => (
          <motion.div
            key={i}
            className="absolute text-dinamik-lime/10 font-mono text-6xl font-bold"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 30}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, 0],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 5 + i,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            {symbol}
          </motion.div>
        ))}

        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-dinamik-lime/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
      </div>

      <motion.div style={{ opacity, scale }} className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-dinamik-lime/10 backdrop-blur-sm border border-dinamik-lime/30 rounded-full"
          >
            <Sparkles className="w-5 h-5 text-dinamik-lime" />
            <span className="text-dinamik-lime font-semibold">Tentang Kami</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-white via-dinamik-lime to-white bg-clip-text text-transparent">
              Apa itu
            </span>
            <br />
            <span className="text-dinamik-lime">DINAMIK?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Digital Innovation and Academic Competition - Platform untuk mahasiswa se-Indonesia menunjukkan inovasi dan
            kreativitas
          </motion.p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left Side - 3D Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <FloatingCard3D />
          </motion.div>

          {/* Right Side - Description */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center space-y-6"
          >
            <div className="space-y-6">
              <FeaturePoint
                icon={Target}
                title="Misi Kami"
                description="Menjadi wadah bagi talenta muda Indonesia untuk mengeksplorasi kreativitas dan kemampuan teknis di bidang teknologi informasi"
                delay={0.2}
              />

              <FeaturePoint
                icon={Zap}
                title="Inovasi & Kreativitas"
                description="Mendorong peserta untuk berpikir out-of-the-box dan menciptakan solusi inovatif untuk tantangan masa depan"
                delay={0.3}
              />

              <FeaturePoint
                icon={Globe}
                title="Jangkauan Nasional"
                description="Kompetisi tingkat nasional yang mempertemukan mahasiswa terbaik dari berbagai universitas di Indonesia"
                delay={0.4}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="pt-6"
            >
              <div className="inline-flex items-center gap-2 text-dinamik-lime">
                <TrendingUp className="w-5 h-5" />
                <span className="font-semibold">Berkembang sejak 2020</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard icon={Users} value="500+" label="Total Peserta" gradient="from-blue-500 to-cyan-500" delay={0.1} />
          <StatCard
            icon={Award}
            value="50Jt+"
            label="Total Hadiah"
            gradient="from-yellow-500 to-orange-500"
            delay={0.2}
          />
          <StatCard
            icon={Code2}
            value="4"
            label="Kategori Lomba"
            gradient="from-green-500 to-emerald-500"
            delay={0.3}
          />
          <StatCard icon={Globe} value="50+" label="Universitas" gradient="from-purple-500 to-pink-500" delay={0.4} />
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-gradient-to-br from-dinamik-green/10 to-dinamik-teal/10 backdrop-blur-sm border border-dinamik-lime/20 rounded-3xl p-8 md:p-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Mengapa <span className="text-dinamik-lime">DINAMIK?</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ValueCard
                icon={Zap}
                title="Kompetisi Berkualitas"
                description="Sistem penilaian yang fair dan transparan dengan juri berpengalaman"
              />
              <ValueCard
                icon={Users}
                title="Networking Luas"
                description="Kesempatan bertemu dan berkolaborasi dengan talenta terbaik se-Indonesia"
              />
              <ValueCard
                icon={TrendingUp}
                title="Pengembangan Skill"
                description="Tingkatkan kemampuan teknis dan soft skills melalui kompetisi yang menantang"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

function FloatingCard3D() {
  return (
    <motion.div
      className="relative"
      style={{ perspective: "1000px" }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-dinamik-green/20 to-dinamik-teal/20 backdrop-blur-xl border-2 border-dinamik-lime/30 rounded-3xl p-8 overflow-hidden"
        animate={{
          rotateY: [0, 5, 0, -5, 0],
          rotateX: [0, 2, 0, -2, 0],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

        {/* Glowing Orbs */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 rounded-full"
            style={{
              background: `radial-gradient(circle, rgba(227, 239, 38, ${0.2 - i * 0.05}) 0%, transparent 70%)`,
              left: `${20 + i * 30}%`,
              top: `${20 + i * 25}%`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
        ))}

        {/* Content */}
        <div className="relative z-10 space-y-8">
          <div>
            <motion.div
              className="inline-flex items-center gap-3 mb-4"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-dinamik-lime to-dinamik-green flex items-center justify-center">
                <Code2 className="w-6 h-6 text-dinamik-dark" />
              </div>
              <span className="text-dinamik-lime font-bold text-xl">DINAMIK 2025</span>
            </motion.div>

            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Platform Kompetisi <span className="text-dinamik-lime">Terbesar</span>
            </h3>

            <p className="text-gray-300 leading-relaxed mb-6">
              DINAMIK hadir sebagai ajang kompetisi akademik yang menggabungkan teknologi, kreativitas, dan inovasi.
              Kami percaya bahwa setiap mahasiswa memiliki potensi luar biasa untuk berkontribusi dalam dunia teknologi.
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-3">
            {[
              "Kompetisi dengan standar industri",
              "Mentoring dari profesional berpengalaman",
              "Hadiah total lebih dari 50 juta rupiah",
              "Sertifikat resmi untuk semua peserta",
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-dinamik-lime" />
                <span className="text-gray-300">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative Element */}
        <motion.div
          className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-br from-dinamik-lime/20 to-transparent blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
      </motion.div>
    </motion.div>
  )
}

function FeaturePoint({ icon: Icon, title, description, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      whileHover={{ x: 10 }}
      className="flex gap-4 group"
    >
      <div className="flex-shrink-0">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-dinamik-lime/20 to-dinamik-green/20 border border-dinamik-lime/30 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Icon className="w-7 h-7 text-dinamik-lime" />
        </div>
      </div>
      <div>
        <h4 className="text-white font-bold text-xl mb-2">{title}</h4>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

function StatCard({ icon: Icon, value, label, gradient, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.05 }}
      className="relative group"
    >
      <div className="relative bg-gradient-to-br from-dinamik-dark/95 to-dinamik-teal/95 backdrop-blur-xl border-2 border-dinamik-lime/20 rounded-2xl p-6 overflow-hidden">
        {/* Background Gradient */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
          }}
        />

        {/* Icon */}
        <motion.div
          className={`inline-flex p-3 rounded-xl bg-gradient-to-br from-dinamik-lime to-dinamik-green mb-4 shadow-lg`}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-6 h-6 text-dinamik-dark" />
        </motion.div>

        {/* Value */}
        <motion.div className="text-4xl md:text-5xl font-bold mb-2 text-dinamik-lime">{value}</motion.div>

        {/* Label */}
        <div className="text-gray-400 font-medium">{label}</div>
      </div>
    </motion.div>
  )
}

function ValueCard({ icon: Icon, title, description }: any) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-gradient-to-br from-dinamik-dark/50 to-dinamik-teal/50 backdrop-blur-sm border border-dinamik-lime/20 rounded-2xl p-6 hover:border-dinamik-lime/40 transition-all"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-dinamik-lime/20 to-dinamik-green/20 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-dinamik-lime" />
      </div>
      <h4 className="text-white font-bold text-lg mb-2">{title}</h4>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
}
