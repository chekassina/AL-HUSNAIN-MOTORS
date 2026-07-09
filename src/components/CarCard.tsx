import React from 'react';
import { motion } from 'motion/react';
import { Shield, Gauge, Fuel, Zap, Star, ArrowUpRight } from 'lucide-react';
import { Car } from '../types';

interface CarCardProps {
  car: Car;
  onSelect: (car: Car) => void;
  onReserve: (car: Car) => void;
}

export const CarCard: React.FC<CarCardProps> = ({ car, onSelect, onReserve }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-amber-500/40 transition-all flex flex-col h-full"
    >
      {/* Aspect Ratio limited photo container */}
      <div className="relative aspect-video overflow-hidden bg-slate-900 group cursor-pointer" onClick={() => onSelect(car)}>
        <img
          src={car.image}
          alt={`${car.make} ${car.model}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Top Floating badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md font-mono shadow-md border border-amber-400/20">
            {car.category}
          </span>
          <span className="bg-white/90 backdrop-blur text-slate-800 text-[10px] font-bold px-2 py-1 rounded-md font-mono border border-slate-200 shadow-sm">
            {car.year}
          </span>
        </div>

        {/* Available flag */}
        <div className="absolute bottom-3 right-3 bg-amber-500 text-slate-950 text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-md font-mono shadow-md">
          IN STOCK
        </div>
      </div>

      {/* Main details content */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Brand and Model */}
          <div className="flex justify-between items-start gap-2">
            <div>
              <span className="text-[10px] font-extrabold tracking-widest text-amber-600 font-mono uppercase block">
                {car.make} LUXURY IMPORT
              </span>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight mt-0.5 hover:text-amber-600 transition-colors cursor-pointer" onClick={() => onSelect(car)}>
                {car.model}
              </h3>
            </div>
            
            {/* Price badge */}
            <div className="text-right">
              <span className="text-[9px] text-slate-500 font-mono block uppercase">Showroom Price</span>
              <span className="text-base md:text-lg font-black text-amber-600 font-mono tracking-tight block">
                {car.priceLabel}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 h-8">
            {car.description}
          </p>
        </div>

        {/* Dynamic Spec grid */}
        <div className="grid grid-cols-2 gap-2 border-t border-b border-slate-100 py-3 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-slate-600">
            <Zap className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
            <span className="truncate" title={car.specs.engine}>{car.specs.engine.split(' ')[0]} Turbo</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <Gauge className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
            <span className="truncate" title={car.specs.power}>{car.specs.power.split(' ')[0]} HP Spec</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <Fuel className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
            <span className="truncate">{car.specs.fuelType} Fuel</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <Shield className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
            <span className="truncate">Euro NCAP 5★</span>
          </div>
        </div>

        {/* Bottom Feature Pill Row */}
        <div className="flex flex-wrap gap-1">
          {car.features.slice(0, 2).map((feat, idx) => (
            <span key={idx} className="bg-slate-50 border border-slate-200 text-[9px] font-mono text-slate-600 px-2 py-0.5 rounded truncate max-w-[150px]">
              • {feat}
            </span>
          ))}
          <span className="text-[9px] text-amber-600 font-mono font-bold self-center ml-1">+{car.features.length - 2} More</span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-12 gap-2 pt-1">
          <button
            type="button"
            onClick={() => onSelect(car)}
            className="col-span-5 bg-transparent border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-slate-900 font-bold py-2.5 px-3 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center justify-center gap-1"
          >
            Full Specs
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onReserve(car)}
            className="col-span-7 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-2.5 px-4 rounded-lg text-xs font-mono tracking-wider uppercase transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/10"
          >
            Reserve Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};
