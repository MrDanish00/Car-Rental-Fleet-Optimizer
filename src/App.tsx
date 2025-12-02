import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CarsToRent } from './components/CarsToRent';
import { CarManufacturers } from './components/CarManufacturers';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { RentCar } from './components/RentCar';
import { Login } from './components/Login';
import { SignUp } from './components/SignUp';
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

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCar, setSelectedCar] = useState<CarData | null>(null);

  const handleRentCar = (car: CarData) => {
    setSelectedCar(car);
    setCurrentPage('rent');
  };

  const handleBackFromRent = () => {
    setSelectedCar(null);
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar onNavigate={setCurrentPage} />
      {currentPage === 'home' && (
        <>
          <Hero />
          <CarsToRent onRentCar={handleRentCar} />
        </>
      )}
      {currentPage === 'manufacturers' && <CarManufacturers onRentCar={handleRentCar} />}
      {currentPage === 'about' && <About />}
      {currentPage === 'contact' && <Contact />}
      {currentPage === 'rent' && selectedCar && (
        <RentCar car={selectedCar} onBack={handleBackFromRent} />
      )}
      {currentPage === 'login' && <Login onNavigate={setCurrentPage} />}
      {currentPage === 'signup' && <SignUp onNavigate={setCurrentPage} />}
    </div>
  );
}