import React from 'react';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: '🔒',
      title: 'Bank-Grade Security',
      description: 'Your investments are protected with military-grade encryption and secure vault storage.',
      features: ['256-bit SSL encryption', 'Insured vaults', 'SEBI compliance']
    },
    {
      icon: '📱',
      title: 'Easy Digital Access',
      description: 'Buy, sell, and track your gold investments anytime, anywhere with our user-friendly platform.',
      features: ['Mobile app', 'Real-time tracking', 'Instant transactions']
    },
    {
      icon: '💎',
      title: '99.9% Pure Gold',
      description: 'Invest in 24kt pure gold sourced from certified refineries with guaranteed purity.',
      features: ['24kt purity', 'Certified quality', 'Hallmarked gold']
    },
    {
      icon: '📊',
      title: 'Smart SIP Plans',
      description: 'Build wealth systematically with flexible SIP plans starting from just ₹10 per day.',
      features: ['Flexible amounts', 'Auto-invest', 'Goal-based planning']
    },
    {
      icon: '🚀',
      title: 'Zero Storage Fees',
      description: 'No hidden charges or storage fees. Keep 100% of your investment returns.',
      features: ['No storage cost', 'Transparent pricing', 'Maximum returns']
    },
    {
      icon: '🏆',
      title: 'Instant Liquidity',
      description: 'Convert your gold to cash instantly with competitive buyback rates.',
      features: ['Instant selling', 'Best rates', 'Quick transfers']
    }
  ];

  return (
    <section className="section bg-gray-50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in">
            Why Choose <span className="text-gold">FipMoney</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in">
            Join millions of Indians who trust FipMoney for their digital gold investment journey. 
            Experience the future of gold investing with cutting-edge technology and unmatched security.
          </p>
        </div>

        <div className="feature-grid">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="feature-card animate-fade-in hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">
                <span>{benefit.icon}</span>
              </div>
              
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                {benefit.title}
              </h3>
              
              <p className="text-gray-600 mb-6">
                {benefit.description}
              </p>

              <ul className="space-y-2">
                {benefit.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">
              Trusted by Leading Partners
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
              <div className="text-center">
                <div className="bg-gradient-gold rounded-lg p-4 mb-2 mx-auto w-16 h-16 flex items-center justify-center">
                  <span className="text-white font-bold">A+</span>
                </div>
                <p className="text-sm font-medium">Augmont</p>
                <p className="text-xs text-gray-600">Gold Partner</p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-gold rounded-lg p-4 mb-2 mx-auto w-16 h-16 flex items-center justify-center">
                  <span className="text-white font-bold">🏦</span>
                </div>
                <p className="text-sm font-medium">SEBI</p>
                <p className="text-xs text-gray-600">Regulated</p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-gold rounded-lg p-4 mb-2 mx-auto w-16 h-16 flex items-center justify-center">
                  <span className="text-white font-bold">🔐</span>
                </div>
                <p className="text-sm font-medium">SSL</p>
                <p className="text-xs text-gray-600">Secured</p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-gold rounded-lg p-4 mb-2 mx-auto w-16 h-16 flex items-center justify-center">
                  <span className="text-white font-bold">✓</span>
                </div>
                <p className="text-sm font-medium">Insured</p>
                <p className="text-xs text-gray-600">Guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;