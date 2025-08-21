import React, { useState } from 'react';

const RoundOff = ({ onBack }) => {
  const [monthlyTransactions, setMonthlyTransactions] = useState(150);
  const [averageRoundOff, setAverageRoundOff] = useState(2.5);
  const [selectedPlan, setSelectedPlan] = useState('basic');

  const plans = [
    {
      id: 'basic',
      name: 'Basic Round-Off',
      description: 'Round off to nearest ₹1',
      multiplier: 1,
      color: 'bg-blue-500'
    },
    {
      id: 'smart',
      name: 'Smart Round-Off',
      description: 'Round off to nearest ₹5',
      multiplier: 5,
      color: 'bg-green-500'
    },
    {
      id: 'turbo',
      name: 'Turbo Round-Off',
      description: 'Round off to nearest ₹10',
      multiplier: 10,
      color: 'bg-purple-500'
    }
  ];

  const features = [
    {
      icon: '🪙',
      title: 'Automatic Savings',
      description: 'Every transaction you make gets rounded off and the spare change is automatically invested in gold'
    },
    {
      icon: '📱',
      title: 'Seamless Integration',
      description: 'Works with all your UPI payments, credit cards, and digital transactions'
    },
    {
      icon: '💰',
      title: 'Micro Investments',
      description: 'Start building wealth with amounts as small as ₹0.01 from your daily transactions'
    },
    {
      icon: '📊',
      title: 'Real-time Tracking',
      description: 'Track your round-off savings and gold accumulation in real-time'
    },
    {
      icon: '🎯',
      title: 'Goal Setting',
      description: 'Set savings goals and watch your spare change help you achieve them'
    },
    {
      icon: '🔒',
      title: 'Secure & Safe',
      description: 'Bank-level security for all your transactions and investments'
    }
  ];

  const calculateSavings = () => {
    const selectedPlanData = plans.find(p => p.id === selectedPlan);
    const monthlyRoundOff = monthlyTransactions * averageRoundOff * selectedPlanData.multiplier;
    const yearlyRoundOff = monthlyRoundOff * 12;
    const goldAccumulated = yearlyRoundOff / 6450; // Assuming ₹6450 per gram
    
    return {
      monthly: monthlyRoundOff,
      yearly: yearlyRoundOff,
      goldGrams: goldAccumulated
    };
  };

  const savings = calculateSavings();

  const examples = [
    {
      transaction: 'Coffee at Starbucks',
      amount: '₹347',
      roundedTo: '₹350',
      roundOff: '₹3',
      icon: '☕'
    },
    {
      transaction: 'Uber Ride',
      amount: '₹127',
      roundedTo: '₹130',
      roundOff: '₹3',
      icon: '🚗'
    },
    {
      transaction: 'Grocery Shopping',
      amount: '₹1,847',
      roundedTo: '₹1,850',
      roundOff: '₹3',
      icon: '🛒'
    },
    {
      transaction: 'Movie Tickets',
      amount: '₹534',
      roundedTo: '₹540',
      roundOff: '₹6',
      icon: '🎬'
    }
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
            <h1 className="text-3xl font-bold text-gray-800">Round-Off Savings</h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Save Without Even Thinking
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Turn your spare change into digital gold. Every transaction gets rounded off 
                and the difference is automatically invested in gold.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn bg-white text-green-600 btn-lg hover:bg-gray-100 font-semibold">
                  Enable Round-Off
                </button>
                <button className="btn border-2 border-white text-white btn-lg hover:bg-white hover:text-green-600">
                  Learn More
                </button>
              </div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-4">Smart Saving Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Average Round-Off:</span>
                  <span className="font-bold">₹2.50</span>
                </div>
                <div className="flex justify-between">
                  <span>Monthly Savings:</span>
                  <span className="font-bold">₹375</span>
                </div>
                <div className="flex justify-between">
                  <span>Yearly Savings:</span>
                  <span className="font-bold">₹4,500</span>
                </div>
                <div className="flex justify-between">
                  <span>Gold Accumulated:</span>
                  <span className="font-bold">0.7 grams</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">How Round-Off Works</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {examples.map((example, index) => (
                <div key={index} className="card text-center hover-lift">
                  <div className="text-4xl mb-4">{example.icon}</div>
                  <h3 className="font-semibold mb-2">{example.transaction}</h3>
                  <div className="space-y-1 text-sm">
                    <div className="text-gray-600">Bill Amount: {example.amount}</div>
                    <div className="text-gray-600">Rounded to: {example.roundedTo}</div>
                    <div className="font-bold text-green-600">Saved: {example.roundOff}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Round-Off Plans */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Choose Your Round-Off Plan</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan) => (
                <div 
                  key={plan.id} 
                  className={`card cursor-pointer hover-lift ${selectedPlan === plan.id ? 'ring-2 ring-blue-500' : ''}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  <div className={`w-16 h-16 ${plan.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <span className="text-white font-bold text-xl">₹{plan.multiplier}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-center mb-4">{plan.description}</p>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600 mb-2">
                      ₹{(monthlyTransactions * averageRoundOff * plan.multiplier).toFixed(0)}
                    </div>
                    <div className="text-sm text-gray-600">Monthly Savings</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Savings Calculator */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Calculate Your Savings</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-semibold mb-6">Your Transaction Pattern</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Monthly Transactions</label>
                    <input
                      type="number"
                      value={monthlyTransactions}
                      onChange={(e) => setMonthlyTransactions(Number(e.target.value))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Average Round-Off (₹)</label>
                    <input
                      type="number"
                      value={averageRoundOff}
                      onChange={(e) => setAverageRoundOff(Number(e.target.value))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                      min="0.1"
                      step="0.1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Round-Off Plan</label>
                    <select
                      value={selectedPlan}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                    >
                      {plans.map((plan) => (
                        <option key={plan.id} value={plan.id}>{plan.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="card bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <h3 className="text-xl font-semibold mb-6">Your Savings Potential</h3>
                <div className="space-y-4">
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <div className="text-sm opacity-90">Monthly Savings</div>
                    <div className="text-2xl font-bold">₹{savings.monthly.toFixed(0)}</div>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <div className="text-sm opacity-90">Yearly Savings</div>
                    <div className="text-2xl font-bold">₹{savings.yearly.toFixed(0)}</div>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <div className="text-sm opacity-90">Gold Accumulated (1 Year)</div>
                    <div className="text-2xl font-bold">{savings.goldGrams.toFixed(2)} grams</div>
                  </div>
                  <button className="btn bg-white text-green-600 w-full font-semibold mt-4">
                    Enable Round-Off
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
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Round-Off Savings?</h2>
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

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-6">Start Saving Automatically Today!</h2>
          <p className="text-xl mb-8 opacity-90">
            Enable round-off savings and watch your spare change grow into valuable gold investments.
          </p>
          <button className="btn bg-white text-green-600 btn-lg hover:bg-gray-100 font-semibold">
            Enable Round-Off Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default RoundOff;