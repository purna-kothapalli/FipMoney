import React, { useState, useEffect } from 'react';

const HeroSection = ({ onNavigate }) => {
  const [currentText, setCurrentText] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const heroTexts = [
    "Start Your Gold Investment Journey Today",
    "Build Wealth with Digital Gold SIP",
    "Secure Your Future with Smart Savings"
  ];

  useEffect(() => {
    setIsVisible(true);
    
    const textInterval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % heroTexts.length);
    }, 3000);

    return () => clearInterval(textInterval);
  }, []);

  return (
    <section className="hero">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`text-left lg:text-left ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="mb-4">
              <span className="bg-gold-light text-gold px-4 py-2 rounded-full text-sm font-medium">
                Leading India's Digital Gold Platform
              </span>
            </div>
            
            <h1 className="hero-title mb-6">
              India's Fastest Growing{' '}
              <span className="block">Digital Gold SIP Platform</span>
            </h1>
            
            <p className="hero-subtitle mb-8">
              Invest in digital gold and silver with India's most trusted platform. 
              Start your SIP journey with as little as ₹10 and build long-term wealth.
            </p>

            {/* Dynamic Text */}
            <div className="mb-8">
              <p className="text-xl font-semibold text-gold animate-fade-in">
                {heroTexts[currentText]}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={() => onNavigate('digital-gold')}
                className="btn btn-primary btn-lg hover-lift"
              >
                Start Investing Now
                <span className="ml-2">→</span>
              </button>
              <button
                onClick={() => onNavigate('gold-sip-calculator')}
                className="btn btn-secondary btn-lg hover-lift"
              >
                Calculate Returns
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                100% Secure
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                SEBI Regulated
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                24kt Pure Gold
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className={`relative ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="relative">
              {/* Main Hero Image Placeholder */}
              <div className="bg-gradient-gold rounded-2xl p-8 text-center shadow-2xl hover-lift">
                <div className="bg-white rounded-xl p-6 mb-6">
                  <div className="text-6xl mb-4 animate-bounce">🏦</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Digital Gold Vault</h3>
                  <p className="text-gray-600">Your secure gold investment portfolio</p>
                </div>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-gold">₹1.2L+</div>
                    <div className="text-sm text-gray-600">Avg. Returns</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-gold">15%</div>
                    <div className="text-sm text-gray-600">Annual Growth</div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 bg-white rounded-full p-3 shadow-lg animate-float">
                <span className="text-2xl">💰</span>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-3 shadow-lg animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-2xl">📈</span>
              </div>
              <div className="absolute top-1/2 -left-8 bg-white rounded-full p-2 shadow-lg animate-float" style={{ animationDelay: '2s' }}>
                <span className="text-lg">✨</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-grid mt-20">
          <div className="stat-item animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="stat-number">5L+</div>
            <div className="stat-label">Happy Investors</div>
          </div>
          <div className="stat-item animate-fade-in" style={{ animationDelay: '0.7s' }}>
            <div className="stat-number">₹500Cr+</div>
            <div className="stat-label">Gold Invested</div>
          </div>
          <div className="stat-item animate-fade-in" style={{ animationDelay: '0.9s' }}>
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Purity Guaranteed</div>
          </div>
          <div className="stat-item animate-fade-in" style={{ animationDelay: '1.1s' }}>
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;