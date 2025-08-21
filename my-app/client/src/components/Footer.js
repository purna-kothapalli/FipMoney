import React from 'react';

const Footer = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: 'Digital Gold', id: 'digital-gold' },
      { label: 'Digital Silver', id: 'digital-silver' },
      { label: 'Gold Loans', id: 'loans' },
      { label: 'Round-Off Savings', id: 'round-off' }
    ],
    calculators: [
      { label: 'SIP Calculator', id: 'sip-calculator' },
      { label: 'Gold SIP Calculator', id: 'gold-sip-calculator' },
      { label: 'Gold Loan Calculator', id: 'gold-loan-calculator' },
      { label: 'Step-Up SIP Calculator', id: 'step-up-sip-calculator' }
    ],
    company: [
      { label: 'About Us', id: 'about-us' },
      { label: 'Contact Us', id: 'contact-us' },
      { label: 'Help Center', id: 'help-center' },
      { label: 'Careers', id: 'careers' }
    ],
    legal: [
      { label: 'Privacy Policy', id: 'privacy-policy' },
      { label: 'Terms & Conditions', id: 'terms' },
      { label: 'Security', id: 'security' },
      { label: 'Compliance', id: 'compliance' }
    ]
  };

  const socialLinks = [
    { icon: '📘', label: 'Facebook', url: '#' },
    { icon: '🐦', label: 'Twitter', url: '#' },
    { icon: '📷', label: 'Instagram', url: '#' },
    { icon: '💼', label: 'LinkedIn', url: '#' },
    { icon: '📺', label: 'YouTube', url: '#' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">₹</span>
              </div>
              <span className="text-xl font-bold">FipMoney</span>
            </div>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              India's fastest-growing digital gold investment platform. Start your wealth journey with as little as ₹1.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gold-500 transition-colors"
                  title={social.label}
                >
                  <span className="text-sm">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-gold-400">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Calculators */}
          <div>
            <h3 className="font-semibold mb-4 text-gold-400">Calculators</h3>
            <ul className="space-y-2">
              {footerLinks.calculators.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4 text-gold-400">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4 text-gold-400">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <span className="text-gold-400">📞</span>
                <div>
                  <div className="text-gray-400">Customer Support</div>
                  <div className="text-white">1800-123-4567</div>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-gold-400">✉️</span>
                <div>
                  <div className="text-gray-400">Email</div>
                  <div className="text-white">support@fipmoney.com</div>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-gold-400">📍</span>
                <div>
                  <div className="text-gray-400">Address</div>
                  <div className="text-white">Mumbai, Maharashtra, India</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* App Download Section */}
      <div className="border-t border-gray-800">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h4 className="font-semibold mb-2">Download FipMoney App</h4>
              <p className="text-gray-400 text-sm">Start investing in digital gold today</p>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="block">
                <div className="bg-gray-800 rounded-lg px-4 py-2 flex items-center space-x-3 hover:bg-gray-700 transition-colors">
                  <span className="text-2xl">📱</span>
                  <div>
                    <div className="text-xs text-gray-400">Download for</div>
                    <div className="font-semibold">Android</div>
                  </div>
                </div>
              </a>
              <a href="#" className="block">
                <div className="bg-gray-800 rounded-lg px-4 py-2 flex items-center space-x-3 hover:bg-gray-700 transition-colors">
                  <span className="text-2xl">🍎</span>
                  <div>
                    <div className="text-xs text-gray-400">Download for</div>
                    <div className="font-semibold">iOS</div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} FipMoney. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-green-500">🔒</span>
                <span className="text-gray-400">Secure & Encrypted</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gold-400">🏆</span>
                <span className="text-gray-400">SEBI Regulated</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-blue-400">🛡️</span>
                <span className="text-gray-400">100% Insured</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="bg-gray-800 border-t border-gray-700">
        <div className="container py-4">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-8 text-xs text-gray-500">
            <span>• Regulated by SEBI</span>
            <span>• Secured by 256-bit SSL</span>
            <span>• Insured Storage Vaults</span>
            <span>• 24/7 Customer Support</span>
            <span>• 99.9% Uptime</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;