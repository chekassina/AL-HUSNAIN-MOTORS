import { Car } from './types';

export const CARS_INVENTORY: Car[] = [
  {
    id: 'bmw-530i-m-sport',
    make: 'BMW',
    model: '530i M-Sport Executive',
    year: 2025,
    price: 7500000,
    priceLabel: '7.5 Million KES',
    category: 'Luxury Sedan',
    image: '/src/assets/images/luxury_bmw_showroom_1783553750977.jpg',
    gallery: [
      '/src/assets/images/luxury_bmw_showroom_1783553750977.jpg',
      '/src/assets/images/bmw_530i_interior_1783556165829.jpg',
      '/src/assets/images/bmw_530i_rear_1783556175764.jpg'
    ],
    colors: ['Carbon Black', 'Mineral White', 'Phytonic Blue'],
    description: 'An outstanding executive sedan embodying the peak of luxury, sportiness, and innovative driver intelligence. The BMW 530i M-Sport represents absolute precision engineering, offering unmatched high-speed stability, responsive adaptive dampers, and a state-of-the-art secure digital cockpit.',
    features: [
      'BMW Laserlights with Adaptive Beam',
      'Harman Kardon Surround Sound System',
      'Panoramic Glass Sunroof',
      'Gesture Control & Live Cockpit Professional',
      'Comfort Access with Smart Kick-to-Open Boot',
      'Active Protection & Driving Assistant Professional',
      'M-Sport Aerodynamics Styling Kit'
    ],
    specs: {
      engine: '2.0L TwinPower Turbo 4-Cylinder',
      power: '248 Horsepower @ 5,200 RPM',
      transmission: '8-Speed Steptronic Sport Automatic',
      fuelType: 'Petrol',
      acceleration: '5.9 seconds',
      mileage: '12.5 km/L (Combined)'
    }
  },
  {
    id: 'toyota-lc300-zx',
    make: 'Toyota',
    model: 'Land Cruiser LC300 ZX V6',
    year: 2025,
    price: 17000000,
    priceLabel: '17.0 Million KES',
    category: 'SUV',
    image: '/src/assets/images/land_cruiser_lc300_1783553765263.jpg',
    gallery: [
      '/src/assets/images/land_cruiser_lc300_1783553765263.jpg',
      '/src/assets/images/lc300_interior_1783556186317.jpg',
      '/src/assets/images/lc300_offroad_1783556196378.jpg'
    ],
    colors: ['Precious White Pearl', 'Attitude Black Mica', 'Dark Red Mica Metallic'],
    description: 'The legendary king of off-road premium SUVs. The all-new Land Cruiser LC300 is the ultimate statement of authority, durability, and prestige. Outfitted with high-luxury appointments and a formidable Twin-Turbo V6 powertrain, it offers unyielding performance across any terrain in absolute, whisper-quiet comfort.',
    features: [
      'Multi-Terrain Select with Intelligent Auto Mode',
      'JBL Premium Reference 14-Speaker Sound System',
      'Dual Rear Seat Entertainment Systems (11.6-inch screens)',
      '3D Multi-Terrain Monitor with 360° Cameras',
      'Heated & Ventilated Seats with Comfort Settings (All rows)',
      'Toyota Safety Sense 2.0 Collision Mitigation',
      'Electronic Kinetic Dynamic Suspension System (E-KDSS)'
    ],
    specs: {
      engine: '3.3L Twin-Turbo V6 Diesel Engine',
      power: '304 Horsepower / 700 Nm Torque',
      transmission: '10-Speed Electronically Controlled Automatic',
      fuelType: 'Diesel',
      acceleration: '6.7 seconds',
      mileage: '10.2 km/L (Combined)'
    }
  },
  {
    id: 'mercedes-g63-amg',
    make: 'Mercedes-Benz',
    model: 'G-Wagon G63 AMG V8 BiTurbo',
    year: 2025,
    price: 28000000,
    priceLabel: '28.0 Million KES',
    category: 'SUV',
    image: '/src/assets/images/g_class_main_1783556207107.jpg',
    gallery: [
      '/src/assets/images/g_class_main_1783556207107.jpg',
      '/src/assets/images/g_class_interior_1783556218154.jpg'
    ],
    colors: ['Emerald Green Metallic', 'Obsidian Black', 'Designo Platinum Magno'],
    description: 'The ultimate symbol of automotive luxury, presence, and pure performance. Hand-assembled with raw handcrafted details and the legendary hand-built AMG 4.0L BiTurbo V8, this G63 represents uncompromised military heritage combined with state-of-the-art super-SUV refinement.',
    features: [
      'AMG Ride Control Adaptive Damping Suspension',
      'Burmester High-End Surround Sound System',
      'AMG Performance Exhaust System (Dual Side Pipes)',
      'Superior Nappa Leather with Diamond Stitching',
      'Triple Differential Locks with Off-road Screen',
      'Active Distance Assist DISTRONIC & Lane Keeping',
      'Multibeam Intelligent LED Headlamp Matrix'
    ],
    specs: {
      engine: '4.0L V8 BiTurbo AMG Engine',
      power: '577 Horsepower / 850 Nm Torque',
      transmission: 'AMG SPEEDSHIFT TCT 9-Speed Sport',
      fuelType: 'Petrol',
      acceleration: '4.5 seconds',
      mileage: '8.5 km/L (Combined)'
    }
  },
  {
    id: 'porsche-taycan-turbo-s',
    make: 'Porsche',
    model: 'Taycan Turbo S Executive',
    year: 2025,
    price: 14500000,
    priceLabel: '14.5 Million KES',
    category: 'Luxury Sedan',
    image: '/src/assets/images/taycan_main_1783556229319.jpg',
    gallery: [
      '/src/assets/images/taycan_main_1783556229319.jpg',
      '/src/assets/images/taycan_interior_1783556240779.jpg'
    ],
    colors: ['GT Silver Metallic', 'Volcano Grey Metallic', 'Gentian Blue Metallic'],
    description: 'The futuristic benchmark for high-performance electric motoring. Combining Porsche’s pure racing soul with next-generation luxury tech, the Taycan Turbo S offers mind-bending electric acceleration, absolute silent luxury, and a premium cockpit workspace designed for executive comfort.',
    features: [
      'Porsche Ceramic Composite Brakes (PCCB)',
      'BOSE Surround Sound Audio System',
      'Advanced 4-Zone Climate Control & Air Purifier',
      'Co-Pilot Passenger Curved Interactive Touchscreen',
      'Adaptive Air Suspension with Porsche Active Ride',
      'Sport Chrono Premium Clock Integration',
      'ParkAssist with Surround View 3D Cameras'
    ],
    specs: {
      engine: 'Dual Permanent Magnet Synchronous Motors',
      power: '750 Horsepower Overboost Output',
      transmission: '2-Speed Automatic on Rear Axle',
      fuelType: 'Electric',
      acceleration: '2.8 seconds',
      mileage: '450 km Range (Full Charge)'
    }
  }
];
