import { Mail, Lock, ArrowRight, Shield } from 'lucide-react';
import { useState } from 'react';

interface LoginProps {
  onNavigate: (page: string) => void;
}

export function Login({ onNavigate }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login:', { email, password, isAdmin });
  };

  return (
    <section className="bg-black min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-white text-4xl mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Welcome Back
          </h1>
          <p className="text-gray-400">
            Sign in to continue your journey
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <Mail size={16} />
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-black/50 border border-zinc-700 rounded-2xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
            </div>

            {/* Admin Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsAdmin(!isAdmin)}
                  className={`w-12 h-6 rounded-full transition-all duration-200 relative ${
                    isAdmin ? 'bg-white' : 'bg-zinc-700'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-black absolute top-0.5 transition-all duration-200 ${
                      isAdmin ? 'right-0.5' : 'left-0.5'
                    }`}
                  />
                </button>
                <div className="flex items-center gap-2">
                  <Shield size={16} className={isAdmin ? 'text-white' : 'text-gray-400'} />
                  <span className={isAdmin ? 'text-white' : 'text-gray-400'}>
                    Login as Admin
                  </span>
                </div>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <button
                type="button"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-white text-black px-8 py-4 rounded-full hover:bg-gray-200 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span style={{ fontFamily: "'Playfair Display', serif" }}>Sign In</span>
              <ArrowRight size={20} />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-zinc-800"></div>
            <span className="text-gray-500 text-sm">OR</span>
            <div className="flex-1 h-px bg-zinc-800"></div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              Don't have an account?{' '}
              <button
                onClick={() => onNavigate('signup')}
                className="text-white hover:underline"
              >
                Sign Up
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
