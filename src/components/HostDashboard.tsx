import React, { useState } from 'react';
import { ArrowLeft, Plus, Calendar, Users, TrendingUp, Star, Edit, Eye } from 'lucide-react';

interface HostDashboardProps {
  user: any;
  onBackToHome: () => void;
}

const HostDashboard: React.FC<HostDashboardProps> = ({ user, onBackToHome }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = {
    totalBookings: 42,
    totalEarnings: 156800,
    avgRating: 4.8,
    responseRate: 98
  };

  const experiences = [
    {
      id: 1,
      title: "Kerala Backwater Cooking Class",
      status: "active",
      bookings: 12,
      rating: 4.9,
      earnings: 30000,
      image: "https://images.pexels.com/photos/1359330/pexels-photo-1359330.jpeg"
    },
    {
      id: 2,
      title: "Spice Plantation Tour",
      status: "active",
      bookings: 8,
      rating: 4.7,
      earnings: 24000,
      image: "https://images.pexels.com/photos/2556164/pexels-photo-2556164.jpeg"
    }
  ];

  const recentBookings = [
    { id: 1, guest: "Rahul Sharma", experience: "Kerala Cooking Class", date: "2024-01-15", status: "confirmed" },
    { id: 2, guest: "Priya Patel", experience: "Spice Tour", date: "2024-01-18", status: "pending" },
    { id: 3, guest: "John Smith", experience: "Kerala Cooking Class", date: "2024-01-20", status: "confirmed" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBackToHome}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold font-display text-coffee-800">Host Dashboard</h1>
                <p className="text-coffee-600">Welcome back, {user.name}!</p>
              </div>
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 bg-coffee-600 text-white rounded-lg hover:bg-coffee-700 transition-colors">
              <Plus className="w-4 h-4" />
              <span>Create Experience</span>
            </button>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {[
                { id: 'overview', name: 'Overview' },
                { id: 'experiences', name: 'My Experiences' },
                { id: 'bookings', name: 'Bookings' },
                { id: 'earnings', name: 'Earnings' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-coffee-500 text-coffee-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 text-coffee-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-coffee-600">Total Bookings</p>
                    <p className="text-2xl font-semibold text-coffee-900">{stats.totalBookings}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-coffee-600">Total Earnings</p>
                    <p className="text-2xl font-semibold text-coffee-900">₹{stats.totalEarnings.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center">
                  <Star className="w-8 h-8 text-yellow-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-coffee-600">Average Rating</p>
                    <p className="text-2xl font-semibold text-coffee-900">{stats.avgRating}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center">
                  <Users className="w-8 h-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-coffee-600">Response Rate</p>
                    <p className="text-2xl font-semibold text-coffee-900">{stats.responseRate}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold font-display text-coffee-900">Recent Bookings</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-coffee-900">{booking.guest}</p>
                        <p className="text-sm text-coffee-600">{booking.experience}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-coffee-600">{booking.date}</p>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          booking.status === 'confirmed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'experiences' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {experiences.map((experience) => (
                <div key={experience.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <img 
                    src={experience.image}
                    alt={experience.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold font-display text-coffee-900">{experience.title}</h3>
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                        {experience.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-coffee-600">Bookings</p>
                        <p className="font-semibold">{experience.bookings}</p>
                      </div>
                      <div>
                        <p className="text-sm text-coffee-600">Rating</p>
                        <p className="font-semibold">{experience.rating}</p>
                      </div>
                      <div>
                        <p className="text-sm text-coffee-600">Earnings</p>
                        <p className="font-semibold">₹{experience.earnings.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="flex-1 flex items-center justify-center space-x-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        <Eye className="w-4 h-4" />
                        <span>View</span>
                      </button>
                      <button className="flex-1 flex items-center justify-center space-x-1 px-4 py-2 bg-coffee-600 text-white rounded-lg hover:bg-coffee-700">
                        <Edit className="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'bookings' || activeTab === 'earnings') && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-coffee-600 text-center">
              {activeTab === 'bookings' ? 'Bookings management coming soon!' : 'Detailed earnings analytics coming soon!'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HostDashboard;