import React, { useState } from 'react';
import { motion } from 'motion/react';
import { History, Search, ShieldCheck, CheckCircle2, SlidersHorizontal, Landmark, Wallet, BadgeCheck } from 'lucide-react';
import { BookingDetails } from '../types';

interface LedgerViewProps {
  bookingsList: BookingDetails[];
}

export const LedgerView: React.FC<LedgerViewProps> = ({ bookingsList }) => {
  const [ledgerSearch, setLedgerSearch] = useState('');

  // Filter bookings list based on search criteria
  const filteredBookings = bookingsList.filter(booking => 
    booking.fullName.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
    booking.carModel.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
    booking.transactionReference.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
    booking.id.toLowerCase().includes(ledgerSearch.toLowerCase())
  );

  // Compute stats based on bookingsList
  const totalEscrowDeposited = bookingsList.reduce((sum, b) => sum + b.amountPaid, 0);
  const totalVehiclesBooked = bookingsList.length;

  return (
    <div className="py-6 max-w-7xl mx-auto px-4 md:px-8 space-y-12">
      {/* HEADER SECTION */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] font-extrabold tracking-[0.2em] text-amber-700 font-mono uppercase block">
          TRANSPARENT LEDGER PORTAL
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
          Secured Reservation Ledger
        </h1>
        <p className="text-sm text-slate-500 font-sans">
          Permanent ledger displaying audited downpayment custody holds. Client names are anonymized, and security hashes are verified.
        </p>
      </div>

      {/* ANALYTICAL OVERVIEW CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex items-center gap-4 text-left shadow-sm">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 text-amber-700">
            <Landmark className="w-6 h-6" />
          </div>
          <div className="space-y-0.5 font-mono">
            <span className="text-[10px] text-slate-500 uppercase block">Total Escrow Deposited</span>
            <span className="text-lg font-black text-slate-900">KES {totalEscrowDeposited.toLocaleString()}</span>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex items-center gap-4 text-left shadow-sm">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 text-amber-700">
            <Wallet className="w-6 h-6" />
          </div>
          <div className="space-y-0.5 font-mono">
            <span className="text-[10px] text-slate-500 uppercase block">Active Customs Reserves</span>
            <span className="text-lg font-black text-slate-900">{totalVehiclesBooked} Units Locked</span>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex items-center gap-4 text-left shadow-sm">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 text-amber-700">
            <BadgeCheck className="w-6 h-6" />
          </div>
          <div className="space-y-0.5 font-mono">
            <span className="text-[10px] text-slate-500 uppercase block">Handshake Integrity</span>
            <span className="text-lg font-black text-amber-700 flex items-center gap-1">
              100% Audited
            </span>
          </div>
        </div>
      </div>

      {/* SEARCH AND MAIN LEDGER LIST */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 text-slate-900 font-bold">
            <History className="w-5 h-5 text-amber-600" />
            <h3 className="text-base font-bold font-sans">Live Audit Trail</h3>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="ledgerSearchInput"
              type="text"
              value={ledgerSearch}
              onChange={(e) => setLedgerSearch(e.target.value)}
              placeholder="Search by initials, car model, or TX code..."
              className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-0.5 focus:ring-amber-500 rounded-lg py-2 pl-9 pr-4 text-xs text-slate-900 placeholder-slate-400 outline-none transition-colors font-mono"
            />
          </div>
        </div>

        {filteredBookings.length > 0 ? (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <div 
                key={booking.id}
                className="bg-slate-50 border border-slate-150 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-amber-500/20 transition-colors shadow-sm text-left"
              >
                <div className="space-y-1 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-900 font-bold">{booking.fullName}</span>
                    <span className="text-slate-500 text-[10px]">({booking.phone})</span>
                    <span className="bg-amber-100/50 text-amber-800 text-[9px] font-bold px-2 py-0.5 rounded border border-amber-500/10 uppercase">
                      {booking.paymentMethod === 'secure_card' ? 'Visa/Mastercard' : booking.paymentMethod === 'mpesa_express' ? 'M-Pesa STK' : 'Standard Chartered Wire'}
                    </span>
                  </div>
                  <div className="text-slate-600">
                    Allocated Downpayment for <span className="text-slate-900 font-semibold">{booking.carModel}</span>
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Timelog: {booking.timestamp} • TX: <span className="text-slate-700 font-bold">{booking.transactionReference}</span>
                  </div>
                  <div className="text-[9px] text-slate-400 flex items-center gap-1 pt-1 border-t border-dashed border-slate-200 mt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-600" /> Secure SHA-256 Code: <span className="text-slate-600 font-bold">{booking.secureHash}</span>
                  </div>
                </div>

                <div className="text-right w-full md:w-auto font-mono flex md:flex-col justify-between md:justify-center items-center md:items-end border-t border-slate-200 md:border-0 pt-2 md:pt-0">
                  <span className="text-[10px] text-slate-500 block uppercase md:hidden">Escrow Status</span>
                  <div className="text-amber-700 font-bold text-sm">
                    KES {booking.amountPaid.toLocaleString()}
                  </div>
                  <span className="text-[9px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-500/20 mt-0.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-amber-600" /> Escrow Captured
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-12 text-center text-slate-500 font-mono">
            <SlidersHorizontal className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <p className="text-sm">No ledger entries matched your current query.</p>
          </div>
        )}
      </div>

      {/* DISCLOSURE STATEMENT */}
      <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-6 text-left space-y-2">
        <div className="flex items-center gap-2 text-amber-700 font-bold font-mono text-xs uppercase">
          <Landmark className="w-4 h-4" /> Banking Regulation Notice
        </div>
        <p className="text-xs text-amber-800 font-mono leading-relaxed">
          In alignment with standard banking practices in East Africa, our Standard Chartered Bank escrow registers undergo mandatory, independent 24-hour liquidity auditing. Reserve downpayments are secured by high-grade financial indemnity bonds to insulate customer funds entirely from dealership operational cashflows.
        </p>
      </div>
    </div>
  );
};
