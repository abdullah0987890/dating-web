
'use client';
import { useState } from 'react';
import Header from '../../components/Header';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Jordan Smith',
    age: 27,
    bio: 'Adventure seeker and coffee enthusiast. Love trying new restaurants and exploring the city. Looking for someone to share amazing experiences with!',
    location: 'New York, NY',
    occupation: 'Software Developer',
    education: 'NYU',
    interests: ['Travel', 'Coffee', 'Hiking', 'Photography', 'Cooking', 'Music'],
    photos: [
      'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20confident%20person%20smiling%2C%20modern%20casual%20attire%2C%20clean%20studio%20background%2C%20natural%20lighting%2C%20attractive%20and%20friendly%20appearance&width=400&height=600&seq=profile1&orientation=portrait',
      'https://readdy.ai/api/search-image?query=Same%20person%20enjoying%20outdoor%20activities%2C%20hiking%20or%20travel%20setting%2C%20natural%20environment%2C%20active%20lifestyle%2C%20casual%20outdoor%20clothing&width=400&height=600&seq=profile2&orientation=portrait',
      'https://readdy.ai/api/search-image?query=Same%20person%20in%20social%20setting%2C%20restaurant%20or%20coffee%20shop%2C%20casual%20friendly%20atmosphere%2C%20modern%20urban%20environment&width=400&height=600&seq=profile3&orientation=portrait'
    ]
  });

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-2 px-6 rounded-full hover:from-pink-600 hover:to-red-600 cursor-pointer whitespace-nowrap"
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6">
                  <div className="text-center mb-6">
                    <img
                      src={profile.photos[0]}
                      alt={profile.name}
                      className="w-32 h-32 rounded-full mx-auto object-cover object-top mb-4"
                    />
                    {isEditing ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={profile.name}
                          onChange={(e) => setProfile({...profile, name: e.target.value})}
                          className="w-full text-center text-xl font-bold border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="number"
                          value={profile.age}
                          onChange={(e) => setProfile({...profile, age: parseInt(e.target.value)})}
                          className="w-full text-center text-gray-600 border border-gray-300 rounded-lg px-3 py-2"
                        />
                      </div>
                    ) : (
                      <>
                        <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
                        <p className="text-gray-600">{profile.age} years old</p>
                      </>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <i className="ri-map-pin-line mr-2"></i>Location
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.location}
                          onChange={(e) => setProfile({...profile, location: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        />
                      ) : (
                        <p className="text-gray-600 text-sm">{profile.location}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <i className="ri-briefcase-line mr-2"></i>Occupation
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.occupation}
                          onChange={(e) => setProfile({...profile, occupation: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        />
                      ) : (
                        <p className="text-gray-600 text-sm">{profile.occupation}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <i className="ri-graduation-cap-line mr-2"></i>Education
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.education}
                          onChange={(e) => setProfile({...profile, education: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        />
                      ) : (
                        <p className="text-gray-600 text-sm">{profile.education}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">About Me</h3>
                {isEditing ? (
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                    rows={4}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 resize-none"
                    placeholder="Tell people about yourself..."
                    maxLength={500}
                  />
                ) : (
                  <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest, index) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-pink-100 to-red-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Photos</h3>
                <div className="grid grid-cols-3 gap-4">
                  {profile.photos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={photo}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-32 object-cover object-top rounded-lg"
                      />
                      {isEditing && (
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                          <button className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center cursor-pointer">
                            <i className="ri-delete-bin-line text-white text-sm"></i>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                  {isEditing && profile.photos.length < 6 && (
                    <div className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-pink-500">
                      <i className="ri-add-line text-2xl text-gray-400"></i>
                    </div>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="flex justify-end">
                  <button
                    onClick={handleSave}
                    className="bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-3 px-8 rounded-full hover:from-pink-600 hover:to-red-600 cursor-pointer whitespace-nowrap"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
