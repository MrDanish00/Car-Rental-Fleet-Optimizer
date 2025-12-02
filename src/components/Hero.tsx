import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden" id="home">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1516298252535-cf2ac5147f9b?w=1920&q=80"
          alt="McLaren P1"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="space-y-6">
          <h1 className="text-white text-5xl md:text-7xl tracking-tight">
            Drive Your Dreams
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Experience luxury and performance with our premium collection of vehicles
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <button className="group bg-white text-black px-8 py-3 rounded-full hover:bg-gray-200 transition-all duration-200 flex items-center gap-2">
              Explore Fleet
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white/30 text-white px-8 py-3 rounded-full hover:bg-white/10 transition-all duration-200 backdrop-blur-sm">
              Book Now
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-20 pt-12 border-t border-white/10">
          <div className="space-y-2">
            <div className="text-white text-3xl md:text-4xl">100+</div>
            <div className="text-gray-400 text-sm">Premium Cars</div>
          </div>
          <div className="space-y-2">
            <div className="text-white text-3xl md:text-4xl">50+</div>
            <div className="text-gray-400 text-sm">Locations</div>
          </div>
          <div className="space-y-2">
            <div className="text-white text-3xl md:text-4xl">24/7</div>
            <div className="text-gray-400 text-sm">Support</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
