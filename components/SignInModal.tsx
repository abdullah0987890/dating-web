'use client';
import { useState, useEffect } from 'react';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SignInModal({ isOpen, onClose }: SignInModalProps) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSignIn = async () => {
    setIsLoading(true);
    // Simulate login process
    setTimeout(() => {
      console.log('Sign in attempted:', formData);
      setIsLoading(false);
      onClose();
      setFormData({ email: '', password: '' });
    }, 1500);
  };

  const handleForgotPassword = () => {
    console.log('Password reset requested for:', forgotPasswordEmail);
    setShowForgotPassword(false);
    setForgotPasswordEmail('');
    alert('Password reset link sent to your email!');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {showForgotPassword ? 'Reset Password' : 'Welcome Back'}
            </h2>
            <button
              onClick={() => {
                onClose();
                setShowForgotPassword(false);
              }}
              className="w-8 h-8 flex items-center justify-center cursor-pointer hover:bg-gray-100 rounded-full"
            >
              <i className="ri-close-line text-xl text-gray-600"></i>
            </button>
          </div>

          {!showForgotPassword ? (
            <>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-pink-500"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-pink-500"
                    placeholder="Enter your password"
                  />
                </div>

                <div className="text-right">
                  <button
                    onClick={() => setShowForgotPassword(true)}
                    className="text-sm text-pink-500 hover:text-pink-600 cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
              </div>

              <button
                onClick={handleSignIn}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-3 px-8 rounded-full hover:from-pink-600 hover:to-red-600 cursor-pointer whitespace-nowrap disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    Signing In...
                  </div>
                ) : (
                  'Sign In'
                )}
              </button>

              <div className="my-6 flex items-center">
                <div className="flex-1 border-t border-gray-200"></div>
                <span className="px-4 text-sm text-gray-500">or</span>
                <div className="flex-1 border-t border-gray-200"></div>
              </div>

              <div className="space-y-3">
                <button className="w-full border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-full hover:bg-gray-50 cursor-pointer whitespace-nowrap flex items-center justify-center">
                  <i className="ri-google-fill text-xl text-red-500 mr-3"></i>
                  Continue with Google
                </button>
                <button className="w-full border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-full hover:bg-gray-50 cursor-pointer whitespace-nowrap flex items-center justify-center">
                  <i className="ri-facebook-fill text-xl text-blue-600 mr-3"></i>
                  Continue with Facebook
                </button>
              </div>

              <div className="text-center mt-6 pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <button 
                    onClick={onClose}
                    className="text-pink-500 hover:text-pink-600 cursor-pointer"
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            </>
          ) : (
            <>
              <p className="text-gray-600 mb-6">
                Enter your email address and we'll send you a link to reset your password.
              </p>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={forgotPasswordEmail}
                  onChange={(e) => setForgotPasswordEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-pink-500"
                  placeholder="your@email.com"
                />
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleForgotPassword}
                  className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-3 px-8 rounded-full hover:from-pink-600 hover:to-red-600 cursor-pointer whitespace-nowrap"
                >
                  Send Reset Link
                </button>
                <button
                  onClick={() => setShowForgotPassword(false)}
                  className="w-full border border-gray-300 text-gray-700 font-semibold py-3 px-8 rounded-full hover:bg-gray-50 cursor-pointer whitespace-nowrap"
                >
                  Back to Sign In
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}