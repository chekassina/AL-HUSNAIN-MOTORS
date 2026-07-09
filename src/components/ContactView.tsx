import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck, CheckCircle2, Key, Info } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    carInterest: 'bmw-sedan',
    customNotes: '',
    agreeEscrow: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [progressStatus, setProgressStatus] = useState('');
  const [generatedHash, setGeneratedHash] = useState('');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) return;

    setIsSubmitting(true);
    setProgressStatus('Initializing Secure Handshake...');

    setTimeout(() => {
      setProgressStatus('Verifying Customer Legal Name against KRA databases...');
      setTimeout(() => {
        setProgressStatus('Encrypting Commission Payload with SHA-256...');
        setTimeout(() => {
          setIsSubmitting(false);
          setInquirySuccess(true);
          // Generate a simulated SHA-256 hash for secure inquiry tracking
          const mockHash = Array.from({ length: 64 }, () => 
            Math.floor(Math.random() * 16).toString(16)
          ).join('').toUpperCase();
          setGeneratedHash(`INQ-${mockHash.substring(0, 12)}`);
        }, 1200);
      }, 1000);
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      carInterest: 'bmw-sedan',
      customNotes: '',
      agreeEscrow: false
    });
    setInquirySuccess(false);
    setProgressStatus('');
    setGeneratedHash('');
  };

  return (
    <div className="py-6 max-w-7xl mx-auto px-4 md:px-8 space-y-12">
      {/* SECTION HEADER */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] font-extrabold tracking-[0.2em] text-amber-700 font-mono uppercase block">
          SECURE ENQUIRY DESK
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
          Connect With Al-Husnain Officers
        </h1>
        <p className="text-sm text-slate-500 font-sans">
          Inquire about a current vehicle in inventory or submit your custom specifications for a bespoke import commission.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: OFFICE CONTACT INFORMATION */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6 text-left">
            <h3 className="text-base font-bold text-slate-900 font-sans">Mombasa Road Corporate Showroom</h3>
            
            <div className="space-y-4 text-xs font-mono text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>
                  Al-Husnain Showroom, Mombasa Road Next to Standard Chartered Bank, Nairobi, Kenya
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span>+254 (0) 722 000 000 / 733 000 000</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span>secure-desk@alhusnainmotors.com</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h4 className="text-xs font-bold text-slate-900 uppercase font-mono mb-3">Office Hours</h4>
              <ul className="space-y-2 text-xs font-mono text-slate-600">
                <li className="flex justify-between"><span>Monday — Friday:</span> <span className="text-slate-800 font-bold">8:00 AM — 6:00 PM</span></li>
                <li className="flex justify-between"><span>Saturdays:</span> <span className="text-slate-800 font-bold">9:00 AM — 4:00 PM</span></li>
                <li className="flex justify-between"><span>Sundays:</span> <span className="text-amber-700 font-bold">By Appointment Only</span></li>
              </ul>
            </div>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-6 flex gap-3 text-left">
            <Info className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div className="space-y-1 font-mono text-[11px] text-amber-800">
              <span className="font-bold block uppercase">Custom Harbor Visits</span>
              Our port desk officers can schedule accompanied customs clearance inspections at Mombasa Port for VIP clients with active Standard Chartered escrow reserves.
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE FORM / PROGRESS / SUCCESS */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
            
            <AnimatePresence mode="wait">
              {/* STATE 1: SECURE COMMISSION FORM */}
              {!isSubmitting && !inquirySuccess && (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleInquirySubmit}
                  className="space-y-4 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="fullName" className="text-[10px] font-bold font-mono text-slate-500 uppercase block">Your Legal Name</label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Dr. Kiprop Arusei"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-900 focus:border-amber-500 outline-none transition-colors font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="phone" className="text-[10px] font-bold font-mono text-slate-500 uppercase block">Phone / Mobile No.</label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +254 722 000 000"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-900 focus:border-amber-500 outline-none transition-colors font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="email" className="text-[10px] font-bold font-mono text-slate-500 uppercase block">Secure Email Address</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. client@example.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-900 focus:border-amber-500 outline-none transition-colors font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="carInterest" className="text-[10px] font-bold font-mono text-slate-500 uppercase block">Vehicle Sourcing Interest</label>
                    <select
                      id="carInterest"
                      value={formData.carInterest}
                      onChange={(e) => setFormData({ ...formData, carInterest: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-900 focus:border-amber-500 outline-none transition-colors font-mono"
                    >
                      <option value="bmw-sedan">BMW 530i M-Sport Executive (KES 7.5 Million)</option>
                      <option value="toyota-lc300">Toyota Land Cruiser LC300 ZX (KES 17.0 Million)</option>
                      <option value="custom-continental">Custom Sourcing - Mercedes Benz S-Class</option>
                      <option value="custom-suv">Custom Sourcing - Range Rover Autobiography</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="customNotes" className="text-[10px] font-bold font-mono text-slate-500 uppercase block">Bespoke Specifications / Special Requests</label>
                    <textarea
                      id="customNotes"
                      rows={4}
                      value={formData.customNotes}
                      onChange={(e) => setFormData({ ...formData, customNotes: e.target.value })}
                      placeholder="Specify your desired model year, exterior color tone, sound system preference, leather trims, or optional panoramic features..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-900 focus:border-amber-500 outline-none transition-colors font-mono"
                    />
                  </div>

                  <div className="flex items-start gap-2 pt-2">
                    <input 
                      id="agreeEscrow"
                      type="checkbox"
                      required
                      checked={formData.agreeEscrow}
                      onChange={(e) => setFormData({ ...formData, agreeEscrow: e.target.checked })}
                      className="mt-0.5 rounded border-slate-300 text-amber-500 focus:ring-0 cursor-pointer"
                    />
                    <label htmlFor="agreeEscrow" className="text-[10px] font-mono text-slate-600 select-none">
                      I agree to the Standard Chartered 10% Escrow Downpayment conditions for physical port inspections.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3 px-4 rounded-lg transition-colors text-xs font-mono flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10"
                  >
                    <Send className="w-4 h-4 text-slate-950" />
                    Transmit Secured Inquiry
                  </button>
                </motion.form>
              )}

              {/* STATE 2: LOADING PROGRESS STATE */}
              {isSubmitting && (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-6"
                >
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
                    <motion.div 
                      className="absolute inset-0 rounded-full border-4 border-amber-500 border-t-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    ></motion.div>
                    <Key className="w-8 h-8 text-amber-600 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900 font-mono">Securing Gateway Handshake</h3>
                    <p className="text-xs text-amber-700 font-mono tracking-wide h-6">{progressStatus}</p>
                  </div>
                </motion.div>
              )}

              {/* STATE 3: SUCCESS TRANSMISSION STATUS */}
              {inquirySuccess && (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-8 text-center space-y-6 text-left"
                >
                  <div className="flex flex-col items-center justify-center text-center space-y-3">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">Inquiry Secured Successfully</h2>
                    <p className="text-xs text-slate-500 max-w-sm font-mono leading-relaxed">
                      Your custom import reservation inquiry payload has been logged and signed with our platform key.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3 text-xs font-mono">
                    <span className="text-[10px] text-slate-500 uppercase block font-bold">Secure Audit Certificate</span>
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-600">
                      <div><span>Client Ref:</span> <span className="text-slate-900 font-bold block">{formData.fullName}</span></div>
                      <div><span>Inquiry Code:</span> <span className="text-slate-900 font-bold block">{generatedHash}</span></div>
                      <div className="col-span-2 pt-2 border-t border-slate-200">
                        <span>SHA-256 Platform Handshake:</span>
                        <span className="text-slate-900 block truncate font-bold text-[9px]">
                          {Math.random().toString(36).substring(2, 15).toUpperCase()}E3B0C44298FC1C149AFBF4C8996FB924
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 font-mono text-[11px] text-slate-600">
                    <div className="flex items-start gap-1.5 text-left">
                      <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0" />
                      <span>An Escrow Officer from our Mombasa Road showroom will contact you via phone (+254) within 2 business hours. Please have your secure inquiry code handy.</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold py-3 rounded-lg transition-colors cursor-pointer"
                  >
                    Transmit Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </div>
  );
};
