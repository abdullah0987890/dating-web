
'use client';
import { useState } from 'react';
import Header from '../../components/Header';
import SwipeCard from '../../components/SwipeCard';
import MatchModal from '../../components/MatchModal';

const mockUsers = [
  {
    id: '1',
    name: 'Emma',
    age: 25,
    bio: 'Love hiking, yoga, and trying new restaurants. Looking for someone to explore the city with!',
    photos: [
      'https://readdy.ai/api/search-image?query=Beautiful%20young%20woman%20with%20genuine%20smile%2C%20outdoor%20natural%20lighting%2C%20casual%20modern%20clothing%2C%20vibrant%20colors%2C%20professional%20portrait%20photography%20with%20soft%20background&width=400&height=600&seq=user1-1&orientation=portrait',
      'https://readdy.ai/api/search-image?query=Same%20beautiful%20young%20woman%20hiking%20outdoors%2C%20active%20lifestyle%2C%20nature%20background%2C%20bright%20sunny%20day%2C%20casual%20hiking%20outfit&width=400&height=600&seq=user1-2&orientation=portrait'
    ],
    distance: 3
  },
  {
    id: '2',
    name: 'Alex',
    age: 28,
    bio: 'Coffee enthusiast, book lover, and weekend adventurer. Lets grab coffee and see where it goes!',
    photos: [
      'https://readdy.ai/api/search-image?query=Handsome%20young%20man%20with%20warm%20smile%2C%20modern%20casual%20clothing%2C%20coffee%20shop%20setting%2C%20natural%20lighting%2C%20professional%20portrait%20photography&width=400&height=600&seq=user2-1&orientation=portrait',
      'https://readdy.ai/api/search-image?query=Same%20handsome%20young%20man%20reading%20book%20in%20cozy%20environment%2C%20relaxed%20atmosphere%2C%20warm%20lighting%2C%20intellectual%20vibe&width=400&height=600&seq=user2-2&orientation=portrait'
    ],
    distance: 5
  },
  {
    id: '3',
    name: 'Sofia',
    age: 23,
    bio: 'Artist and music lover. I paint, sing, and love spontaneous adventures. Looking for a creative soul!',
    photos: [
      'https://readdy.ai/api/search-image?query=Artistic%20young%20woman%20with%20creative%20style%2C%20colorful%20artistic%20background%2C%20bohemian%20clothing%2C%20natural%20beauty%2C%20vibrant%20personality&width=400&height=600&seq=user3-1&orientation=portrait',
      'https://readdy.ai/api/search-image?query=Same%20artistic%20young%20woman%20painting%20or%20creating%20art%2C%20studio%20environment%2C%20creative%20atmosphere%2C%20artistic%20tools%20around&width=400&height=600&seq=user3-2&orientation=portrait'
    ],
    distance: 2
  },
  {
    id: '4',
    name: 'Marcus',
    age: 30,
    bio: 'Fitness enthusiast and tech professional. Work hard, play harder. Looking for someone who shares my passion for life!',
    photos: [
      'https://readdy.ai/api/search-image?query=Athletic%20young%20man%20with%20confident%20smile%2C%20gym%20or%20outdoor%20fitness%20setting%2C%20modern%20athletic%20wear%2C%20professional%20fitness%20photography&width=400&height=600&seq=user4-1&orientation=portrait',
      'https://readdy.ai/api/search-image?query=Same%20athletic%20young%20man%20working%20out%20or%20in%20professional%20business%20attire%2C%20modern%20office%20or%20tech%20environment&width=400&height=600&seq=user4-2&orientation=portrait'
    ],
    distance: 7
  },
  {
    id: '5',
    name: 'Maya',
    age: 26,
    bio: 'Travel blogger and foodie. Always planning my next adventure. Join me for amazing experiences around the world!',
    photos: [
      'https://readdy.ai/api/search-image?query=Beautiful%20young%20woman%20traveler%20with%20backpack%2C%20exotic%20destination%20background%2C%20sunset%20lighting%2C%20adventurous%20spirit%2C%20travel%20photography&width=400&height=600&seq=user5-1&orientation=portrait',
      'https://readdy.ai/api/search-image?query=Same%20beautiful%20young%20woman%20enjoying%20local%20food%20or%20at%20scenic%20travel%20destination%2C%20cultural%20experience%2C%20bright%20natural%20lighting&width=400&height=600&seq=user5-2&orientation=portrait'
    ],
    distance: 4
  }
];

const currentUserData = {
  name: 'You',
  photo: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20confident%20person%20smiling%2C%20modern%20casual%20attire%2C%20clean%20studio%20background%2C%20natural%20lighting&width=400&height=600&seq=current-user&orientation=portrait'
};

export default function Discover() {
  const [users, setUsers] = useState(mockUsers);
  const [currentUserIndex, setCurrentUserIndex] = useState(0);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [matchedUser, setMatchedUser] = useState(null);

  const handleSwipe = (direction: 'left' | 'right', userId: string) => {
    if (direction === 'right') {
      const user = users.find(u => u.id === userId);
      if (Math.random() > 0.7) {
        setMatchedUser(user);
        setShowMatchModal(true);
      }
    }

    setTimeout(() => {
      setCurrentUserIndex(prev => prev + 1);
    }, 300);
  };

  const currentUser = users[currentUserIndex];

  if (currentUserIndex >= users.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50">
        <Header />
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] px-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-heart-fill text-3xl text-white"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No More Profiles</h2>
            <p className="text-lg text-gray-600 mb-8">You've seen all available profiles in your area. Check back later for new matches!</p>
            <button 
              onClick={() => {
                setUsers(mockUsers);
                setCurrentUserIndex(0);
              }}
              className="bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-3 px-8 rounded-full hover:from-pink-600 hover:to-red-600 cursor-pointer whitespace-nowrap"
            >
              Start Over
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Discover</h1>
            <p className="text-gray-600">Swipe right to like, left to pass</p>
          </div>

          {currentUser && (
            <SwipeCard
              user={currentUser}
              onSwipe={handleSwipe}
            />
          )}

          <div className="mt-8 text-center text-sm text-gray-500">
            {currentUserIndex + 1} of {users.length} profiles
          </div>
        </div>
      </main>

      <MatchModal
        isOpen={showMatchModal}
        onClose={() => setShowMatchModal(false)}
        matchedUser={matchedUser}
        currentUser={currentUserData}
      />
    </div>
  );
}
