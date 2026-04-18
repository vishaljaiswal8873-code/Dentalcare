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
  Clock,
  Instagram,
  Facebook,
  GraduationCap,
  Award,
  Quote,
  User
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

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

const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-0 ${className}`}>
      <span className="text-2xl md:text-3xl font-serif font-black text-medical-blue tracking-tighter decoration-medical-blue/20">Dent</span>
      <div className="relative -mx-1.5 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-10 md:h-10 text-medical-purple drop-shadow-[0_2px_4px_rgba(139,92,246,0.3)]" fill="currentColor">
          <path d="M12 2c2 0 4 1 5 3s1 4 1 6c0 2-1 4-2 5 0 1-1 3-1 4 0 1 0 2-1 2-1 0-1-1-2-1s-1 1-2 1c-1 0-1-1-1-2 0-1-1-3-1-4-1-1-2-3-2-5 0-2 0-4 1-6s3-3 5-3z" />
          <path d="M12 4c-1.5 0-3 .7-3.7 2.2-.6 1.1-.8 2.5-.8 4.3 0 1.5.7 3 1.5 3.5.5.3 1 1 1 2 0 1.5.5 2 1 2s1-.5 1-2c0-1 .5-1.7 1-2 .8-.5 1.5-2 1.5-3.5 0-1.8-.2-3.2-.8-4.3C15 4.7 13.5 4 12 4z" fill="white" fillOpacity="0.3" />
        </svg>
      </div>
      <span className="text-2xl md:text-3xl font-sans font-black text-medical-purple tracking-tight">care</span>
    </div>
  );
};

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
        <a href="#" className="flex items-center group">
          <Logo />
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

const AppointmentModal = ({ isOpen, onClose, initialData }: { isOpen: boolean, onClose: () => void, initialData?: { name: string, phone: string } }) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    phone: initialData?.phone || '',
    email: '',
    date: '',
    time: '',
    service: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen && initialData) {
      setFormData(prev => ({ ...prev, ...initialData }));
    }
  }, [isOpen, initialData]);

  const validateField = (name: string, value: string) => {
    let error = '';
    if (name === 'name') {
      if (value.length === 0) error = 'Name is required';
      else if (value.length < 3) error = 'Name must be at least 3 characters';
    }
    if (name === 'phone') {
      if (!/^\d{10}$/.test(value)) error = 'Enter a valid 10-digit phone number';
    }
    if (name === 'email') {
      if (!/\S+@\S+\.\S+/.test(value)) error = 'Enter a valid email address';
    }
    if (name === 'date' && !value) error = 'Please select a date';
    if (name === 'time' && !value) error = 'Please select a time';
    if (name === 'service' && !value) error = 'Please select a service';
    
    setErrors(prev => ({ ...prev, [name]: error }));
    return error === '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final validation check
    const newErrors: Record<string, string> = {};
    let isValid = true;
    Object.keys(formData).forEach(key => {
      const fieldValid = validateField(key, (formData as any)[key]);
      if (!fieldValid) {
        isValid = false;
        newErrors[key] = errors[key] || 'Required';
      }
    });

    if (!isValid) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setFormData({ name: '', phone: '', email: '', date: '', time: '', service: '' });
        setErrors({});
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
                  <p className="text-text-light">We've received your request and will contact you shortly to confirm the details at {formData.phone}.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Full Name</label>
                      <input 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required type="text" placeholder="John Doe" 
                        className={`w-full px-4 py-3 bg-slate-50 border ${errors.name ? 'border-red-400' : 'border-slate-100'} rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm transition-all`} 
                      />
                      {errors.name && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.name}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Phone Number</label>
                      <input 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required type="tel" placeholder="9031959517" 
                        className={`w-full px-4 py-3 bg-slate-50 border ${errors.phone ? 'border-red-400' : 'border-slate-100'} rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm transition-all`} 
                      />
                      {errors.phone && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Email Address</label>
                    <input 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required type="email" placeholder="john@example.com" 
                      className={`w-full px-4 py-3 bg-slate-50 border ${errors.email ? 'border-red-400' : 'border-slate-100'} rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm transition-all`} 
                    />
                    {errors.email && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Preferred Date</label>
                      <input 
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required type="date" 
                        className={`w-full px-4 py-3 bg-slate-50 border ${errors.date ? 'border-red-400' : 'border-slate-100'} rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm transition-all`} 
                      />
                      {errors.date && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.date}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Preferred Time</label>
                      <input 
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required type="time" 
                        className={`w-full px-4 py-3 bg-slate-50 border ${errors.time ? 'border-red-400' : 'border-slate-100'} rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm transition-all`} 
                      />
                      {errors.time && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.time}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-text-light ml-1">Service Required</label>
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required 
                      className={`w-full px-4 py-3 bg-slate-50 border ${errors.service ? 'border-red-400' : 'border-slate-100'} rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm appearance-none transition-all`}
                    >
                      <option value="">Select a service</option>
                      <option value="whitening">Teeth Whitening</option>
                      <option value="root-canal">Root Canal Treatment</option>
                      <option value="braces">Braces & Alignment</option>
                      <option value="cleaning">Regular Cleaning</option>
                      <option value="consultation">General Consultation</option>
                    </select>
                    {errors.service && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.service}</p>}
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

const ServiceCard = ({ icon: Icon, title, description, image, delay = 0 }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    whileHover={{ y: -12, scale: 1.02 }}
    className="card-natural p-0 overflow-hidden flex flex-col group cursor-pointer"
  >
    <div className="w-full h-44 overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-medical-blue shadow-lg group-hover:bg-medical-blue group-hover:text-white transition-all duration-300">
        <Icon size={24} />
      </div>
    </div>
    <div className="p-6 text-left">
      <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-text-light leading-relaxed text-[14px] mb-4 line-clamp-2">{description}</p>
      <div className="text-medical-blue font-bold text-[13px] flex items-center gap-1 opacity-100 transition-opacity">
        Learn More <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </div>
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
  const [modalInitialData, setModalInitialData] = useState<{ name: string, phone: string } | undefined>(undefined);
  
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingErrors, setBookingErrors] = useState<{ name?: string, phone?: string }>({});

  const [footerName, setFooterName] = useState('');
  const [footerError, setFooterError] = useState<string | null>(null);

  const [isOpenNow, setIsOpenNow] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      // Get current time in Ranchi (India Standard Time)
      const now = new Date();
      const ranchiTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
      const day = ranchiTime.getDay();
      const hour = ranchiTime.getHours();
      
      if (day === 0) { // Sunday: 11 AM - 7 PM
        setIsOpenNow(hour >= 11 && hour < 19);
      } else { // Monday - Saturday: 9 AM - 8 PM
        setIsOpenNow(hour >= 9 && hour < 20);
      }
    };

    checkStatus();
    const timer = setInterval(checkStatus, 60000);
    return () => clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const validateHero = () => {
    const errors: { name?: string, phone?: string } = {};
    if (!bookingName) errors.name = 'Name is required';
    if (!/^\d{10}$/.test(bookingPhone)) errors.phone = '10-digit phone required';
    setBookingErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleHeroSubmit = () => {
    if (validateHero()) {
      setModalInitialData({ name: bookingName, phone: bookingPhone });
      setIsModalOpen(true);
    }
  };

  const validateFooter = () => {
    if (!footerName) {
      setFooterError('Required');
      return false;
    }
    setFooterError(null);
    return true;
  };

  const handleFooterSubmit = () => {
    if (validateFooter()) {
      setModalInitialData({ name: footerName, phone: '' });
      setIsModalOpen(true);
    }
  };

  return (
    <div className="relative overflow-x-hidden min-h-screen bg-bg-base">
      <Navbar onBookClick={() => {
        setModalInitialData(undefined);
        setIsModalOpen(true);
      }} />
      <AppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialData={modalInitialData}
      />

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
        <FloatingIcon icon={Stethoscope} className="bottom-[10%] right-[15%] hidden md:block" delay={3} />
        <FloatingIcon icon={HeartPulse} className="top-[65%] left-[12%]" delay={1.5} />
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
              Serving patients in Ranchi
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl md:text-[68px] font-extrabold text-text-dark leading-[1.05] mb-6 tracking-tight"
            >
              Dentacare Dental & <br /> 
              <span className="text-medical-blue">Implant Centre</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg md:text-xl text-text-light max-w-[520px] mb-10 leading-relaxed font-medium"
            >
              Trusted by patients for <span className="text-text-dark font-bold underline decoration-medical-blue/30 underline-offset-4">safe and painless</span> dental treatments. Experience professional care by Dr. Murli Manohar Kumar.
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
                Book Appt. on WhatsApp
              </button>
              <button 
                onClick={() => window.location.href = 'tel:9031959517'}
                className="bg-white text-medical-blue border-2 border-medical-blue/20 px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all text-lg shadow-sm"
              >
                <Phone size={22} /> 9031959517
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
                  4.8 <Star size={18} fill="#FFD700" className="text-[#FFD700]" />
                </div>
                <div className="text-[11px] font-bold text-text-light uppercase tracking-widest mt-1">Rated</div>
              </div>
              <div className="flex flex-col border-l border-slate-200 pl-8">
                <div className="text-2xl font-black text-text-dark leading-none">500+</div>
                <div className="text-[11px] font-bold text-text-light uppercase tracking-widest mt-1">Happy Patients</div>
              </div>
              <div className="flex flex-col border-l border-slate-200 pl-8">
                <div className="text-2xl font-black text-text-dark leading-none">8+</div>
                <div className="text-[11px] font-bold text-text-light uppercase tracking-widest mt-1">Years experience</div>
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
                  <div className="w-20 h-20 rounded-2xl bg-medical-purple-light overflow-hidden border-[3px] border-medical-purple/30 transform -rotate-3 hover:rotate-0 transition-transform shadow-[0_0_20px_rgba(139,92,246,0.15)] group/img">
                     <img 
                       src="/doctor.jpg" 
                       alt="Dr. Murli Manohar Kumar" 
                       className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-500" 
                       onError={(e) => {
                         (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400';
                       }} 
                     />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-medical-purple text-white p-1 rounded-lg border-2 border-white shadow-lg">
                    <CheckCircle2 size={16} />
                  </div>
                </div>
                <div className="flex flex-col">
                    <h4 className="text-xl font-bold text-text-dark leading-tight">Dr. Murli Manohar Kumar</h4>
                    <p className="text-[13px] text-medical-blue font-bold uppercase tracking-wider text-wrap">BDS, CFARP (RIMS, Ranchi)</p>
                    <p className="text-[13px] text-text-light mt-1 font-medium">Sr. Dental Surgeon & Implantologist</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-medical-purple-light border border-medical-purple/10 flex items-center justify-center text-medical-purple shrink-0">
                    <GraduationCap size={18} />
                  </div>
                  <div className="flex flex-col">
                    <div className="text-[11px] font-black uppercase tracking-wider text-text-light">Education</div>
                    <div className="text-[13px] font-bold text-text-dark">BDS from RIMS, Ranchi</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-medical-purple-light border border-medical-purple/10 flex items-center justify-center text-medical-purple shrink-0">
                    <Award size={18} />
                  </div>
                  <div className="flex flex-col">
                    <div className="text-[11px] font-black uppercase tracking-wider text-text-light">Certification</div>
                    <div className="text-[13px] font-bold text-text-dark">Certified Fixed & Aesthetic Restorative Practitioner</div>
                  </div>
                </div>
                <div className="bg-medical-purple-light p-4 rounded-2xl border-l-4 border-medical-purple relative">
                  <Quote size={16} className="text-medical-purple/20 absolute top-2 right-2 rotate-180" />
                  <div className="text-[12px] font-medium text-text-dark italic leading-relaxed">
                    "I believe in treating patients as family, focusing on painless procedures and long-term oral health through modern technology."
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                  <div className="bg-medical-purple-light p-4 rounded-2xl border border-medical-purple/10 group hover:border-medical-purple/30 transition-colors">
                      <div className="text-medical-purple font-black text-lg">15K+</div>
                      <div className="text-[11px] font-bold text-text-light uppercase tracking-wider">Successful Surgeries</div>
                  </div>
                  <div className="bg-medical-purple-light p-4 rounded-2xl border border-medical-purple/10 group hover:border-medical-purple/30 transition-colors">
                      <div className="text-medical-purple font-black text-lg">98%</div>
                      <div className="text-[11px] font-bold text-text-light uppercase tracking-wider">Success Rate</div>
                  </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <div className="text-[14px] font-bold text-text-dark">Quick Appointment</div>
                  <div className="text-[11px] bg-medical-green-light text-medical-green px-2 py-0.5 rounded font-bold">Fast Callback</div>
                </div>
                <div className="flex flex-col gap-2">
                   <div className="relative">
                     <input 
                       type="text" 
                       placeholder="Your Name" 
                       className={`w-full px-5 py-3 bg-slate-50 border ${bookingErrors.name ? 'border-red-400' : 'border-slate-100'} rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm font-medium transition-all`}
                       value={bookingName}
                       onChange={(e) => {
                         setBookingName(e.target.value);
                         if (bookingErrors.name) setBookingErrors(prev => ({ ...prev, name: undefined }));
                       }}
                     />
                     {bookingErrors.name && <p className="absolute -bottom-4 left-2 text-[9px] text-red-500 font-bold">{bookingErrors.name}</p>}
                   </div>
                   <div className="relative mt-2">
                     <input 
                       type="tel" 
                       placeholder="Phone Number" 
                       className={`w-full px-5 py-3 bg-slate-50 border ${bookingErrors.phone ? 'border-red-400' : 'border-slate-100'} rounded-xl focus:ring-2 focus:ring-medical-blue outline-none text-sm font-medium transition-all`}
                       value={bookingPhone}
                       onChange={(e) => {
                         setBookingPhone(e.target.value);
                         if (bookingErrors.phone) setBookingErrors(prev => ({ ...prev, phone: undefined }));
                       }}
                     />
                     {bookingErrors.phone && <p className="absolute -bottom-4 left-2 text-[9px] text-red-500 font-bold">{bookingErrors.phone}</p>}
                   </div>
                   <button 
                    onClick={handleHeroSubmit}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg mt-3"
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
                    <h2 className="text-3xl md:text-4xl font-extrabold text-text-dark mb-4 leading-tight">Serving Patients in <span className="text-medical-blue underline decoration-4 decoration-medical-blue/20">Ranchi</span></h2>
                    <p className="text-text-light font-medium">Located below Gramin Bank, we provide expert dental care and implant treatments for local families in Ranchi.</p>
                 </div>
                 <div className="flex flex-col items-center bg-bg-base px-10 py-8 rounded-[32px] border border-slate-100 shadow-inner">
                    <div className="flex items-center gap-1 text-5xl font-black text-text-dark leading-none">4.8</div>
                    <div className="flex gap-1 mt-3">
                       {[1,2,3,4,5].map(i => <Star key={i} size={18} fill={i <= 4 ? "#FFD700" : "#FFD70066"} className="text-[#FFD700]" />)}
                    </div>
                    <div className="text-[12px] font-bold text-text-light mt-3 uppercase tracking-[3px]">Verified Reviews</div>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 italic text-[14px] text-text-light leading-relaxed relative group hover:bg-white hover:border-medical-blue transition-all">
                  "I was terrified of extractions, but Dr. Murli made it completely painless. Best clinic in Ranchi for sure!"
                  <div className="not-italic mt-4 font-black text-text-dark text-[13px] flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-medical-blue/10 flex items-center justify-center text-[10px] text-medical-blue font-bold tracking-tighter">AM</div>
                    Amit Mahato, Ranchi
                  </div>
                </div>
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 italic text-[14px] text-text-light leading-relaxed relative group hover:bg-white hover:border-medical-blue transition-all">
                  "Very hygienic and modern clinic. Dr. Murli Manohar Kumar is very patient and explains everything clearly."
                  <div className="not-italic mt-4 font-black text-text-dark text-[13px] flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-medical-green/10 flex items-center justify-center text-[10px] text-medical-green font-bold tracking-tighter">PS</div>
                    Priya Singh, Ranchi
                  </div>
                </div>
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 italic text-[14px] text-text-light leading-relaxed relative group hover:bg-white hover:border-medical-blue transition-all">
                  "My daughter's braces treatment is going very well. Affordable pricing and great service. The best dentist in Ranchi."
                  <div className="not-italic mt-4 font-black text-text-dark text-[13px] flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-medical-blue/10 flex items-center justify-center text-[10px] text-medical-blue font-bold tracking-tighter">VK</div>
                    Vijay Kumar, Doranda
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
              image="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
              description="Professional whitening treatments for a brighter, more confident smile."
              delay={0.1}
            />
            <ServiceCard 
              icon={HeartPulse} 
              title="Root Canal" 
              image="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800"
              description="Safe and pain-free treatment to save your natural teeth from deep decay."
              delay={0.2}
            />
            <ServiceCard 
              icon={Activity} 
              title="Braces & Alignment" 
              image="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
              description="Perfectly aligned teeth with clinical precision and modern braces."
              delay={0.3}
            />
            <ServiceCard 
              icon={Stethoscope} 
              title="Teeth Cleaning" 
              image="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
              description="Expert periodic cleaning to ensure long-term dental hygiene and health."
              delay={0.4}
            />
          </div>
        </div>

        {/* Before / After Transformation */}
        <div className="max-w-7xl mx-auto mt-40 relative z-10 px-4">
            <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-center">
               <div className="flex flex-col items-start">
                  <h2 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-8 leading-tight">Real Patient <br /> Results</h2>
                  <p className="text-text-light mb-10 text-lg font-medium leading-relaxed">See how we've helped patients across Ranchi regain their confidence through smile designing.</p>
                  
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
                          src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800" 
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
                          src="https://images.unsplash.com/photo-1526948531399-320e7e40f0ca?auto=format&fit=crop&q=80&w=800" 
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
                          <div className="text-xl font-bold">Below Gramin Bank, Ranchi</div>
                          <div className="text-white/60 font-medium">Ranchi, Jharkhand - 834001</div>
                       </div>
                    </div>
                    <div className="flex items-start gap-6">
                       <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-medical-blue">
                          <Clock size={28} />
                       </div>
                       <div className="flex flex-col">
                          <div className="text-[12px] font-black uppercase tracking-[3px] text-white/40 mb-2">Working Hours</div>
                          <div className="text-xl font-bold">Mon - Sat: 9 AM – 8 PM</div>
                          <div className="text-white/60 font-medium mt-1">Sunday: 11 AM – 7 PM</div>
                          <div className={`${isOpenNow ? 'text-medical-green' : 'text-red-500'} font-black flex items-center gap-2 mt-1 uppercase text-[11px]`}>
                             <div className={`w-2 h-2 ${isOpenNow ? 'bg-medical-green animate-ping' : 'bg-red-500'} rounded-full`} />
                             {isOpenNow ? 'Open Now' : 'Closed'}
                          </div>
                       </div>
                    </div>
                    <div className="flex items-start gap-6">
                       <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-medical-blue">
                          <Phone size={28} />
                       </div>
                       <div className="flex flex-col">
                          <div className="text-[12px] font-black uppercase tracking-[3px] text-white/40 mb-2">Urgent Hotline</div>
                          <div className="text-xl font-bold">9031959517</div>
                          <div className="text-white/60 font-medium lowercase">dentacareranchi@gmail.com</div>
                       </div>
                    </div>
                 </div>

                 <div className="mt-16 flex gap-4">
                   <a 
                     href="https://maps.app.goo.gl/ans5vGAb79eyFiHd7" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="flex-1 bg-medical-blue text-white py-5 rounded-2xl font-bold hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-medical-blue/20 text-center"
                   >
                     Get Directions
                   </a>
                   <button className="flex-1 bg-white/10 backdrop-blur-md text-white py-5 rounded-2xl font-bold hover:bg-white/20 transition-all border border-white/10">
                     Official Website
                   </button>
                 </div>
              </div>

              <div className="rounded-[48px] overflow-hidden border-8 border-white shadow-2xl min-h-[500px] bg-slate-200 relative group">
                  <iframe 
                    title="Clinic Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3663.2651478546555!2d85.3391942750505!3d23.34241767895256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e3df569d6515%3A0x4a47144e785b9b6e!2sDentacare%20Dental%20%26%20Implant%20Centre!5e0!3m2!1sen!2sin!4v1713375176742!5m2!1sen!2sin"
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-24 pb-32 px-10 border-t border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6">
            <a href="#" className="flex items-center">
              <Logo />
            </a>
            <p className="text-text-light font-medium leading-relaxed">Providing high-quality dental care and implant services in Ranchi. Your smile is our priority.</p>
            <div className="flex gap-4">
              <a 
                href="https://facebook.com/dentacareranchi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-text-dark hover:bg-medical-blue hover:text-white transition-all shadow-sm"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="https://instagram.com/dentacareranchi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-text-dark hover:bg-medical-blue hover:text-white transition-all shadow-sm"
              >
                <Instagram size={18} />
              </a>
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
            <div className="relative">
              <div className={`p-1 px-1 py-1 rounded-2xl bg-slate-50 border ${footerError ? 'border-red-400' : 'border-slate-100'} flex transition-all`}>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="flex-1 bg-transparent px-4 py-3 outline-none text-sm font-medium" 
                  value={footerName}
                  onChange={(e) => {
                    setFooterName(e.target.value);
                    if (footerError) setFooterError(null);
                  }}
                />
                <button 
                  onClick={handleFooterSubmit}
                  className="bg-medical-blue text-white px-4 py-3 rounded-xl font-black text-[12px] uppercase shadow-lg shadow-medical-blue/20"
                >
                  Go
                </button>
              </div>
              {footerError && <p className="absolute -bottom-5 left-2 text-[10px] text-red-500 font-bold">{footerError}</p>}
            </div>
            <p className="text-[11px] text-text-light font-medium">Join families in Ranchi who trust Dentacare Dental Clinic.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom UX for Mobile */}
      <div className="block md:hidden fixed bottom-6 left-6 right-6 z-[60] flex gap-3">
         <a href="tel:9031959517" className="flex-1 bg-medical-blue text-white py-5 rounded-[24px] font-black uppercase text-[12px] tracking-widest flex items-center justify-center gap-2 shadow-2xl shadow-medical-blue/40 border-t border-white/20 active:scale-95 transition-all text-center">
            <Phone size={18} /> 9031959517
         </a>
         <a href="https://wa.me/919031959517" target="_blank" rel="noopener noreferrer" className="flex-1 bg-[#25D366] text-white py-5 rounded-[24px] font-black uppercase text-[12px] tracking-widest flex items-center justify-center gap-2 shadow-2xl shadow-green-500/40 border-t border-white/20 active:scale-95 transition-all text-center">
            <MessageCircle size={18} /> WhatsApp
         </a>
      </div>

      {/* Floating WhatsApp Button - Desktop */}
      <motion.a 
        href="https://wa.me/919031959517"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        className="hidden md:flex fixed bottom-10 right-10 w-[72px] h-[72px] bg-[#25D366] rounded-full shadow-2xl shadow-green-500/40 flex items-center justify-center text-white z-50 overflow-hidden group border-t-2 border-white/20"
      >
        <MessageCircle size={32} />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white group-hover:scale-125 transition-transform" />
      </motion.a>

      {/* Vercel Speed Insights */}
      <SpeedInsights />
    </div>
  );
}
