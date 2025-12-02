import { ImageWithFallback } from './figma/ImageWithFallback';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      description: 'Mon-Sun, 24/7'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['hello@luxedrive.com', 'support@luxedrive.com'],
      description: 'We reply within 24 hours'
    },
    {
      icon: MapPin,
      title: 'Headquarters',
      details: ['123 Luxury Avenue', 'Los Angeles, CA 90028'],
      description: 'Visit our flagship location'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon-Fri: 8:00 AM - 8:00 PM', 'Sat-Sun: 9:00 AM - 6:00 PM'],
      description: 'Customer service available'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="bg-black min-h-screen py-20 px-6" id="contact">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-white text-4xl md:text-5xl mb-6">
            Get In Touch
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Have questions about our services? Want to book a luxury vehicle? Our team is here to help you create an unforgettable driving experience.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 hover:scale-105 transition-transform duration-300"
              >
                <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-white text-lg mb-3">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-400 text-sm">
                    {detail}
                  </p>
                ))}
                <p className="text-gray-500 text-xs mt-2">{info.description}</p>
              </div>
            );
          })}
        </div>

        {/* Form and Image Section */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
            <h2 className="text-white text-2xl mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-400 text-sm mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-400 text-sm mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-400 text-sm mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-gray-400 text-sm mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors"
                >
                  <option value="">Select a subject</option>
                  <option value="rental">Vehicle Rental Inquiry</option>
                  <option value="booking">Booking Assistance</option>
                  <option value="corporate">Corporate Services</option>
                  <option value="support">Customer Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-400 text-sm mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors resize-none"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-black px-8 py-3 rounded-full hover:bg-gray-200 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>

          {/* Image and Additional Info */}
          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1549041732-a8307955cfdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBkZWFsZXJzaGlwJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY0NDAxNzc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Luxury showroom"
                className="w-full h-80 object-cover"
              />
            </div>

            <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
              <h3 className="text-white text-xl mb-4">Why Choose Luxe Drive?</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">•</span>
                  <span>Instant booking confirmation and flexible pickup options</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">•</span>
                  <span>Comprehensive insurance coverage and 24/7 roadside assistance</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">•</span>
                  <span>Concierge service for personalized recommendations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">•</span>
                  <span>No hidden fees - transparent pricing always</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Map Section (Optional) */}
        <div className="mt-20">
          <div className="bg-zinc-900 rounded-3xl p-12 border border-zinc-800 text-center">
            <h3 className="text-white text-2xl mb-4">Visit Our Locations</h3>
            <p className="text-gray-400 mb-6">
              With over 50 locations worldwide, there's always a Luxe Drive near you
            </p>
            <button className="bg-white text-black px-8 py-3 rounded-full hover:bg-gray-200 transition-all duration-200">
              Find Nearest Location
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
