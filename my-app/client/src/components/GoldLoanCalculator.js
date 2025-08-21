import React, { useState, useEffect } from 'react';

const GoldLoanCalculator = ({ onBack }) => {
  const [goldQuantity, setGoldQuantity] = useState(10);
  const [loanType, setLoanType] = useState('super-loan');
  const [tenure, setTenure] = useState(12);
  const [results, setResults] = useState(null);

  const loanTypes = [
    {
      id: 'super-loan',
      name: 'Super Loan',
      interestRate: 12,
      ltv: 75,
      maxTenure: 36,
      processingFee: 2,
      description: 'Best rates for long-term needs'
    },
    {
      id: 'instant-loan',
      name: 'Instant Loan',
      interestRate: 15,
      ltv: 70,
      maxTenure: 12,
      processingFee: 1.5,
      description: 'Quick approval in 15 minutes'
    },
    {
      id: 'upi-loan',
      name: 'UPI Loan',
      interestRate: 18,
      ltv: 65,
      maxTenure: 6,
      processingFee: 1,
      description: 'UPI-based repayment'
    }
  ];

  const currentGoldPrice = 6450;

  useEffect(() => {
    calculateLoan();
  }, [goldQuantity, loanType, tenure]);

  const calculateLoan = () => {
    const selectedLoanType = loanTypes.find(type => type.id === loanType);
    const goldValue = goldQuantity * currentGoldPrice;
    const maxLoanAmount = (goldValue * selectedLoanType.ltv) / 100;
    const monthlyRate = selectedLoanType.interestRate / 100 / 12;
    const emi = (maxLoanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / 
                (Math.pow(1 + monthlyRate, tenure) - 1);
    const totalPayable = emi * tenure;
    const totalInterest = totalPayable - maxLoanAmount;
    const processingFee = (maxLoanAmount * selectedLoanType.processingFee) / 100;

    setResults({
      goldValue: Math.round(goldValue),
      maxLoanAmount: Math.round(maxLoanAmount),
      emi: Math.round(emi),
      totalPayable: Math.round(totalPayable),
      totalInterest: Math.round(totalInterest),
      processingFee: Math.round(processingFee),
      interestRate: selectedLoanType.interestRate,
      ltv: selectedLoanType.ltv
    });
  };

  const selectedLoanData = loanTypes.find(type => type.id === loanType);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="btn btn-secondary mr-4"
          >
            ← Back
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Gold Loan Calculator</h1>
        </div>

        {/* Current Gold Price */}
        <div className="card mb-8 bg-gradient-gold text-white text-center">
          <h2 className="text-xl font-semibold mb-2">Current Gold Price</h2>
          <div className="text-3xl font-bold">₹{currentGoldPrice.toLocaleString()}</div>
          <div className="text-sm opacity-90">per gram (24kt)</div>
          <div className="text-sm opacity-75 mt-2">↗ +2.5% today</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <div className="card">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Loan Calculator</h2>
            
            {/* Gold Quantity */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Gold Quantity (grams)</label>
              <input
                type="number"
                value={goldQuantity}
                onChange={(e) => setGoldQuantity(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold"
                min="1"
                max="1000"
                step="0.1"
              />
              <div className="text-sm text-gray-600 mt-1">
                Gold Value: ₹{(goldQuantity * currentGoldPrice).toLocaleString()}
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={goldQuantity}
                onChange={(e) => setGoldQuantity(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>

            {/* Loan Type */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Loan Type</label>
              <select
                value={loanType}
                onChange={(e) => setLoanType(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold"
              >
                {loanTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name} - {type.interestRate}% p.a.
                  </option>
                ))}
              </select>
              <div className="text-sm text-gray-600 mt-1">
                {selectedLoanData.description}
              </div>
            </div>

            {/* Tenure */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Loan Tenure (months)</label>
              <input
                type="number"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold"
                min="1"
                max={selectedLoanData.maxTenure}
              />
              <div className="text-sm text-gray-600 mt-1">
                Maximum tenure: {selectedLoanData.maxTenure} months
              </div>
              <input
                type="range"
                min="1"
                max={selectedLoanData.maxTenure}
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>

            {/* Loan Details */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold mb-3">Loan Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Interest Rate:</span>
                  <span>{selectedLoanData.interestRate}% per annum</span>
                </div>
                <div className="flex justify-between">
                  <span>Loan to Value:</span>
                  <span>{selectedLoanData.ltv}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing Fee:</span>
                  <span>{selectedLoanData.processingFee}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">Loan Summary</h2>
              
              {results && (
                <div className="space-y-4">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Gold Value</span>
                    <span className="font-semibold">₹{results.goldValue.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Maximum Loan Amount</span>
                    <span className="font-semibold text-green-600">₹{results.maxLoanAmount.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">EMI Amount</span>
                    <span className="font-semibold">₹{results.emi.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Total Interest</span>
                    <span className="font-semibold text-red-600">₹{results.totalInterest.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Processing Fee</span>
                    <span className="font-semibold">₹{results.processingFee.toLocaleString()}</span>
                  </div>
                  
                  <div className="bg-gradient-gold rounded-lg p-4 text-white text-center">
                    <div className="text-sm opacity-90">Total Payable Amount</div>
                    <div className="text-3xl font-bold">₹{results.totalPayable.toLocaleString()}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Benefits */}
            <div className="card bg-blue-50">
              <h3 className="font-semibold mb-3 text-gray-800">💡 Loan Benefits</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Quick approval process</li>
                <li>• Competitive interest rates</li>
                <li>• Flexible repayment options</li>
                <li>• No prepayment penalties</li>
                <li>• Secure gold storage</li>
                <li>• Transparent fee structure</li>
              </ul>
            </div>

            <button className="btn btn-primary w-full btn-lg">
              Apply for Loan
            </button>
          </div>
        </div>

        {/* Information Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="font-semibold mb-2">Quick Approval</h3>
            <p className="text-gray-600 text-sm">Get loan approval in as little as 15 minutes with minimal documentation.</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-4">🔒</div>
            <h3 className="font-semibold mb-2">Secure Process</h3>
            <p className="text-gray-600 text-sm">Your gold is kept secure in insured vaults throughout the loan period.</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-4">💰</div>
            <h3 className="font-semibold mb-2">Competitive Rates</h3>
            <p className="text-gray-600 text-sm">Get the best interest rates starting from 12% per annum.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoldLoanCalculator;