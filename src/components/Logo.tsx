import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', showText = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* High-Fidelity SVG Reproduction of Al-Husnain Motors Logo */}
      <svg
        viewBox="0 0 500 350"
        className="w-16 h-12 md:w-20 md:h-16 flex-shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Red circle on top with "AL" */}
        <circle cx="250" cy="45" r="22" fill="#E11D48" />
        <text
          x="250"
          y="52"
          fontFamily="Georgia, serif"
          fontWeight="bold"
          fontSize="15"
          fill="#FFFFFF"
          textAnchor="middle"
          letterSpacing="0.5"
        >
          AL
        </text>

        {/* Green Wireframe Globe Grid */}
        {/* Horizontal Ellipses (latitudes) */}
        <ellipse cx="250" cy="165" rx="140" ry="85" stroke="#10B981" strokeWidth="1.5" opacity="0.6" />
        <ellipse cx="250" cy="165" rx="140" ry="50" stroke="#10B981" strokeWidth="1.5" opacity="0.6" />
        <ellipse cx="250" cy="165" rx="140" ry="20" stroke="#10B981" strokeWidth="1.5" opacity="0.4" />
        
        {/* Vertical Ellipses (longitudes) */}
        <ellipse cx="250" cy="165" rx="100" ry="85" stroke="#10B981" strokeWidth="1.5" opacity="0.6" />
        <ellipse cx="250" cy="165" rx="55" ry="85" stroke="#10B981" strokeWidth="1.5" opacity="0.6" />
        <ellipse cx="250" cy="165" rx="20" ry="85" stroke="#10B981" strokeWidth="1.5" opacity="0.4" />
        <line x1="250" y1="80" x2="250" y2="250" stroke="#10B981" strokeWidth="1.5" opacity="0.6" />
        
        {/* Outer Globe Circle Border */}
        <circle cx="250" cy="165" r="140" stroke="#10B981" strokeWidth="2.5" />

        {/* Green Geometric Triangular / Building Pillars (represents A and H) */}
        {/* Left 'A' Triangle */}
        <path d="M 160 220 L 235 110 L 235 220 Z" fill="#047857" stroke="#10B981" strokeWidth="2" />
        <path d="M 185 220 L 220 170 L 220 220 Z" fill="#064E3B" />
        
        {/* Right Pillar */}
        <path d="M 265 220 L 265 110 L 340 220 Z" fill="#047857" stroke="#10B981" strokeWidth="2" />
        <path d="M 280 220 L 280 135 L 315 220 Z" fill="#064E3B" />

        {/* Center Vertical Split Line */}
        <line x1="250" y1="100" x2="250" y2="225" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" />

        {/* Background Overlay for text legibility */}
        <rect x="30" y="222" width="440" height="78" fill="transparent" rx="10" />

        {/* AL-HUSNAIN Text (Slanted, bold, high-impact red display typography) */}
        <text
          x="250"
          y="255"
          fontFamily="'Arial Black', Impact, sans-serif"
          fontStyle="italic"
          fontWeight="900"
          fontSize="42"
          fill="#DC2626"
          textAnchor="middle"
          letterSpacing="1.5"
          stroke="#000000"
          strokeWidth="1.5"
        >
          AL-HUSNAIN
        </text>

        {/* MOTORS LTD Text */}
        <text
          x="250"
          y="292"
          fontFamily="'Arial Black', Impact, sans-serif"
          fontWeight="bold"
          fontSize="24"
          fill="#EF4444"
          textAnchor="middle"
          letterSpacing="4"
        >
          MOTORS LTD
        </text>

        {/* Lower green curved underline boundaries / arches */}
        <path d="M 100 295 Q 250 330 400 295" stroke="#10B981" strokeWidth="3" fill="none" />
        <path d="M 130 307 Q 250 338 370 307" stroke="#10B981" strokeWidth="1.5" fill="none" />
      </svg>

      {showText && (
        <div className="flex flex-col select-none">
          <div className="flex items-center gap-1">
            <span className="text-xl md:text-2xl font-black tracking-tight text-slate-900 font-sans">
              AL-HUSNAIN
            </span>
            <span className="text-xs bg-red-600 text-white font-mono px-1.5 py-0.5 rounded font-bold">
              LTD
            </span>
          </div>
          <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-emerald-500 font-mono">
            BMW & LAND CRUISER SPECIALIST
          </span>
        </div>
      )}
    </div>
  );
};
