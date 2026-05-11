import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaEnvelope, FaPhoneAlt, FaMapMarkerAlt,
  FaLinkedin, FaTwitter, FaGithub,
} from 'react-icons/fa'

const contactInfo = [
  {
    icon: <FaEnvelope />,
    label: 'Email Us',
    value: 'hello@vegayan.com',
    sub: 'We reply within 24 hours',
    accent: '#ec4899',
    href: 'mailto:hello@vegayan.com',
  },
  {
    icon: <FaPhoneAlt />,
    label: 'Call Us',
    value: '+91 98765 43210',
    sub: 'Mon – Fri, 9 AM – 6 PM IST',
    accent: '#a855f7',
    href: 'tel:+919876543210',
  },
  {
    icon: <FaMapMarkerAlt />,
    label: 'Visit Us',
    value: 'Mumbai, India',
    sub: 'IIT Bombay Research Park',
    accent: '#f43f5e',
    href: '#',
  },
]

const socials = [
  { icon: <FaLinkedin />, href: '#', label: 'LinkedIn' },
  { icon: <FaTwitter />,  href: '#', label: 'Twitter'  },
  { icon: <FaGithub />,   href: '#', label: 'GitHub'   },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] },
})

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-24 px-6 md:px-8 relative overflow-hidden">

      {/* Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-pink-600/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/8 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto relative z-10">

        {/* Heading */}
        <motion.div {...fadeUp()} className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-pink-500/20 bg-pink-500/5 text-xs font-semibold tracking-[3px] uppercase text-pink-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
            Get In Touch
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Let's{' '}
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              Connect
            </span>
          </h1>
          <p className="text-gray-400 text-xl max-w-xl mx-auto leading-relaxed">
            Have a question or want to explore what Vegayan can do for your network? We'd love to hear from you.
          </p>
        </motion.div>

        {/* Info cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactInfo.map((info, i) => (
            <motion.a
              key={i}
              href={info.href}
              {...fadeUp(i * 0.1)}
              className="contact-info-card group relative rounded-3xl border border-white/8 bg-white/[0.03] backdrop-blur-xl p-8 overflow-hidden cursor-pointer block"
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${info.accent}, transparent)` }}
              />
              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: `inset 0 0 0 1px ${info.accent}55` }}
              />

              <div
                className="text-3xl mb-5 w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-400 group-hover:scale-110"
                style={{ color: info.accent, background: info.accent + '15' }}
              >
                {info.icon}
              </div>
              <div className="text-xs font-semibold tracking-[2px] uppercase mb-2" style={{ color: info.accent + 'bb' }}>
                {info.label}
              </div>
              <div className="text-white font-bold text-lg mb-1">{info.value}</div>
              <div className="text-gray-500 text-sm">{info.sub}</div>
            </motion.a>
          ))}
        </div>

        {/* Form + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Form */}
          <motion.div {...fadeUp(0.2)} className="lg:col-span-3">
            <div className="rounded-3xl border border-white/8 bg-white/[0.03] backdrop-blur-xl p-10">
              <h2 className="text-2xl font-black mb-8 text-white">Send a Message</h2>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-4xl text-green-400 mb-6">
                    ✓
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                  <p className="text-gray-400">We'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                    className="mt-8 px-6 py-3 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-pink-500/40 transition-all duration-300 text-sm"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="form-field-wrap">
                      <label className="block text-xs font-semibold tracking-[2px] uppercase text-gray-500 mb-2">Name</label>
                      <input
                        type="text" name="name" required
                        value={form.name} onChange={handleChange}
                        placeholder="Dr. Girish Saraph"
                        className="form-input w-full bg-white/[0.04] border border-white/8 rounded-xl px-5 py-4 text-white placeholder-gray-600 text-sm outline-none focus:border-pink-500/50 focus:bg-white/[0.06] transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold tracking-[2px] uppercase text-gray-500 mb-2">Email</label>
                      <input
                        type="email" name="email" required
                        value={form.email} onChange={handleChange}
                        placeholder="you@company.com"
                        className="form-input w-full bg-white/[0.04] border border-white/8 rounded-xl px-5 py-4 text-white placeholder-gray-600 text-sm outline-none focus:border-pink-500/50 focus:bg-white/[0.06] transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-[2px] uppercase text-gray-500 mb-2">Subject</label>
                    <input
                      type="text" name="subject" required
                      value={form.subject} onChange={handleChange}
                      placeholder="How can we help?"
                      className="form-input w-full bg-white/[0.04] border border-white/8 rounded-xl px-5 py-4 text-white placeholder-gray-600 text-sm outline-none focus:border-pink-500/50 focus:bg-white/[0.06] transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-[2px] uppercase text-gray-500 mb-2">Message</label>
                    <textarea
                      name="message" required rows={6}
                      value={form.message} onChange={handleChange}
                      placeholder="Tell us about your project or question..."
                      className="form-input w-full bg-white/[0.04] border border-white/8 rounded-xl px-5 py-4 text-white placeholder-gray-600 text-sm outline-none focus:border-pink-500/50 focus:bg-white/[0.06] transition-all duration-300 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#98003f] to-[#c0005a] hover:from-[#c0005a] hover:to-[#e0006a] text-white py-4 rounded-xl font-semibold text-base shadow-[0_0_30px_rgba(152,0,63,0.3)] hover:shadow-[0_0_50px_rgba(192,0,90,0.5)] transition-all duration-300 active:scale-[0.98]"
                  >
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Side panel */}
          <motion.div {...fadeUp(0.3)} className="lg:col-span-2 flex flex-col gap-6">

            {/* Map placeholder */}
            <div className="rounded-3xl border border-white/8 bg-white/[0.03] backdrop-blur-xl overflow-hidden flex-1 min-h-[260px] relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-purple-500/5" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <FaMapMarkerAlt className="text-5xl text-pink-500 mb-4" style={{ filter: 'drop-shadow(0 0 16px #ec489966)' }} />
                <div className="text-white font-bold text-lg mb-1">IIT Bombay Research Park</div>
                <div className="text-gray-500 text-sm">Mumbai, Maharashtra, India</div>
              </div>
              {/* Grid lines decoration */}
              <div className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
            </div>

            {/* Social links */}
            <div className="rounded-3xl border border-white/8 bg-white/[0.03] backdrop-blur-xl p-8">
              <div className="text-xs font-semibold tracking-[2px] uppercase text-gray-500 mb-5">Follow Us</div>
              <div className="flex gap-4">
                {socials.map((s, i) => (
                  <a
                    key={i} href={s.href} aria-label={s.label}
                    className="w-12 h-12 rounded-xl border border-white/8 bg-white/[0.04] flex items-center justify-center text-gray-400 hover:text-pink-400 hover:border-pink-500/40 hover:bg-pink-500/5 transition-all duration-300 hover:-translate-y-1 text-xl"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  )
}
