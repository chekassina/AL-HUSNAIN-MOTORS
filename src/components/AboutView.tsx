import React from 'react';
import { motion } from 'motion/react';
import { Landmark, Award, ShieldCheck, Heart, Ship, MapPin, BadgeCheck, FileCheck } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (page: 'home' | 'store' | 'about' | 'contact' | 'ledger') => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-6 max-w-7xl mx-auto px-4 md:px-8">
      {/* EDITORIAL HEADER */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[10px] font-extrabold tracking-[0.2em] text-amber-700 font-mono uppercase block">
          OUR LEGACY & MISSION
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-none font-display">
          Setting the Benchmark for Luxury Imports in East Africa
        </h1>
        <p className="text-sm md:text-base text-slate-600 leading-relaxed font-mono">
          Al-Husnain Motors Ltd was founded with a singular conviction: that procuring a premium continental or heavy off-road vehicle should be accompanied by absolute, uncompromised safety and administrative ease.
        </p>
      </section>

      {/* CORE STATS GRID */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl text-center">
          <span className="block text-3xl font-black text-amber-700 font-mono">2014</span>
          <span className="text-[10px] font-mono text-slate-500 uppercase mt-1 block">ESTABLISHED</span>
        </div>
        <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl text-center">
          <span className="block text-3xl font-black text-amber-700 font-mono">1,200+</span>
          <span className="text-[10px] font-mono text-slate-500 uppercase mt-1 block">CARS DELIVERED</span>
        </div>
        <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl text-center">
          <span className="block text-3xl font-black text-amber-700 font-mono">100%</span>
          <span className="text-[10px] font-mono text-slate-500 uppercase mt-1 block">ESCROW CAPTURED</span>
        </div>
        <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl text-center">
          <span className="block text-3xl font-black text-amber-700 font-mono">24/7</span>
          <span className="text-[10px] font-mono text-slate-500 uppercase mt-1 block">PORT COMPLIANCE</span>
        </div>
      </section>

      {/* COMPANY STORY & MISSION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-left">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            An Uncompromising Sourcing Philosophy
          </h2>
          <div className="space-y-4 text-xs text-slate-600 font-mono leading-relaxed">
            <p>
              Traditional importation pathways in East Africa are often shrouded in administrative ambiguity. Clients frequently deal with hidden customs duty surcharges, vehicle condition discrepancies, and insecure payment routing. Al-Husnain Motors Ltd eliminates these issues entirely.
            </p>
            <p>
              We source directly from premium wholesale networks in Tokyo, Stuttgart, and London. Every executive sedan and SUV undergoes a rigorous 150-point mechanical inspection by independent engineers before we commit to vessel booking.
            </p>
            <p>
              Furthermore, we operate in direct, vetted partnership with Standard Chartered Bank. Through our integrated digital trust portal, your 10% reservation downpayment resides in a secured, non-release escrow account. We do not touch a single cent of your money until KRA customs-cleared container manifests are matched and verified.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-900 text-white p-8 rounded-2xl space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
            <BadgeCheck className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-bold font-mono tracking-wider uppercase text-white">Vetted Compliance</h3>
          </div>
          <ul className="space-y-4 text-xs font-mono">
            <li className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-white font-bold block">KRA Authorized Partner</span>
                Full compliance with the Kenya Revenue Authority. We provide direct PIN validation for smooth logbook registration.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Landmark className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-white font-bold block">Standard Chartered Escrow Trust</span>
                All booking reservation monies are safely secured under corporate escrow terms before vessel dispatch.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <FileCheck className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-white font-bold block">Import Clearance License</span>
                License #IM-892410-NAI grants Al-Husnain full authority to issue official customs duty exemption clearance codes.
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* HOW WE WORK: STEP-BY-STEP BLUEPRINT */}
      <section className="space-y-8 bg-slate-50 border border-slate-200 p-8 rounded-2xl">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">The Sourcing & Delivery Loop</h2>
          <p className="text-xs text-slate-500 font-mono">From international ports directly to our Mombasa Road secure desk.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
          <div className="space-y-2 font-mono">
            <span className="text-2xl font-black text-amber-700">01.</span>
            <h4 className="text-xs font-bold text-slate-900 uppercase">Global Spec Sourcing</h4>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              We locate vehicles matching your exact specifications from luxury continental networks in Tokyo, Stuttgart, or London.
            </p>
          </div>

          <div className="space-y-2 font-mono">
            <span className="text-2xl font-black text-amber-700">02.</span>
            <h4 className="text-xs font-bold text-slate-900 uppercase">Independent Inspection</h4>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Every unit undergoes comprehensive 150-point diagnostic mapping to confirm genuine mileage, pristine mechanical health, and clean logbooks.
            </p>
          </div>

          <div className="space-y-2 font-mono">
            <span className="text-2xl font-black text-amber-700">03.</span>
            <h4 className="text-xs font-bold text-slate-900 uppercase">Escrow Custody Activation</h4>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              You submit a 10% reservation downpayment, which remains in a secured Standard Chartered Bank escrow account while transit manifests compile.
            </p>
          </div>

          <div className="space-y-2 font-mono">
            <span className="text-2xl font-black text-amber-700">04.</span>
            <h4 className="text-xs font-bold text-slate-900 uppercase">Port Clearance & Handover</h4>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              We manage all harbor logistics at Mombasa Port, clear duties through the KRA, and hand over the fully registered car at our Nairobi showroom.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
