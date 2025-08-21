import React, { useState, useEffect } from 'react';

const GoldSIPCalculator = ({ onBack }) => {
  const [monthlyAmount, setMonthlyAmount] = useState(2000);
  const [period, setPeriod] = useState(5);
  const [currentGoldPrice] = useState(6450);
  const [expectedGrowth, setExpectedGrowth] = useState(8);
  const [results, setResults] = useState(null);

  useEffect(() => {
    calculateGoldSIP();
  }, [monthlyAmount, period, expectedGrowth]);

  const calculateGoldSIP = () => {
    const totalMonths = period * 12;
    const totalInvestment = monthlyAmount * totalMonths;
    const monthlyGrowthRate = expectedGrowth / 100 / 12;
    
    // Calculate accumulated gold in grams
    let totalGold = 0;
    for (let month = 1; month <= totalMonths; month++) {
      const monthlyGold = monthlyAmount / currentGoldPrice;
      totalGold += monthlyGold;
    }
    
    // Calculate future gold price and value
    const futureGoldPrice = currentGoldPrice * Math.pow(1 + (expectedGrowth / 100), period);
    const futureValue = totalGold * futureGoldPrice;
    const totalReturns = futureValue - totalInvestment;

    setResults({
      totalInvestment: Math.round(totalInvestment),
      totalGoldGrams: Math.round(totalGold * 100) / 100,
      futureGoldPrice: Math.round(futureGoldPrice),
      futureValue: Math.round(futureValue),
      totalReturns: Math.round(totalReturns),
      returnPercentage: Math.round((totalReturns / totalInvestment) * 100)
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
          <h1 className="text-3xl font-bold text-gray-800">Gold SIP Calculator</h1>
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
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Plan Your Gold SIP</h2>
            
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
                  min="100"
                  max="100000"
                />
              </div>
              <div className="text-sm text-gray-600 mt-1">
                ≈ {(monthlyAmount / currentGoldPrice).toFixed(3)} grams of gold per month
              </div>
              <input
                type="range"
                min="100"
                max="10000"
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
                max="20"
              />
              <input
                type="range"
                min="1"
                max="20"
                value={period}
                onChange={(e) => setPeriod(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>

            {/* Expected Gold Price Growth */}
            <div className="input-group">
              <label className="label">Expected Gold Price Growth (% per year)</label>
              <input
                type="number"
                value={expectedGrowth}
                onChange={(e) => setExpectedGrowth(Number(e.target.value))}
                className="input"
                min="3"
                max="20"
                step="0.5"
              />
              <div className="text-sm text-gray-600 mt-1">
                Historical average: 8-12% per year
              </div>
              <input
                type="range"
                min="3"
                max="20"
                value={expectedGrowth}
                onChange={(e) => setExpectedGrowth(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            <div className="card">
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">Investment Summary</h2>
              
              {results && (
                <div className="space-y-4">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Total Investment</span>
                    <span className="font-semibold">₹{results.totalInvestment.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Gold Accumulated</span>
                    <span className="font-semibold">{results.totalGoldGrams} grams</span>
                  </div>
                  
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Future Gold Price</span>
                    <span className="font-semibold">₹{results.futureGoldPrice.toLocaleString()}/gram</span>
                  </div>
                  
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Expected Returns</span>
                    <span className="font-semibold text-green-600">₹{results.totalReturns.toLocaleString()}</span>
                  </div>
                  
                  <div className="bg-gradient-gold rounded-lg p-4 text-white text-center">
                    <div className="text-sm opacity-90">Portfolio Value</div>
                    <div className="text-3xl font-bold">₹{results.futureValue.toLocaleString()}</div>
                    <div className="text-sm opacity-75">+{results.returnPercentage}% total returns</div>
                  </div>
                </div>
              )}
            </div>

            <div className="card bg-blue-50">
              <h3 className="font-semibold mb-3 text-gray-800">💡 Pro Tips</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Start with a small amount and increase gradually</li>
                <li>• Gold prices tend to perform well during inflation</li>
                <li>• SIP helps average out price fluctuations</li>
                <li>• Consider gold as 10-15% of your portfolio</li>
              </ul>
            </div>

            <button className="btn btn-primary w-full btn-lg">
              Start Gold SIP Investment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoldSIPCalculator;