import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

interface CarModel {
  name: string;
  image: string;
  year: string;
  price: string;
  fuel: string;
  passengers: number;
  transmission: string;
}

interface Manufacturer {
  id: string;
  name: string;
  logo: string;
  description: string;
  models: CarModel[];
}

const manufacturers: Manufacturer[] = [
  {
    id: 'mercedes',
    name: 'Mercedes-Benz',
    logo: 'https://images.unsplash.com/photo-1563694983011-6f4d90358083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXJjZWRlcyUyMGJlbnolMjBsb2dvfGVufDF8fHx8MTc2NDUyMTU2NHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Luxury and performance redefined',
    models: [
      {
        name: 'Mercedes-AMG GT',
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
        year: '2024',
        price: '$799',
        fuel: 'Petrol',
        passengers: 2,
        transmission: 'Automatic'
      },
      {
        name: 'Mercedes S-Class',
        image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
        year: '2024',
        price: '$699',
        fuel: 'Hybrid',
        passengers: 5,
        transmission: 'Automatic'
      },
      {
        name: 'Mercedes G-Class',
        image: 'https://images.unsplash.com/photo-1617531653520-bd788c565a2f?w=800',
        year: '2024',
        price: '$899',
        fuel: 'Petrol',
        passengers: 5,
        transmission: 'Automatic'
      }
    ]
  },
  {
    id: 'bmw',
    name: 'BMW',
    logo: 'https://images.unsplash.com/photo-1680844540129-48dacc7d5d88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibXclMjBsb2dvfGVufDF8fHx8MTc2NDUyMTU2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'The ultimate driving machine',
    models: [
      {
        name: 'BMW M8 Competition',
        image: 'https://images.unsplash.com/photo-1617886903355-9354bb57751f?w=800',
        year: '2024',
        price: '$849',
        fuel: 'Petrol',
        passengers: 4,
        transmission: 'Automatic'
      },
      {
        name: 'BMW X7',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
        year: '2024',
        price: '$749',
        fuel: 'Diesel',
        passengers: 7,
        transmission: 'Automatic'
      },
      {
        name: 'BMW i8',
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800',
        year: '2024',
        price: '$999',
        fuel: 'Hybrid',
        passengers: 2,
        transmission: 'Automatic'
      }
    ]
  },
  {
    id: 'audi',
    name: 'Audi',
    logo: 'https://images.unsplash.com/photo-1610475426528-f5565ecca5bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpJTIwbG9nb3xlbnwxfHx8fDE3NjQ1MjE1NjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Vorsprung durch Technik',
    models: [
      {
        name: 'Audi R8 V10',
        image: 'https://images.unsplash.com/photo-1610768764270-790fbec18178?w=800',
        year: '2024',
        price: '$899',
        fuel: 'Petrol',
        passengers: 2,
        transmission: 'Automatic'
      },
      {
        name: 'Audi RS7',
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
        year: '2024',
        price: '$799',
        fuel: 'Petrol',
        passengers: 5,
        transmission: 'Automatic'
      },
      {
        name: 'Audi e-tron GT',
        image: 'https://images.unsplash.com/photo-1617788138017-a5a8f3b9c4e6?w=800',
        year: '2024',
        price: '$849',
        fuel: 'Electric',
        passengers: 5,
        transmission: 'Automatic'
      }
    ]
  },
  {
    id: 'porsche',
    name: 'Porsche',
    logo: 'https://images.unsplash.com/photo-1688992515636-0e7d2f898b88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3JzY2hlJTIwbG9nb3xlbnwxfHx8fDE3NjQ1MjE1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'There is no substitute',
    models: [
      {
        name: 'Porsche 911 Turbo S',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
        year: '2024',
        price: '$999',
        fuel: 'Petrol',
        passengers: 4,
        transmission: 'Automatic'
      },
      {
        name: 'Porsche Taycan',
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800',
        year: '2024',
        price: '$899',
        fuel: 'Electric',
        passengers: 5,
        transmission: 'Automatic'
      },
      {
        name: 'Porsche Cayenne',
        image: 'https://images.unsplash.com/photo-1611821064430-4dca8726b7ed?w=800',
        year: '2024',
        price: '$749',
        fuel: 'Hybrid',
        passengers: 5,
        transmission: 'Automatic'
      }
    ]
  },
  {
    id: 'landrover',
    name: 'Land Rover',
    logo: 'https://images.unsplash.com/photo-1569926933177-4d8a92411deb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kJTIwcm92ZXIlMjBsb2dvfGVufDF8fHx8MTc2NDUyMTU2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Above and beyond',
    models: [
      {
        name: 'Range Rover Sport',
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
        year: '2024',
        price: '$699',
        fuel: 'Diesel',
        passengers: 5,
        transmission: 'Automatic'
      },
      {
        name: 'Range Rover Velar',
        image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800',
        year: '2024',
        price: '$649',
        fuel: 'Petrol',
        passengers: 5,
        transmission: 'Automatic'
      },
      {
        name: 'Defender 110',
        image: 'https://images.unsplash.com/photo-1622024429338-cc83be38bca5?w=800',
        year: '2024',
        price: '$599',
        fuel: 'Diesel',
        passengers: 7,
        transmission: 'Automatic'
      }
    ]
  },
  {
    id: 'lamborghini',
    name: 'Lamborghini',
    logo: 'https://images.unsplash.com/photo-1632479803237-53e868bb2133?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW1ib3JnaGluaSUyMGxvZ298ZW58MXx8fHwxNzY0NTIxNTY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Expect the unexpected',
    models: [
      {
        name: 'Lamborghini Huracán',
        image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
        year: '2024',
        price: '$1,299',
        fuel: 'Petrol',
        passengers: 2,
        transmission: 'Automatic'
      },
      {
        name: 'Lamborghini Urus',
        image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800',
        year: '2024',
        price: '$1,199',
        fuel: 'Petrol',
        passengers: 5,
        transmission: 'Automatic'
      },
      {
        name: 'Lamborghini Aventador',
        image: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=800',
        year: '2024',
        price: '$1,499',
        fuel: 'Petrol',
        passengers: 2,
        transmission: 'Automatic'
      }
    ]
  }
];

interface CarManufacturersProps {
  onRentCar: (car: any) => void;
}

export function CarManufacturers({ onRentCar }: CarManufacturersProps) {
  const [selectedManufacturer, setSelectedManufacturer] = useState<string | null>(null);

  const currentManufacturer = manufacturers.find(m => m.id === selectedManufacturer);

  if (selectedManufacturer && currentManufacturer) {
    return (
      <section className="bg-black min-h-screen py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => setSelectedManufacturer(null)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200 mb-8"
          >
            <ChevronLeft size={20} />
            <span>Back to Manufacturers</span>
          </button>

          {/* Manufacturer Header */}
          <div className="mb-12 text-center">
            <h1 className="text-white text-4xl md:text-5xl mb-4">
              {currentManufacturer.name}
            </h1>
            <p className="text-gray-400 text-lg">
              {currentManufacturer.description}
            </p>
          </div>

          {/* Models Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentManufacturer.models.map((model, index) => (
              <div
                key={index}
                className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:scale-105 transition-transform duration-300"
              >
                {/* Car Image */}
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={model.image}
                    alt={model.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Car Details */}
                <div className="p-6">
                  <h3 className="text-white text-xl mb-2">{model.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{model.year}</p>

                  {/* Specifications */}
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Fuel Type</span>
                      <span className="text-white">{model.fuel}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Passengers</span>
                      <span className="text-white">{model.passengers}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Transmission</span>
                      <span className="text-white">{model.transmission}</span>
                    </div>
                  </div>

                  {/* Price and Rent Button */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Per Day</p>
                      <p className="text-white">{model.price}</p>
                    </div>
                    <button
                      onClick={() => onRentCar({
                        id: index + 1000,
                        name: model.name,
                        manufacturer: currentManufacturer.name,
                        price: parseInt(model.price.replace(/[^0-9]/g, '')),
                        image: model.image,
                        specs: {
                          fuel: model.fuel,
                          seats: model.passengers,
                          transmission: model.transmission,
                          horsepower: 500,
                          cc: 3000,
                          fuelAverage: '20 MPG',
                          fuelCapacity: 70
                        },
                        year: model.year,
                        passengers: model.passengers
                      })}
                      className="bg-white text-black px-6 py-3 rounded-full hover:bg-gray-200 transition-colors duration-200 flex items-center gap-2"
                    >
                      <span>Rent Now</span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-black min-h-screen py-20 px-6" id="manufacturers">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h1 className="text-white text-4xl md:text-5xl mb-4">
            Car Manufacturers
          </h1>
          <p className="text-gray-400 text-lg">
            Explore our collection of luxury automotive brands
          </p>
        </div>

        {/* Manufacturers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {manufacturers.map((manufacturer) => (
            <div
              key={manufacturer.id}
              onClick={() => setSelectedManufacturer(manufacturer.id)}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              {/* Manufacturer Logo/Image */}
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center p-8">
                <ImageWithFallback
                  src={manufacturer.logo}
                  alt={manufacturer.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Manufacturer Details */}
              <div className="p-6">
                <h3 className="text-white text-2xl mb-2">{manufacturer.name}</h3>
                <p className="text-gray-400 mb-6">{manufacturer.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">
                    {manufacturer.models.length} Models Available
                  </span>
                  <div className="bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition-colors duration-200 flex items-center gap-2">
                    <span>View Models</span>
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}