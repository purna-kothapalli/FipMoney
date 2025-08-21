import React from 'react';

const HowItWorksSection = () => {
  const steps = [
    {
      step: '1',
      title: 'Sign Up & Verify',
      description: 'Create your account in minutes with just your mobile number and complete KYC verification.',
      icon: '📱',
      features: ['Quick registration', 'Instant KYC', 'Secure verification']
    },
    {
      step: '2',
      title: 'Choose Your Plan',
      description: 'Select from our flexible SIP plans or invest a lump sum amount based on your goals.',
      icon: '⚙️',
      features: ['Flexible plans', 'Custom amounts', 'Goal-based investing']
    },
    {
      step: '3',
      title: 'Start Investing',
      description: 'Begin your gold investment journey with amounts as low as ₹10 and watch your wealth grow.',
      icon: '💰',
      features: ['Low minimum', 'Auto-invest', 'Real-time tracking']
    },
    {
      step: '4',
      title: 'Track & Manage',
      description: 'Monitor your portfolio, track gold prices, and manage your investments through our intuitive dashboard.',
      icon: '📊',
      features: ['Live dashboard', 'Price alerts', 'Portfolio insights']
    }
  ];

  return (
    <section className="section bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in">
            How <span className="text-gold">FipMoney</span> Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in">
            Start your digital gold investment journey in just 4 simple steps. 
            Our streamlined process makes gold investing accessible to everyone.
          </p>
        </div>

        {/* Desktop View */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-gold transform -translate-y-1/2 opacity-20"></div>
            
            <div className="grid grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div 
                  key={index} 
                  className="text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Step Icon */}
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center mx-auto shadow-lg hover-scale">
                      <span className="text-3xl">{step.icon}</span>
                    </div>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white border-4 border-gold rounded-full w-8 h-8 flex items-center justify-center">
                      <span className="text-gold font-bold text-sm">{step.step}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {step.description}
                  </p>

                  <ul className="space-y-1">
                    {step.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-gray-500">
                        ✓ {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="flex items-start space-x-4 animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-gold font-bold text-sm">{step.step}</span>
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mb-3">
                    {step.description}
                  </p>
                  <ul className="space-y-1">
                    {step.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-gray-500">
                        ✓ {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-gold rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Gold Investment Journey?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Join over 5 lakh investors who have chosen FipMoney for their digital gold investments.
            </p>
            <button className="btn bg-white text-gold btn-lg hover:bg-gray-100 font-semibold">
              Get Started Today
              <span className="ml-2">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;