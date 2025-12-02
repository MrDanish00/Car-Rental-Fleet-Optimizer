import { ImageWithFallback } from './figma/ImageWithFallback';
import { Fuel, Users, Gauge, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

interface Car {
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
}

const cars: Car[] = [
  {
    id: 1,
    name: 'AMG GT',
    manufacturer: 'Mercedes-Benz',
    price: 599,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
    specs: {
      fuel: 'Petrol',
      seats: 2,
      transmission: 'Auto',
      horsepower: 523,
      cc: 3982,
      fuelAverage: '18 MPG',
      fuelCapacity: 75,
    },
  },
  {
    id: 2,
    name: 'M4 Competition',
    manufacturer: 'BMW',
    price: 549,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    specs: {
      fuel: 'Petrol',
      seats: 4,
      transmission: 'Auto',
      horsepower: 503,
      cc: 2993,
      fuelAverage: '21 MPG',
      fuelCapacity: 68,
    },
  },
  {
    id: 3,
    name: 'RS7 Sportback',
    manufacturer: 'Audi',
    price: 649,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
    specs: {
      fuel: 'Petrol',
      seats: 5,
      transmission: 'Auto',
      horsepower: 591,
      cc: 3996,
      fuelAverage: '19 MPG',
      fuelCapacity: 73,
    },
  },
  {
    id: 4,
    name: '911 Turbo S',
    manufacturer: 'Porsche',
    price: 799,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    specs: {
      fuel: 'Petrol',
      seats: 2,
      transmission: 'Auto',
      horsepower: 640,
      cc: 3745,
      fuelAverage: '20 MPG',
      fuelCapacity: 64,
    },
  },
  {
    id: 5,
    name: 'Range Rover Sport',
    manufacturer: 'Land Rover',
    price: 499,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
    specs: {
      fuel: 'Diesel',
      seats: 5,
      transmission: 'Auto',
      horsepower: 355,
      cc: 2997,
      fuelAverage: '28 MPG',
      fuelCapacity: 86,
    },
  },
  {
    id: 6,
    name: 'S-Class',
    manufacturer: 'Mercedes-Benz',
    price: 699,
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80',
    specs: {
      fuel: 'Hybrid',
      seats: 5,
      transmission: 'Auto',
      horsepower: 496,
      cc: 2999,
      fuelAverage: '35 MPG',
      fuelCapacity: 70,
    },
  },
];

interface CarsToRentProps {
  onRentCar: (car: Car) => void;
}

export function CarsToRent({ onRentCar }: CarsToRentProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <section className="bg-black py-20 px-6" id="rent">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-white text-4xl md:text-5xl mb-4">
            Our Premium Fleet
          </h2>
          <p className="text-gray-400 text-lg">
            Choose from our collection of luxury vehicles
          </p>
        </div>

        {/* Filter Section */}
        <div className="flex justify-start mb-12">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white px-6 py-3 rounded-full hover:bg-zinc-800 transition-all duration-200"
          >
            <SlidersHorizontal size={20} />
            <span>Filter</span>
          </button>
        </div>

        {/* Filter Options */}
        {isFilterOpen && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Manufacturer Filter */}
              <div className="space-y-2 mb-4">
                <label className="text-gray-400 text-sm">Manufacturer</label>
                <select className="w-full bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-full focus:outline-none focus:border-zinc-600">
                  <option value="">All Brands</option>
                  <option value="mercedes">Mercedes-Benz</option>
                  <option value="bmw">BMW</option>
                  <option value="audi">Audi</option>
                  <option value="porsche">Porsche</option>
                  <option value="landrover">Land Rover</option>
                </select>
              </div>

              {/* Price Range Filter */}
              <div className="space-y-2 mb-4">
                <label className="text-gray-400 text-sm">Price Range</label>
                <select className="w-full bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-full focus:outline-none focus:border-zinc-600">
                  <option value="">All Prices</option>
                  <option value="0-500">$0 - $500</option>
                  <option value="500-700">$500 - $700</option>
                  <option value="700+">$700+</option>
                </select>
              </div>

              {/* Fuel Type Filter */}
              <div className="space-y-2 mb-4">
                <label className="text-gray-400 text-sm">Fuel Type</label>
                <select className="w-full bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-full focus:outline-none focus:border-zinc-600">
                  <option value="">All Types</option>
                  <option value="petrol">Petrol</option>
                  <option value="diesel">Diesel</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="electric">Electric</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.id}
              className="group bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-3xl transition-all duration-300 overflow-hidden hover:scale-105 cursor-pointer"
            >
              {/* Car Image */}
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={car.image}
                  alt={`${car.manufacturer} ${car.name}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent"></div>
              </div>

              {/* Car Details */}
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-gray-400 text-sm">{car.manufacturer}</p>
                  <h3 className="text-white text-2xl">{car.name}</h3>
                </div>

                {/* Specs */}
                <div className="flex items-center gap-4 text-gray-400 text-sm">
                  <div className="flex items-center gap-1">
                    <Fuel size={16} />
                    <span>{car.specs.fuel}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{car.specs.seats}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Gauge size={16} />
                    <span>{car.specs.transmission}</span>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                  <div>
                    <p className="text-gray-400 text-sm">Starting from</p>
                    <p className="text-white text-2xl">
                      ${car.price}
                      <span className="text-gray-400 text-sm">/day</span>
                    </p>
                  </div>
                  <button
                    onClick={() => onRentCar(car)}
                    className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 transition-all duration-200 flex items-center gap-2"
                  >
                    Rent
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="border border-white/30 text-white px-8 py-3 rounded-full hover:bg-white/10 transition-all duration-200">
            View All Vehicles
          </button>
        </div>
      </div>
    </section>
  );
}