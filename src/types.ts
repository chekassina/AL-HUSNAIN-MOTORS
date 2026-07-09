export interface CarSpecification {
  engine: string;
  power: string;
  transmission: string;
  fuelType: string;
  acceleration: string;
  mileage: string;
}

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number; // in KES (Kenyan Shillings)
  priceLabel: string; // e.g., "7.5 Million KES"
  category: 'Luxury Sedan' | 'SUV';
  image: string;
  gallery: string[];
  features: string[];
  specs: CarSpecification;
  colors: string[];
  description: string;
}

export type PaymentMethod = 'secure_card' | 'bank_transfer' | 'mpesa_express';

export interface BookingDetails {
  id: string;
  carId: string;
  carModel: string;
  carPrice: number;
  fullName: string;
  email: string;
  phone: string;
  paymentMethod: PaymentMethod;
  amountPaid: number;
  paymentStatus: 'pending' | 'processing' | 'success' | 'failed';
  transactionReference: string;
  timestamp: string;
  secureHash: string; // SHA-256 simulation hash
}
