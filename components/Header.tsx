'use client';
import Link from 'next/link';
import { useState } from 'react';
import SignUpModal from './SignUpModal';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);

  return (
    <>
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center">
                <i className="ri-heart-fill text-white text-lg"></i>
              </div>
              <span className="font-['Pacifico'] text-2xl text-gray-800">LoveMatch</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/discover" className="text-gray-600 hover:text-gray-900 cursor-pointer whitespace-nowrap">
                Discover
              </Link>
              <Link href="/matches" className="text-gray-600 hover:text-gray-900 cursor-pointer whitespace-nowrap">
                Matches
              </Link>
              <Link href="/messages" className="text-gray-600 hover:text-gray-900 cursor-pointer whitespace-nowrap">
                Messages
              </Link>
              <Link href="/profile" className="text-gray-600 hover:text-gray-900 cursor-pointer whitespace-nowrap">
                Profile
              </Link>
              <button 
                onClick={() => setIsSignUpModalOpen(true)}
                className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-2 rounded-full hover:from-pink-600 hover:to-red-600 cursor-pointer whitespace-nowrap"
              >
                Sign Up
              </button>
            </nav>

            <button 
              className="md:hidden w-8 h-8 flex items-center justify-center cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <i className={`${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl`}></i>
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <nav className="flex flex-col space-y-4">
                <Link href="/discover" className="text-gray-600 hover:text-gray-900 cursor-pointer">
                  Discover
                </Link>
                <Link href="/matches" className="text-gray-600 hover:text-gray-900 cursor-pointer">
                  Matches
                </Link>
                <Link href="/messages" className="text-gray-600 hover:text-gray-900 cursor-pointer">
                  Messages
                </Link>
                <Link href="/profile" className="text-gray-600 hover:text-gray-900 cursor-pointer">
                  Profile
                </Link>
                <button 
                  onClick={() => setIsSignUpModalOpen(true)}
                  className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-2 rounded-full hover:from-pink-600 hover:to-red-600 cursor-pointer whitespace-nowrap w-fit"
                >
                  Sign Up
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <SignUpModal 
        isOpen={isSignUpModalOpen}
        onClose={() => setIsSignUpModalOpen(false)}
      />
    </>
  );
}