
'use client';
import { useState } from 'react';
import Header from '../components/Header';
import SignInModal from '../components/SignInModal';
import Link from 'next/link';

export default function Home() {
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50">
      <Header />
      
      <main className="relative">
        <div className="relative h-screen flex items-center justify-center bg-cover bg-center"
             style={{
               backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20young%20diverse%20couples%20meeting%20and%20connecting%20in%20a%20beautiful%20urban%20setting%20with%20soft%20romantic%20lighting%2C%20clean%20minimalist%20background%20with%20warm%20pink%20and%20red%20gradient%20colors%2C%20people%20using%20smartphones%20for%20dating%2C%20contemporary%20lifestyle%20photography%20with%20bokeh%20effect&width=1920&height=1080&seq=dating-hero&orientation=landscape')`
             }}>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/80 to-red-500/80"></div>
          
          <div className="relative z-10 text-center text-white max-w-4xl px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Find Your Perfect Match
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Connect with amazing people nearby. Swipe, match, and chat with your soulmate.
            </p>
            <div className="space-x-4">
              <Link href="/discover">
                <button className="bg-white text-pink-500 font-bold py-4 px-8 rounded-full hover:bg-gray-100 cursor-pointer whitespace-nowrap text-lg">
                  Start Matching
                </button>
              </Link>
              <button className="border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white/10 cursor-pointer whitespace-nowrap text-lg">
                Learn More
              </button>
            </div>
          </div>
        </div>

        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">How It Works</h2>
              <p className="text-xl text-gray-600">Three simple steps to find love</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-user-add-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Create Profile</h3>
                <p className="text-gray-600">Upload your best photos and write an amazing bio that shows your personality.</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-heart-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Swipe & Match</h3>
                <p className="text-gray-600">Browse profiles and swipe right on people you like. When they swipe right too, it's a match!</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-message-2-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Start Chatting</h3>
                <p className="text-gray-600">Send messages, share photos, and get to know each other better.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-6">Safe & Secure Dating</h2>
                <p className="text-lg text-gray-600 mb-8">
                  Your safety is our priority. We use advanced moderation and verification systems to ensure a safe dating environment.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center">
                    <i className="ri-shield-check-fill text-2xl text-green-500 mr-4"></i>
                    <span className="text-gray-700">Photo verification required</span>
                  </li>
                  <li className="flex items-center">
                    <i className="ri-eye-off-fill text-2xl text-green-500 mr-4"></i>
                    <span className="text-gray-700">Privacy controls</span>
                  </li>
                  <li className="flex items-center">
                    <i className="ri-user-forbid-fill text-2xl text-green-500 mr-4"></i>
                    <span className="text-gray-700">Block & report features</span>
                  </li>
                </ul>
              </div>
              <div>
                <img 
                  src="https://readdy.ai/api/search-image?query=Smartphone%20showing%20secure%20dating%20app%20interface%20with%20safety%20features%2C%20modern%20clean%20UI%20design%2C%20shield%20icons%20and%20security%20elements%2C%20professional%20product%20photography%20with%20soft%20lighting%20and%20gradient%20background&width=600&height=400&seq=safety-features&orientation=landscape"
                  alt="Safety Features"
                  className="w-full rounded-2xl shadow-lg object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-r from-pink-500 to-red-500 text-white">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-4xl font-bold mb-6">Ready to Find Love?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of singles who have found their perfect match on LoveMatch
            </p>
            <div className="space-y-4">
              <Link href="/discover">
                <button className="bg-white text-pink-500 font-bold py-4 px-8 rounded-full hover:bg-gray-100 cursor-pointer whitespace-nowrap text-lg">
                  Get Started Now
                </button>
              </Link>
              <p className="text-lg opacity-90">
                Already have an account?{' '}
                <button 
                  onClick={() => setIsSignInModalOpen(true)}
                  className="text-pink-500 hover:text-pink-600 cursor-pointer underline"
                >
                  Sign In
                </button>
              </p>
            </div>
          </div>
        </section>
      </main>

      <SignInModal 
        isOpen={isSignInModalOpen}
        onClose={() => setIsSignInModalOpen(false)}
      />
    </div>
  );
}
