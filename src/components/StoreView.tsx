import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';
import { Car } from '../types';
import { CARS_INVENTORY } from '../data';
import { CarCard } from './CarCard';

interface StoreViewProps {
  onReserveCar: (car: Car) => void;
  onSelectCar: (car: Car) => void;
  onNavigate: (page: 'home' | 'store' | 'about' | 'contact' | 'ledger') => void;
}

export const StoreView: React.FC<StoreViewProps> = ({ onReserveCar, onSelectCar, onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Luxury Sedan' | 'SUV'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter inventory
  const filteredCars = CARS_INVENTORY.filter(car => {
    const matchesCategory = activeCategory === 'All' || car.category === activeCategory;
    const matchesSearch = car.model.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          car.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          car.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          car.specs.engine.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-12 py-6">
      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold tracking-[0.2em] text-amber-700 font-mono uppercase block">
              AL HUSNAIN SHOWROOM
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              Luxury Showroom Inventory
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Category selection */}
            <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200 text-xs font-mono shadow-inner">
              {(['All', 'Luxury Sedan', 'SUV'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-md font-bold transition-all cursor-pointer ${
                    activeCategory === cat 
                      ? 'bg-amber-500 text-slate-950 font-black' 
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {cat === 'All' ? 'All Cars' : cat}
                </button>
              ))}
            </div>

            {/* Search inputs */}
            <div className="relative w-full sm:w-60">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                id="carSearchInput"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search features (JBL, Laserlights...)"
                className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-0.5 focus:ring-amber-500 rounded-lg py-2 pl-9 pr-4 text-xs text-slate-900 placeholder-slate-400 outline-none transition-colors font-mono"
              />
            </div>
          </div>
        </div>
      </div>

      {/* INVENTORY GRID */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            {filteredCars.map(car => (
              <CarCard
                key={car.id}
                car={car}
                onSelect={(selected) => onSelectCar(selected)}
                onReserve={(reserved) => onReserveCar(reserved)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-12 text-center text-slate-500 font-mono">
            <SlidersHorizontal className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <p className="text-sm">No luxury specs matched your current search parameters.</p>
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="text-xs text-amber-700 hover:text-amber-800 font-bold underline mt-2 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* CUSTOM IMPORT ADVERTISEMENT */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm">
          <div className="space-y-2 max-w-2xl text-left">
            <div className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-700 px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Bespoke Spec Commissions
            </div>
            <h3 className="text-lg font-bold text-slate-900">Do you have a specific executive configuration in mind?</h3>
            <p className="text-xs text-slate-600 font-mono leading-relaxed">
              If our premium ready-to-dispatch floor portfolio doesn't represent your precise engine power, paint color, or entertainment package specs, we offer fully bespoke importation. Use our secure inquiry form to build your customized order.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold py-3 px-6 rounded-lg transition-colors flex-shrink-0 cursor-pointer"
          >
            Open Commission Desk
          </button>
        </div>
      </div>
    </div>
  );
};
