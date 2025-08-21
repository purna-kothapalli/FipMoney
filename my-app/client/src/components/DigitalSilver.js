import React, { useState, useEffect } from 'react';

const DigitalSilver = ({ onBack }) => {
  const [silverPrice, setSilverPrice] = useState(78.45);
  const [investment, setInvestment] = useState(1000);
  const [silverGrams, setSilverGrams] = useState(0);

  useEffect(() => {
    setSilverGrams(Math.round((investment / silverPrice) * 100) / 100);
  }, [investment, silverPrice]);

  const features = [
    {
      icon: '🥈',
      title: '99.9% Pure Silver',
      description: 'Invest in premium quality silver with verified purity certificates'
    },
    {
      icon: '💎',
      title: 'Affordable Entry',
      description: 'Start investing in silver with smaller amounts compared to gold'
    },
    {
      icon: '📈',
      title: 'Growth Potential',
      description: 'Silver offers excellent long-term growth potential and portfolio diversification'
    },
    {
      icon: '🔄',
      title: 'Flexible Trading',
      description: 'Buy and sell silver anytime with competitive market rates'
    },
    {
      icon: '💰',
      title: 'Lower Investment',
      description: 'More affordable than gold, perfect for beginners and regular investors'
    },
    {
      icon: '🏪',
      title: 'Vault Storage',
      description: 'Secure storage in certified vaults with complete insurance coverage'
    }
  ];

  const priceComparison = [
    { period: '1 Day', change: '+1.2%', color: 'text-green-600' },
    { period: '1 Week', change: '+3.5%', color: 'text-green-600' },
    { period: '1 Month', change: '+8.7%', color: 'text-green-600' },
    { period: '3 Months', change: '+15.2%', color: 'text-green-600' },
    { period: '1 Year', change: '+22.8%', color: 'text-green-600' }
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
            <h1 className="text-3xl font-bold text-gray-800">Digital Silver Investment</h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-gray-600 to-gray-800 text-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Invest in Digital Silver
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Start your silver investment journey with 99.9% pure silver. 
                Build wealth with affordable entry points and excellent growth potential.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn bg-white text-gray-800 btn-lg hover:bg-gray-100 font-semibold">
                  Start Investing
                </button>
                <button className="btn border-2 border-white text-white btn-lg hover:bg-white hover:text-gray-800">
                  Learn More
                </button>
              </div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-4">Current Silver Price</h3>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">₹{silverPrice}</div>
                <div className="text-sm opacity-90">per gram (99.9% pure)</div>
                <div className="text-green-300 text-sm mt-2">↗ +1.2% today</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Price Performance */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Silver Price Performance</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {priceComparison.map((item, index) => (
                <div key={index} className="card text-center">
                  <div className="text-lg font-semibold mb-2">{item.period}</div>
                  <div className={`text-2xl font-bold ${item.color}`}>{item.change}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Investment Calculator */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Silver Investment Calculator</h2>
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
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
                      min="1"
                      step="1"
                    />
                  </div>
                  <div className="flex gap-2">
                    {[500, 1000, 2500, 5000].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setInvestment(amount)}
                        className="flex-1 py-2 px-3 text-sm border border-gray-300 rounded-lg hover:border-gray-600 hover:text-gray-600 transition-colors"
                      >
                        ₹{amount}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="card bg-gradient-to-r from-gray-600 to-gray-800 text-white">
                <h3 className="text-xl font-semibold mb-6">You Will Get</h3>
                <div className="space-y-4">
                  <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold">{silverGrams}</div>
                    <div className="text-sm opacity-90">grams of silver</div>
                  </div>
                  <div className="text-sm opacity-90">
                    <p>• 99.9% pure silver</p>
                    <p>• Secure vault storage</p>
                    <p>• Instant liquidity</p>
                    <p>• Zero storage fees</p>
                  </div>
                  <button className="btn bg-white text-gray-800 w-full font-semibold mt-4">
                    Invest Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Why Invest in Silver?</h2>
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

      {/* Comparison Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Gold vs Silver Comparison</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-semibold mb-4 text-gold">Gold Investment</h3>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    Higher price stability
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    Premium asset class
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    Hedge against inflation
                  </li>
                  <li className="flex items-center">
                    <span className="text-red-600 mr-2">×</span>
                    Higher investment amount needed
                  </li>
                </ul>
              </div>
              
              <div className="card">
                <h3 className="text-xl font-semibold mb-4 text-gray-700">Silver Investment</h3>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    More affordable entry point
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    Higher growth potential
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    Industrial demand growth
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    Portfolio diversification
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-gray-600 to-gray-800 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-6">Start Your Silver Investment Journey</h2>
          <p className="text-xl mb-8 opacity-90">
            Join smart investors who are diversifying their portfolio with digital silver.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn bg-white text-gray-800 btn-lg hover:bg-gray-100 font-semibold">
              Invest in Silver Now
            </button>
            <button className="btn border-2 border-white text-white btn-lg hover:bg-white hover:text-gray-800">
              Calculate Returns
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DigitalSilver;