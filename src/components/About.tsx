import { ImageWithFallback } from './figma/ImageWithFallback';
import { Shield, Clock, Award, Users, Target, Heart } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Shield,
      title: 'Trust & Safety',
      description: 'Every vehicle undergoes rigorous inspection and maintenance to ensure your safety on the road.'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Our dedicated team is available around the clock to assist you with any questions or concerns.'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'We partner with top luxury brands to bring you the finest collection of vehicles.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We go above and beyond to exceed your expectations.'
    },
    {
      icon: Target,
      title: 'Precision',
      description: 'From booking to return, every detail is meticulously planned for a seamless experience.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'We share your love for exceptional automobiles and driving experiences.'
    }
  ];

  const stats = [
    { value: '10+', label: 'Years of Excellence' },
    { value: '50,000+', label: 'Happy Customers' },
    { value: '100+', label: 'Premium Vehicles' },
    { value: '50+', label: 'Global Locations' }
  ];

  return (
    <section className="bg-black min-h-screen py-20 px-6" id="about">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-white text-4xl md:text-5xl mb-6">
            About Luxe Drive
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            We're redefining luxury car rental with unparalleled service, exceptional vehicles, and a commitment to delivering extraordinary driving experiences.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-white text-3xl mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-400">
              <p>
                Founded in 2014, Luxe Drive was born from a simple vision: to make luxury automotive experiences accessible to enthusiasts and travelers alike.
              </p>
              <p>
                What started as a small fleet of premium vehicles has grown into a global network spanning 50+ locations, offering over 100 meticulously maintained luxury cars from the world's most prestigious manufacturers.
              </p>
              <p>
                Today, we continue to push boundaries, combining cutting-edge technology with personalized service to create unforgettable moments behind the wheel.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2 rounded-3xl overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1705747401901-28363172fe7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBzaG93cm9vbXxlbnwxfHx8fDE3NjQzMzkxNjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Luxury showroom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 py-12 border-y border-white/10">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-white text-3xl md:text-4xl mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-white text-3xl md:text-4xl mb-4">
              Our Values
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              The principles that drive everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 hover:scale-105 transition-transform duration-300"
                >
                  <div className="bg-white/10 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-white text-xl mb-3">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 rounded-3xl p-12 border border-zinc-800">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-white text-3xl mb-6">Our Mission</h2>
            <p className="text-gray-300 text-lg mb-8">
              To transform every journey into an extraordinary experience by providing access to the world's finest automobiles, backed by impeccable service and unwavering dedication to our customers.
            </p>
            <button className="bg-white text-black px-8 py-3 rounded-full hover:bg-gray-200 transition-all duration-200">
              Join Our Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
