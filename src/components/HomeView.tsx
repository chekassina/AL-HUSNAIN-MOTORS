import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Lock, ShieldCheck, Ship, Landmark, BadgeCheck } from 'lucide-react';
import { Car } from '../types';
import { CARS_INVENTORY } from '../data';

interface HomeViewProps {
  onNavigate: (page: 'home' | 'store' | 'about' | 'contact' | 'ledger') => void;
  onReserveCar: (car: Car) => void;
  onSelectCar: (car: Car) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onReserveCar, onSelectCar }) => {
  return (
    <div className="space-y-16">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-b from-slate-50 via-white to-white py-16 md:py-24 px-4 md:px-8 border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full text-xs font-mono text-amber-700 font-black tracking-widest uppercase"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
              Direct Premium Imports
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-none font-display"
            >
              Exclusive Luxury <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-amber-500 to-slate-900">
                Imports in Nairobi
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm md:text-base text-slate-600 leading-relaxed max-w-xl"
            >
              Welcome to <span className="text-slate-900 font-semibold">AL HUSNAIN MOTORS LTD</span>, Kenya’s luxury automotive imports benchmark. We showcase the pinnacle of German executive styling and Japanese off-road dominance: 
              the sleek <span className="text-slate-900 font-bold">BMW Executive Sedan</span> and the unyielding <span className="text-slate-900 font-bold">Land Cruiser LC300 ZX V6</span>.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 gap-4 max-w-md pt-2"
            >
              <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-left shadow-sm">
                <span className="text-slate-500 text-[10px] font-mono uppercase block">BMW Sedan</span>
                <span className="text-lg font-black text-amber-700 font-mono block mt-1">7.5 Million KES</span>
                <span className="text-[10px] text-amber-700 font-mono font-bold block mt-0.5">• Duty Paid Import</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-left shadow-sm">
                <span className="text-slate-500 text-[10px] font-mono uppercase block">Land Cruiser LC300</span>
                <span className="text-lg font-black text-amber-700 font-mono block mt-1">17 Million KES</span>
                <span className="text-[10px] text-amber-700 font-mono font-bold block mt-0.5">• Luxury ZX Edition</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button 
                type="button"
                onClick={() => onNavigate('store')}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-6 py-3.5 rounded-xl text-xs font-mono tracking-wider uppercase transition-all hover:translate-x-1 flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10"
              >
                Browse Inventory
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>
              <button 
                type="button"
                onClick={() => onNavigate('about')}
                className="bg-white hover:bg-slate-50 text-slate-700 font-bold px-6 py-3.5 rounded-xl text-xs font-mono tracking-wider uppercase border border-slate-200 transition-colors flex items-center gap-2 shadow-sm"
              >
                <Lock className="w-4 h-4 text-amber-600" />
                Security Standards
              </button>
            </motion.div>
          </div>

          {/* Featured Showcase Display */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CARS_INVENTORY.map((car) => (
              <motion.div 
                key={car.id}
                whileHover={{ y: -4 }}
                className="bg-white border border-slate-200 p-4 rounded-xl flex flex-col justify-between space-y-4 shadow-md transition-all"
              >
                <div 
                  className="aspect-video rounded-lg overflow-hidden bg-slate-100 relative cursor-pointer"
                  onClick={() => onSelectCar(car)}
                >
                  <img 
                    src={car.image} 
                    alt={car.model} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  />
                  <span className="absolute bottom-2 left-2 bg-amber-500 text-slate-950 text-[9px] font-mono font-black px-1.5 py-0.5 rounded shadow">
                    {car.make} {car.year}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-slate-500 block uppercase">{car.category}</span>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5 line-clamp-1">{car.model}</h4>
                  <span className="text-sm font-bold text-amber-700 font-mono block mt-1">{car.priceLabel}</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    type="button"
                    onClick={() => onSelectCar(car)}
                    className="flex-1 bg-white hover:bg-slate-50 text-slate-800 font-mono text-[9px] font-bold py-2 rounded border border-slate-200 transition-all cursor-pointer"
                  >
                    View Specs
                  </button>
                  <button 
                    type="button"
                    onClick={() => onReserveCar(car)}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-mono text-[9px] font-black py-2 rounded transition-all cursor-pointer"
                  >
                    Reserve
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE AL-HUSNAIN BENTO-GRID */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto w-full space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[10px] font-extrabold tracking-[0.2em] text-amber-700 font-mono uppercase block">ESCROW & PORTAL SHIELD</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight font-display">A Paradigm of Automotive Import Security</h2>
          <p className="text-sm text-slate-500">We establish direct visual compliance so our VIP clients in Kenya purchase high-end transport assets with unyielding, bulletproof financial safety.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4 shadow-sm">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 text-amber-700">
              <Landmark className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 font-sans">Standard Chartered Escrow Custody</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-mono">
              Your 10% booking downpayment remains securely parked in a Standard Chartered Escrow Custody Account. Funds are only triggered for clearance upon verifiable container manifest codes being checked by customs desk officers.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4 shadow-sm">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 text-amber-700">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 font-sans">KRA Duty clearance compliance</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-mono">
              Al-Husnain is an fully registered, KRA-partner dealership. Our custom duty payments, port release documentation, and logbook processing are fully compliant with Kenyan Revenue Authority policies.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4 shadow-sm">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 text-amber-700">
              <Ship className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 font-sans">Insured Vessel Logistics</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-mono">
              All vehicles are secured under roll-on/roll-off (RoRo) or premium containerized freight logistics with Lloyd’s of London transit indemnity coverage, guaranteeing pristine delivery to our Mombasa Road Showroom.
            </p>
          </div>
        </div>
      </section>

      {/* PORTAL ASSURANCES AND STATS GRID */}
      <section className="bg-slate-900 text-white rounded-3xl mx-4 md:mx-8 p-8 md:p-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded text-[10px] font-mono uppercase">
              <BadgeCheck className="w-4.5 h-4.5 text-amber-400" /> Authorized KRA Customs Desk Partner
            </div>
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">Standard Chartered Bank Escrow Guarantee</h2>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Every luxury vehicle reserved on our system comes with a secure legal escrow package. You can verify your transaction ledger receipt instantly online or present it directly to our Mombasa Road secure desk for priority inspection.
            </p>
            <div className="flex flex-wrap gap-6 pt-2 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></div> KRA PIN: P051648321T</span>
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></div> License No: #IM-892410-NAI</span>
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 w-full">
            <button 
              type="button"
              onClick={() => onNavigate('store')}
              className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-4 px-6 rounded-xl text-center text-xs font-mono uppercase tracking-wider transition-all hover:scale-102 cursor-pointer shadow-lg shadow-amber-500/10"
            >
              Enter Custom Showroom
            </button>
            <button 
              type="button"
              onClick={() => onNavigate('contact')}
              className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 px-6 rounded-xl text-center text-xs font-mono uppercase tracking-wider transition-colors border border-slate-750 cursor-pointer"
            >
              Speak to Escrow Officer
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
