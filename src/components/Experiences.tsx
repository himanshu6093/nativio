import React from 'react';
import { Star, MapPin, Users, Clock, Calendar } from 'lucide-react';

interface ExperiencesProps {
  onBookExperience: (experience: any) => void;
}

const Experiences: React.FC<ExperiencesProps> = ({ onBookExperience }) => {
  const experiences = [
    {
      id: 1,
      title: "Kerala Backwater Cooking Class",
      host: "Priya Nair",
      location: "Alleppey, Kerala",
      rating: 4.9,
      reviews: 127,
      price: 2500,
      duration: "4 hours",
      maxGuests: 6,
      image: "https://images.pexels.com/photos/1359330/pexels-photo-1359330.jpeg",
      description: "Learn to cook traditional Kerala cuisine with coconut, spices, and fresh seafood while floating on the serene backwaters.",
      highlights: ["Traditional recipes", "Fresh ingredients", "Backwater views", "Cultural stories"]
    },
    {
      id: 2,
      title: "Rajasthani Desert Safari & Culture",
      host: "Vikram Singh",
      location: "Jaisalmer, Rajasthan",
      rating: 4.8,
      reviews: 89,
      price: 4500,
      duration: "6 hours",
      maxGuests: 8,
      image: "https://images.pexels.com/photos/3889927/pexels-photo-3889927.jpeg",
      description: "Experience the magic of the Thar Desert with camel safari, folk music, and traditional Rajasthani dinner under the stars.",
      highlights: ["Camel safari", "Folk performances", "Desert camping", "Traditional dinner"]
    },
    {
      id: 3,
      title: "Mumbai Street Food Walking Tour",
      host: "Arjun Patil",
      location: "Colaba, Mumbai",
      rating: 4.9,
      reviews: 234,
      price: 1800,
      duration: "3 hours",
      maxGuests: 10,
      image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg",
      description: "Discover Mumbai's incredible street food scene with a local guide who knows the best hidden gems and authentic flavors.",
      highlights: ["Local street food", "Hidden gems", "Food history", "Cultural insights"]
    },
    {
      id: 4,
      title: "Himalayan Village Homestay",
      host: "Lakpa Sherpa",
      location: "Manali, Himachal Pradesh",
      rating: 4.7,
      reviews: 76,
      price: 3200,
      duration: "2 days",
      maxGuests: 4,
      image: "https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg",
      description: "Stay with a local family in the Himalayas, learn about mountain culture, and enjoy breathtaking valley views.",
      highlights: ["Mountain views", "Local family", "Traditional lifestyle", "Trekking included"]
    },
    {
      id: 5,
      title: "Goan Feni Distillery & Beach Culture",
      host: "Maria D'Souza",
      location: "Panaji, Goa",
      rating: 4.6,
      reviews: 92,
      price: 2200,
      duration: "5 hours",
      maxGuests: 12,
      image: "https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg",
      description: "Learn about Goa's unique feni spirit, explore local markets, and enjoy a sunset beach feast with traditional music.",
      highlights: ["Feni tasting", "Local markets", "Beach culture", "Traditional music"]
    },
    {
      id: 6,
      title: "Mysore Palace Art & Silk Workshop",
      host: "Anita Krishnan",
      location: "Mysore, Karnataka",
      rating: 4.8,
      reviews: 68,
      price: 3800,
      duration: "4 hours",
      maxGuests: 8,
      image: "https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg",
      description: "Discover the art of Mysore silk weaving, visit traditional workshops, and create your own silk artwork.",
      highlights: ["Silk weaving", "Traditional crafts", "Palace visit", "Hands-on workshop"]
    }
  ];

  return (
    <section id="experiences" className="py-20 bg-gradient-to-br from-cream-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-display text-coffee-800 mb-4">
            Featured Experiences
          </h2>
          <p className="text-xl text-coffee-600 max-w-3xl mx-auto">
            Discover authentic Indian experiences curated by passionate local hosts who want to share their culture with you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((experience) => (
            <div 
              key={experience.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group hover:scale-105"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-lg shadow-md">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold">{experience.rating}</span>
                    <span className="text-xs text-gray-500">({experience.reviews})</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold font-display text-coffee-800 mb-2 group-hover:text-coffee-600 transition-colors">
                  {experience.title}
                </h3>
                <div className="flex items-center text-coffee-600 mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{experience.location}</span>
                </div>
                <p className="text-coffee-600 text-sm mb-4 line-clamp-2">
                  {experience.description}
                </p>

                <div className="flex items-center justify-between text-sm text-coffee-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{experience.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    <span>Up to {experience.maxGuests}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {experience.highlights.slice(0, 2).map((highlight, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-1 bg-coffee-100 text-coffee-700 text-xs rounded-full"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-coffee-800">₹{experience.price}</span>
                    <span className="text-coffee-500 text-sm">/person</span>
                  </div>
                  <button
                    onClick={() => onBookExperience(experience)}
                    className="px-6 py-2 bg-coffee-600 text-white rounded-lg hover:bg-coffee-700 transition-colors font-medium"
                  >
                    Book Now
                  </button>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-coffee-400 to-coffee-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {experience.host.charAt(0)}
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-coffee-800">Hosted by {experience.host}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-coffee-600 text-coffee-600 rounded-lg hover:bg-coffee-600 hover:text-white transition-colors font-semibold">
            View All Experiences
          </button>
        </div>
      </div>
    </section>
  );
};

export default Experiences;