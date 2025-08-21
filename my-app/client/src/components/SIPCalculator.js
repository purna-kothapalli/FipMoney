import React, { useState, useEffect } from 'react';

const SIPCalculator = ({ onBack }) => {
  const [monthlyAmount, setMonthlyAmount] = useState(5000);
  const [period, setPeriod] = useState(10);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [results, setResults] = useState(null);

  useEffect(() => {
    calculateSIP();
  }, [monthlyAmount, period, expectedReturn]);

  const calculateSIP = () => {
    const monthlyRate = expectedReturn / 100 / 12;
    const totalMonths = period * 12;
    const futureValue = monthlyAmount * (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate));
    const totalInvestment = monthlyAmount * totalMonths;
    const totalReturns = futureValue - totalInvestment;

    setResults({
      totalInvestment: Math.round(totalInvestment),
      futureValue: Math.round(futureValue),
      totalReturns: Math.round(totalReturns)
    });
  };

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
          <h1 className="text-3xl font-bold text-gray-800">SIP Calculator</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <div className="card">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Calculate Your SIP Returns</h2>
            
            {/* Monthly Investment */}
            <div className="input-group">
              <label className="label">Monthly Investment Amount</label>
              <div className="flex items-center">
                <span className="text-gray-500 mr-2">₹</span>
                <input
                  type="number"
                  value={monthlyAmount}
                  onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                  className="input"
                  min="500"
                  max="100000"
                />
              </div>
              <input
                type="range"
                min="500"
                max="50000"
                value={monthlyAmount}
                onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>

            {/* Investment Period */}
            <div className="input-group">
              <label className="label">Investment Period (Years)</label>
              <input
                type="number"
                value={period}
                onChange={(e) => setPeriod(Number(e.target.value))}
                className="input"
                min="1"
                max="30"
              />
              <input
                type="range"
                min="1"
                max="30"
                value={period}
                onChange={(e) => setPeriod(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>

            {/* Expected Return */}
            <div className="input-group">
              <label className="label">Expected Annual Return (%)</label>
              <input
                type="number"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className="input"
                min="1"
                max="30"
                step="0.5"
              />
              <input
                type="range"
                min="5"
                max="25"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>
          </div>

          {/* Results */}
          <div className="card bg-gradient-gold text-white">
            <h2 className="text-2xl font-semibold mb-6">Investment Results</h2>
            
            {results && (
              <div className="space-y-6">
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="text-sm opacity-90">Total Investment</div>
                  <div className="text-2xl font-bold">₹{results.totalInvestment.toLocaleString()}</div>
                </div>
                
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="text-sm opacity-90">Expected Returns</div>
                  <div className="text-2xl font-bold">₹{results.totalReturns.toLocaleString()}</div>
                </div>
                
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="text-sm opacity-90">Future Value</div>
                  <div className="text-3xl font-bold">₹{results.futureValue.toLocaleString()}</div>
                </div>

                {/* Visual Chart Placeholder */}
                <div className="bg-white bg-opacity-10 rounded-lg p-4">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📊</div>
                    <div className="text-sm">Investment Growth Chart</div>
                    <div className="mt-2 bg-white bg-opacity-20 h-2 rounded-full">
                      <div 
                        className="bg-white h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${Math.min((results.totalReturns / results.totalInvestment) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <button className="btn bg-white text-gold w-full mt-6 font-semibold">
              Start SIP Investment
            </button>
          </div>
        </div>

        {/* Information Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-3xl mb-4">🎯</div>
            <h3 className="font-semibold mb-2">Goal-Based Planning</h3>
            <p className="text-gray-600 text-sm">Set specific financial goals and plan your SIP accordingly.</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="font-semibold mb-2">Auto Investment</h3>
            <p className="text-gray-600 text-sm">Automate your investments and build wealth effortlessly.</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-4">📈</div>
            <h3 className="font-semibold mb-2">Flexible Plans</h3>
            <p className="text-gray-600 text-sm">Adjust your SIP amount and frequency as per your needs.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SIPCalculator;