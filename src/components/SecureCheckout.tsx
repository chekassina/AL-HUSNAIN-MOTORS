import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  Building, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  ChevronRight, 
  Printer, 
  Download, 
  UploadCloud, 
  Fingerprint, 
  FileText, 
  Smartphone, 
  ShieldAlert,
  Loader2,
  Calendar,
  User,
  Info
} from 'lucide-react';
import { Car, PaymentMethod, BookingDetails } from '../types';

interface SecureCheckoutProps {
  car: Car;
  onClose: () => void;
  onSuccess: (booking: BookingDetails) => void;
}

export const SecureCheckout: React.FC<SecureCheckoutProps> = ({ car, onClose, onSuccess }) => {
  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'receipt'>('details');
  
  // Details State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('secure_card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardFocused, setCardFocused] = useState<'front' | 'back'>('front');

  // M-Pesa State
  const [mpesaNumber, setMpesaNumber] = useState('');
  const [mpesaProcessingStep, setMpesaProcessingStep] = useState<'idle' | 'sending' | 'stk_prompt' | 'verifying'>('idle');
  const [mpesaTimer, setMpesaTimer] = useState(45);
  const [mpesaPin, setMpesaPin] = useState('');

  // Bank Wire State
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Security Simulation Step States
  const [processingStatus, setProcessingStatus] = useState('');
  const [processingProgress, setProcessingProgress] = useState(0);

  // Completed Booking State
  const [completedBooking, setCompletedBooking] = useState<BookingDetails | null>(null);

  // Handle M-Pesa timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (mpesaProcessingStep === 'stk_prompt' && mpesaTimer > 0) {
      interval = setInterval(() => {
        setMpesaTimer((prev) => prev - 1);
      }, 1000);
    } else if (mpesaTimer === 0 && mpesaProcessingStep === 'stk_prompt') {
      setMpesaProcessingStep('idle');
      alert('STK Push timed out. Please try again.');
    }
    return () => clearInterval(interval);
  }, [mpesaProcessingStep, mpesaTimer]);

  // Form validations for first step
  const validateDetails = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Valid Email is required';
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[+]?[0-9]{9,13}$/.test(phone.replace(/\s+/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!agreeTerms) newErrors.terms = 'You must agree to the secure transaction terms';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateDetails()) {
      setStep('payment');
    }
  };

  // Card input formatters
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    const formatted = value.match(/.{1,4}/g)?.join(' ') || '';
    setCardNumber(formatted.slice(0, 19)); // Max 16 digits + 3 spaces
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    let formatted = value;
    if (value.length > 2) {
      formatted = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
    }
    setCardExpiry(formatted.slice(0, 5));
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setCardCvv(value.slice(0, 3));
  };

  // Drag and Drop handlers for Bank Wire Upload
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf' || file.type.startsWith('image/')) {
        setUploadedFile(file);
      } else {
        alert('Please upload a valid invoice receipt (PDF or Image file only).');
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.type === 'application/pdf' || file.type.startsWith('image/')) {
        setUploadedFile(file);
      } else {
        alert('Please upload a valid invoice receipt (PDF or Image file only).');
      }
    }
  };

  // Format phone for Mpesa
  const formatMpesaNumber = (num: string) => {
    let clean = num.replace(/\D/g, '');
    if (clean.startsWith('0')) {
      clean = '254' + clean.slice(1);
    } else if (clean.startsWith('7') || clean.startsWith('1')) {
      clean = '254' + clean;
    }
    return clean;
  };

  // Run secure simulation sequence
  const startSecureProcessing = () => {
    // Validate current payment method inputs
    if (paymentMethod === 'secure_card') {
      if (cardNumber.length < 19 || cardExpiry.length < 5 || cardCvv.length < 3 || !cardName.trim()) {
        alert('Please fill out all Credit/Debit Card fields securely.');
        return;
      }
    } else if (paymentMethod === 'mpesa_express') {
      const formatted = formatMpesaNumber(mpesaNumber);
      if (formatted.length !== 12 || !formatted.startsWith('254')) {
        alert('Please enter a valid Kenyan Safaricom phone number.');
        return;
      }
      // Start STK Push simulation
      setMpesaProcessingStep('stk_prompt');
      setMpesaTimer(45);
      return;
    } else if (paymentMethod === 'bank_transfer') {
      if (!uploadedFile) {
        alert('Please drag & drop or select your bank transaction deposit receipt/slip.');
        return;
      }
    }

    executeSecuredTransaction();
  };

  // Simulation of M-Pesa PIN authorization
  const handleAuthorizeMpesa = () => {
    if (mpesaPin.length < 4) {
      alert('Please enter your 4-digit M-Pesa PIN to complete payment.');
      return;
    }
    setMpesaProcessingStep('verifying');
    setTimeout(() => {
      executeSecuredTransaction();
    }, 2000);
  };

  const executeSecuredTransaction = () => {
    setStep('processing');
    setProcessingProgress(0);
    
    const statuses = [
      { msg: 'Establishing SECURE Handshake with Gateway...', time: 1000, prog: 20 },
      { msg: 'RSA-4096 Bit Encryption tunnel authenticated...', time: 1000, prog: 40 },
      { msg: 'Verifying PCI-DSS compliance & 3D-Secure layers...', time: 1200, prog: 65 },
      { msg: 'Authorizing escrow reservation with Central Bank...', time: 1200, prog: 85 },
      { msg: 'Generating secured cryptographic proof-of-booking...', time: 800, prog: 100 }
    ];

    let currentStatusIdx = 0;

    const runNextStatus = () => {
      if (currentStatusIdx < statuses.length) {
        const item = statuses[currentStatusIdx];
        setProcessingStatus(item.msg);
        setProcessingProgress(item.prog);
        
        setTimeout(() => {
          currentStatusIdx++;
          runNextStatus();
        }, item.time);
      } else {
        // Complete Booking Generation
        const refPrefix = paymentMethod === 'secure_card' ? 'CRD' : paymentMethod === 'mpesa_express' ? 'MPX' : 'BNK';
        const transactionRef = `${refPrefix}-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
        const secureHash = Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
        
        const booking: BookingDetails = {
          id: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
          carId: car.id,
          carModel: `${car.make} ${car.model}`,
          carPrice: car.price,
          fullName,
          email,
          phone,
          paymentMethod,
          amountPaid: car.price * 0.1, // 10% commitment deposit
          paymentStatus: 'success',
          transactionReference: transactionRef,
          timestamp: new Date().toLocaleString(),
          secureHash: secureHash.slice(0, 32).toUpperCase()
        };

        setCompletedBooking(booking);
        setStep('receipt');
        onSuccess(booking);
      }
    };

    runNextStatus();
  };

  // Handle printing
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto font-sans text-slate-850">
      
      <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden relative my-8">
        
        {/* Top Header Badge */}
        <div className="bg-amber-500/10 border-b border-amber-500/20 py-2.5 px-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-600 text-xs md:text-sm font-semibold font-mono">
            <ShieldCheck className="w-4 h-4 text-amber-600 animate-pulse" />
            SECURE CHECKOUT — 256-BIT ENCRYPTION ACTIVE
          </div>
          <div className="text-[10px] bg-amber-500/10 text-amber-600 font-bold font-mono px-2 py-0.5 rounded border border-amber-500/20">
            PCI-DSS COMPLIANT
          </div>
        </div>

        {/* Content Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* LEFT PANEL: Form Control (7 Columns) */}
          <div className="lg:col-span-7 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-slate-100">
            
            {/* Step tracker indicators */}
            <div className="flex items-center gap-2 mb-8 text-xs font-semibold font-mono text-slate-500">
              <span className={`px-2 py-1 rounded ${step === 'details' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-100 text-slate-600'}`}>1. Details</span>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              <span className={`px-2 py-1 rounded ${step === 'payment' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-100 text-slate-600'}`}>2. Secure Payment</span>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              <span className={`px-2 py-1 rounded ${step === 'processing' || step === 'receipt' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-100 text-slate-600'}`}>3. Finalized Receipt</span>
            </div>

            <AnimatePresence mode="wait">
              
              {/* STEP 1: Details */}
              {step === 'details' && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">Reserve Your Luxury Import</h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Begin secure reservation for the <span className="text-amber-600 font-semibold">{car.make} {car.model}</span>. A standard 10% commitment deposit is required to secure importing priority.
                    </p>
                  </div>

                  <form onSubmit={handleNextToPayment} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-2 font-mono">Full Legal Name (as on ID/Passport)</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                        <input
                          id="fullNameInput"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="John Al-Husnain"
                          className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-450 outline-none transition-colors"
                        />
                      </div>
                      {errors.fullName && <p className="text-xs text-amber-600 mt-1 font-mono flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.fullName}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-2 font-mono">Email Address</label>
                        <input
                          id="emailInput"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="john@example.com"
                          className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-lg py-3 px-4 text-sm text-slate-900 placeholder-slate-450 outline-none transition-colors"
                        />
                        {errors.email && <p className="text-xs text-amber-600 mt-1 font-mono flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.email}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-2 font-mono">Phone Number</label>
                        <input
                          id="phoneInput"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +254 712 345 678"
                          className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-lg py-3 px-4 text-sm text-slate-900 placeholder-slate-450 outline-none transition-colors"
                        />
                        {errors.phone && <p className="text-xs text-amber-600 mt-1 font-mono flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.phone}</p>}
                      </div>
                    </div>

                    {/* Secure Information Box */}
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 flex items-start gap-3">
                      <Fingerprint className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-slate-600 leading-relaxed">
                        <span className="font-bold text-slate-900 block mb-0.5">Automated Fraud Shield Active</span>
                        Your data is encrypted dynamically via end-to-end HTTPS. We do not store, distribute, or share personal contact identifiers outside official custom clearance.
                      </div>
                    </div>

                    <div className="pt-2">
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={agreeTerms}
                          onChange={(e) => setAgreeTerms(e.target.checked)}
                          className="mt-1 w-4 h-4 text-amber-500 bg-slate-50 border-slate-200 rounded focus:ring-amber-500"
                        />
                        <span className="text-xs text-slate-600 group-hover:text-slate-900 transition-colors leading-relaxed select-none">
                          I acknowledge that Al-Husnain Motors Ltd is importing this custom luxury specification. I agree to pay the standard 10% reservation down payment securely to secure immediate vehicle allocation.
                        </span>
                      </label>
                      {errors.terms && <p className="text-xs text-amber-600 mt-2 font-mono flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.terms}</p>}
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold py-3 px-4 rounded-lg transition-colors text-sm font-mono cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        id="submitDetailsBtn"
                        type="submit"
                        className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3 px-4 rounded-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm font-mono flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10"
                      >
                        Proceed to Payment
                        <ArrowRight className="w-4 h-4 text-slate-950" />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}              {/* STEP 2: Secure Payment */}
              {step === 'payment' && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">Secured Payment Portal</h2>
                      <p className="text-sm text-slate-600 mt-1">Select your secure billing gateway:</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep('details')}
                      className="text-xs text-amber-600 hover:text-amber-700 font-bold font-mono underline"
                    >
                      Back to details
                    </button>
                  </div>

                  {/* Payment Method Tabs */}
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      id="cardTab"
                      type="button"
                      onClick={() => setPaymentMethod('secure_card')}
                      className={`py-3 px-1.5 md:px-3 rounded-lg border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        paymentMethod === 'secure_card' 
                          ? 'border-amber-500 bg-amber-500/5 text-slate-900 shadow-md font-bold' 
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <CreditCard className={`w-5 h-5 ${paymentMethod === 'secure_card' ? 'text-amber-600' : 'text-slate-500'}`} />
                      <span className="text-xs font-bold font-mono">Secure Card</span>
                    </button>

                    <button
                      id="mpesaTab"
                      type="button"
                      onClick={() => setPaymentMethod('mpesa_express')}
                      className={`py-3 px-1.5 md:px-3 rounded-lg border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        paymentMethod === 'mpesa_express' 
                          ? 'border-amber-500 bg-amber-500/5 text-slate-900 shadow-md font-bold' 
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Smartphone className={`w-5 h-5 ${paymentMethod === 'mpesa_express' ? 'text-amber-600' : 'text-slate-500'}`} />
                      <span className="text-xs font-bold font-mono">M-Pesa Push</span>
                    </button>

                    <button
                      id="bankTab"
                      type="button"
                      onClick={() => setPaymentMethod('bank_transfer')}
                      className={`py-3 px-1.5 md:px-3 rounded-lg border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        paymentMethod === 'bank_transfer' 
                          ? 'border-amber-500 bg-amber-500/5 text-slate-900 shadow-md font-bold' 
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Building className={`w-5 h-5 ${paymentMethod === 'bank_transfer' ? 'text-amber-600' : 'text-slate-500'}`} />
                      <span className="text-xs font-bold font-mono">Escrow Wire</span>
                    </button>
                  </div>

                  {/* Payment Panels */}
                  <div className="space-y-4">
                    
                    {/* Method 1: Credit Card */}
                    {paymentMethod === 'secure_card' && (
                      <div className="space-y-4">
                        
                        {/* Live High-Fidelity Card Visualizer */}
                        <div className="relative w-full h-44 md:h-48 bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-950 rounded-xl p-5 border border-slate-800 shadow-lg flex flex-col justify-between overflow-hidden">
                          
                          {/* Top row */}
                          <div className="flex justify-between items-start">
                            <div className="flex flex-col">
                              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-slate-400">AL-HUSNAIN SECURE PLATINUM</span>
                              <div className="flex items-center gap-1.5 mt-1">
                                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                                <span className="text-xs font-bold text-slate-200 font-mono">Secured Vault</span>
                              </div>
                            </div>
                            <div className="w-10 h-7 bg-amber-500/20 rounded border border-amber-500/30 flex items-center justify-center text-amber-500 text-xs font-bold font-mono">CHIP</div>
                          </div>

                          {/* Card Number display */}
                          <div className="text-lg md:text-xl font-semibold text-white tracking-[0.18em] font-mono py-2 select-none">
                            {cardNumber || '•••• •••• •••• ••••'}
                          </div>

                          {/* Cardholder name and Expiry */}
                          <div className="flex justify-between items-end">
                            <div>
                              <span className="text-[8px] font-mono text-slate-400 block uppercase">Cardholder Name</span>
                              <span className="text-xs font-semibold text-white uppercase font-mono tracking-wider truncate max-w-[180px] inline-block">
                                {cardName || 'YOUR FULL NAME'}
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="text-[8px] font-mono text-slate-400 block uppercase">Expiry</span>
                              <span className="text-xs font-semibold text-white font-mono">
                                {cardExpiry || 'MM/YY'}
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="text-[8px] font-mono text-slate-400 block uppercase">Secure PIN</span>
                              <span className="text-xs font-semibold text-white font-mono">
                                {cardCvv ? '•••' : 'CVV'}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Card Inputs */}
                        <div className="space-y-3 pt-2">
                          <div>
                            <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-1 font-mono">Secure Cardholder Name</label>
                            <input
                              id="cardNameInput"
                              type="text"
                              value={cardName}
                              onChange={(e) => setCardName(e.target.value)}
                              placeholder="Name as it appears on card"
                              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-lg py-2.5 px-3.5 text-sm text-slate-900 outline-none transition-colors placeholder-slate-400"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-1 font-mono">Card Number</label>
                            <div className="relative">
                              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                              <input
                                id="cardNumberInput"
                                type="text"
                                value={cardNumber}
                                onChange={handleCardNumberChange}
                                placeholder="4000 1234 5678 9010"
                                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-lg py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none transition-colors font-mono placeholder-slate-400"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-1 font-mono">Expiration Date</label>
                              <input
                                id="cardExpiryInput"
                                type="text"
                                value={cardExpiry}
                                onChange={handleExpiryChange}
                                placeholder="MM/YY"
                                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-lg py-2.5 px-3.5 text-sm text-slate-900 outline-none transition-colors font-mono text-center placeholder-slate-400"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-1 font-mono">Security CVV Code</label>
                              <input
                                id="cardCvvInput"
                                type="password"
                                value={cardCvv}
                                onChange={handleCvvChange}
                                placeholder="•••"
                                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-lg py-2.5 px-3.5 text-sm text-slate-900 outline-none transition-colors font-mono text-center placeholder-slate-400"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Method 2: M-Pesa Express */}
                    {paymentMethod === 'mpesa_express' && (
                      <div className="space-y-4">
                        {mpesaProcessingStep === 'idle' && (
                          <div className="space-y-4">
                            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-600 leading-relaxed">
                              <span className="font-bold text-slate-950 block mb-1">🚀 Safaricom M-Pesa Express STK Push</span>
                              Enter your Safaricom mobile phone number below. We will send a secure real-time STK PIN prompt directly to your phone. Simply key in your secret M-Pesa PIN on your mobile screen to approve the commitment reservation deposit securely.
                            </div>

                            <div>
                              <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-2 font-mono">M-Pesa Mobile Number</label>
                              <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-amber-600 font-mono">+254</span>
                                <input
                                  id="mpesaNumberInput"
                                  type="tel"
                                  value={mpesaNumber}
                                  onChange={(e) => setMpesaNumber(e.target.value)}
                                  placeholder="712 345 678"
                                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-lg py-2.5 pl-14 pr-3.5 text-sm text-slate-900 outline-none transition-colors font-mono placeholder-slate-400"
                                />
                              </div>
                              <span className="text-[10px] text-slate-500 font-mono mt-1 block">Supports format: 07XXXXXXXX, 01XXXXXXXX, or 7XXXXXXXX</span>
                            </div>
                          </div>
                        )}

                        {mpesaProcessingStep === 'stk_prompt' && (
                          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center text-center space-y-4 relative overflow-hidden">
                            
                            {/* Animated ring for active state */}
                            <div className="relative w-16 h-16 rounded-full border border-amber-500/20 flex items-center justify-center">
                              <div className="absolute inset-0 rounded-full border-2 border-amber-600 border-t-transparent animate-spin"></div>
                              <Smartphone className="w-8 h-8 text-amber-600 animate-pulse" />
                            </div>

                            <div className="space-y-1">
                              <h4 className="text-slate-900 font-bold font-mono">Awaiting Phone PIN Input</h4>
                              <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
                                We sent an automated secure billing trigger to <span className="text-amber-600 font-bold font-mono">+254 {mpesaNumber}</span>. Please unlock your device, enter your M-Pesa PIN, and authorize the transaction.
                              </p>
                            </div>

                            {/* Simulated Phone Screen Prompt Overlay */}
                            <div className="bg-white border border-slate-200 rounded-xl p-4 w-full max-w-xs text-left font-mono text-xs space-y-2 text-slate-700 shadow-md">
                              <div className="flex items-center gap-1.5 text-amber-600 font-bold border-b border-slate-100 pb-1.5 mb-1.5">
                                <ShieldCheck className="w-4 h-4" />
                                M-PESA Secure Push
                              </div>
                              <div className="text-[11px] leading-relaxed">
                                Pay <span className="text-slate-900 font-bold">KES {(car.price * 0.1).toLocaleString()}</span> to <span className="text-slate-900 font-bold">AL HUSNAIN MOTORS LTD</span>?
                              </div>
                              <div className="space-y-1">
                                <label className="text-[9px] text-slate-500 block">Enter 4-Digit Secret PIN:</label>
                                <input
                                  type="password"
                                  maxLength={4}
                                  value={mpesaPin}
                                  onChange={(e) => setMpesaPin(e.target.value.replace(/\D/g, ''))}
                                  placeholder="••••"
                                  className="w-full bg-slate-550 border border-slate-200 text-center text-lg tracking-[0.3em] font-bold py-1.5 px-3 text-slate-900 rounded outline-none focus:border-amber-500"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={handleAuthorizeMpesa}
                                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs py-1.5 rounded transition-colors mt-2 uppercase cursor-pointer"
                              >
                                Authorize Payment
                              </button>
                            </div>

                            <div className="text-xs text-slate-500 font-mono flex items-center gap-1">
                              <Loader2 className="w-3 h-3 animate-spin text-amber-600" />
                              Secure prompt times out in <span className="text-slate-900 font-bold">{mpesaTimer}s</span>
                            </div>
                          </div>
                        )}

                        {mpesaProcessingStep === 'verifying' && (
                          <div className="py-8 flex flex-col items-center justify-center text-center space-y-3">
                            <Loader2 className="w-10 h-10 animate-spin text-amber-600" />
                            <div className="space-y-1">
                              <p className="text-sm font-bold text-slate-900 font-mono">Securing Safaricom Handshake...</p>
                              <p className="text-xs text-slate-550 font-mono">M-Pesa transaction is being registered into secure escrow ledger.</p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Method 3: Bank Transfer Escrow */}
                    {paymentMethod === 'bank_transfer' && (
                      <div className="space-y-4">
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 font-mono flex items-center gap-1.5">
                            <Building className="w-4 h-4" />
                            Corporate Secure Escrow Account
                          </h4>
                          
                          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                            <div className="bg-white p-2.5 rounded border border-slate-150 shadow-sm">
                              <span className="text-slate-500 block text-[9px] uppercase">Bank Name</span>
                              <span className="text-slate-800 font-bold block mt-0.5">Standard Chartered Kenya</span>
                            </div>
                            <div className="bg-white p-2.5 rounded border border-slate-150 shadow-sm">
                              <span className="text-slate-500 block text-[9px] uppercase">Account Holder</span>
                              <span className="text-slate-800 font-bold block mt-0.5">Al-Husnain Motors Ltd Escrow</span>
                            </div>
                            <div className="bg-white p-2.5 rounded border border-slate-150 shadow-sm">
                              <span className="text-slate-500 block text-[9px] uppercase">Account Number</span>
                              <span className="text-amber-600 font-bold block mt-0.5 tracking-wider">0100 8734 5821 00</span>
                            </div>
                            <div className="bg-white p-2.5 rounded border border-slate-150 shadow-sm">
                              <span className="text-slate-500 block text-[9px] uppercase">Branch Code</span>
                              <span className="text-slate-800 font-bold block mt-0.5">Mombasa Road (052)</span>
                            </div>
                          </div>

                          <div className="text-[10px] text-slate-600 leading-relaxed font-mono mt-2 bg-slate-100 p-2 rounded border border-slate-200">
                            💡 Wire transfer instructions: Wire KES <span className="text-slate-900 font-bold">{(car.price * 0.1).toLocaleString()}</span> (10% commitment deposit) to the escrow details above. Upload the official transaction receipt (PDF, screenshot, or scanned image) below to instantly secure reservation.
                          </div>
                        </div>

                        {/* Drag and Drop File Upload following requirements */}
                        <div>
                          <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-2 font-mono">
                            Upload Bank Slip / Wire Receipt
                          </label>
                          
                          <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                            className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-2 ${
                              isDragging 
                                ? 'border-amber-500 bg-amber-500/5' 
                                : uploadedFile 
                                  ? 'border-amber-600 bg-amber-600/5' 
                                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                            }`}
                          >
                            <input
                              type="file"
                              ref={fileInputRef}
                              onChange={handleFileSelect}
                              accept="image/*,application/pdf"
                              className="hidden"
                            />
                            
                            {uploadedFile ? (
                              <>
                                <CheckCircle2 className="w-8 h-8 text-amber-500" />
                                <div className="space-y-1">
                                  <p className="text-sm font-semibold text-slate-900 truncate max-w-xs">{uploadedFile.name}</p>
                                  <p className="text-[10px] text-slate-550 font-mono">
                                    {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB • File verified securely
                                  </p>
                                </div>
                                <span className="text-xs text-amber-600 hover:text-amber-700 font-bold underline cursor-pointer mt-1" onClick={(e) => {
                                  e.stopPropagation();
                                  setUploadedFile(null);
                                }}>
                                  Remove Receipt
                                </span>
                              </>
                            ) : (
                              <>
                                <UploadCloud className="w-8 h-8 text-slate-400" />
                                <div className="space-y-1">
                                  <p className="text-xs font-medium text-slate-600">
                                    <span className="text-amber-600 font-bold">Drag & drop</span> your transaction receipt, or browse
                                  </p>
                                  <p className="text-[10px] text-slate-500 font-mono">
                                    Supports PDF, JPG, PNG, or WEBP (Max 5MB)
                                  </p>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                      </div>
                    )}

                  </div>

                  {/* Pricing Total Summary Banner */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 block uppercase">SECURE COMMITTMENT DEPOSIT (10%)</span>
                      <span className="text-lg md:text-xl font-black text-amber-600 font-mono">
                        KES {(car.price * 0.1).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-slate-500 block uppercase">TOTAL VEHICLE PRICE</span>
                      <span className="text-xs font-bold text-slate-800 font-mono">
                        KES {car.price.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Buttons */}
                  {mpesaProcessingStep !== 'stk_prompt' && (
                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep('details')}
                        className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold py-3 px-4 rounded-lg transition-colors text-sm font-mono cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        id="authorizePaymentBtn"
                        type="button"
                        onClick={startSecureProcessing}
                        className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3 px-4 rounded-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm font-mono flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10"
                      >
                        <Lock className="w-4 h-4 text-slate-950" />
                        Secure Booking Downpayment
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {/* STEP 3: Secure Processing Overlay */}
              {step === 'processing' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-6"
                >
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-4 border-slate-200"></div>
                    <motion.div 
                      className="absolute inset-0 rounded-full border-4 border-amber-600 border-t-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    ></motion.div>
                    <Fingerprint className="w-10 h-10 text-amber-600 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 font-mono">Processing Secured Transaction</h3>
                    <p className="text-xs text-amber-600 font-mono tracking-wide h-6">{processingStatus}</p>
                  </div>

                  {/* Simulated ProgressBar */}
                  <div className="w-full max-w-sm bg-slate-200 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-gradient-to-r from-amber-600 to-amber-400 h-full"
                      initial={{ width: '0%' }}
                      animate={{ width: `${processingProgress}%` }}
                      transition={{ ease: 'easeInOut' }}
                    ></motion.div>
                  </div>

                  <div className="text-[10px] text-slate-500 max-w-xs leading-relaxed font-mono">
                    ⚠️ DO NOT close or refresh this tab. Your card/M-Pesa authorization is protected by a high-grade security handshake layer.
                  </div>
                </motion.div>
              )}

              {/* STEP 4: Success Receipt display */}
              {step === 'receipt' && completedBooking && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  <div className="text-center py-2">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 mb-3">
                      <CheckCircle2 className="w-6 h-6 text-amber-500" />
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">Booking Secured Successfully!</h2>
                    <p className="text-xs text-slate-500 mt-1 font-mono">
                      Your custom import reservation signature has been logged.
                    </p>
                  </div>

                  {/* Cryptographic Print Slip Visual */}
                  <div id="receiptSlip" className="bg-white text-[#111827] rounded-xl p-5 md:p-6 font-mono text-xs space-y-4 shadow-2xl relative border-t-4 border-amber-500 select-all">
                    
                    {/* Al Husnain Stamp watermark */}
                    <div className="absolute right-6 top-6 opacity-10 pointer-events-none select-none border-4 border-red-700 text-red-700 font-black text-xs md:text-sm p-2 uppercase tracking-widest transform rotate-12">
                      APPROVED <br /> AL-HUSNAIN LTD
                    </div>

                    <div className="border-b border-[#e5e7eb] pb-3 text-center">
                      <h4 className="font-black text-sm text-[#111827]">AL-HUSNAIN MOTORS LTD</h4>
                      <p className="text-[9px] text-[#4b5563] mt-0.5">MOMBASA ROAD SHOWROOM • NAIROBI, KENYA</p>
                      <p className="text-[8px] text-[#6b7280]">TEL: +254 (0) 722 000 000 • EMAIL: SALES@ALHUSNAINMOTORS.COM</p>
                    </div>

                    <div className="space-y-1.5 pt-1 text-[11px]">
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">RESERVATION ID:</span>
                        <span className="font-extrabold text-[#111827]">{completedBooking.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">TX REFERENCE:</span>
                        <span className="font-extrabold text-[#111827]">{completedBooking.transactionReference}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">SECURE TIMELOG:</span>
                        <span className="text-[#111827]">{completedBooking.timestamp}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">RESERVEE:</span>
                        <span className="font-bold text-[#111827] uppercase">{completedBooking.fullName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">PHONE IDENTIFIER:</span>
                        <span className="text-[#111827]">{completedBooking.phone}</span>
                      </div>
                    </div>

                    <div className="border-t border-b border-dashed border-[#d1d5db] py-3 my-2 text-[11px]">
                      <div className="flex justify-between font-bold mb-1">
                        <span>VEHICLE DESIGNATION</span>
                        <span>QTY</span>
                      </div>
                      <div className="flex justify-between text-[#374151]">
                        <span className="font-medium text-[#111827]">{completedBooking.carModel} ({car.year})</span>
                        <span>01</span>
                      </div>
                      <div className="flex justify-between text-[#6b7280] text-[9px] mt-0.5 pl-2">
                        <span>• Engine: {car.specs.engine}</span>
                        <span>• Transmission: {car.specs.transmission}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-[11px]">
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">FULL VEHICLE VALUE:</span>
                        <span className="text-[#111827] font-semibold">KES {completedBooking.carPrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">SECURED COMMITMENT (10%):</span>
                        <span className="text-[#111827] font-semibold">KES {completedBooking.amountPaid.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-amber-600 font-extrabold text-sm border-t border-[#e5e7eb] pt-2">
                        <span>SECURE AMOUNT CAPTURED:</span>
                        <span>KES {completedBooking.amountPaid.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[#4b5563] text-[9px] mt-1 font-mono">
                        <span>OUTSTANDING BALANCE:</span>
                        <span>KES {(completedBooking.carPrice - completedBooking.amountPaid).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="border-t border-[#e5e7eb] pt-3 text-[9px] text-[#4b5563] leading-relaxed font-sans space-y-1">
                      <p className="font-bold text-gray-700">📜 RESERVATION & IMPORT WARRANTY DECREE:</p>
                      <p>
                        This receipt certifies a formal 10% commitment allocation. Al-Husnain Motors Ltd secures custom freight priority, custom duty clearance, and dealership pre-delivery inspection (PDI). Balance is due upon harbor docking or physical pre-handover.
                      </p>
                      <div className="pt-2 text-[8px] font-mono break-all text-gray-400 bg-gray-50 p-1.5 rounded border border-gray-100">
                        <span className="font-bold block text-gray-500 uppercase">SHA-256 LEDGER HASH SIGNATURE:</span>
                        {completedBooking.secureHash}
                      </div>
                    </div>
                  </div>

                  {/* Actions for receipt */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 px-4 rounded-lg transition-colors text-xs font-mono flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      Print Receipt
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3 px-4 rounded-lg transition-colors text-xs font-mono flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Return to Showroom
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

          </div>

          {/* RIGHT PANEL: Car Specification Summary (5 Columns) */}
          <div className="lg:col-span-5 p-6 md:p-8 bg-slate-50 border-l border-slate-150 flex flex-col justify-between">
            
            <div className="space-y-6">
              <div>
                <span className="text-[10px] bg-amber-500 text-slate-950 font-mono px-2 py-0.5 rounded font-extrabold tracking-wider uppercase">
                  {car.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-2 font-sans tracking-tight">{car.make} {car.model}</h3>
                <span className="text-slate-500 text-xs block font-mono">Model Year: {car.year} • Spec Code: {car.id.toUpperCase()}</span>
              </div>

              {/* Aspect Ratio constraint photo display */}
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-100 aspect-video relative group">
                <img
                  src={car.image}
                  alt={`${car.make} ${car.model}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 bg-white/95 shadow-sm backdrop-blur px-2.5 py-1 rounded text-[10px] font-bold font-mono text-amber-650 border border-amber-500/20">
                  IN STOCK / AVAILABLE FOR IMPORT
                </div>
              </div>

              {/* Price Tag */}
              <div className="bg-white border border-slate-200 p-4 rounded-lg shadow-sm">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Al-Husnain Dealership Price</span>
                <span className="text-2xl font-black text-amber-600 font-mono block mt-1 tracking-tight">
                  {car.priceLabel}
                </span>
                <span className="text-[10px] text-slate-650 block mt-0.5 font-mono">
                  Equivalent to KES {car.price.toLocaleString()}
                </span>
              </div>

              {/* Key Specs */}
              <div className="space-y-2 border-t border-slate-200 pt-4">
                <span className="text-[10px] font-bold font-mono tracking-wider text-slate-500 uppercase block">Engineering Profile:</span>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="bg-white p-2 rounded border border-slate-150 shadow-sm">
                    <span className="text-slate-500 text-[9px] uppercase block">Engine</span>
                    <span className="text-slate-800 font-bold block truncate">{car.specs.engine}</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-150 shadow-sm">
                    <span className="text-slate-500 text-[9px] uppercase block">Transmission</span>
                    <span className="text-slate-800 font-bold block truncate">{car.specs.transmission}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Verification assurance text at the bottom */}
            <div className="border-t border-slate-200 pt-4 mt-6 text-[10px] text-slate-600 leading-relaxed font-mono flex items-start gap-2">
              <ShieldAlert className="w-4.5 h-4.5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-900 font-bold block">Secure Escrow Safe-Guarantee</span>
                Payments remain in Standard Chartered Escrow custody until custom customs duty clearance codes are issued. No payment is released to shipping ports before confirmation of booking dispatch.
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
