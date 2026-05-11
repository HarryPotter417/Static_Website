import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaBriefcase, FaMapMarkerAlt, FaClock, FaChevronDown,
  FaRocket, FaUsers, FaLaptopCode, FaHeartbeat,
} from 'react-icons/fa'

/* ── Data ──────────────────────────────────────────────────── */
const perks = [
  { icon: <FaRocket />,     title: 'Cutting-edge Work',    desc: 'Build AI products that reshape global telecom infrastructure.',      accent: '#ec4899' },
  { icon: <FaUsers />,      title: 'World-class Team',     desc: 'Work alongside IIT/IIM alumni, PhDs, and industry veterans.',         accent: '#a855f7' },
  { icon: <FaLaptopCode />, title: 'Remote Friendly',      desc: 'Flexible work arrangements with async-first culture.',                accent: '#06b6d4' },
  { icon: <FaHeartbeat />,  title: 'Health & Wellness',    desc: 'Comprehensive health cover, mental wellness support, and more.',      accent: '#10b981' },
]

const openings = [
  {
    title: 'Senior AI/ML Engineer',
    department: 'Engineering',
    location: 'Mumbai / Remote',
    type: 'Full-time',
    accent: '#ec4899',
    description: 'Design and deploy large-scale ML models for real-time network anomaly detection and predictive analytics. You will work closely with our research team to productionize cutting-edge algorithms.',
    requirements: [
      '5+ years in ML/AI engineering',
      'Strong Python, PyTorch / TensorFlow',
      'Experience with time-series and graph neural networks',
      'Familiarity with telecom protocols is a plus',
    ],
  },
  {
    title: 'Full-Stack React Developer',
    department: 'Product',
    location: 'Mumbai / Hybrid',
    type: 'Full-time',
    accent: '#a855f7',
    description: 'Build beautiful, performant dashboards and data-visualization interfaces for our SiMPLuS platform. You will own the frontend architecture and collaborate with design and backend teams.',
    requirements: [
      '3+ years with React & TypeScript',
      'Proficiency in Tailwind CSS and animation libraries',
      'Experience with WebSockets and real-time data',
      'Eye for pixel-perfect UI',
    ],
  },
  {
    title: 'Telecom Network Architect',
    department: 'Solutions',
    location: 'Mumbai',
    type: 'Full-time',
    accent: '#06b6d4',
    description: 'Define and validate network architecture for enterprise and carrier-grade deployments. Act as the technical bridge between product and customer success teams.',
    requirements: [
      '8+ years in telecom network design',
      'Deep knowledge of IP/MPLS, optical transport, SDN',
      'Experience with multi-vendor NMS/OSS platforms',
      'Strong communication and client-facing skills',
    ],
  },
  {
    title: 'DevOps / Platform Engineer',
    department: 'Infrastructure',
    location: 'Remote',
    type: 'Full-time',
    accent: '#f59e0b',
    description: 'Own the CI/CD pipelines, Kubernetes clusters, and observability stack that power our SaaS platform. Drive reliability, scalability, and security across all environments.',
    requirements: [
      '4+ years in DevOps / SRE',
      'Kubernetes, Helm, Terraform',
      'Experience with Prometheus, Grafana, ELK',
      'Security-first mindset',
    ],
  },
  {
    title: 'Product Manager – AIOps',
    department: 'Product',
    location: 'Mumbai / Remote',
    type: 'Full-time',
    accent: '#10b981',
    description: 'Drive the roadmap for our AIOps product suite. Translate customer pain points into crisp product requirements and work with engineering to ship features that matter.',
    requirements: [
      '4+ years in B2B SaaS product management',
      'Background in telecom or networking preferred',
      'Strong analytical and storytelling skills',
      'Experience with agile / scrum methodologies',
    ],
  },
  {
    title: 'Sales Engineer – Enterprise',
    department: 'Sales',
    location: 'Pan-India / Remote',
    type: 'Full-time',
    accent: '#f43f5e',
    description: 'Partner with our sales team to win enterprise deals by delivering compelling technical demos, POCs, and RFP responses for our SiMPLuS platform.',
    requirements: [
      '3+ years in pre-sales or solutions engineering',
      'Telecom or networking domain knowledge',
      'Excellent presentation and communication skills',
      'Ability to travel for client engagements',
    ],
  },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] },
})

/* ── Job Card ──────────────────────────────────────────────── */
function JobCard({ job, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div {...fadeUp(index * 0.08)} className="job-card group rounded-3xl border border-white/8 bg-white/[0.03] backdrop-blur-xl overflow-hidden">

      {/* Top accent line */}
      <div
        className="h-[2px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${job.accent}, transparent)` }}
      />

      {/* Header row */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-8 py-7 flex items-start md:items-center justify-between gap-6"
      >
        <div className="flex items-start md:items-center gap-5 flex-1 flex-col md:flex-row">
          {/* Icon */}
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
            style={{ color: job.accent, background: job.accent + '18' }}
          >
            <FaBriefcase />
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-pink-100 transition-colors duration-300">
              {job.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                <FaBriefcase className="text-[10px]" /> {job.department}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                <FaMapMarkerAlt className="text-[10px]" /> {job.location}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                <FaClock className="text-[10px]" /> {job.type}
              </span>
            </div>
          </div>
        </div>

        {/* Badge + chevron */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <span
            className="hidden sm:block px-3 py-1 rounded-full text-xs font-semibold border"
            style={{ color: job.accent, borderColor: job.accent + '44', background: job.accent + '10' }}
          >
            {job.department}
          </span>
          <FaChevronDown
            className={`text-gray-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {/* Expandable body */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-8 border-t border-white/5 pt-6">
              <p className="text-gray-400 text-sm leading-relaxed mb-6">{job.description}</p>

              <div className="mb-8">
                <div className="text-xs font-semibold tracking-[2px] uppercase text-gray-500 mb-4">Requirements</div>
                <ul className="space-y-2">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: job.accent }} />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="mailto:careers@vegayan.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-300 active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${job.accent}cc, ${job.accent})`,
                  boxShadow: `0 0 24px ${job.accent}44`,
                }}
              >
                Apply Now →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ── Main ──────────────────────────────────────────────────── */
export default function Careers() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-24 px-6 md:px-8 relative overflow-hidden">

      {/* Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-pink-600/8 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/6 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-[1100px] mx-auto relative z-10">

        {/* Hero */}
        <motion.div {...fadeUp()} className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-pink-500/20 bg-pink-500/5 text-xs font-semibold tracking-[3px] uppercase text-pink-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
            We're Hiring
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Build the{' '}
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              Future of Telecom
            </span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Join a team of world-class engineers, researchers, and operators on a mission to make telecom networks intelligent.
          </p>
        </motion.div>

        {/* Perks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
          {perks.map((perk, i) => (
            <motion.div
              key={i} {...fadeUp(i * 0.08)}
              className="perk-card group rounded-3xl border border-white/8 bg-white/[0.03] backdrop-blur-xl p-7 relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${perk.accent}, transparent)` }}
              />
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ color: perk.accent, background: perk.accent + '18' }}
              >
                {perk.icon}
              </div>
              <h3 className="text-white font-bold mb-2">{perk.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{perk.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Openings */}
        <motion.div {...fadeUp(0.1)} className="mb-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-2">Open Positions</h2>
              <p className="text-gray-500 text-sm">{openings.length} roles across engineering, product & sales</p>
            </div>
            <a
              href="mailto:careers@vegayan.com"
              className="px-6 py-3 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-pink-500/40 hover:bg-pink-500/5 transition-all duration-300 text-sm font-medium"
            >
              Don't see a fit? Send us your CV →
            </a>
          </div>
        </motion.div>

        <div className="space-y-4">
          {openings.map((job, i) => (
            <JobCard key={i} job={job} index={i} />
          ))}
        </div>

      </div>
    </div>
  )
}
