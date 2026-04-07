/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, Instagram, Facebook, MapPin, Mail, ChevronDown, PenTool, Sparkles, Heart } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "Services", "Resident Artists", "Guest Artists", "Contact"];

const RESIDENT_ARTISTS = [
  { handle: "@HANNAHS.LITTLE.STABS", style: "Floral / Realism / Mastectomy", img: "/artist1.jpg" },
  { handle: "@T.A.E_T", style: "Conceptual micro realism", img: "/artist2.jpg" },
  { handle: "@tattooist_reset", style: "Realism, Black & grey", img: "/artist3.jpg" },
  { handle: "@wheniwasyourisi", style: "Fine line, narrative storytelling", img: "/artist4.jpg" },
  { handle: "@hoa._.tattoo", style: "Pet portrait in fine detail", img: "/artist5.jpg" }
];

const GUEST_ARTISTS = [
  "@tattooist_silo", "@tattooist.doha", "@hoa._.tattoo", "@solyn_tattooist",
  "@bk_tattooer", "@vandal_tattoo", "@egg.tattoo", "@sunghart", "@cheontattoo",
  "@kuropattern", "@sedtattoo", "@tattooist_kam4", "@cheeu_tattoo", "@logoom_tattooist"
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Parallax refs
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Global scroll for hero parallax
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);

  // Section specific parallax
  const aboutY1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const aboutY2 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-[#f5f5f5] selection:bg-[#D97706] selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-[#050505]/80 backdrop-blur-lg py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="font-display text-2xl md:text-3xl tracking-widest text-white font-bold">
            STUDIO <span className="text-[#D97706] italic font-normal">HALFDAY</span>
          </a>
          
          <div className="hidden lg:flex space-x-8 items-center">
            {NAV_LINKS.map(link => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-xs font-medium uppercase tracking-[0.2em] hover:text-[#D97706] transition-colors relative group">
                {link}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#D97706] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <button className="lg:hidden text-white hover:text-[#D97706] transition-colors" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={32} strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col"
          >
            <div className="p-6 flex justify-between items-center border-b border-white/5">
              <span className="font-display text-2xl tracking-widest text-white">STUDIO <span className="text-[#D97706] italic">HALFDAY</span></span>
              <button className="text-white hover:text-[#D97706] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                <X size={32} strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center px-8 space-y-6 overflow-y-auto py-12">
              {NAV_LINKS.map((link, i) => (
                <motion.a 
                  key={link} 
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 + 0.2 }}
                  className="font-display text-4xl md:text-5xl uppercase tracking-widest text-gray-400 hover:text-white hover:italic transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section with Video Background */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/40 to-[#050505] z-10" />
          <img 
            src="https://images.pexels.com/photos/4125661/pexels-photo-4125661.jpeg?auto=compress&cs=tinysrgb&w=2000" 
            alt="Tattoo Artist Working" 
            className="w-full h-full object-cover grayscale-[0.5] opacity-60"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto mt-20 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* Halfday Icon */}
            <div className="flex items-center justify-center mb-8">
              <svg width="60" height="60" viewBox="0 0 40 40" className="text-[#D97706] animate-[spin_20s_linear_infinite]">
                <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M20 2 A18 18 0 0 1 20 38 Z" fill="currentColor" />
              </svg>
            </div>
            <h1 className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] leading-[0.9] text-white mb-4 tracking-tighter flex items-center justify-center gap-2 md:gap-6 flex-wrap">
              <span className="font-bold">HALF</span>
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#D97706] to-white font-light">DAY</span>
            </h1>
            <p className="font-display text-xl sm:text-2xl md:text-3xl tracking-[0.3em] text-gray-300 uppercase mt-4">
              Tattoo Studio
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16"
          >
            <a href="#resident-artists" className="group relative inline-flex items-center justify-center px-10 py-5 font-medium text-white uppercase tracking-[0.2em] text-sm overflow-hidden border border-white/20 hover:border-[#D97706] transition-colors duration-500">
              <span className="absolute inset-0 bg-[#D97706] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></span>
              <span className="relative flex items-center gap-4 z-10 group-hover:text-black transition-colors duration-500">
                Meet The Artists
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray-400"
        >
          <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown size={20} className="text-[#D97706]" />
          </motion.div>
        </motion.div>
      </section>
      
      {/* About Section - Asymmetrical Parallax */}
      <section className="py-32 md:py-48 px-6 max-w-7xl mx-auto relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Block */}
          <motion.div
            style={{ y: aboutY2 }}
            className="lg:col-span-5 lg:col-start-1 z-10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-[#D97706]"></div>
              <span className="text-[#D97706] uppercase tracking-[0.3em] text-xs font-bold">Vancouver, BC</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl mb-8 leading-[1.1]">
              Half a day. <br/>
              <span className="italic text-[#D97706] font-light">A lifetime</span> <br/>
              of art.
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 font-light max-w-md">
              Based in the heart of the city, Studio Halfday specializes in creating exceptional body tattoos. We believe that great art takes time—whether it's a quick session or a full half-day immersion, we tailor every detail to your individual style and vision.
            </p>
            
            <div className="flex items-start gap-6 p-8 border border-white/5 bg-white/[0.02] backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#D97706]/10 to-transparent translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
              <MapPin className="w-8 h-8 text-[#D97706] shrink-0 relative z-10" strokeWidth={1.5} />
              <div className="relative z-10">
                <h3 className="font-display text-2xl tracking-wide mb-3">Heart of Vancouver</h3>
                <p className="text-sm text-gray-400 leading-relaxed font-light">A welcoming, creative space designed to make your tattoo experience comfortable and inspiring.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image Block with Parallax */}
          <div className="lg:col-span-6 lg:col-start-7 relative h-[600px] md:h-[800px] w-full">
            <motion.div
              style={{ y: aboutY1 }}
              className="absolute inset-0"
            >
              <img 
                src="https://images.pexels.com/photos/2183132/pexels-photo-2183132.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Studio Detail" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-white/10 pointer-events-none hidden md:block" />
            </motion.div>
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-10 -left-10 md:-bottom-16 md:-left-16 w-48 h-48 md:w-56 md:h-56 bg-[#D97706] rounded-full flex flex-col items-center justify-center text-black shadow-2xl z-20"
            >
              {/* Circular Text SVG */}
              <div className="absolute inset-2 animate-[spin_20s_linear_infinite]">
                <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                  <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                  <text className="text-[11px] font-bold uppercase tracking-[0.2em] fill-black">
                    <textPath href="#circlePath" startOffset="0%">
                      • Studio Halfday • Premium Artistry
                    </textPath>
                  </text>
                </svg>
              </div>
              <span className="font-display text-5xl md:text-6xl leading-none relative z-10">1/2</span>
              <span className="font-bold uppercase tracking-widest text-[10px] md:text-xs mt-2 relative z-10 text-center">DAY<br/>SESSIONS</span>
            </motion.div>
          </div>

        </div>
      </section>
      
      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 bg-[#050505] relative z-20 border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">Our <span className="italic text-[#D97706]">Services</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-light text-lg">Delivering high-quality artistry across a range of specialized tattoo services.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-10 border border-white/10 bg-[#0a0a0a] hover:border-[#D97706]/50 transition-all duration-500 overflow-hidden flex flex-col h-full"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D97706] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -bottom-10 -right-10 text-9xl font-display text-white/[0.02] group-hover:text-[#D97706]/[0.05] transition-colors duration-500 pointer-events-none">01</div>
              
              <div className="mb-8 text-[#D97706] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                <PenTool size={40} strokeWidth={1} />
              </div>
              
              <h3 className="font-display text-2xl mb-4 text-white group-hover:text-[#D97706] transition-colors duration-300">Body Tattoo</h3>
              <p className="text-gray-400 font-light leading-relaxed relative z-10">Custom body art tailored to your individual style and vision. From fine line to realism, our artists create exceptional pieces that last a lifetime.</p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              whileHover={{ y: -10 }}
              className="group relative p-10 border border-white/10 bg-[#0a0a0a] hover:border-[#D97706]/50 transition-all duration-500 overflow-hidden flex flex-col h-full"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D97706] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -bottom-10 -right-10 text-9xl font-display text-white/[0.02] group-hover:text-[#D97706]/[0.05] transition-colors duration-500 pointer-events-none">02</div>
              
              <div className="mb-8 text-[#D97706] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                <Sparkles size={40} strokeWidth={1} />
              </div>
              
              <h3 className="font-display text-2xl mb-4 text-white group-hover:text-[#D97706] transition-colors duration-300">Touch Ups</h3>
              <p className="text-gray-400 font-light leading-relaxed relative z-10">Revitalize and refresh your existing tattoos. We carefully restore faded lines and colors to bring your art back to its original brilliance.</p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.5 }}
              whileHover={{ y: -10 }}
              className="group relative p-10 border border-white/10 bg-[#0a0a0a] hover:border-[#D97706]/50 transition-all duration-500 overflow-hidden flex flex-col h-full"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D97706] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -bottom-10 -right-10 text-9xl font-display text-white/[0.02] group-hover:text-[#D97706]/[0.05] transition-colors duration-500 pointer-events-none">03</div>
              
              <div className="mb-8 text-[#D97706] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                <Heart size={40} strokeWidth={1} />
              </div>
              
              <h3 className="font-display text-2xl mb-4 text-white group-hover:text-[#D97706] transition-colors duration-300">Mastectomy Tattoo</h3>
              <p className="text-gray-400 font-light leading-relaxed relative z-10">Specialized, compassionate tattooing to help you reclaim your body. We create beautiful, empowering art tailored to your journey and healing.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Artists Interactive Grid */}
      <section id="resident-artists" className="py-32 bg-[#0a0a0a] relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-b border-white/10 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-5xl md:text-7xl mb-4">
                Resident <span className="italic text-[#D97706] font-light">Artists</span>
              </h2>
              <p className="text-gray-400 max-w-lg font-light leading-relaxed">
                Meet our talented resident artists. Click to view their portfolios and book an appointment directly.
              </p>
            </motion.div>
          </div>

          {/* Masonry-style Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {RESIDENT_ARTISTS.map((artist, index) => (
              <motion.div 
                key={artist.handle}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: (index % 3) * 0.15 }}
                className={`group ${index % 3 === 1 ? 'md:mt-16' : ''} ${index % 3 === 2 ? 'lg:mt-32' : ''}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-6">
                  <img 
                    src={artist.img} 
                    alt={artist.handle} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center gap-4">
                    <a 
                      href={`https://instagram.com/${artist.handle.replace('@', '')}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="px-8 py-4 bg-[#D97706] text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500"
                    >
                      Book Appointment
                    </a>
                  </div>
                </div>
                <div className="flex flex-col border-t border-white/10 pt-4">
                  <a 
                    href={`https://instagram.com/${artist.handle.replace('@', '')}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="font-display text-2xl tracking-wide group-hover:text-[#D97706] transition-colors duration-300 mb-2 inline-block"
                  >
                    {artist.handle}
                  </a>
                  <span className="text-sm text-gray-400 font-light">{artist.style}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Guest Artists Section */}
      <section id="guest-artists" className="py-24 md:py-32 bg-[#050505] relative z-20 border-t border-white/10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D97706]/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">Upcoming <span className="italic text-[#D97706]">Guest Artists</span></h2>
            <p className="text-gray-400 mb-16 text-lg font-light">
              * Contact the artist directly to book an appointment *
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 md:gap-6"
          >
            {GUEST_ARTISTS.map((artist, i) => (
              <motion.a
                key={artist}
                href={`https://instagram.com/${artist.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-6 py-3 md:px-8 md:py-4 rounded-full border border-white/10 bg-white/[0.02] hover:bg-[#D97706]/10 hover:border-[#D97706]/50 hover:text-[#D97706] transition-all duration-300 font-mono text-xs md:text-sm tracking-wider"
              >
                {artist}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 bg-[#0a0a0a] relative z-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl mb-8">Contact <span className="italic text-[#D97706]">Us</span></h2>
            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-2xl mx-auto">
              Please email us for more detailed information regarding your tattoos, guest spots, resident artists or collaborations.
            </p>
            
            <a 
              href="mailto:info@studiohalfday.com" 
              className="group relative inline-flex items-center justify-center px-12 py-6 font-medium text-black uppercase tracking-[0.2em] text-sm overflow-hidden bg-[#D97706] hover:bg-white transition-colors duration-500"
            >
              <span className="relative flex items-center gap-4 z-10">
                <Mail size={20} />
                Email Studio Halfday
              </span>
            </a>
          </motion.div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-[#050505] pt-24 pb-12 relative z-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
            
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl mb-8 tracking-widest">STUDIO <span className="italic text-[#D97706]">HALFDAY</span></h2>
              <p className="text-gray-400 max-w-sm mb-10 leading-relaxed font-light">
                Based in the heart of Vancouver, Canada, our studio specializes in creating exceptional body tattoos.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D97706] hover:border-[#D97706] hover:text-black transition-all duration-300">
                  <Instagram size={18} strokeWidth={1.5} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D97706] hover:border-[#D97706] hover:text-black transition-all duration-300">
                  <Facebook size={18} strokeWidth={1.5} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D97706] hover:border-[#D97706] hover:text-black transition-all duration-300">
                  <Mail size={18} strokeWidth={1.5} />
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-3 lg:col-start-7">
              <h3 className="font-display text-xl mb-8 tracking-wide text-white">Explore</h3>
              <ul className="space-y-4">
                {NAV_LINKS.map(link => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-[#D97706] transition-colors uppercase text-xs tracking-[0.2em] font-medium">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-xl mb-8 tracking-wide text-white">Visit Us</h3>
              <ul className="space-y-6 text-gray-400 font-light">
                <li className="flex items-start gap-4">
                  <MapPin size={20} className="shrink-0 text-[#D97706] mt-1" strokeWidth={1.5} />
                  <span className="leading-relaxed">Vancouver, BC<br/>Canada</span>
                </li>
                <li>
                  <a href="#" className="text-[#D97706] hover:text-white transition-colors uppercase text-xs tracking-[0.2em] font-medium flex items-center gap-2 group">
                    Get Directions
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-gray-500 uppercase tracking-widest font-medium">
            <p>© {new Date().getFullYear()} Studio Halfday. All rights reserved.</p>
            <div className="flex gap-8 mt-6 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
