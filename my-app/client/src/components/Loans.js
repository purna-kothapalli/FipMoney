import React, { useState } from 'react';

const Loans = ({ onBack }) => {
  const [loanAmount, setLoanAmount] = useState(50000);
  const [goldQuantity, setGoldQuantity] = useState(10);
  const [selectedLoan, setSelectedLoan] = useState('super-loan');

  const loanTypes = [
    {
      id: 'super-loan',
      name: 'Super Loan',
      icon: '🏆',
      rate: '12% p.a.',
      tenure: 'Up to 36 months',
      ltv: '75%',
      features: ['Lowest interest rates', 'Flexible tenure', 'Quick approval', 'No prepayment charges'],
      description: 'Best rates for long-term financing needs'
    },
    {
      id: 'instant-loan',
      name: 'Instant Loan',
      icon: '⚡',
      rate: '15% p.a.',
      tenure: 'Up to 12 months',
      ltv: '70%',
      features: ['15-minute approval', 'Instant disbursal', 'Minimal documentation', 'Digital process'],
      description: 'Get money in your account within minutes'
    },
    {
      id: 'upi-loan',
      name: 'UPI Loan',
      icon: '📱',
      rate: '18% p.a.',
      tenure: 'Up to 6 months',
      ltv: '65%',
      features: ['UPI-based repayment', 'No bank visits', 'Completely digital', 'Micro-lending'],
      description: 'Convenient UPI-based loan solution'
    }
  ];

  const eligibilitySteps = [
    {
      step: 1,
      title: 'Check Eligibility',
      description: 'Verify your gold holdings and loan eligibility instantly'
    },
    {
      step: 2,
      title: 'Submit Documents',
      description: 'Upload required documents through our secure platform'
    },
    {
      step: 3,
      title: 'Get Approval',
      description: 'Receive instant approval and loan amount confirmation'
    },
    {
      step: 4,
      title: 'Receive Funds',
      description: 'Get money transferred directly to your bank account'
    }
  ];

  const calculateLoan = () => {
    const goldValue = goldQuantity * 6450; // Current gold price
    const loanType = loanTypes.find(l => l.id === selectedLoan);
    const maxLoan = goldValue * (parseInt(loanType.ltv) / 100);
    return Math.min(loanAmount, maxLoan);
  };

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
            <h1 className="text-3xl font-bold text-gray-800">Gold Loans</h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Instant Loans Against Your Gold
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Get instant loans against your digital gold holdings with competitive interest rates 
                and flexible repayment options.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn bg-white text-blue-600 btn-lg hover:bg-gray-100 font-semibold">
                  Apply Now
                </button>
                <button className="btn border-2 border-white text-white btn-lg hover:bg-white hover:text-blue-600">
                  Check Eligibility
                </button>
              </div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-4">Loan Benefits</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="text-green-300 mr-2">✓</span>
                  Interest rates starting from 12% p.a.
                </li>
                <li className="flex items-center">
                  <span className="text-green-300 mr-2">✓</span>
                  Loan up to 75% of gold value
                </li>
                <li className="flex items-center">
                  <span className="text-green-300 mr-2">✓</span>
                  No prepayment charges
                </li>
                <li className="flex items-center">
                  <span className="text-green-300 mr-2">✓</span>
                  Flexible repayment options
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Types */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Choose Your Loan Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loanTypes.map((loan) => (
              <div key={loan.id} className="card hover-lift cursor-pointer" onClick={() => setSelectedLoan(loan.id)}>
                <div className="text-4xl mb-4 text-center">{loan.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-center">{loan.name}</h3>
                <p className="text-gray-600 text-center mb-4">{loan.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Interest Rate:</span>
                    <span className="font-semibold">{loan.rate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Max Tenure:</span>
                    <span className="font-semibold">{loan.tenure}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Loan to Value:</span>
                    <span className="font-semibold">{loan.ltv}</span>
                  </div>
                </div>
                
                <ul className="space-y-1 mb-4">
                  {loan.features.map((feature, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center">
                      <span className="text-green-600 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className={`btn w-full ${selectedLoan === loan.id ? 'btn-primary' : 'btn-secondary'}`}>
                  {selectedLoan === loan.id ? 'Selected' : 'Select'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Calculator */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Loan Calculator</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-semibold mb-6">Loan Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Gold Quantity (grams)</label>
                    <input
                      type="number"
                      value={goldQuantity}
                      onChange={(e) => setGoldQuantity(Number(e.target.value))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                      min="1"
                      step="0.1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Desired Loan Amount (₹)</label>
                    <input
                      type="number"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                      min="1000"
                      step="1000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Loan Type</label>
                    <select
                      value={selectedLoan}
                      onChange={(e) => setSelectedLoan(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    >
                      {loanTypes.map((loan) => (
                        <option key={loan.id} value={loan.id}>{loan.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="card bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <h3 className="text-xl font-semibold mb-6">Loan Summary</h3>
                <div className="space-y-4">
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <div className="text-sm opacity-90">Gold Value</div>
                    <div className="text-2xl font-bold">₹{(goldQuantity * 6450).toLocaleString()}</div>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <div className="text-sm opacity-90">Maximum Loan Amount</div>
                    <div className="text-2xl font-bold">₹{calculateLoan().toLocaleString()}</div>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <div className="text-sm opacity-90">Interest Rate</div>
                    <div className="text-xl font-bold">
                      {loanTypes.find(l => l.id === selectedLoan)?.rate}
                    </div>
                  </div>
                  <button className="btn bg-white text-blue-600 w-full font-semibold mt-4">
                    Apply for Loan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {eligibilitySteps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-xl">{step.step}</span>
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-6">Need Money? Your Gold Can Help!</h2>
          <p className="text-xl mb-8 opacity-90">
            Get instant loans against your digital gold with competitive rates and flexible terms.
          </p>
          <button className="btn bg-white text-blue-600 btn-lg hover:bg-gray-100 font-semibold">
            Apply for Loan Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Loans;