import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import FloatingChat from '../../components/ui/FloatingChat';
import AdminQuickActions from '../../components/ui/AdminQuickActions';
import HeroSection from './components/HeroSection';
import FeaturedServices from './components/FeaturedServices';
import TrustSignals from './components/TrustSignals';
import LoyaltyPreview from './components/LoyaltyPreview';
import ContactSection from './components/ContactSection';

const HomePage = () => {
  const navigate = useNavigate();
  const [userRole] = useState('customer'); // Mock user role
  const [isAuthenticated] = useState(false); // Mock authentication state
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBookNow = () => {
    navigate('/service-browser');
  };

  const handleServiceSelect = (service) => {
    if (service) {
      // Navigate to service browser with specific service
      navigate('/service-browser', { state: { selectedService: service } });
    } else {
      // Navigate to service browser to view all services
      navigate('/service-browser');
    }
  };

  const handleJoinLoyaltyProgram = () => {
    // In a real app, this would navigate to registration or loyalty signup
    console.log('Join loyalty program clicked');
    navigate('/service-browser');
  };

  const handleStartChat = () => {
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header 
        userRole={userRole}
        isAuthenticated={isAuthenticated}
        currentRoute="/home-page"
      />
      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <HeroSection onBookNow={handleBookNow} />

        {/* Featured Services */}
        <FeaturedServices onServiceSelect={handleServiceSelect} />

        {/* Trust Signals & Testimonials */}
        <TrustSignals />

        {/* Loyalty Program Preview */}
        <LoyaltyPreview onJoinProgram={handleJoinLoyaltyProgram} />

        {/* Contact Section */}
        <ContactSection onStartChat={handleStartChat} />
      </main>
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-primary-foreground font-bold">S</span>
                </div>
                <span className="text-xl font-semibold">SalonCare Pro</span>
              </div>
              <p className="text-primary-foreground/80 mb-4 max-w-md">
                Transform your look with our premium salon and skincare services. 
                Professional care, personalized attention, and exceptional results.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary-foreground/30 transition-colors">
                  <span className="text-primary-foreground text-sm">f</span>
                </div>
                <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary-foreground/30 transition-colors">
                  <span className="text-primary-foreground text-sm">@</span>
                </div>
                <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary-foreground/30 transition-colors">
                  <span className="text-primary-foreground text-sm">in</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><a href="/service-browser" className="hover:text-primary-foreground transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Careers</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-primary-foreground/80 text-sm">
                <p>123 Beauty Boulevard</p>
                <p>Downtown District, NY 10001</p>
                <p>(555) 123-SALON</p>
                <p>hello@saloncarepro.com</p>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60 text-sm">
            <p>&copy; {new Date()?.getFullYear()} SalonCare Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
      {/* Floating Components */}
      <FloatingChat isOpen={isChatOpen} />
      <AdminQuickActions userRole={userRole} isVisible={userRole === 'admin'} />
    </div>
  );
};

export default HomePage;