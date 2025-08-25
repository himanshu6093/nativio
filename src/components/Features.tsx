import React from 'react';
import { Shield, Users, Search, Heart, CreditCard } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "User-Friendly Platform",
      description: "Our digital platform seamlessly connects travelers with local hosts, focusing on ease of use and accessibility for authentic Indian experiences."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Host Empowerment",
      description: "Hosts can easily create, list, and manage their unique experiences with intuitive tools and support, showcasing India's rich cultural heritage."
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "Intuitive Discovery",
      description: "Travelers benefit from an intuitive browsing and discovery interface, making it simple to find their perfect adventure across incredible India."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure Bookings",
      description: "Secure and seamless booking functionality enhances confidence and ensures smooth transactions for all parties with trusted payment methods."
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Authentic Experiences",
      description: "Our platform directly addresses the growing demand for authentic cultural and local experiences, fostering genuine connections with India's traditions."
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-display text-coffee-800 mb-4">
            Key Features of Nativio
          </h2>
          <p className="text-xl text-coffee-600 max-w-3xl mx-auto">
            Discover what makes our platform the perfect bridge between travelers seeking authentic experiences 
            and local hosts sharing India's incredible culture.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-cream-50 to-white p-8 rounded-2xl border-l-4 border-coffee-400 hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <div className="text-coffee-600 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold font-display text-coffee-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-coffee-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-coffee-700 to-coffee-800 rounded-3xl p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold font-display mb-4">Trusted by Travelers Across India</h3>
            <p className="text-coffee-100 text-lg">Join thousands of satisfied customers who've discovered authentic India</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-cream-300 mb-2">10K+</div>
              <div className="text-coffee-100">Happy Travelers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cream-300 mb-2">500+</div>
              <div className="text-coffee-100">Local Hosts</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cream-300 mb-2">28</div>
              <div className="text-coffee-100">States Covered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cream-300 mb-2">4.9</div>
              <div className="text-coffee-100">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;