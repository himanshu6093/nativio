import React from 'react';
import { Search, MapPin, Calendar, Star } from 'lucide-react';

const Hero: React.FC = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [dates, setDates] = React.useState('');

  const handleSearch = () => {
    // Scroll to experiences section
    const experiencesSection = document.getElementById('experiences');
    if (experiencesSection) {
      experiencesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-cream-50 to-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border-4 border-coffee-300 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border-4 border-coffee-400 rounded-full"></div>
        <div className="absolute bottom-20 left-1/3 w-20 h-20 border-4 border-coffee-300 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold font-display text-coffee-800 mb-6">
            Discover
            <span className="text-coffee-600 block">Incredible India</span>
          </h2>
          <p className="text-xl text-coffee-700 mb-8 max-w-3xl mx-auto">
            Connect with local hosts for authentic experiences across India. From cooking traditional recipes 
            in Kerala to exploring hidden gems in Rajasthan, create memories that last a lifetime.
          </p>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center space-x-6 mb-12">
            <div className="flex items-center space-x-1">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="text-coffee-600 font-medium">4.9/5 Rating</span>
            </div>
            <div className="text-coffee-600 font-medium">10,000+ Happy Travelers</div>
            <div className="text-coffee-600 font-medium">500+ Local Hosts</div>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="What do you want to experience?"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <select
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  <option value="">Select destination</option>
                  <option value="kerala">Kerala</option>
                  <option value="rajasthan">Rajasthan</option>
                  <option value="goa">Goa</option>
                  <option value="himachal">Himachal Pradesh</option>
                  <option value="karnataka">Karnataka</option>
                  <option value="maharashtra">Maharashtra</option>
                  <option value="uttarakhand">Uttarakhand</option>
                  <option value="tamil-nadu">Tamil Nadu</option>
                </select>
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500"
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-coffee-600 text-white px-8 py-3 rounded-lg hover:bg-coffee-700 transition-colors font-semibold"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Popular Categories */}
        <div className="text-center">
          <h3 className="text-2xl font-bold font-display text-coffee-800 mb-8">Popular Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="text-4xl mb-2">🍛</div>
              <h4 className="font-semibold text-coffee-700 group-hover:text-coffee-500 transition-colors">
                Food Tours
              </h4>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="text-4xl mb-2">🏛️</div>
              <h4 className="font-semibold text-coffee-700 group-hover:text-coffee-500 transition-colors">
                Cultural Tours
              </h4>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="text-4xl mb-2">🏔️</div>
              <h4 className="font-semibold text-coffee-700 group-hover:text-coffee-500 transition-colors">
                Adventure
              </h4>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="text-4xl mb-2">🎨</div>
              <h4 className="font-semibold text-coffee-700 group-hover:text-coffee-500 transition-colors">
                Art & Craft
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;