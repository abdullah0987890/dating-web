
'use client';
import Header from '../../components/Header';
import Link from 'next/link';

const conversations = [
  {
    id: '1',
    name: 'Emma',
    photo: 'https://readdy.ai/api/search-image?query=Beautiful%20young%20woman%20with%20genuine%20smile%2C%20outdoor%20natural%20lighting%2C%20casual%20modern%20clothing%2C%20vibrant%20colors%2C%20professional%20portrait%20photography%20with%20soft%20background&width=400&height=600&seq=conv1&orientation=portrait',
    lastMessage: 'Hey! How was your weekend?',
    time: '2h ago',
    isOnline: true,
    unreadCount: 2
  },
  {
    id: '2',
    name: 'Sofia',
    photo: 'https://readdy.ai/api/search-image?query=Artistic%20young%20woman%20with%20creative%20style%2C%20colorful%20artistic%20background%2C%20bohemian%20clothing%2C%20natural%20beauty%2C%20vibrant%20personality&width=400&height=600&seq=conv2&orientation=portrait',
    lastMessage: 'I love your taste in music!',
    time: '5h ago',
    isOnline: false,
    unreadCount: 0
  },
  {
    id: '3',
    name: 'Maya',
    photo: 'https://readdy.ai/api/search-image?query=Beautiful%20young%20woman%20traveler%20with%20backpack%2C%20exotic%20destination%20background%2C%20sunset%20lighting%2C%20adventurous%20spirit%2C%20travel%20photography&width=400&height=600&seq=conv3&orientation=portrait',
    lastMessage: 'That hiking trail looks amazing!',
    time: '1d ago',
    isOnline: true,
    unreadCount: 1
  },
  {
    id: '4',
    name: 'Alex',
    photo: 'https://readdy.ai/api/search-image?query=Handsome%20young%20man%20with%20warm%20smile%2C%20modern%20casual%20clothing%2C%20coffee%20shop%20setting%2C%20natural%20lighting%2C%20professional%20portrait%20photography&width=400&height=600&seq=conv4&orientation=portrait',
    lastMessage: 'Coffee tomorrow?',
    time: '2d ago',
    isOnline: false,
    unreadCount: 0
  }
];

export default function Messages() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Messages</h1>
            <p className="text-gray-600">Chat with your matches</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {conversations.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-message-2-line text-3xl text-gray-400"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Messages Yet</h3>
                <p className="text-gray-600 mb-6">Start matching to begin conversations</p>
                <Link href="/discover">
                  <button className="bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-3 px-6 rounded-full hover:from-pink-600 hover:to-red-600 cursor-pointer whitespace-nowrap">
                    Start Matching
                  </button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {conversations.map((conversation) => (
                  <Link href={`/messages/${conversation.id}`} key={conversation.id}>
                    <div className="p-6 hover:bg-gray-50 cursor-pointer transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <img
                            src={conversation.photo}
                            alt={conversation.name}
                            className="w-16 h-16 rounded-full object-cover object-top"
                          />
                          {conversation.isOnline && (
                            <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-gray-900 truncate">
                              {conversation.name}
                            </h3>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-500">{conversation.time}</span>
                              {conversation.unreadCount > 0 && (
                                <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                                  {conversation.unreadCount}
                                </div>
                              )}
                            </div>
                          </div>
                          <p className={`text-sm truncate mt-1 ${
                            conversation.unreadCount > 0 ? 'text-gray-900 font-medium' : 'text-gray-600'
                          }`}>
                            {conversation.lastMessage}
                          </p>
                        </div>

                        <i className="ri-arrow-right-s-line text-gray-400 text-xl"></i>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
