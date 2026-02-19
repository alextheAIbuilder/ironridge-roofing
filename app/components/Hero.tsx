"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e2d3d] via-[#334155] to-[#1e2d3d]">
        {/* Roof pattern overlay */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 40px,
              rgba(255,255,255,0.05) 40px,
              rgba(255,255,255,0.05) 80px
            )`
          }}
        />
        {/* Aerial roof image simulation with gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e2d3d] via-transparent to-transparent opacity-80" />
      </div>

      {/* Animated roof silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-48 opacity-20">
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,200 L0,100 L180,20 L360,100 L540,20 L720,100 L900,20 L1080,100 L1260,20 L1440,100 L1440,200 Z" fill="#334155"/>
          <path d="M0,200 L0,130 L180,50 L360,130 L540,50 L720,130 L900,50 L1080,130 L1260,50 L1440,130 L1440,200 Z" fill="#C2410C" opacity="0.5"/>
        </svg>
      </div>

      {/* Badge */}
      <div className="absolute top-28 right-8 hidden lg:block">
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: -15 }}
          transition={{ delay: 1, type: "spring", stiffness: 200 }}
          className="bg-[#C2410C] text-white rounded-full w-32 h-32 flex flex-col items-center justify-center text-center shadow-2xl"
        >
          <span className="font-barlow font-800 text-2xl leading-tight">25+</span>
          <span className="font-inter text-xs leading-tight px-2">Years of Excellence</span>
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-3xl">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#C2410C]/20 border border-[#C2410C]/40 text-[#ea580c] px-4 py-2 rounded-full text-sm font-inter font-500 mb-6"
          >
            <span className="w-2 h-2 bg-[#C2410C] rounded-full animate-pulse"></span>
            Licensed & Insured Contractor
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-barlow font-900 text-5xl sm:text-6xl lg:text-7xl text-white leading-tight mb-6"
          >
            Protect What
            <span className="block text-[#C2410C]">Matters Most</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-inter text-lg sm:text-xl text-gray-300 mb-8 max-w-xl leading-relaxed"
          >
            Professional roofing services for residential and commercial properties. 
            Quality workmanship, guaranteed results, and a roof built to last.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a
              href="#contact"
              className="bg-[#C2410C] hover:bg-[#9a3412] text-white px-8 py-4 rounded font-barlow font-700 text-lg tracking-wide transition-all duration-200 text-center shadow-lg hover:shadow-orange-900/50 hover:scale-105"
            >
              🔍 Free Roof Inspection
            </a>
            <a
              href="#services"
              className="border-2 border-white/40 hover:border-white text-white px-8 py-4 rounded font-barlow font-600 text-lg tracking-wide transition-all duration-200 text-center hover:bg-white/10"
            >
              Our Services →
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-wrap gap-8"
          >
            {[
              { num: "5,000+", label: "Roofs Completed" },
              { num: "25 Yr", label: "Warranty Available" },
              { num: "4.9★", label: "Average Rating" },
              { num: "24/7", label: "Emergency Service" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-barlow font-800 text-2xl text-white">{stat.num}</div>
                <div className="font-inter text-xs text-gray-400 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-gray-400 text-xs font-inter tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-400 to-transparent"></div>
      </motion.div>
    </section>
  );
}
