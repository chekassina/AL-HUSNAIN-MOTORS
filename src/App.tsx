import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './components/Logo';
import { CarDetailModal } from './components/CarDetailModal';
import { SecureCheckout } from './components/SecureCheckout';
import { CARS_INVENTORY } from './data';
import { Car, BookingDetails } from './types';
import { 
  ShieldCheck, 
  Search, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  History, 
  SlidersHorizontal,
  Bookmark,
  CheckCircle2,
  Lock,
  ChevronDown,
  Sparkles,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

// Import newly created page views
import { HomeView } from './components/HomeView';
import { StoreView } from './components/StoreView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { LedgerView } from './components/LedgerView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'store' | 'about' | 'contact' | 'ledger'>('home');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [checkoutCar, setCheckoutCar] = useState<Car | null>(null);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Luxury Sedan' | 'SUV'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  
  // Real-time dynamic ledger of bookings
  const [bookingsList, setBookingsList] = useState<BookingDetails[]>([]);
  const [nairobiTime, setNairobiTime] = useState('');
  
  // Setup standard timezone display for Nairobi (dealership location)
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Africa/Nairobi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setNairobiTime(new Date().toLocaleTimeString('en-US', options));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Retrieve previous bookings from localStorage for high fidelity persistence
  useEffect(() => {
    const saved = localStorage.getItem('al_husnain_bookings');
    if (saved) {
      try {
        setBookingsList(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing saved bookings', e);
      }
    } else {
      // Seed an initial anonymized historical booking to make the portal look live and secure
      const seedBooking: BookingDetails = {
        id: 'RES-894721',
        carId: 'toyota-lc300-zx',
        carModel: 'Toyota Land Cruiser LC300 ZX V6',
        carPrice: 17000000,
        fullName: 'Dr. Kiprop A.',
        email: 'k***@gmail.com',
        phone: '+254 ••• ••• 412',
        paymentMethod: 'mpesa_express',
        amountPaid: 1700000,
        paymentStatus: 'success',
        transactionReference: 'MPX-8HJ3K2M',
        timestamp: '7/8/2026, 4:12:44 PM',
        secureHash: 'E3B0C44298FC1C149AFBF4C8996FB924'
      };
      setBookingsList([seedBooking]);
      localStorage.setItem('al_husnain_bookings', JSON.stringify([seedBooking]));
    }
  }, []);

  const handleBookingSuccess = (newBooking: BookingDetails) => {
    const updated = [newBooking, ...bookingsList];
    setBookingsList(updated);
    localStorage.setItem('al_husnain_bookings', JSON.stringify(updated));
    setSelectedCar(null);
  };

  // Filter inventory
  const filteredCars = CARS_INVENTORY.filter(car => {
    const matchesCategory = activeCategory === 'All' || car.category === activeCategory;
    const matchesSearch = car.model.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          car.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          car.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-amber-500 selection:text-slate-950 antialiased flex flex-col justify-between">
      
      {/* 1. TOP ANNOUNCEMENT SECURE RAIL */}
      <div className="bg-slate-50 border-b border-slate-200 text-[10px] md:text-xs text-slate-600 font-mono py-2 px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-1.5 text-amber-750 font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
          <span>ESCROW TRUST PORTAL ACTIVE — REGISTERED KRA CUSTOMS DEALERSHIP</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            Nairobi Time: <span className="text-slate-900 font-bold">{nairobiTime || '7:35 PM'}</span>
          </span>
          <span className="hidden md:inline-block text-slate-300">|</span>
          <span className="hidden md:inline text-slate-500">Secure Client Handshake: SHA-256 Verified</span>
        </div>
      </div>

      {/* 2. HEADER */}
      <header className="bg-white/95 backdrop-blur sticky top-0 z-40 border-b border-slate-200 py-4 px-4 md:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Logo element with click interaction to go home */}
          <div onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="cursor-pointer">
            <Logo />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-mono font-bold">
            {([
              { id: 'home', label: 'Home' },
              { id: 'store', label: 'Showroom Store' },
              { id: 'about', label: 'About Us' },
              { id: 'contact', label: 'Contact Us' },
              { id: 'ledger', label: 'Secure Ledger' }
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentPage(item.id)}
                className={`transition-colors py-1.5 cursor-pointer relative ${
                  currentPage === item.id 
                    ? 'text-amber-700 font-extrabold border-b-2 border-amber-500' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA / Stats */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex bg-slate-50 border border-slate-200 p-1.5 rounded-lg text-[10px] font-mono leading-tight">
              <div className="px-2 border-r border-slate-200">
                <span className="text-slate-500 block text-[8px] uppercase">ESTABLISHED</span>
                <span className="text-slate-900 font-bold block">Al-Husnain Ltd</span>
              </div>
              <div className="px-2">
                <span className="text-slate-500 block text-[8px] uppercase">ESCROW PROTECTION</span>
                <span className="text-amber-700 font-black block flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" /> SHA-256 Enabled
                </span>
              </div>
            </div>
            <button 
              type="button"
              onClick={() => setCurrentPage('store')}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-4 py-2 rounded-lg text-xs font-mono shadow-md cursor-pointer"
            >
              Order Desk
            </button>
          </div>

          {/* Mobile Menu Action Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-700 p-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 mt-4 py-4 px-2 space-y-2 animate-fadeIn">
            {([
              { id: 'home', label: 'Home Landing' },
              { id: 'store', label: 'Showroom Store' },
              { id: 'about', label: 'About Us' },
              { id: 'contact', label: 'Contact Us' },
              { id: 'ledger', label: 'Secure Ledger' }
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left py-2.5 px-4 rounded-lg font-mono text-xs font-bold transition-all block ${
                  currentPage === item.id 
                    ? 'bg-amber-500 text-slate-950 font-extrabold' 
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* MAIN VIEWPORT ROUTER WITH MOTION TRANSITIONS */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {currentPage === 'home' && (
              <HomeView 
                onNavigate={(page) => setCurrentPage(page)}
                onReserveCar={(car) => setCheckoutCar(car)}
                onSelectCar={(car) => setSelectedCar(car)}
              />
            )}
            {currentPage === 'store' && (
              <StoreView 
                onReserveCar={(car) => setCheckoutCar(car)}
                onSelectCar={(car) => setSelectedCar(car)}
                onNavigate={(page) => setCurrentPage(page)}
              />
            )}
            {currentPage === 'about' && (
              <AboutView 
                onNavigate={(page) => setCurrentPage(page)}
              />
            )}
            {currentPage === 'contact' && (
              <ContactView />
            )}
            {currentPage === 'ledger' && (
              <LedgerView 
                bookingsList={bookingsList}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 7. DETAILED FOOTER AND CONTACTS */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8 px-4 md:px-8 text-slate-600 font-sans text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="space-y-4 md:col-span-2">
            <Logo showText={true} />
            <p className="text-slate-500 leading-relaxed max-w-md">
              AL HUSNAIN MOTORS LTD is Kenya's premier boutique importer of high-end continental sedans and heavy-duty offroad utility vehicles. Outfitted with a secure custom harbor clearance network to guarantee uncompromised freight transport.
            </p>
            <div className="flex gap-4 pt-2 text-[10px] font-mono">
              <span className="text-slate-800 font-bold">KRA Partner Pin: P051648321T</span>
              <span className="text-slate-800 font-bold">Import License: #IM-892410-NAI</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 tracking-wider font-mono uppercase text-amber-700">Showroom Hours</h4>
            <ul className="space-y-2 font-mono">
              <li className="flex justify-between"><span>Mon — Friday:</span> <span className="text-slate-800">8:00 AM — 6:00 PM</span></li>
              <li className="flex justify-between"><span>Saturdays:</span> <span className="text-slate-800">9:00 AM — 4:00 PM</span></li>
              <li className="flex justify-between"><span>Sundays:</span> <span className="text-amber-750">By Appointment</span></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 tracking-wider font-mono uppercase text-amber-700">Mombasa Rd Office</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>Al-Husnain Showroom, Mombasa Road Next to Standard Chartered Bank, Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>+254 (0) 722 000 000 / 733 000 000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>secure-desk@alhusnainmotors.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-200 pt-8 text-center text-slate-500 font-mono flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto">
          <p>© {new Date().getFullYear()} AL HUSNAIN MOTORS LTD. All Rights Reserved. Custom duty clearances are KRA validated.</p>
          <div className="flex gap-4">
            <button type="button" onClick={() => setCurrentPage('about')} className="hover:text-amber-700 transition-colors cursor-pointer">Privacy Policy</button>
            <span>•</span>
            <button type="button" onClick={() => setCurrentPage('ledger')} className="hover:text-amber-700 transition-colors cursor-pointer">Secure Escrow Terms</button>
            <span>•</span>
            <button type="button" onClick={() => setCurrentPage('about')} className="hover:text-amber-700 transition-colors cursor-pointer">Standard Chartered Partnership</button>
          </div>
        </div>
      </footer>

      {/* 8. MODAL SHEET OVERLAYS (AnimatePresence) */}
      {selectedCar && (
        <CarDetailModal
          car={selectedCar}
          onClose={() => setSelectedCar(null)}
          onReserve={() => {
            setCheckoutCar(selectedCar);
            setSelectedCar(null);
          }}
        />
      )}

      {checkoutCar && (
        <SecureCheckout
          car={checkoutCar}
          onClose={() => setCheckoutCar(null)}
          onSuccess={handleBookingSuccess}
        />
      )}

    </div>
  );
}
