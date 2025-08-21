import React, { useState } from 'react';

const Header = ({ onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCalculatorsOpen, setIsCalculatorsOpen] = useState(false);

  const navItems = [
    { id: 'digital-gold', label: 'Digital Gold' },
    { id: 'digital-silver', label: 'Digital Silver' },
    { id: 'loans', label: 'Loans' },
    { id: 'round-off', label: 'Round Off' }
  ];

  const calculators = [
    { id: 'sip-calculator', label: 'SIP Calculator' },
    { id: 'gold-sip-calculator', label: 'Gold SIP Calculator' },
    { id: 'gold-loan-calculator', label: 'Gold Loan Calculator' },
    { id: 'step-up-sip-calculator', label: 'Step Up SIP Calculator' }
  ];

  const handleNavClick = (pageId) => {
    onNavigate(pageId);
    setIsMenuOpen(false);
    setIsCalculatorsOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky" style={{ top: 0, zIndex: 1000 }}>
      <div className="container">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer hover-scale"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center mr-3">
              <span className="text-white font-bold text-lg">₹</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">FipMoney</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all hover-gold ${
                  currentPage === item.id
                    ? 'bg-gold-100 text-gold-700'
                    : 'text-gray-600 hover:text-gold-500'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Calculators Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsCalculatorsOpen(!isCalculatorsOpen)}
                className="px-4 py-2 rounded-lg font-medium text-gray-600 hover:text-gold-500 transition-all flex items-center"
              >
                Calculators
                <span className={`ml-1 transition-transform ${isCalculatorsOpen ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              
              {isCalculatorsOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border py-2 z-50">
                  {calculators.map((calc) => (
                    <button
                      key={calc.id}
                      onClick={() => handleNavClick(calc.id)}
                      className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gold-50 hover:text-gold-600 transition-colors"
                    >
                      {calc.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('help-center')}
              className="px-4 py-2 rounded-lg font-medium text-gray-600 hover:text-gold-500 transition-all"
            >
              Help
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="btn btn-primary">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div className={`h-0.5 bg-gray-600 transition-all ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
              <div className={`h-0.5 bg-gray-600 transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`h-0.5 bg-gray-600 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 animate-fade-in">
            <div className="space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-2 rounded-lg font-medium transition-all ${
                    currentPage === item.id
                      ? 'bg-gold-100 text-gold-700'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="px-4 py-2">
                <div className="text-sm font-medium text-gray-500 mb-2">Calculators</div>
                <div className="space-y-2 pl-4">
                  {calculators.map((calc) => (
                    <button
                      key={calc.id}
                      onClick={() => handleNavClick(calc.id)}
                      className="block w-full text-left py-1 text-gray-600 hover:text-gold-500 text-sm"
                    >
                      {calc.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleNavClick('help-center')}
                className="block w-full text-left px-4 py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-50"
              >
                Help Center
              </button>

              <div className="px-4">
                <button className="btn btn-primary w-full">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Close dropdown when clicking outside */}
      {isCalculatorsOpen && (
        <div 
          className="fixed inset-0 z-10" 
          onClick={() => setIsCalculatorsOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;