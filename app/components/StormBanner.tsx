"use client";
import { motion } from "framer-motion";

export default function StormBanner() {
  return (
    <section className="bg-gradient-to-r from-[#1e2d3d] via-[#334155] to-[#1e2d3d] py-12 relative overflow-hidden">
      {/* Animated lightning effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-yellow-400/20 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-yellow-400/10 via-transparent to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            {/* Alert icon */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex-shrink-0 w-16 h-16 bg-[#C2410C] rounded-full flex items-center justify-center shadow-lg"
            >
              <span className="text-3xl">⚡</span>
            </motion.div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="bg-red-600 text-white text-xs font-barlow font-700 px-3 py-1 rounded-full uppercase tracking-wider">
                  Emergency
                </span>
                <span className="text-yellow-400 font-barlow font-700 text-lg">Storm Damage?</span>
              </div>
              <h3 className="font-barlow font-800 text-2xl sm:text-3xl text-white mb-1">
                24/7 Emergency Roof Repair
              </h3>
              <p className="font-inter text-gray-300 text-sm">
                Don&apos;t wait — storm damage gets worse with every hour. We respond within 2 hours.
                <span className="text-white font-600"> Insurance claims specialists on staff.</span>
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <a
              href="tel:+15550001234"
              className="flex items-center gap-3 bg-white text-[#334155] px-6 py-3 rounded-lg font-barlow font-700 text-base hover:bg-gray-100 transition-colors duration-200 group"
            >
              <svg className="w-5 h-5 text-[#C2410C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call (555) 000-1234
            </a>
            <a
              href="#contact"
              className="bg-[#C2410C] hover:bg-[#9a3412] text-white px-6 py-3 rounded-lg font-barlow font-700 text-base transition-colors duration-200 text-center"
            >
              Request Emergency Service
            </a>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap justify-center gap-8">
          {["2-Hour Response Time", "Works With All Insurance", "No Upfront Payment", "24/7 Emergency Line"].map((item) => (
            <div key={item} className="flex items-center gap-2 text-gray-400 font-inter text-sm">
              <span className="text-[#C2410C]">✓</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
