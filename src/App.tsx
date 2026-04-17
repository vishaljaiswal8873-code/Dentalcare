import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Calendar, 
  MessageCircle, 
  CheckCircle2, 
  Star, 
  ChevronRight, 
  Sparkles, 
  Stethoscope, 
  HeartPulse, 
  Activity,
  Menu,
  X,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

const FloatingIcon = ({ icon: Icon, delay = 0, className = "" }: { icon: any, delay?: number, className?: string }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ 
      y: [-10, 10, -10],
      rotate: [-5, 5, -5]
    }}
    transition={{ 
      duration: 4 + delay, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay: delay 
    }}
    className={`absolute z-0 opacity-20 pointer-events-none ${className}`}
  >
    <Icon size={120} className="text-medical-blue" />
  </motion.div>
);

const Navbar = ({ onBookClick }: { onBookClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-medical-blue rounded-xl flex items-center justify-center text-white transition-transform group-hover:rotate-12 shadow-lg shadow-medical-blue/20">
            <Sparkles size={20} />
          </div>
          <span className="text-xl md:text-2xl font-display font-bold tracking-tight text-medical-blue">
            SMYLE <span className="text-slate-900 font-extrabold">Dental</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[14px] font-semibold text-text-light hover:text-medical-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onBookClick}
            className="bg-medical-blue text-white px-7 py-3 rounded-xl text-[14px] font-bold hover:bg-medical-blue/90 transition-all shadow-lg shadow-medical-blue/30 scale-100 hover:scale-105 active:scale-95"
          >
            Book Appointment
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900 p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-xl font-bold text-text-dark hover:text-medical-blue"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => {
                  onBookClick();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-medical-blue text-white px-6 py-4 rounded-2xl text-lg font-bold shadow-xl shadow-medical-blue/20"
              >
                Book via WhatsApp
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const AppointmentModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 3000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-display font-bold text-slate-900">Book Appointment</h2>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
                  <X size={20} />
                </button>
              </div>

              {isSuccess ? (
                <div className="py-12 flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-medical-green/10 text-medical-green rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Appointment Scheduled!</h3>
                  <p className="text-text-light">We've received your request and will contact you shortly to confirm the details.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Full Name</label>
                      <input required type="text" placeholder="John Doe" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Phone Number</label>
                      <input required type="tel" placeholder="+1 (555) 000-0000" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Email Address</label>
                    <input required type="email" placeholder="john@example.com" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Preferred Date</label>
                      <input required type="date" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Preferred Time</label>
                      <input required type="time" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Service Required</label>
                    <select required className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm appearance-none">
                      <option value="">Select a service</option>
                      <option value="whitening">Teeth Whitening</option>
                      <option value="root-canal">Root Canal Treatment</option>
                      <option value="braces">Braces & Alignment</option>
                      <option value="cleaning">Regular Cleaning</option>
                      <option value="consultation">General Consultation</option>
                    </select>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full bg-medical-blue text-white py-4 rounded-xl font-bold shadow-lg shadow-medical-blue/20 hover:bg-medical-blue/90 transition-all flex items-center justify-center gap-2 group"
                  >
                    {isSubmitting ? (
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                    ) : (
                      <>Confirm Appointment <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-text-light px-4">By booking, you agree to our privacy policy and will receive a confirmation call shortly.</p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const ServiceCard = ({ icon: Icon, title, description, delay = 0 }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    whileHover={{ y: -12, scale: 1.02 }}
    className="card-natural p-7 flex flex-col items-center text-center group cursor-pointer"
  >
    <div className="w-14 h-14 bg-medical-green-light rounded-2xl flex items-center justify-center text-medical-green mb-5 group-hover:bg-medical-blue group-hover:text-white transition-all duration-300 shadow-sm">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-text-light leading-relaxed text-[14px] mb-4">{description}</p>
    <div className="text-medical-blue font-bold text-[13px] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      Learn More <ChevronRight size={14} />
    </div>
  </motion.div>
);

const TestimonialCard = ({ name, role, content, rating }: any) => (
  <div className="bg-white/40 backdrop-blur-md p-4 rounded-2xl border border-white/30 text-[12px] italic text-text-light max-w-[220px]">
    "{content}" — <span className="font-bold not-italic text-text-dark">{name}</span>
  </div>
);

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="relative overflow-x-hidden min-h-screen bg-bg-base">
      <Navbar onBookClick={() => setIsModalOpen(true)} />
      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Floating Elements In Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
           animate={{ 
            y: [-25, 25, -25],
            rotate: [15, 25, 15]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[12%] right-[10%] w-[140px] h-[140px] floating-tooth-style opacity-50 hidden lg:block"
        />
        <motion.div
           animate={{ 
            scale: [1, 1.15, 1],
            rotate: [-20, -10, -20]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[50%] right-[3%] w-[100px] h-[50px] bg-medical-blue/10 rounded-full blur-xl"
        />
        <FloatingIcon icon={Sparkles} className="top-[8%] left-[8%]" delay={0.5} />
        <FloatingIcon icon={Stethoscope} className="bottom-[20%] left-[12%]" delay={3} />
        <FloatingIcon icon={HeartPulse} className="top-[60%] left-[4%]" delay={1.5} />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-48 md:pb-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center relative z-10">
          <div className="flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 px-4 py-2 bg-medical-blue/10 text-medical-blue rounded-full mb-6 font-bold text-sm"
            >
              <div className="w-2 h-2 bg-medical-blue rounded-full animate-pulse" />
              Same-Day Appointments Available
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl md:text-[68px] font-extrabold text-text-dark leading-[1.05] mb-6 tracking-tight"
            >
              Your Dream Smile <br /> 
              <span className="text-medical-blue">Is Our Passion</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg md:text-xl text-text-light max-w-[520px] mb-10 leading-relaxed font-medium"
            >
              Providing world-class dental care in <span className="text-text-dark font-bold underline decoration-medical-blue/30 underline-offset-4">Downtown Medical District</span>. Modern technology, pain-free treatments, and a gentle touch.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto mb-10"
            >
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-medical-blue text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-2xl shadow-medical-blue/30 hover:-translate-y-1 hover:brightness-110 active:translate-y-0 transition-all text-lg"
              >
                <MessageCircle size={22} />
                Book via WhatsApp
              </button>
              <button className="bg-white text-medical-blue border-2 border-medical-blue/20 px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all text-lg shadow-sm">
                <Phone size={22} /> Call (555) 234-9876
              </button>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.8 }}
               className="flex flex-wrap items-center gap-8 py-4 border-t border-slate-200/50 w-full"
            >
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-2xl font-black text-text-dark leading-none">
                  4.9 <Star size={18} fill="#FFD700" className="text-[#FFD700]" />
                </div>
                <div className="text-[11px] font-bold text-text-light uppercase tracking-widest mt-1">Google Rating</div>
              </div>
              <div className="flex flex-col border-l border-slate-200 pl-8">
                <div className="text-2xl font-black text-text-dark leading-none">1000+</div>
                <div className="text-[11px] font-bold text-text-light uppercase tracking-widest mt-1">Happy Patients</div>
              </div>
              <div className="flex flex-col border-l border-slate-200 pl-8">
                <div className="text-2xl font-black text-text-dark leading-none">12+</div>
                <div className="text-[11px] font-bold text-text-light uppercase tracking-widest mt-1">Years Expert</div>
              </div>
            </motion.div>
          </div>

          <div className="relative flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="bg-white rounded-[32px] p-8 shadow-soft flex flex-col gap-6 border border-slate-100 relative z-10"
            >
              <div className="flex gap-5 items-center pb-6 border-b border-slate-100">
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl bg-medical-blue/10 overflow-hidden border-[3px] border-medical-blue/10 transform -rotate-3">
                     <img src="https://picsum.photos/seed/dentist-pro/300/300" alt="Dr. Sarah Mitchell" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-medical-green text-white p-1 rounded-lg border-2 border-white">
                    <CheckCircle2 size={16} />
                  </div>
                </div>
                <div className="flex flex-col">
                    <h4 className="text-xl font-bold text-text-dark leading-tight">Dr. Sarah Mitchell</h4>
                    <p className="text-[13px] text-medical-blue font-bold uppercase tracking-wider">MDS - Orthodontics</p>
                    <p className="text-[13px] text-text-light mt-1 font-medium">Sr. Dental Consultant & Implantologist</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 group hover:border-medical-blue transition-colors">
                      <div className="text-medical-blue font-black text-lg">15K+</div>
                      <div className="text-[11px] font-bold text-text-light uppercase tracking-wider">Successful Surgeries</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 group hover:border-medical-green transition-colors">
                      <div className="text-medical-green font-black text-lg">98%</div>
                      <div className="text-[11px] font-bold text-text-light uppercase tracking-wider">Success Rate</div>
                  </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <div className="text-[14px] font-bold text-text-dark">Quick Appointment</div>
                  <div className="text-[11px] bg-medical-green-light text-medical-green px-2 py-0.5 rounded font-bold">Fast Callback</div>
                </div>
                <div className="flex flex-col gap-2">
                   <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm font-medium"
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                   />
                   <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm font-medium"
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                   />
                   <button 
                    onClick={() => setIsModalOpen(true)}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg"
                   >
                     Get A Free Quote
                   </button>
                </div>
              </div>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               className="flex items-center gap-4 bg-white/60 backdrop-blur-xl p-4 rounded-3xl border border-white/40 shadow-xl lg:absolute -left-12 bottom-12 z-20 max-w-[280px]"
            >
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-white" referrerPolicy="no-referrer" />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="text-[13px] font-bold text-text-dark">34 New Bookings</div>
                <div className="text-[11px] text-text-light font-medium italic">in the last 24 hours</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Local Trust Belt */}
        <div id="reviews" className="max-w-7xl mx-auto mt-32 relative z-10 px-4">
           <div className="bg-white rounded-[40px] shadow-soft p-10 md:p-12 border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <MapPin size={120} className="text-medical-blue" />
              </div>

              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-12">
                 <div className="max-w-md">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-text-dark mb-4 leading-tight">Serving <span className="text-medical-blue underline decoration-4 decoration-medical-blue/20">Downtown</span> & Metro Patients</h2>
                    <p className="text-text-light font-medium">Located near the City Center, we provide 24/7 emergency support and painless dental surgeries for local families.</p>
                 </div>
                 <div className="flex flex-col items-center bg-bg-base px-10 py-8 rounded-[32px] border border-slate-100 shadow-inner">
                    <div className="flex items-center gap-1 text-5xl font-black text-text-dark leading-none">4.8</div>
                    <div className="flex gap-1 mt-3">
                       {[1,2,3,4,5].map(i => <Star key={i} size={18} fill={i <= 4 ? "#FFD700" : "#FFD70066"} className="text-[#FFD700]" />)}
                    </div>
                    <div className="text-[12px] font-bold text-text-light mt-3 uppercase tracking-[3px]">Google Reviews</div>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 italic text-[14px] text-text-light leading-relaxed relative group hover:bg-white hover:border-medical-blue transition-all">
                  "I was terrified of root canals, but Dr. Sarah made it zero pain. Best dental clinic near Downtown! Highly recommended."
                  <div className="not-italic mt-4 font-black text-text-dark text-[13px] flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-medical-blue/10 flex items-center justify-center text-[10px] text-medical-blue font-bold tracking-tighter">AJ</div>
                    Amanda Johnson, Downtown
                  </div>
                </div>
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 italic text-[14px] text-text-light leading-relaxed relative group hover:bg-white hover:border-medical-blue transition-all">
                  "Their teeth whitening is like magic. Done in 30 mins and no sensitivity. Staff is super polite and the clinic is hygienic."
                  <div className="not-italic mt-4 font-black text-text-dark text-[13px] flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-medical-green/10 flex items-center justify-center text-[10px] text-medical-green font-bold tracking-tighter">RM</div>
                    Robert Miller, Metro Area
                  </div>
                </div>
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 italic text-[14px] text-text-light leading-relaxed relative group hover:bg-white hover:border-medical-blue transition-all">
                  "Most affordable dental implants without compromising quality. The invisible braces are working great for my daughter."
                  <div className="not-italic mt-4 font-black text-text-dark text-[13px] flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-medical-blue/10 flex items-center justify-center text-[10px] text-medical-blue font-bold tracking-tighter">SM</div>
                    Sarah Miller, West Side
                  </div>
                </div>
              </div>
           </div>
        </div>

        {/* Services Section */}
        <div id="services" className="max-w-7xl mx-auto mt-40 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-[13px] font-black tracking-[4px] text-medical-blue uppercase mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-6 tracking-tight">Advanced Dental Care <br /> For Everyone</h3>
            <p className="text-text-light max-w-xl mx-auto font-medium">Using state-of-the-art diagnostic tools to ensure a pain-free and personalized patient experience.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
            <ServiceCard 
              icon={Sparkles} 
              title="Teeth Whitening" 
              description="Get a Hollywood smile in one session with our Advanced Laser Whitening."
              delay={0.1}
            />
            <ServiceCard 
              icon={HeartPulse} 
              title="Painless Root Canal" 
              description="Save your natural teeth with precision micro-endo technology."
              delay={0.2}
            />
            <ServiceCard 
              icon={Activity} 
              title="Braces & Alignment" 
              description="Invisible Aligners and traditional braces for a perfect bite."
              delay={0.3}
            />
            <ServiceCard 
              icon={Stethoscope} 
              title="Deep Cleaning" 
              description="Remove plaque and tartar for long-lasting gum health."
              delay={0.4}
            />
          </div>
        </div>

        {/* Before / After Transformation */}
        <div className="max-w-7xl mx-auto mt-40 relative z-10 px-4">
            <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-center">
               <div className="flex flex-col items-start">
                  <h2 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-8 leading-tight">Patient <br /> Transformations</h2>
                  <p className="text-text-light mb-10 text-lg font-medium leading-relaxed">See how we've helped hundreds of patients regain their confidence through smile designing and alignment.</p>
                  
                  <div className="flex flex-col gap-6 w-full">
                     <div className="flex items-center gap-5 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                        <div className="w-14 h-14 bg-medical-blue/10 rounded-2xl flex items-center justify-center text-medical-blue">
                           <Sparkles size={28} />
                        </div>
                        <div className="flex flex-col">
                           <div className="font-black text-text-dark">1 Hour Procedures</div>
                           <div className="text-[13px] text-text-light font-medium">Fast results without the wait.</div>
                        </div>
                     </div>
                     <div className="flex items-center gap-5 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                        <div className="w-14 h-14 bg-medical-green/10 rounded-2xl flex items-center justify-center text-medical-green">
                           <CheckCircle2 size={28} />
                        </div>
                        <div className="flex flex-col">
                           <div className="font-black text-text-dark">Painless Guarantee</div>
                           <div className="text-[13px] text-text-light font-medium">Comfort is our highest priority.</div>
                        </div>
                     </div>
                  </div>

                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="mt-12 group bg-medical-blue text-white px-10 py-5 rounded-[20px] font-bold shadow-xl shadow-medical-blue/20 flex items-center gap-3"
                  >
                    Start Your Transformation <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>

               <div className="grid grid-cols-2 gap-4 md:gap-8">
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="flex flex-col gap-4"
                  >
                     <div className="rounded-[40px] overflow-hidden border-8 border-white shadow-2xl relative aspect-[4/5] group bg-slate-100">
                        <img 
                          src="https://picsum.photos/seed/smile1/600/800" 
                          alt="Whitening Result" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                           <div className="text-white font-bold text-sm uppercase tracking-widest">Teeth Whitening Result</div>
                           <div className="text-white/70 text-[11px] font-medium mt-1">Procedure: 45 Min Session</div>
                        </div>
                     </div>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col gap-4 mt-12 md:mt-20"
                  >
                     <div className="rounded-[40px] overflow-hidden border-8 border-white shadow-2xl relative aspect-[4/5] group bg-slate-100">
                        <img 
                          src="https://picsum.photos/seed/smile2/600/800" 
                          alt="Alignment" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                           <div className="text-white font-bold text-sm uppercase tracking-widest">Alignment Transformation</div>
                           <div className="text-white/70 text-[11px] font-medium mt-1">Procedure: Clear Aligners</div>
                        </div>
                     </div>
                  </motion.div>
               </div>
            </div>
        </div>

        {/* Location & Contact Section */}
        <div id="contact" className="max-w-7xl mx-auto mt-48 mb-32 relative z-10 px-4">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="bg-text-dark rounded-[48px] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-medical-blue/10 rounded-full blur-[100px]" />
                 
                 <h2 className="text-4xl font-extrabold mb-10 relative z-10 tracking-tight">Visit Us In Person</h2>
                 <div className="flex flex-col gap-10 relative z-10">
                    <div className="flex items-start gap-6">
                       <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-medical-blue">
                          <MapPin size={28} />
                       </div>
                       <div className="flex flex-col">
                          <div className="text-[12px] font-black uppercase tracking-[3px] text-white/40 mb-2">Our Address</div>
                          <div className="text-xl font-bold">122 Medical Plaza, Downtown</div>
                          <div className="text-white/60 font-medium">Near Central Metro Station, NY 10001</div>
                       </div>
                    </div>
                    <div className="flex items-start gap-6">
                       <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-medical-blue">
                          <Clock size={28} />
                       </div>
                       <div className="flex flex-col">
                          <div className="text-[12px] font-black uppercase tracking-[3px] text-white/40 mb-2">Working Hours</div>
                          <div className="text-xl font-bold">Mon - Sat: 09:00 AM - 07:00 PM</div>
                          <div className="text-medical-green font-black flex items-center gap-2 mt-1 uppercase text-[11px]">
                             <div className="w-2 h-2 bg-medical-green rounded-full animate-ping" />
                             Open Today
                          </div>
                       </div>
                    </div>
                    <div className="flex items-start gap-6">
                       <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-medical-blue">
                          <Phone size={28} />
                       </div>
                       <div className="flex flex-col">
                          <div className="text-[12px] font-black uppercase tracking-[3px] text-white/40 mb-2">Urgent Hotline</div>
                          <div className="text-xl font-bold">+1 (555) 234-9876</div>
                          <div className="text-white/60 font-medium">Emergency support available 24/7</div>
                       </div>
                    </div>
                 </div>

                 <div className="mt-16 flex gap-4">
                   <button className="flex-1 bg-medical-blue text-white py-5 rounded-2xl font-bold hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-medical-blue/20">
                     Get Directions
                   </button>
                   <button className="flex-1 bg-white/10 backdrop-blur-md text-white py-5 rounded-2xl font-bold hover:bg-white/20 transition-all border border-white/10">
                     Official Website
                   </button>
                 </div>
              </div>

              <div className="rounded-[48px] overflow-hidden border-8 border-white shadow-2xl min-h-[500px] bg-slate-200 relative group">
                  <img src="https://picsum.photos/seed/clinic-map/1200/1000" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-medical-blue/10 backdrop-blur-[2px] pointer-events-none" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                        <MapPin size={48} className="text-medical-blue fill-medical-blue/20 animate-bounce" />
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4 h-1 bg-black/20 rounded-full blur-sm" />
                      </div>
                  </div>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-24 pb-32 px-10 border-t border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6">
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-medical-blue rounded-xl flex items-center justify-center text-white">
                <Sparkles size={20} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-medical-blue uppercase font-display">
                SMYLE <span className="text-slate-900">Dental</span>
              </span>
            </a>
            <p className="text-text-light font-medium leading-relaxed">Modern dental treatments with a personal touch. Your smile is our priority since 2012.</p>
            <div className="flex gap-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-text-dark hover:bg-medical-blue hover:text-white transition-all cursor-pointer">
                  <Star size={18} />
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col gap-6">
            <h4 className="text-lg font-bold text-text-dark">Quick Services</h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-text-light font-medium hover:text-medical-blue transition-colors">Teeth Whitening</a>
              <a href="#" className="text-text-light font-medium hover:text-medical-blue transition-colors">Root Canal Surgery</a>
              <a href="#" className="text-text-light font-medium hover:text-medical-blue transition-colors">Dental Implants</a>
              <a href="#" className="text-text-light font-medium hover:text-medical-blue transition-colors">Emergency Dental</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-lg font-bold text-text-dark">Legal & Privacy</h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-text-light font-medium hover:text-medical-blue transition-colors">Terms of Service</a>
              <a href="#" className="text-text-light font-medium hover:text-medical-blue transition-colors">Privacy Policy</a>
              <a href="#" className="text-text-light font-medium hover:text-medical-blue transition-colors">Clinic License</a>
              <a href="#" className="text-text-light font-medium hover:text-medical-blue transition-colors">Medical Disclosure</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-lg font-bold text-text-dark">Quick Booking</h4>
            <div className="p-1 px-1 py-1 rounded-2xl bg-slate-50 border border-slate-100 flex">
              <input type="text" placeholder="Your Name" className="flex-1 bg-transparent px-4 py-3 outline-none text-sm font-medium" />
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-medical-blue text-white px-4 py-3 rounded-xl font-black text-[12px] uppercase shadow-lg shadow-medical-blue/20"
              >
                Go
              </button>
            </div>
            <p className="text-[11px] text-text-light font-medium">Join 2000+ local families who trust SMYLE Dental clinic.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom UX for Mobile */}
      <div className="block md:hidden fixed bottom-6 left-6 right-6 z-[60] flex gap-3">
         <button className="flex-1 bg-medical-blue text-white py-5 rounded-[24px] font-black uppercase text-[12px] tracking-widest flex items-center justify-center gap-2 shadow-2xl shadow-medical-blue/40 border-t border-white/20 active:scale-95 transition-all">
            <Phone size={18} /> Call Now
         </button>
         <button className="flex-1 bg-[#25D366] text-white py-5 rounded-[24px] font-black uppercase text-[12px] tracking-widest flex items-center justify-center gap-2 shadow-2xl shadow-green-500/40 border-t border-white/20 active:scale-95 transition-all">
            <MessageCircle size={18} /> WhatsApp
         </button>
      </div>

      {/* Floating WhatsApp Button - Desktop */}
      <motion.a 
        href="#"
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        className="hidden md:flex fixed bottom-10 right-10 w-[72px] h-[72px] bg-[#25D366] rounded-full shadow-2xl shadow-green-500/40 flex items-center justify-center text-white z-50 overflow-hidden group border-t-2 border-white/20"
      >
        <MessageCircle size={32} />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white group-hover:scale-125 transition-transform" />
      </motion.a>
    </div>
  );
}
