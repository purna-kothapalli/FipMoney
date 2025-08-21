import React from 'react';

const FeaturesSection = ({ onNavigateToCalculator }) => {
  const features = [
    {
      title: 'Digital Gold Investment',
      description: 'Invest in 24kt pure gold digitally with complete transparency and security.',
      icon: '🥇',
      benefits: ['24kt Pure Gold', 'No Storage Hassle', 'Instant Liquidity'],
      cta: 'Start Investing'
    },
    {
      title: 'SIP Calculator',
      description: 'Plan your systematic investment and calculate potential returns with our smart calculator.',
      icon: '🧮',
      benefits: ['Goal Planning', 'Return Projection', 'Flexible SIPs'],
      cta: 'Calculate Now'
    },
    {
      title: 'Smart Loans',
      description: 'Get instant loans against your gold holdings with competitive interest rates.',
      icon: '💳',
      benefits: ['Instant Approval', 'Low Interest', 'Flexible Tenure'],
      cta: 'Apply Loan'
    },
    {
      title: 'Round-Off Savings',
      description: 'Save automatically by rounding off your daily transactions and investing the spare change.',
      icon: '🔄',
      benefits: ['Auto Savings', 'Smart Rounding', 'Effortless Growth'],
      cta: 'Enable Round-Off'
    }
  ];

  return (
    <section className="section bg-gray-50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in">
            Our <span className="text-gold">Features</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in">
            Discover powerful features designed to make your gold investment journey simple, 
            secure, and profitable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover-lift animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">{feature.icon}</span>
              </div>
              
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 mb-6">
                {feature.description}
              </p>

              <ul className="space-y-2 mb-6">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-center justify-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-gold rounded-full mr-2"></div>
                    {benefit}
                  </li>
                ))}
              </ul>

              <button 
                onClick={index === 1 ? onNavigateToCalculator : undefined}
                className="btn btn-secondary w-full hover-scale"
              >
                {feature.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl mb-4">🏆</div>
              <h4 className="text-lg font-semibold mb-2">Award Winning</h4>
              <p className="text-gray-600 text-sm">Recognized as the best digital gold platform by leading financial publications.</p>
            </div>
            
            <div>
              <div className="text-3xl mb-4">🔐</div>
              <h4 className="text-lg font-semibold mb-2">Bank-Level Security</h4>
              <p className="text-gray-600 text-sm">Your investments are protected with the highest security standards and insurance.</p>
            </div>
            
            <div>
              <div className="text-3xl mb-4">⚡</div>
              <h4 className="text-lg font-semibold mb-2">Lightning Fast</h4>
              <p className="text-gray-600 text-sm">Execute buy and sell orders in seconds with our advanced trading technology.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;