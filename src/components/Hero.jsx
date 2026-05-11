import { motion } from 'framer-motion'

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 pt-28">

      {/* Ambient glows */}
      <div className="absolute w-[600px] h-[600px] bg-pink-600/15 blur-[140px] rounded-full top-10 left-10 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full bottom-20 right-10 pointer-events-none" />
      <div className="absolute w-[300px] h-[300px] bg-pink-500/8 blur-[100px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10 w-full">

        {/* LEFT — Text */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/20 bg-pink-500/5 backdrop-blur-md mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
            <span className="text-pink-400 text-sm font-medium tracking-widest uppercase">AI-Native Telecom Platform</span>
          </motion.div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight">
            Reimagining
            <br />
            <span className="bg-gradient-to-r from-pink-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Telecom
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl mt-8 leading-relaxed max-w-lg">
            Build futuristic digital products with powerful AI solutions and modern web experiences that scale with your network.
          </p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex gap-8 mt-10 mb-10"
          >
            {[
              { value: '25+', label: 'Years R&D' },
              { value: '10x', label: 'Faster Insights' },
              { value: '99.9%', label: 'Uptime SLA' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-black text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          <div className="flex flex-wrap gap-4">
            <button className="
              relative overflow-hidden group
              bg-gradient-to-r from-pink-600 to-pink-500
              hover:from-pink-500 hover:to-purple-500
              px-8 py-4 rounded-full text-lg font-semibold
              shadow-[0_0_40px_rgba(236,72,153,0.3)]
              hover:shadow-[0_0_60px_rgba(236,72,153,0.5)]
              transition-all duration-300 active:scale-95
            ">
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            <button className="
              group flex items-center gap-2
              border border-white/15 hover:border-pink-500/50
              bg-white/[0.03] hover:bg-pink-500/5
              px-8 py-4 rounded-full text-lg font-medium
              transition-all duration-300 active:scale-95
            ">
              Learn More
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </motion.div>

        {/* RIGHT — Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="relative"
        >
          {/* Glow behind card */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-600/20 to-purple-600/10 blur-[60px] rounded-3xl scale-110 pointer-events-none" />

          {/* Pulse ring */}
          <div className="absolute -inset-4 rounded-3xl border border-pink-500/10 pulse-ring pointer-events-none" />

          <div className="hero-img-wrapper bg-white/[0.04] border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.5)] relative">
            <img
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
              alt="AI Platform"
              className="rounded-2xl w-full h-auto"
            />

            {/* Floating badge */}
            <div className="floating-badge absolute -bottom-5 -left-5 bg-black/80 border border-white/10 backdrop-blur-xl rounded-2xl px-5 py-3 flex items-center gap-3 shadow-xl">
              <div className="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
              <span className="text-sm font-medium text-white">Network Live</span>
            </div>

            {/* Floating stat */}
            <div className="floating-badge absolute -top-5 -right-5 bg-black/80 border border-pink-500/20 backdrop-blur-xl rounded-2xl px-5 py-3 shadow-xl" style={{ animationDelay: '1.5s' }}>
              <div className="text-xs text-gray-400 mb-0.5">Anomalies Detected</div>
              <div className="text-lg font-black text-pink-400">↓ 94%</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero
