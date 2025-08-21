import React, { useState } from 'react';

const HelpCenter = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Topics', icon: '📚' },
    { id: 'getting-started', name: 'Getting Started', icon: '🚀' },
    { id: 'investment', name: 'Investment', icon: '💰' },
    { id: 'account', name: 'Account', icon: '👤' },
    { id: 'security', name: 'Security', icon: '🔒' },
    { id: 'payments', name: 'Payments', icon: '💳' },
    { id: 'technical', name: 'Technical', icon: '🛠️' }
  ];

  const faqs = [
    {
      category: 'getting-started',
      question: 'How do I create an account on FipMoney?',
      answer: 'You can create an account by downloading our app or visiting our website. Enter your mobile number, verify with OTP, and complete the KYC process to start investing.'
    },
    {
      category: 'investment',
      question: 'What is the minimum amount to invest in gold?',
      answer: 'You can start investing with just ₹1. There are no minimum limits, making it accessible for everyone to begin their gold investment journey.'
    },
    {
      category: 'investment',
      question: 'How is the gold price determined?',
      answer: 'Gold prices are updated in real-time based on international market rates and local factors. We provide transparent pricing with live rate updates.'
    },
    {
      category: 'investment',
      question: 'Can I sell my gold anytime?',
      answer: 'Yes, you can sell your gold anytime during market hours. The money will be transferred to your bank account within 24 hours.'
    },
    {
      category: 'security',
      question: 'Is my gold safe and secure?',
      answer: 'Yes, your gold is stored in SEBI-regulated vaults with complete insurance coverage. We use bank-level security for all transactions.'
    },
    {
      category: 'account',
      question: 'How do I complete KYC verification?',
      answer: 'Upload your Aadhaar card, PAN card, and a recent photograph. Our team will verify your documents within 24 hours.'
    },
    {
      category: 'payments',
      question: 'What payment methods are accepted?',
      answer: 'We accept UPI, net banking, debit cards, and credit cards. All payments are processed securely through encrypted channels.'
    },
    {
      category: 'technical',
      question: 'Why am I not receiving OTP?',
      answer: 'Check your network connection and ensure you have good signal strength. If the problem persists, contact our support team.'
    }
  ];

  const quickLinks = [
    { title: 'Download App', icon: '📱', description: 'Get our mobile app for iOS and Android' },
    { title: 'Gold Rates', icon: '💰', description: 'Check current gold and silver prices' },
    { title: 'SIP Calculator', icon: '📊', description: 'Calculate your investment returns' },
    { title: 'Contact Support', icon: '📞', description: 'Get help from our support team' }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container py-4">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="btn btn-secondary mr-4"
            >
              ← Back to Home
            </button>
            <h1 className="text-3xl font-bold text-gray-800">Help Center</h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-gold text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">How can we help you?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Find answers to your questions about digital gold investment, account management, 
            and platform features.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-4 pl-12 rounded-lg text-gray-800 text-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <div className="absolute left-4 top-4 text-gray-400">
                🔍
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Popular Topics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickLinks.map((link, index) => (
              <div key={index} className="card text-center hover-lift cursor-pointer">
                <div className="text-4xl mb-4">{link.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{link.title}</h3>
                <p className="text-gray-600">{link.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Browse by Category</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-gold text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {/* FAQs */}
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => (
                <div key={index} className="card">
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
            
            {filteredFaqs.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🤔</div>
                <h3 className="text-xl font-semibold mb-2">No results found</h3>
                <p className="text-gray-600">Try adjusting your search terms or browse different categories.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Still need help?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Can't find what you're looking for? Our support team is here to help you.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card text-center">
                <div className="text-4xl mb-4">💬</div>
                <h3 className="text-xl font-semibold mb-2">Live Chat</h3>
                <p className="text-gray-600 mb-4">Chat with our support team in real-time</p>
                <button className="btn btn-primary">Start Chat</button>
              </div>
              
              <div className="card text-center">
                <div className="text-4xl mb-4">📞</div>
                <h3 className="text-xl font-semibold mb-2">Phone Support</h3>
                <p className="text-gray-600 mb-4">Call us at 1800-123-4567</p>
                <button className="btn btn-secondary">Call Now</button>
              </div>
              
              <div className="card text-center">
                <div className="text-4xl mb-4">✉️</div>
                <h3 className="text-xl font-semibold mb-2">Email Support</h3>
                <p className="text-gray-600 mb-4">Send us an email at support@fipmoney.com</p>
                <button className="btn btn-secondary">Send Email</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HelpCenter;