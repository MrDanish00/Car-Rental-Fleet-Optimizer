import { User, Mail, Lock, Phone, ArrowRight, Shield, UserCircle } from 'lucide-react';
import { useState } from 'react';

interface SignUpProps {
  onNavigate: (page: string) => void;
}

export function SignUp({ onNavigate }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [accountType, setAccountType] = useState<'user' | 'admin'>('user');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle sign up logic here
    console.log('Sign Up:', { ...formData, accountType });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="bg-black min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-white text-4xl mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Create Account
          </h1>
          <p className="text-gray-400">
            Join us and start your luxury driving experience
          </p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
          {/* Account Type Selection */}
          <div className="mb-6">
            <label className="text-gray-400 text-sm mb-3 block">Account Type</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAccountType('user')}
                className={`border rounded-2xl p-4 transition-all ${
                  accountType === 'user'
                    ? 'border-white bg-white/5'
                    : 'border-zinc-700 hover:border-zinc-600'
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <UserCircle size={32} className={accountType === 'user' ? 'text-white' : 'text-gray-400'} />
                  <span className={accountType === 'user' ? 'text-white' : 'text-gray-400'}>
                    User
                  </span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setAccountType('admin')}
                className={`border rounded-2xl p-4 transition-all ${
                  accountType === 'admin'
                    ? 'border-white bg-white/5'
                    : 'border-zinc-700 hover:border-zinc-600'
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <Shield size={32} className={accountType === 'admin' ? 'text-white' : 'text-gray-400'} />
                  <span className={accountType === 'admin' ? 'text-white' : 'text-gray-400'}>
                    Admin
                  </span>
                </div>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Field */}
            <div>
              <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <User size={16} />
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
            </div>

            {/* Email Field */}
            <div>
              <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <Mail size={16} />
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
            </div>

            {/* Phone Field */}
            <div>
              <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <Phone size={16} />
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <Lock size={16} />
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <Lock size={16} />
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
            </div>

            {/* Terms and Conditions */}
            <div className="text-gray-400 text-xs">
              By creating an account, you agree to our{' '}
              <button type="button" className="text-white hover:underline">
                Terms of Service
              </button>{' '}
              and{' '}
              <button type="button" className="text-white hover:underline">
                Privacy Policy
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-white text-black px-8 py-4 rounded-full hover:bg-gray-200 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span style={{ fontFamily: "'Playfair Display', serif" }}>Create Account</span>
              <ArrowRight size={20} />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-zinc-800"></div>
            <span className="text-gray-500 text-sm">OR</span>
            <div className="flex-1 h-px bg-zinc-800"></div>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              Already have an account?{' '}
              <button
                onClick={() => onNavigate('login')}
                className="text-white hover:underline"
              >
                Login
              </button>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <button
            onClick={() => onNavigate('home')}
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </section>
  );
}
