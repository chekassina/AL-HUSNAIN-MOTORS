import React from 'react';
import { ShieldCheck, Lock, Landmark, FileCheck, HelpCircle } from 'lucide-react';

export const TrustSection: React.FC = () => {
  return (
    <section className="bg-slate-50 border-t border-slate-100 py-16 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Title */}
        <div className="text-center space-y-2">
          <span className="text-[10px] font-extrabold tracking-[0.25em] text-amber-600 font-mono uppercase block">
            SECURE PORTAL CERTIFICATIONS
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            How We Guarantee Safe Transactions
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Every booking, bank wire, and credit card handoff made through Al-Husnain Motors Ltd is backed by enterprise-grade cryptographic encryption.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: 256-Bit SSL */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 hover:border-amber-500/30 transition-colors shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
              <Lock className="w-6 h-6 text-amber-600" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900 font-sans">RSA-4096 Multi-Layer Tunnel</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-mono">
                Your private banking data is fully tokenized instantly on our portal. We employ military-grade AES-256 and RSA-4096 bit transit security tunnels to prevent data interception.
              </p>
            </div>
            <span className="text-[10px] text-amber-600 font-mono font-bold bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10 inline-block">
              ACTIVE AES-256 HANDSHAKE
            </span>
          </div>

          {/* Card 2: Escrow Trust */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 hover:border-amber-500/30 transition-colors shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
              <Landmark className="w-6 h-6 text-amber-600" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900 font-sans">Standard Chartered Escrow</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-mono">
                Commitment deposits (10%) are held securely in standard-audited escrow accounts. No capital is wired to port freights before custom clearance documents and vehicle identification logs match.
              </p>
            </div>
            <span className="text-[10px] text-amber-600 font-mono font-bold bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10 inline-block">
              SECURE ESCROW ACCOUNT
            </span>
          </div>

          {/* Card 3: PCI-DSS */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 hover:border-amber-500/30 transition-colors shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
              <ShieldCheck className="w-6 h-6 text-amber-600" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900 font-sans">PCI-DSS Audited Gateway</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-mono">
                Our payment flows conform to the highest industry standard: PCI-DSS Level 1. Credit card forms are sandboxed inside client-token secure containers and authenticated with active 3D-Secure checkpoints.
              </p>
            </div>
            <span className="text-[10px] text-amber-600 font-mono font-bold bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10 inline-block">
              LEVEL 1 PCI-COMPLIANT
            </span>
          </div>
        </div>

        {/* Safe Stamp Alert */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <FileCheck className="w-10 h-10 text-amber-600 flex-shrink-0" />
            <div>
              <span className="text-slate-900 font-bold text-sm block">Do you have questions about custom import duty?</span>
              <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
                Al-Husnain Motors Ltd is a legally registered KRA customs partner. We issue standard duty-paid logbook receipts certified by standard government seals.
              </p>
            </div>
          </div>
          <a
            href="mailto:secure-desk@alhusnainmotors.com"
            className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-bold px-4 py-2.5 rounded-lg transition-colors text-center w-full md:w-auto"
          >
            Contact Escrow Desk
          </a>
        </div>
      </div>
    </section>
  );
};
