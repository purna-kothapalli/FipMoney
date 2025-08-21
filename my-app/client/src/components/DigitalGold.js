import React, { useState, useEffect } from 'react';

const DigitalGold = ({ onBack }) => {
  const [goldPrice, setGoldPrice] = useState(6450);
  const [investment, setInvestment] = useState(1000);
  const [goldGrams, setGoldGrams] = useState(0);

  useEffect(() => {
    setGoldGrams(Math.round((investment / goldPrice) * 1000) / 1000);
  }, [investment, goldPrice]);

  const features = [
    {
      icon: '🏆',
      title: '24kt Pure Gold',
      description: 'Invest in 99.9% pure gold with guaranteed quality certificates'
    },
    {
      icon: '🔒',
      title: 'Secure Storage',
      description: 'Your gold is stored in SEBI-regulated secure vaults with full insurance'
    },
    {
      icon: '💰',
      title: 'Start from ₹1',
      description: 'Begin your gold investment journey with just ₹1 - no minimum limits'
    },
    {
      icon: '📱',
      title: 'Instant Trading',
      description: 'Buy and sell gold instantly through our mobile app anytime, anywhere'
    },
    {
      icon: '🎯',
      title: 'Goal-Based SIP',
      description: 'Set up automated SIP plans to achieve your financial goals systematically'
    },
    {
      icon: '📊',
      title: 'Real-time Tracking',
      description: 'Monitor your portfolio and track gold prices in real-time'
    }
  ];

  const benefits = [
    'Zero storage charges',
    'Instant liquidity',
    'Live price updates',
    'Transparent pricing',
    'No hidden fees',
    'Quick delivery options'
  ];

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
            <h1 className="text-3xl font-bold text-gray-800">Digital Gold Investment</h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-gold text-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Start Your Gold Investment Journey Today
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Invest in 24kt pure digital gold with complete security and transparency. 
                Build wealth systematically with our flexible SIP plans.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn bg-white text-gold btn-lg hover:bg-gray-100 font-semibold">
                  Start Investing Now
                </button>
                <button className="btn border-2 border-white text-white btn-lg hover:bg-white hover:text-gold">
                  Learn More
                </button>
              </div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-4">Current Gold Price</h3>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">₹{goldPrice.toLocaleString()}</div>
                <div className="text-sm opacity-90">per gram (24kt)</div>
                <div className="text-green-300 text-sm mt-2">↗ +2.5% today</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Calculator */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Calculate Your Investment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-semibold mb-6">Investment Amount</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Enter Amount (₹)</label>
                    <input
                      type="number"
                      value={investment}
                      onChange={(e) => setInvestment(Number(e.target.value))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold"
                      min="1"
                      step="1"
                    />
                  </div>
                  <div className="flex gap-2">
                    {[500, 1000, 2500, 5000].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setInvestment(amount)}
                        className="flex-1 py-2 px-3 text-sm border border-gray-300 rounded-lg hover:border-gold hover:text-gold transition-colors"
                      >
                        ₹{amount}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="card bg-gradient-gold text-white">
                <h3 className="text-xl font-semibold mb-6">You Will Get</h3>
                <div className="space-y-4">
                  <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold">{goldGrams}</div>
                    <div className="text-sm opacity-90">grams of gold</div>
                  </div>
                  <div className="text-sm opacity-90">
                    <p>• 24kt pure gold (99.9% purity)</p>
                    <p>• Stored in secure vaults</p>
                    <p>• Instant liquidity</p>
                    <p>• Zero storage charges</p>
                  </div>
                  <button className="btn bg-white text-gold w-full font-semibold mt-4">
                    Invest Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Digital Gold?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center hover-lift">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Key Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gradient-gold rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-gold text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Investing?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of investors who trust FipMoney for their gold investment journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn bg-white text-gold btn-lg hover:bg-gray-100 font-semibold">
              Start Your SIP Today
            </button>
            <button className="btn border-2 border-white text-white btn-lg hover:bg-white hover:text-gold">
              Download App
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DigitalGold;