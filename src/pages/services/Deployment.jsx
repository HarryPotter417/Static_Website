import { motion } from 'framer-motion'
import {
  FaBrain, FaNetworkWired, FaChartBar, FaShieldAlt,
  FaSatelliteDish, FaRobot, FaCheckCircle, FaArrowRight,
} from 'react-icons/fa'

/* ── Data ──────────────────────────────────────────────────── */
const services = [
  {
    icon: <FaRobot />,
    title: 'Deployment Services',
    tagline: 'Unified NMS powered by machine intelligence',
    accent: '#ec4899',
    description:
      'Vegayan understands the challenges that you face in both the deployment and operation of your network. Our technical team is well equipped to ensure successful, on-schedule deployment. Vegayan’s team of Ethernet and MPLS experts has in-depth knowledge of network technologies, protocols and standards as well as project management expertise. The team has deep experience in deploying our solutions at Network Operations Centers (NOCs) and Operation & Maintenance Centers (OMCs). Vegayan’s team can integrate SiMPLuS with your OSS/BSS and other systems. In addition, we can tailor solutions to your unique requirements including custom configurations, APIs, features, reports and GUIs.',
  },
]

const process = [
  { step: '01', title: 'Discovery',    desc: 'We audit your existing network, tooling, and pain points to define the right scope.' },
  { step: '02', title: 'Design',       desc: 'Our architects produce a tailored solution blueprint aligned to your business goals.' },
  { step: '03', title: 'Deploy',       desc: 'Rapid, low-disruption deployment with full integration into your existing OSS/BSS stack.' },
  { step: '04', title: 'Optimise',     desc: 'Continuous model retraining and feature updates keep your platform ahead of the curve.' },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] },
})

/* ── Service Card ──────────────────────────────────────────── */
function ServiceCard({ svc, index }) {
  return (
    <motion.div
      {...fadeUp(index * 0.08)}
      className="service-card group relative rounded-3xl border border-white/8 bg-white/[0.03] backdrop-blur-xl overflow-hidden flex flex-col"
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
        <div className="text-xs font-semibold tracking-[2px] uppercase mb-3" style={{ color: svc.accent + 'bb' }}>
          {svc.tagline}
        </div>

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
export default function Services() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-24 px-6 md:px-8 relative overflow-hidden flex">
      {/* Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-pink-600/8 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[600px] h-[600px] bg-purple-600/6 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-[1300px] mx-auto relative z-10">

        {/* Hero */}
        <motion.div {...fadeUp()} className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-pink-500/20 bg-pink-500/5 text-xs font-semibold tracking-[3px] uppercase text-pink-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
            What We Offer
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Services Built for{' '}
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              Modern Networks
            </span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
            From AI-native NMS to professional deployment, every Vegayan service is designed to make your network smarter, faster, and more resilient.
          </p>
        </motion.div>

        {/* Service cards — 3 per row */}
        <div className="grid grid-cols-1 gap-7 mb-32 max-w-4xl mx-auto">
          {services.map((svc, i) => (
            <ServiceCard key={i} svc={svc} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
