import { FaRobot, FaBrain, FaChartLine, FaNetworkWired, FaShieldAlt, FaSatelliteDish } from 'react-icons/fa'
import { motion } from 'framer-motion'

import analytics from '../assets/img/5.png'
import network from '../assets/img/6.png'

const UnifiedNMS = [
  // ── Row 1 ──
  {
    title: 'Live Network Visibility & Adaptive Intelligence',
    description: 'Hover For more Details',
    icon: <FaRobot />,
    accentColor: '#ec4899',
    gradientFrom: 'rgba(236,72,153,0.12)',
    gradientTo: 'rgba(236,72,153,0.02)',
    borderHover: 'rgba(236,72,153,0.5)',
    index: '01',
  },
  {
    title: 'Contextual Awareness with Interactive Topology',
    description: 'Hover For more Details',
    icon: <FaChartLine />,
    accentColor: '#a855f7',
    gradientFrom: 'rgba(168,85,247,0.12)',
    gradientTo: 'rgba(168,85,247,0.02)',
    borderHover: 'rgba(168,85,247,0.5)',
    index: '02',
  },
  {
    title: 'Cognitive Fault Analysis & Anomaly Detection',
    description: 'Hover For more Details',
    icon: <FaBrain />,
    accentColor: '#f43f5e',
    gradientFrom: 'rgba(244,63,94,0.12)',
    gradientTo: 'rgba(244,63,94,0.02)',
    borderHover: 'rgba(244,63,94,0.5)',
    index: '03',
  },
  // ── Row 2 ──
  {
    title: 'Intelligent Service Assurance for Multi-Tenant Enterprises',
    description: 'Hover For more Details',
    icon: <FaShieldAlt />,
    accentColor: '#06b6d4',
    gradientFrom: 'rgba(6,182,212,0.12)',
    gradientTo: 'rgba(6,182,212,0.02)',
    borderHover: 'rgba(6,182,212,0.5)',
    index: '04',
  },
  {
    title: 'Scalable AIOps Platform for Optical Broadband',
    description: 'Hover For more Details',
    icon: <FaSatelliteDish />,
    accentColor: '#f59e0b',
    gradientFrom: 'rgba(245,158,11,0.12)',
    gradientTo: 'rgba(245,158,11,0.02)',
    borderHover: 'rgba(245,158,11,0.5)',
    index: '05',
  },
  {
    title: 'Multi-domain AIOps for IP-Optical Transport',
    description: 'Hover For more Details',
    icon: <FaNetworkWired />,
    accentColor: '#10b981',
    gradientFrom: 'rgba(16,185,129,0.12)',
    gradientTo: 'rgba(16,185,129,0.02)',
    borderHover: 'rgba(16,185,129,0.5)',
    index: '06',
  },
]

function Features() {
  return (
    <>
      {/* ── SiMPLuS Section ─────────────────────────────────────── */}
      <section className="py-32 px-4 md:px-8 relative overflow-hidden bg-[#0a0a0a] text-white selection:bg-pink-500/30">

        {/* Background glows */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-pink-600/8 to-purple-600/8 blur-[160px] rounded-full pointer-events-none z-0" />
        <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] bg-pink-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
        <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[140px] rounded-full pointer-events-none z-0" />

        <div className="w-full max-w-[1400px] mx-auto relative z-10">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-pink-500/20 bg-pink-500/5 text-xs font-semibold tracking-[3px] uppercase text-pink-400 mb-8 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
              One Platform. Three Pillars.
            </span>

            <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8">
              <span className="bg-gradient-to-r from-white via-pink-200 to-pink-500 bg-clip-text text-transparent">
                SiMPLuS
              </span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-light max-w-2xl mx-auto">
              An evolved, AI-native suite that unifies observability,
              automation, and intelligence across modern telecom networks.
            </p>
          </motion.div>

          {/* ── 6 Cards — 3 per row ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UnifiedNMS.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.23, 1, 0.32, 1] }}
                className="pillar-card group relative rounded-3xl border border-white/8 backdrop-blur-xl overflow-hidden cursor-default"
                style={{
                  background: `linear-gradient(145deg, ${item.gradientFrom}, ${item.gradientTo}, rgba(10,10,10,0.9))`,
                }}
              >
                {/* Hover border glow — injected via inline style on the pseudo via box-shadow */}
                <div
                  className="pillar-card-inner absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: `inset 0 0 0 1px ${item.borderHover}, 0 0 60px ${item.accentColor}22` }}
                />

                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${item.accentColor}, transparent)` }}
                />

                {/* Radial glow behind icon */}
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-[60px]"
                  style={{ background: item.accentColor + '33' }}
                />

                <div className="relative z-10 p-10 flex flex-col h-full min-h-[380px]">

                  {/* Index number */}
                  <div
                    className="text-xs font-black tracking-[4px] uppercase mb-8 transition-colors duration-300"
                    style={{ color: item.accentColor + 'aa' }}
                  >
                    {item.index}
                  </div>

                  {/* Icon */}
                  <div
                    className="text-5xl mb-8 w-fit transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-1"
                    style={{
                      color: item.accentColor,
                      filter: `drop-shadow(0 0 0px ${item.accentColor})`,
                    }}
                  >
                    <div className="group-hover:[filter:drop-shadow(0_0_16px_var(--accent))]" style={{ '--accent': item.accentColor }}>
                      {item.icon}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold leading-snug tracking-tight text-white mb-6 flex-1">
                    {item.title}
                  </h3>

                  {/* Description pill */}
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-[1.5px] uppercase border backdrop-blur-sm w-fit transition-all duration-300"
                    style={{
                      color: item.accentColor,
                      borderColor: item.accentColor + '33',
                      background: item.accentColor + '0d',
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: item.accentColor }}
                    />
                    {item.description}
                  </div>

                  {/* Arrow — appears on hover */}
                  <div
                    className="absolute bottom-10 right-10 w-10 h-10 rounded-full border flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-400"
                    style={{ borderColor: item.accentColor + '55', color: item.accentColor }}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Dashboard Showcase Section ───────────────────────────── */}
      <section className="py-32 px-4 md:px-8 relative overflow-hidden bg-[#0a0a0a] text-white selection:bg-pink-500/30">

        <div className="w-full max-w-[1400px] mx-auto space-y-40 relative z-10">

          {/* Analytics */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium tracking-[2px] uppercase text-gray-400 mb-6">
              Feature 01
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-14">
              Agentic AI-based{' '}
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                On-demand Analytics
              </span>
            </h2>

            <div className="showcase-wrapper inline-block w-full p-[1px] bg-gradient-to-br from-pink-500/20 via-white/5 to-purple-500/10 rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
              <div className="rounded-3xl overflow-hidden bg-neutral-900/80 backdrop-blur-md">
                <img
                  src={analytics}
                  alt="Analytics Dashboard"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </motion.div>

          {/* Network Expert */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium tracking-[2px] uppercase text-gray-400 mb-6">
              Feature 02
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-14">
              Deep-learning{' '}
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                Network Expert
              </span>
            </h2>

            <div className="showcase-wrapper inline-block w-full p-[1px] bg-gradient-to-br from-purple-500/20 via-white/5 to-pink-500/10 rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
              <div className="rounded-3xl overflow-hidden bg-neutral-900/80 backdrop-blur-md">
                <img
                  src={network}
                  alt="Network Expert"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  )
}

export default Features
