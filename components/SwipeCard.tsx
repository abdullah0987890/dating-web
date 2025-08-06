
'use client';
import { useState } from 'react';

interface SwipeCardProps {
  user: {
    id: string;
    name: string;
    age: number;
    bio: string;
    photos: string[];
    distance: number;
  };
  onSwipe: (direction: 'left' | 'right', userId: string) => void;
}

export default function SwipeCard({ user, onSwipe }: SwipeCardProps) {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSwipe = (direction: 'left' | 'right') => {
    setIsAnimating(true);
    setTimeout(() => {
      onSwipe(direction, user.id);
      setIsAnimating(false);
    }, 300);
  };

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => 
      prev === user.photos.length - 1 ? 0 : prev + 1
    );
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => 
      prev === 0 ? user.photos.length - 1 : prev - 1
    );
  };

  return (
    <div className={`relative w-full max-w-sm mx-auto bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 ${isAnimating ? 'scale-95 opacity-80' : 'scale-100 opacity-100'}`}>
      <div className="relative h-96">
        <img
          src={user.photos[currentPhotoIndex]}
          alt={user.name}
          className="w-full h-full object-cover object-top"
        />
        
        {user.photos.length > 1 && (
          <>
            <button
              onClick={prevPhoto}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 rounded-full flex items-center justify-center cursor-pointer"
            >
              <i className="ri-arrow-left-s-line text-white text-lg"></i>
            </button>
            <button
              onClick={nextPhoto}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 rounded-full flex items-center justify-center cursor-pointer"
            >
              <i className="ri-arrow-right-s-line text-white text-lg"></i>
            </button>
          </>
        )}

        <div className="absolute top-4 left-4 flex space-x-1">
          {user.photos.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full ${
                index === currentPhotoIndex ? 'bg-white' : 'bg-white/50'
              }`}
              style={{ width: `${100 / user.photos.length}%` }}
            ></div>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
          <h3 className="text-2xl font-bold">{user.name}, {user.age}</h3>
          <p className="text-sm opacity-90 mt-1">📍 {user.distance} km away</p>
          <p className="text-sm mt-2 line-clamp-2">{user.bio}</p>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-center space-x-8">
          <button
            onClick={() => handleSwipe('left')}
            className="w-16 h-16 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center cursor-pointer transition-colors"
          >
            <i className="ri-close-line text-2xl text-red-500"></i>
          </button>
          <button
            onClick={() => handleSwipe('right')}
            className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 rounded-full flex items-center justify-center cursor-pointer transition-all"
          >
            <i className="ri-heart-fill text-2xl text-white"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
