import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronLeft, Calendar, MapPin, User, CreditCard, Check, Fuel, Users as UsersIcon, Gauge, Shield, Zap, Droplet } from 'lucide-react';
import { useState } from 'react';

interface CarData {
  id: number;
  name: string;
  manufacturer: string;
  price: number;
  image: string;
  specs: {
    fuel: string;
    seats: number;
    transmission: string;
    horsepower: number;
    cc: number;
    fuelAverage: string;
    fuelCapacity: number;
  };
  year?: string;
  passengers?: number;
}

interface RentCarProps {
  car: CarData;
  onBack: () => void;
}

export function RentCar({ car, onBack }: RentCarProps) {
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [deliveryOption, setDeliveryOption] = useState<'pickup' | 'delivery'>('pickup');
  const [needsDriver, setNeedsDriver] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('card');

  const deliveryFee = 50;
  const driverFee = 150;

  const calculateTotal = () => {
    let total = car.price;
    if (deliveryOption === 'delivery') total += deliveryFee;
    if (needsDriver) total += driverFee;
    return total;
  };

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'paypal', name: 'PayPal', icon: CreditCard },
    { id: 'bank', name: 'Bank Transfer', icon: CreditCard },
  ];

  return (
    <section className="bg-black min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200 mb-8"
        >
          <ChevronLeft size={20} />
          <span>Back to Fleet</span>
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Car Details */}
          <div className="space-y-6">
            {/* Car Image */}
            <div className="rounded-3xl overflow-hidden border border-zinc-800">
              <ImageWithFallback
                src={car.image}
                alt={`${car.manufacturer} ${car.name}`}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Car Title */}
            <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
              <p className="text-gray-400 mb-2">{car.manufacturer}</p>
              <h1 className="text-white text-4xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                {car.name}
              </h1>
              <p className="text-gray-400 leading-relaxed">
                Experience the perfect blend of luxury, performance, and sophistication. This meticulously maintained vehicle offers an unforgettable driving experience with cutting-edge technology and premium comfort.
              </p>
            </div>

            {/* Specifications */}
            <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
              <h3 className="text-white text-xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Specifications
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center">
                    <Zap size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Horsepower</p>
                    <p className="text-white">{car.specs.horsepower} HP</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center">
                    <Gauge size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Engine CC</p>
                    <p className="text-white">{car.specs.cc} cc</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center">
                    <Fuel size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Fuel Average</p>
                    <p className="text-white">{car.specs.fuelAverage}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center">
                    <Droplet size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Fuel Capacity</p>
                    <p className="text-white">{car.specs.fuelCapacity} L</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center">
                    <UsersIcon size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Passengers</p>
                    <p className="text-white">{car.passengers || car.specs.seats}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center">
                    <Shield size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Year</p>
                    <p className="text-white">{car.year || '2024'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Included Features */}
            <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
              <h3 className="text-white text-xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                What's Included
              </h3>
              <div className="space-y-3">
                {[
                  'Comprehensive insurance coverage',
                  '24/7 roadside assistance',
                  'Unlimited mileage',
                  'Premium sound system',
                  'GPS navigation',
                  'Free cancellation up to 48 hours'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="bg-white/10 w-6 h-6 rounded-full flex items-center justify-center">
                      <Check size={14} className="text-white" />
                    </div>
                    <p className="text-gray-300">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div className="space-y-6">
            {/* Booking Details */}
            <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 sticky top-24">
              <h2 className="text-white text-2xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Book Your Experience
              </h2>

              {/* Availability */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                    <Calendar size={16} />
                    Pickup Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                    <Calendar size={16} />
                    Return Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>
              </div>

              {/* Delivery Options */}
              <div className="mb-6">
                <label className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                  <MapPin size={16} />
                  Delivery Option
                </label>
                <div className="space-y-3">
                  <div
                    onClick={() => setDeliveryOption('pickup')}
                    className={`border rounded-2xl p-4 cursor-pointer transition-all ${
                      deliveryOption === 'pickup'
                        ? 'border-white bg-white/5'
                        : 'border-zinc-700 hover:border-zinc-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white">Self Pickup</p>
                        <p className="text-gray-400 text-sm">Collect from our location</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-white">Free</span>
                        {deliveryOption === 'pickup' && (
                          <div className="bg-white w-5 h-5 rounded-full flex items-center justify-center">
                            <Check size={14} className="text-black" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    onClick={() => setDeliveryOption('delivery')}
                    className={`border rounded-2xl p-4 cursor-pointer transition-all ${
                      deliveryOption === 'delivery'
                        ? 'border-white bg-white/5'
                        : 'border-zinc-700 hover:border-zinc-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white">Door-to-Door Delivery</p>
                        <p className="text-gray-400 text-sm">We deliver to your location</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-white">+${deliveryFee}/day</span>
                        {deliveryOption === 'delivery' && (
                          <div className="bg-white w-5 h-5 rounded-full flex items-center justify-center">
                            <Check size={14} className="text-black" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Driver Option */}
              <div className="mb-6">
                <label className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                  <User size={16} />
                  Additional Services
                </label>
                <div
                  onClick={() => setNeedsDriver(!needsDriver)}
                  className={`border rounded-2xl p-4 cursor-pointer transition-all ${
                    needsDriver
                      ? 'border-white bg-white/5'
                      : 'border-zinc-700 hover:border-zinc-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white">Professional Driver</p>
                      <p className="text-gray-400 text-sm">Licensed chauffeur service</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white">+${driverFee}/day</span>
                      {needsDriver && (
                        <div className="bg-white w-5 h-5 rounded-full flex items-center justify-center">
                          <Check size={14} className="text-black" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mb-6">
                <label className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                  <CreditCard size={16} />
                  Payment Method
                </label>
                <div className="space-y-3">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <div
                        key={method.id}
                        onClick={() => setSelectedPayment(method.id)}
                        className={`border rounded-2xl p-4 cursor-pointer transition-all ${
                          selectedPayment === method.id
                            ? 'border-white bg-white/5'
                            : 'border-zinc-700 hover:border-zinc-600'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Icon size={20} className="text-gray-400" />
                            <p className="text-white">{method.name}</p>
                          </div>
                          {selectedPayment === method.id && (
                            <div className="bg-white w-5 h-5 rounded-full flex items-center justify-center">
                              <Check size={14} className="text-black" />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-zinc-800 pt-6 mb-6 space-y-3">
                <div className="flex justify-between text-gray-400">
                  <span>Base rate (per day)</span>
                  <span>${car.price}</span>
                </div>
                {deliveryOption === 'delivery' && (
                  <div className="flex justify-between text-gray-400">
                    <span>Delivery service</span>
                    <span>+${deliveryFee}</span>
                  </div>
                )}
                {needsDriver && (
                  <div className="flex justify-between text-gray-400">
                    <span>Professional driver</span>
                    <span>+${driverFee}</span>
                  </div>
                )}
                <div className="flex justify-between text-white text-xl pt-3 border-t border-zinc-800">
                  <span style={{ fontFamily: "'Playfair Display', serif" }}>Total per day</span>
                  <span style={{ fontFamily: "'Playfair Display', serif" }}>${calculateTotal()}</span>
                </div>
              </div>

              {/* Book Button */}
              <button className="w-full bg-white text-black px-8 py-4 rounded-full hover:bg-gray-200 transition-all duration-200">
                <span style={{ fontFamily: "'Playfair Display', serif" }}>Confirm Reservation</span>
              </button>

              <p className="text-gray-500 text-xs text-center mt-4">
                By confirming, you agree to our terms and conditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}