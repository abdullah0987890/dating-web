
'use client';
import { useEffect } from 'react';

interface MatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  matchedUser: {
    name: string;
    photo: string;
  } | null;
  currentUser: {
    name: string;
    photo: string;
  };
}

export default function MatchModal({ isOpen, onClose, matchedUser, currentUser }: MatchModalProps) {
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

  if (!isOpen || !matchedUser) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-pink-500 to-red-500 z-50 flex items-center justify-center p-4">
      <div className="text-center text-white max-w-md w-full">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-2">It's a Match!</h2>
          <p className="text-lg opacity-90">You and {matchedUser.name} liked each other</p>
        </div>

        <div className="flex justify-center items-center mb-8 relative">
          <div className="relative">
            <img
              src={currentUser.photo}
              alt={currentUser.name}
              className="w-32 h-32 rounded-full border-4 border-white object-cover object-top"
            />
          </div>
          <div className="mx-8">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <i className="ri-heart-fill text-3xl text-white"></i>
            </div>
          </div>
          <div className="relative">
            <img
              src={matchedUser.photo}
              alt={matchedUser.name}
              className="w-32 h-32 rounded-full border-4 border-white object-cover object-top"
            />
          </div>
        </div>

        <div className="space-y-4">
          <button className="w-full bg-white text-pink-500 font-semibold py-4 px-8 rounded-full hover:bg-gray-100 cursor-pointer whitespace-nowrap">
            Send Message
          </button>
          <button
            onClick={onClose}
            className="w-full bg-white/20 text-white font-semibold py-4 px-8 rounded-full hover:bg-white/30 cursor-pointer whitespace-nowrap"
          >
            Keep Swiping
          </button>
        </div>
      </div>
    </div>
  );
}
