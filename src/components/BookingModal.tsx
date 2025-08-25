import React, { useState } from 'react';
import { X, Calendar, Users, Clock, Star, CreditCard } from 'lucide-react';

interface BookingModalProps {
  experience: any;
  onClose: () => void;
  user: any;
}

const BookingModal: React.FC<BookingModalProps> = ({ experience, onClose, user }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [loading, setLoading] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate booking process
    setTimeout(() => {
      setLoading(false);
      setBookingComplete(true);
    }, 2000);
  };

  if (bookingComplete) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md text-center p-8">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold font-display text-coffee-800 mb-4">Booking Confirmed!</h2>
          <p className="text-coffee-600 mb-6">
            Your experience has been booked successfully. You'll receive a confirmation email shortly.
          </p>
          <div className="bg-coffee-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-coffee-800">
              <strong>Booking ID:</strong> NTV{Math.random().toString(36).substr(2, 8).toUpperCase()}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-full bg-coffee-600 text-white py-3 rounded-lg hover:bg-coffee-700 transition-colors font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const totalPrice = experience.price * guests;
  const serviceFee = Math.round(totalPrice * 0.05);
  const gst = Math.round(totalPrice * 0.18);
  const finalTotal = totalPrice + serviceFee + gst;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl my-4">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold font-display text-coffee-800">Book Your Experience</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* Experience Details */}
          <div>
            <img 
              src={experience.image}
              alt={experience.title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-bold font-display text-coffee-800 mb-2">{experience.title}</h3>
            <p className="text-coffee-600 mb-4">{experience.description}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-coffee-600">
                <Clock className="w-4 h-4 mr-2" />
                <span>Duration: {experience.duration}</span>
              </div>
              <div className="flex items-center text-sm text-coffee-600">
                <Users className="w-4 h-4 mr-2" />
                <span>Maximum {experience.maxGuests} guests</span>
              </div>
              <div className="flex items-center text-sm text-coffee-600">
                <Star className="w-4 h-4 mr-2 text-yellow-400 fill-current" />
                <span>{experience.rating} ({experience.reviews} reviews)</span>
              </div>
            </div>

            <div className="bg-coffee-50 p-4 rounded-lg">
              <h4 className="font-semibold text-coffee-700 mb-2">What's included:</h4>
              <ul className="text-sm text-coffee-600 space-y-1">
                {experience.highlights.map((highlight: string, idx: number) => (
                  <li key={idx} className="flex items-center">
                    <span className="w-2 h-2 bg-coffee-400 rounded-full mr-2"></span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Booking Form */}
          <div>
            <form onSubmit={handleBooking} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-coffee-700 mb-2">
                  Select Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-coffee-700 mb-2">
                  Number of Guests
                </label>
                <select
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                >
                  {[...Array(experience.maxGuests)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} guest{i > 0 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-coffee-700 mb-2">
                  Payment Method
                </label>
                <div className="space-y-2">
                  <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex items-center">
                      <span className="font-medium">UPI Payment</span>
                      <span className="text-xs text-gray-500 ml-2">(Recommended)</span>
                    </div>
                  </label>
                  <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex items-center">
                      <CreditCard className="w-4 h-4 mr-2" />
                      <span className="font-medium">Credit/Debit Card</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-coffee-800 mb-3">Price Breakdown</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>₹{experience.price} × {guests} guest{guests > 1 ? 's' : ''}</span>
                    <span>₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service fee</span>
                    <span>₹{serviceFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (18%)</span>
                    <span>₹{gst}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 font-semibold">
                    <div className="flex justify-between">
                      <span>Total</span>
                      <span>₹{finalTotal}</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !selectedDate}
                className="w-full bg-coffee-600 text-white py-3 rounded-lg hover:bg-coffee-700 transition-colors font-semibold disabled:opacity-50"
              >
                {loading ? 'Processing Payment...' : `Pay ₹${finalTotal}`}
              </button>
            </form>

            <p className="text-xs text-coffee-500 mt-4">
              By clicking "Pay", you agree to our Terms of Service and Privacy Policy. 
              You won't be charged until your booking is confirmed by the host.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;