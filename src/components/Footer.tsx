import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-coffee-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-coffee-400 to-coffee-600 rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-gradient-to-br from-coffee-400 to-coffee-600 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-coffee-800 rounded-full"></div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold font-display">Nativio</h3>
                <p className="text-xs text-cream-300">Stay, Eat, Explore — The Local Way</p>
              </div>
            </div>
            <p className="text-coffee-100 text-sm">
              Connecting travelers with authentic local experiences across incredible India. 
              Discover the real culture, traditions, and hospitality that make each destination unique.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-coffee-300 hover:text-white cursor-pointer" />
              <Instagram className="w-5 h-5 text-coffee-300 hover:text-white cursor-pointer" />
              <Twitter className="w-5 h-5 text-coffee-300 hover:text-white cursor-pointer" />
              <Linkedin className="w-5 h-5 text-coffee-300 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold font-display mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-coffee-200 hover:text-white text-sm">Browse Experiences</a></li>
              <li><a href="#" className="text-coffee-200 hover:text-white text-sm">Become a Host</a></li>
              <li><a href="#" className="text-coffee-200 hover:text-white text-sm">How It Works</a></li>
              <li><a href="#" className="text-coffee-200 hover:text-white text-sm">Safety Guidelines</a></li>
              <li><a href="#" className="text-coffee-200 hover:text-white text-sm">Travel Blog</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold font-display mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-coffee-200 hover:text-white text-sm">Help Center</a></li>
              <li><a href="#" className="text-coffee-200 hover:text-white text-sm">Contact Us</a></li>
              <li><a href="#" className="text-coffee-200 hover:text-white text-sm">Cancellation Policy</a></li>
              <li><a href="#" className="text-coffee-200 hover:text-white text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-coffee-200 hover:text-white text-sm">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold font-display mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-cream-300" />
                <span className="text-coffee-200 text-sm">hello@nativio.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-cream-300" />
                <span className="text-coffee-200 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-cream-300" />
                <span className="text-coffee-200 text-sm">Mumbai, Maharashtra, India</span>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="font-medium mb-2">Stay Updated</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-coffee-700 border border-coffee-600 rounded-l-lg text-white placeholder-coffee-300 text-sm"
                />
                <button className="px-4 py-2 bg-coffee-600 text-white rounded-r-lg hover:bg-coffee-700 transition-colors text-sm">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-coffee-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-coffee-300 text-sm">
              © 2024 Nativio. All rights reserved. Made with ❤️ in India.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span className="text-coffee-300 text-sm">🇮🇳 Proudly Indian</span>
              <div className="flex space-x-4">
                <img src="https://images.pexels.com/photos/164527/pexels-photo-164527.jpeg" alt="Payment" className="h-6 w-auto opacity-70" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;