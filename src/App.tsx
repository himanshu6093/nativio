import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Experiences from './components/Experiences';
import AuthModal from './components/AuthModal';
import BookingModal from './components/BookingModal';
import HostDashboard from './components/HostDashboard';
import Footer from './components/Footer';

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [currentView, setCurrentView] = useState('home');
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login');

  const handleBookExperience = (experience: any) => {
    if (!user) {
      setAuthMode('login');
      setShowAuthModal(true);
      return;
    }
    setSelectedExperience(experience);
    setShowBookingModal(true);
  };

  const handleHostSignup = () => {
    setAuthMode('host');
    setShowAuthModal(true);
  };

  const handleLogin = (userData: any) => {
    setUser(userData);
    setShowAuthModal(false);
    if (userData.type === 'host') {
      setCurrentView('dashboard');
    }
  };

  if (currentView === 'dashboard' && user?.type === 'host') {
    return <HostDashboard user={user} onBackToHome={() => setCurrentView('home')} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header 
        user={user}
        onLogin={() => {
          setAuthMode('login');
          setShowAuthModal(true);
        }}
        onHostSignup={handleHostSignup}
        onDashboard={() => setCurrentView('dashboard')}
        onLogout={() => {
          setUser(null);
          setCurrentView('home');
        }}
      />
      <Hero />
      <Features />
      <Experiences onBookExperience={handleBookExperience} />
      <Footer />

      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      )}

      {showBookingModal && selectedExperience && (
        <BookingModal
          experience={selectedExperience}
          onClose={() => setShowBookingModal(false)}
          user={user}
        />
      )}
    </div>
  );
}

export default App;