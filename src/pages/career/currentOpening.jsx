import { motion } from 'framer-motion'
import {
  FaBrain, FaNetworkWired, FaChartBar, FaShieldAlt,
  FaSatelliteDish, FaRobot, FaCheckCircle, FaArrowRight,
} from 'react-icons/fa'

/* ── Data ──────────────────────────────────────────────────── */
const careers = [
  {
    icon: <FaRobot />,
    title: 'Why join Vegayan',
    accent: '#ec4899',
    description:[
      'At Vegayan, we believe that innovation can be the key driver of growth. Working on one of the most advanced and in-demand technologies in telecom/networking, we encourage fresh ideas to implement solutions for these technologies and more importantly provide numerous opportunities to give a flight to your career.',

'At Vegayan we foster creativity, nurture ideas and shape dreams. We provide a unique opportunity to enhance technical skills and profile through our hi-tech product development. If you are looking for a company that values a diverse, flexible and informal work environment, then Vegayan is the place to be.',

'Vegayan understands that nothing is impossible in an environment that instills within its team the desire to learn and excel. So if you have it in you, be a part of the Vegayan team which has accepted the challenge to provide innovative solutions to the telecom world.',

'With all these, you get to work with a unique and fast paced Indian product company operating in the telecom software space which has extensive engagements with top telecom service providers & leading enterprises of India.'
]},
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] },
})

/* ── Service Card ──────────────────────────────────────────── */
function CareerCard({ svc, index }) {
  return (
    <motion.div
      {...fadeUp(index * 0.08)}
      className="career-card group relative rounded-3xl border border-white/8 bg-white/[0.03] backdrop-blur-xl overflow-hidden flex flex-col"
    >
      {/* Top accent line */}
      <div
        className="h-[2px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${svc.accent}, transparent)` }}
      />

      {/* Hover border glow */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${svc.accent}44` }}
      />

      {/* Radial glow */}
      <div
        className="absolute top-0 left-0 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-[80px]"
        style={{ background: svc.accent + '1a' }}
      />

      <div className="relative z-10 p-9 flex flex-col flex-1">

        {/* Icon */}
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 transition-all duration-400 group-hover:scale-110"
          style={{ color: svc.accent, background: svc.accent + '18' }}
        >
          {svc.icon}
        </div>

        {/* Tagline */}

        {/* Title */}
        <h3 className="text-xl font-black text-white mb-4 leading-snug">{svc.title}</h3>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-7 flex-1">{svc.description}</p>

        {/* CTA */}
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group/link"
          style={{ color: svc.accent }}
        >
          Learn more
          <FaArrowRight className="text-xs group-hover/link:translate-x-1 transition-transform duration-200" />
        </a>

      </div>
    </motion.div>
  )
}

/* ── Main ──────────────────────────────────────────────────── */
export default function CareerOpening() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-24 px-6 md:px-8 relative overflow-hidden flex">
      {/* Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-pink-600/8 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[600px] h-[600px] bg-purple-600/6 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-[1300px] mx-auto relative z-10">

        {/* Hero */}

        {/* Service cards — 3 per row */}
        <div className="grid grid-cols-1 gap-7 mb-32 max-w-4xl mx-auto">
          {services.map((svc, i) => (
            <CareerCard key={i} svc={svc} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
