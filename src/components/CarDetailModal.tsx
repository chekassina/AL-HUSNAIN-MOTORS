import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Zap, Gauge, Flame, Fuel, Activity, Compass, ChevronLeft, ChevronRight } from 'lucide-react';
import { Car } from '../types';

interface CarDetailModalProps {
  car: Car;
  onClose: () => void;
  onReserve: () => void;
}

export const CarDetailModal: React.FC<CarDetailModalProps> = ({ car, onClose, onReserve }) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const gallery = car.gallery || [car.image];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActivePhotoIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActivePhotoIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto font-sans text-slate-850">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-3xl bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xl relative my-8"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100/90 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Interactive Image Gallery Banner */}
        <div className="relative aspect-video max-h-[320px] w-full overflow-hidden bg-slate-900 group">
          <AnimatePresence mode="wait">
            <motion.img
              key={activePhotoIndex}
              src={gallery[activePhotoIndex]}
              alt={`${car.make} ${car.model} view ${activePhotoIndex + 1}`}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
          
          {/* Subtle Ambient Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-transparent pointer-events-none"></div>

          {/* Left/Right Slideshow Navigation Overlay */}
          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/10 hover:scale-105 active:scale-95 transition-all cursor-pointer z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/10 hover:scale-105 active:scale-95 transition-all cursor-pointer z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Core Info & Metadata Overlaid on Image Bottom Left */}
          <div className="absolute bottom-4 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] bg-amber-500 text-slate-950 font-mono font-black tracking-widest px-2 py-1 rounded">
                {car.category.toUpperCase()}
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white mt-1.5 tracking-tight drop-shadow-sm">
                {car.make} {car.model}
              </h2>
              <p className="text-xs text-slate-300 font-mono">SPECIFICATION CODE: {car.id.toUpperCase()} • YEAR: {car.year}</p>
            </div>

            {/* Pagination Bullet Dots & Image Strip Center Right */}
            {gallery.length > 1 && (
              <div className="flex gap-2 bg-slate-950/60 border border-white/10 p-1.5 rounded-lg backdrop-blur-sm">
                {gallery.map((imgUrl, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActivePhotoIndex(index)}
                    className={`relative w-12 h-8 rounded overflow-hidden border transition-all cursor-pointer ${
                      activePhotoIndex === index 
                        ? 'border-amber-500 scale-105 shadow' 
                        : 'border-white/25 opacity-60 hover:opacity-100 hover:scale-[1.02]'
                    }`}
                  >
                    <img 
                      src={imgUrl} 
                      alt="Thumbnail view" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover" 
                    />
                    <div className={`absolute inset-0 transition-opacity ${activePhotoIndex === index ? 'bg-transparent' : 'bg-slate-900/10'}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Photo Count Status Indicator Badge */}
          {gallery.length > 1 && (
            <div className="absolute top-4 left-4 bg-slate-950/70 border border-white/10 text-white font-mono text-[9px] px-2 py-1 rounded-md backdrop-blur-md">
              VIEWING PHOTO {activePhotoIndex + 1} OF {gallery.length}
            </div>
          )}
        </div>

        {/* Content body */}
        <div className="p-6 md:p-8 space-y-6">
          
          {/* Main Description */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold tracking-wider text-amber-600 uppercase font-mono">Overview Description</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">{car.description}</p>
          </div>

          {/* Dynamic Technical Specs */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-wider text-amber-600 uppercase font-mono">
              Engineering Specs & Performance Stats
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs font-mono">
              <div className="bg-slate-50 border border-slate-150 p-3 rounded-lg flex items-start gap-2.5">
                <Flame className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-slate-500 text-[9px] uppercase">Engine Block</span>
                  <span className="text-slate-800 font-bold block mt-0.5">{car.specs.engine}</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-150 p-3 rounded-lg flex items-start gap-2.5">
                <Gauge className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-slate-500 text-[9px] uppercase">Peak Output</span>
                  <span className="text-slate-800 font-bold block mt-0.5">{car.specs.power}</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-150 p-3 rounded-lg flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-slate-500 text-[9px] uppercase">Drivetrain Gearbox</span>
                  <span className="text-slate-800 font-bold block mt-0.5">{car.specs.transmission}</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-150 p-3 rounded-lg flex items-start gap-2.5">
                <Fuel className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-slate-500 text-[9px] uppercase">Fuel System</span>
                  <span className="text-slate-800 font-bold block mt-0.5">{car.specs.fuelType}</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-150 p-3 rounded-lg flex items-start gap-2.5">
                <Activity className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-slate-500 text-[9px] uppercase">0 - 100 km/h Sprint</span>
                  <span className="text-slate-800 font-bold block mt-0.5">{car.specs.acceleration}</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-150 p-3 rounded-lg flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-slate-500 text-[9px] uppercase">Fuel Efficiency</span>
                  <span className="text-slate-800 font-bold block mt-0.5">{car.specs.mileage}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Premium Tech Features */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-wider text-amber-600 uppercase font-mono">Premium Interior & Comfort Features</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-700">
              {car.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2 font-mono bg-slate-50 px-3 py-2 rounded border border-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Color swatches */}
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-wider text-slate-500 uppercase font-mono block">Available Showroom Colors:</span>
            <div className="flex gap-4">
              {car.colors.map((color, index) => (
                <div key={index} className="flex items-center gap-1.5 font-mono text-xs">
                  <span 
                    className={`w-4 h-4 rounded-full border border-slate-300 block ${
                      color.includes('White') ? 'bg-white' : color.includes('Black') ? 'bg-black' : color.includes('Blue') ? 'bg-blue-600' : 'bg-red-700'
                    }`}
                  ></span>
                  <span className="text-slate-600 font-medium">{color}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Total Valuation Card and Actions */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 mt-4">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Duty Paid & Registered Showroom Price</span>
              <span className="text-2xl font-black text-amber-600 font-mono tracking-tight block mt-0.5">
                {car.priceLabel}
              </span>
              <span className="text-[10px] text-slate-500 font-mono block mt-0.5">
                Commitment Reservation (10%): KES {(car.price * 0.1).toLocaleString()}
              </span>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 md:flex-none bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold py-3 px-5 rounded-lg text-xs font-mono transition-colors cursor-pointer"
              >
                Showroom Inventory
              </button>
              <button
                type="button"
                onClick={onReserve}
                className="flex-1 md:flex-none bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3 px-6 rounded-lg text-xs font-mono tracking-wider uppercase transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer shadow-md shadow-amber-500/10"
              >
                Initiate Secure Reservation
              </button>
            </div>
          </div>

        </div>

      </motion.div>
    </div>
  );
};
