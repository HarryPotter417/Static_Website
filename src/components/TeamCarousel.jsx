import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { motion, AnimatePresence } from 'framer-motion'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

/* ── Data ──────────────────────────────────────────────────── */
const boardMembers = [
  {
    name: 'Dr. Girish Saraph',
    role: 'Founder & CEO',
    image: 'src/assets/img/girish.png',
    description:
      'B.Tech (IIT-Bombay), MS & Ph.D. (Univ. of Maryland). Technocrat, entrepreneur and visionary with deep knowledge in communication network technologies. 25+ years of R&D experience across India and US. Former Associate Professor at IIT Bombay (2000-2012). Holds multiple US/international patents.',
  },
  {
    name: 'Raju (Soumitra) Wadalkar',
    role: 'Business Advisor',
    image: 'src/assets/img/girish.png',
    description:
      'B.Tech, M.Tech (IIT-Bombay). Former CTO Telecom of Tech Mahindra & global strategist. Telecom expert in technology, innovation, strategy & business.',
  },
  {
    name: 'Norbert Fernandes',
    role: 'Director (TR Capital)',
    image: 'src/assets/img/girish.png',
    description:
      'Investment professional and VP at TR Capital. B.Tech (IIT-Kanpur) & MBA (IIM-Calcutta). Representing TR Capital holdings in Vegayan.',
  },
]

const leadershipMembers = [
  {
    initials: 'DG',
    name: 'Dr. Girish Saraph',
    role: 'Founder & CEO',
    description: 'Visionary leading Vegayan from product conception to commercial delivery.',
    color: 'from-pink-600 to-rose-600',
  },
  {
    initials: 'PN',
    name: 'Prasad Nair',
    role: 'Head – Sales, BD & Partnerships',
    description: '20+ years of sales leadership at Arvato Mobile, People Infocom & Airtel Business.',
    color: 'from-purple-600 to-pink-600',
  },
  {
    initials: 'TS',
    name: 'Tushar Shiva',
    role: 'Head – Product Development & Engineering',
    description: '12+ years leading software product development with expertise in communication networks.',
    color: 'from-rose-600 to-purple-600',
  },
  {
    initials: 'RK',
    name: 'Rakesh Kumar',
    role: 'AI Research Lead',
    description: 'Specialist in AI-driven communication systems and scalable telecom solutions.',
    color: 'from-pink-500 to-rose-500',
  },
]

const formerDirectors = [
  {
    name: 'Jyoti Saraph',
    role: 'Former Director',
    description: 'Finance & Accounts expert (ICWA, MBA, CPA, CMA). 20 years of experience in accounting & finance in US and India.',
    initials: 'JS',
  },
  {
    name: 'Ashwin Raguraman',
    role: 'Former Director',
    description: 'Venture Capitalist (BE, MBA-Finance). COO of India Innovation Fund.',
    initials: 'AR',
  },
  {
    name: 'Rakesh Mathur',
    role: 'Former Director',
    description: 'Successful serial entrepreneur from Silicon Valley. Founder of Junglee, Armedia, Stratify and Webaroo.',
    initials: 'RM',
  },
  {
    name: 'Dr. Hiru Bijlani',
    role: 'Former Director',
    description: 'Guru Zenith (Ph.D. in International Business). Former president of the Institute of Management Consultants of India.',
    initials: 'HB',
  },
]

const advisors = [
  {
    initials: 'RW',
    name: 'Raju Wadalkar',
    role: 'Business & Technology Advisor',
    description: 'Telecom expert in technology, strategy & business. Former CTO Telecom of Tech Mahindra.',
    color: 'from-pink-600 to-purple-600',
  },
  {
    initials: 'GM',
    name: 'Girish Muckai',
    role: 'Business Advisor (US & North America)',
    description: '25+ years experience in US network and communication industry. B.Tech (IIT-Madras), Ph.D. (Boston Univ.) & MBA (Wharton).',
    color: 'from-purple-600 to-pink-600',
  },
]

const TABS = [
  { id: 'board',           label: 'Board of Directors' },
  { id: 'leadership',      label: 'Leadership Team' },
  { id: 'formerDirectors', label: 'Former Directors' },
  { id: 'advisors',        label: 'Advisors' },
]

/* ── Sub-components ────────────────────────────────────────── */

/** Card with photo */
function PhotoCard({ member }) {
  return (
    <div className="card-hover bg-white/[0.04] border border-white/8 rounded-3xl p-8 text-center backdrop-blur-xl h-full flex flex-col">
      <div className="relative mx-auto mb-6 w-fit">
        <div className="avatar-ring w-28 h-28 rounded-full overflow-hidden border-2 border-pink-700/50 relative z-10">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        {/* Glow dot */}
        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-black shadow-[0_0_10px_rgba(74,222,128,0.8)] z-20" />
      </div>

      <h2 className="text-xl font-bold text-white mb-1">{member.name}</h2>
      <h3 className="text-pink-500 text-sm font-semibold mb-5 tracking-wide">{member.role}</h3>
      <p className="text-gray-400 text-sm leading-relaxed flex-1">{member.description}</p>
    </div>
  )
}

/** Card with initials avatar */
function InitialsCard({ member }) {
  return (
    <div className="card-hover bg-white/[0.04] border border-white/8 rounded-3xl p-8 text-center backdrop-blur-xl h-full flex flex-col">
      <div className={`initials-avatar w-20 h-20 rounded-full bg-gradient-to-br ${member.color || 'from-pink-600 to-rose-600'} flex items-center justify-center text-2xl font-black mx-auto mb-6 shadow-[0_0_40px_rgba(152,0,63,0.3)]`}>
        {member.initials}
      </div>

      <h2 className="text-xl font-bold text-white mb-1">{member.name}</h2>
      <h3 className="text-pink-500 text-sm font-semibold mb-5 tracking-wide">{member.role}</h3>
      <p className="text-gray-400 text-sm leading-relaxed flex-1">{member.description}</p>
    </div>
  )
}

/** Card without image (Former Directors) */
function TextCard({ member }) {
  return (
    <div className="card-hover bg-white/[0.04] border border-white/8 rounded-3xl p-8 text-center backdrop-blur-xl h-full flex flex-col">
      {/* Monogram */}
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xl font-black text-white/40 mx-auto mb-6">
        {member.initials}
      </div>

      <h2 className="text-xl font-bold text-white mb-1">{member.name}</h2>
      <h3 className="text-pink-500 text-sm font-semibold mb-5 tracking-wide">{member.role}</h3>
      <p className="text-gray-400 text-sm leading-relaxed flex-1">{member.description}</p>
    </div>
  )
}

/* ── Main Component ────────────────────────────────────────── */
function TeamSection() {
  const [activeTab, setActiveTab] = useState('board')

  return (
    <section className="relative py-32 px-6 md:px-8 bg-[#0a0a0a] overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-pink-600/8 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-pink-500/20 bg-pink-500/5 text-xs font-semibold tracking-[3px] uppercase text-pink-400 mb-6 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
            Our Team
          </span>

          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            The People Behind{' '}
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              the Platform
            </span>
          </h1>

          <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
            A team of technocrats, operators and visionaries shaping the future of telecom.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-3 flex-wrap mb-16">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                tab-btn px-6 py-3 rounded-full border text-sm font-semibold
                transition-all duration-300
                ${activeTab === tab.id
                  ? 'active border-pink-500/30 text-white'
                  : 'border-white/10 text-gray-400 hover:text-white hover:border-pink-500/30'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          >

            {/* Board of Directors */}
            {activeTab === 'board' && (
              <div className="grid md:grid-cols-3 gap-8">
                {boardMembers.map((member, i) => (
                  <PhotoCard key={i} member={member} />
                ))}
              </div>
            )}

            {/* Leadership Team */}
            {activeTab === 'leadership' && (
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                loop={true}
                spaceBetween={32}
                breakpoints={{
                  0:    { slidesPerView: 1 },
                  768:  { slidesPerView: 2 },
                  1200: { slidesPerView: 3 },
                }}
                className="pb-16"
              >
                {leadershipMembers.map((member, i) => (
                  <SwiperSlide key={i} className="h-auto">
                    <InitialsCard member={member} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            {/* Former Directors */}
            {activeTab === 'formerDirectors' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {formerDirectors.map((member, i) => (
                  <TextCard key={i} member={member} />
                ))}
              </div>
            )}

            {/* Advisors */}
            {activeTab === 'advisors' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {advisors.map((member, i) => (
                  <InitialsCard key={i} member={member} />
                ))}
              </div>
            )}

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}

export default TeamSection
