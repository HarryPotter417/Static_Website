import { useState, useEffect } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { FaCircleChevronDown } from 'react-icons/fa6';

const navLinks = [
  { label: 'Home',     to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/' },
  { label: 'Careers',  to: '/careers' },
  { label: 'Contact',  to: '/contact' },
]

const serviceDropdownOptions = [
    { label: 'Deployment Services', to: '/services/deployment' },
    { label: 'Support Services', to: '/services/support' },
    { label: 'Network Consulting', to: '/services/network' },
  ];

const careerDropdownOptions = [
    { label: 'Why join Vegayan', to: '/career/whyJoin' },
    { label: 'Current Openings', to: '/career/currentOpening' },
  ];


function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState()
  const [isCareerOpen, setIsCareerOpen] = useState()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 transition-all duration-300">
      <div className="max-w-[1700px] mx-auto">
        <div
          className={`
            flex items-center justify-between
            rounded-2xl px-8 py-4
            border transition-all duration-500
            ${scrolled
              ? 'bg-black/80 border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
              : 'bg-white/[0.03] border-white/5 backdrop-blur-xl'
            }
          `}
        >
          {/* LEFT — Logo */}
          <Link to="/" className="flex items-center gap-3 min-w-[200px]">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-red-600 rotate-45 rounded-md shadow-[0_0_20px_rgba(236,72,153,0.5)]" />
              <div className="absolute inset-[3px] bg-gradient-to-br from-pink-400 to-red-500 rotate-45 rounded-sm opacity-60" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent tracking-tight">
              Vegayan
            </h1>
          </Link>

          {/* CENTER — Nav links */}
          <nav className="hidden md:flex items-center gap-10 text-[15px] font-medium relative z-50">
  {navLinks.map(({ label, to }) => 
    label.toLowerCase() === 'services' ? (
      <div
        key={label}
        className="relative py-2 group cursor-pointer"
        onMouseEnter={() => setIsServicesOpen(true)}
        onMouseLeave={() => setIsServicesOpen(false)}
      >
        {/* Main Services Anchor Link Button */}
        <button
          className={`flex items-center gap-1.5 transition-colors duration-200 outline-none ${
            isServicesOpen ? 'text-white' : 'text-gray-400 group-hover:text-white'
          }`}
        >
          {label}
          <FaCircleChevronDown 
            className={`text-[10px] transition-transform duration-300 ${
              isServicesOpen ? 'rotate-180 text-pink-500' : 'text-gray-500'
            }`} 
          />
        </button>

        {/* Dropdown Options Absolute Floating Menu Card Box */}
        <div
          className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-neutral-900/95 border border-white/10 backdrop-blur-xl rounded-2xl p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 origin-top ${
            isServicesOpen 
              ? 'opacity-100 scale-100 pointer-events-auto visible' 
              : 'opacity-0 scale-95 pointer-events-none invisible'
          }`}
        >
          {/* Arrow Pointer Notch Indicator */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-900 border-t border-l border-white/10 rotate-45" />

          {/* Submenus Mapping Frame Block Loop */}
          <div className="relative z-10 flex flex-col gap-1">
            {serviceDropdownOptions.map((option) => (
              <Link
                key={option.label}
                to={option.to}
                className="px-4 py-2.5 text-sm rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 block font-normal"
                onClick={() => setIsServicesOpen(false)}
              >
                {option.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    ) : label.toLowerCase() === 'careers' ? (
      <div
        key={label}
        className="relative py-2 group cursor-pointer"
        onMouseEnter={() => setIsCareerOpen(true)}
        onMouseLeave={() => setIsCareerOpen(false)}
      >
        {/* Main Career Anchor Link Button */}
        <button
          className={`flex items-center gap-1.5 transition-colors duration-200 outline-none ${
            isCareerOpen ? 'text-white' : 'text-gray-400 group-hover:text-white'
          }`}
        >
          {label}
          <FaCircleChevronDown 
            className={`text-[10px] transition-transform duration-300 ${
              isCareerOpen ? 'rotate-180 text-pink-500' : 'text-gray-500'
            }`} 
          />
        </button>

        {/* Dropdown Options Absolute Floating Menu Card Box */}
        <div
          className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-neutral-900/95 border border-white/10 backdrop-blur-xl rounded-2xl p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 origin-top ${
            isCareerOpen 
              ? 'opacity-100 scale-100 pointer-events-auto visible' 
              : 'opacity-0 scale-95 pointer-events-none invisible'
          }`}
        >
          {/* Arrow Pointer Notch Indicator */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-900 border-t border-l border-white/10 rotate-45" />

          {/* Submenus Mapping Frame Block Loop */}
          <div className="relative z-10 flex flex-col gap-1">
            {careerDropdownOptions.map((option) => (
              <Link
                key={option.label}
                to={option.to}
                className="px-4 py-2.5 text-sm rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 block font-normal"
                onClick={() => setIsCareerOpen(false)}
              >
                {option.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    ) : (
      <NavLink
        key={label}
        to={to}
        end={to === '/'}
        className={({ isActive }) =>
          `nav-link transition-colors duration-200 ${
            isActive ? 'text-white' : 'text-gray-400 hover:text-white'
          }`
        }
      >
        {label}
      </NavLink>
    )
  )}
</nav>


          {/* RIGHT — CTA */}
          <div className="min-w-[200px] flex justify-end items-center gap-4">
            <button
              onClick={() => navigate('/contact')}
              className="
                hidden md:block
                relative overflow-hidden
                bg-gradient-to-r from-[#98003f] to-[#c0005a]
                hover:from-[#c0005a] hover:to-[#e0006a]
                text-white px-7 py-3 rounded-xl text-[15px] font-semibold
                shadow-[0_0_30px_rgba(152,0,63,0.35)]
                hover:shadow-[0_0_50px_rgba(192,0,90,0.5)]
                transition-all duration-300
                active:scale-95
              "
            >
              <span className="relative z-10">Get in touch</span>
            </button>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`
            md:hidden mt-2 rounded-2xl border border-white/10
            bg-black/90 backdrop-blur-2xl overflow-hidden
            transition-all duration-300
            ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <nav className="flex flex-col px-6 py-4 gap-1">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={label}
                to={to}
                end={to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-lg py-3 border-b border-white/5 transition-colors duration-200 ${
                    isActive ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <button
              onClick={() => { setMenuOpen(false); navigate('/contact') }}
              className="mt-3 bg-gradient-to-r from-[#98003f] to-[#c0005a] text-white px-6 py-3 rounded-xl font-semibold"
            >
              Get in touch
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Navbar
