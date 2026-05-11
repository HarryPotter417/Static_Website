import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import TeamCarousel from './components/TeamCarousel'
import Contact from './pages/Contact'
import Careers from './pages/Careers'
import Deployment from './pages/services/Deployment'
import Support from './pages/services/Support'
import Network from './pages/services/Network'
import WhyJoin from './pages/career/WhyJoin'
import CurrentOpening from './pages/career/currentOpening'

/* Home page — all existing sections */
function Home() {
  return (
    <>
      <Hero />
      <Features />
      <TeamCarousel />
    </>
  )
}

function App() {
  return (
    <div className="bg-[#0a0a0a] text-white overflow-x-hidden">
      <Navbar />
      <Routes>
        <Route path="/"         element={<Home />} />
        <Route path="/services/deployment" element={<Deployment/>} />
        <Route path="/services/network" element={<Network/>} />
        <Route path="/services/support" element={<Support/>} />
        <Route path="/career/whyJoin"  element={<WhyJoin />} />
        <Route path="/career/currentOpening"  element={<CurrentOpening />} />
        <Route path="/contact"  element={<Contact />} />
      </Routes>
    </div>
  )
}

export default App
