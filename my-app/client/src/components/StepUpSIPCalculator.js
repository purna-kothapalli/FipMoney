import React, { useState, useEffect } from 'react';

const StepUpSIPCalculator = ({ onBack }) => {
  const [initialAmount, setInitialAmount] = useState(2000);
  const [stepUpPercentage, setStepUpPercentage] = useState(10);
  const [stepUpFrequency, setStepUpFrequency] = useState('yearly');
  const [period, setPeriod] = useState(10);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [results, setResults] = useState(null);

  useEffect(() => {
    calculateStepUpSIP();
  }, [initialAmount, stepUpPercentage, stepUpFrequency, period, expectedReturn]);

  const calculateStepUpSIP = () => {
    const monthlyRate = expectedReturn / 100 / 12;
    const totalMonths = period * 12;
    const stepUpFrequencyMonths = stepUpFrequency === 'yearly' ? 12 : 6;
    
    let totalInvestment = 0;
    let futureValue = 0;
    let currentSIPAmount = initialAmount;
    
    // Calculate year-wise breakdown
    const yearlyBreakdown = [];
    
    for (let year = 1; year <= period; year++) {
      let yearlyInvestment = 0;
      let yearlyFutureValue = 0;
      
      for (let month = 1; month <= 12; month++) {
        const monthFromStart = (year - 1) * 12 + month;
        
        // Step up SIP amount if needed
        if (monthFromStart > 1 && (monthFromStart - 1) % stepUpFrequencyMonths === 0) {
          currentSIPAmount = currentSIPAmount * (1 + stepUpPercentage / 100);
        }
        
        totalInvestment += currentSIPAmount;
        yearlyInvestment += currentSIPAmount;
        
        // Calculate future value for this SIP installment
        const remainingMonths = totalMonths - monthFromStart + 1;
        const sipFutureValue = currentSIPAmount * Math.pow(1 + monthlyRate, remainingMonths);
        
        futureValue += sipFutureValue;
        yearlyFutureValue += sipFutureValue;
      }
      
      yearlyBreakdown.push({
        year,
        sipAmount: Math.round(currentSIPAmount),
        yearlyInvestment: Math.round(yearlyInvestment),
        cumulativeInvestment: Math.round(totalInvestment),
        yearlyFutureValue: Math.round(yearlyFutureValue),
        cumulativeFutureValue: Math.round(futureValue)
      });
    }
    
    // Calculate regular SIP for comparison
    const regularSIPFutureValue = initialAmount * (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate));
    const regularSIPInvestment = initialAmount * totalMonths;
    
    const totalReturns = futureValue - totalInvestment;
    const regularSIPReturns = regularSIPFutureValue - regularSIPInvestment;
    const additionalReturns = totalReturns - regularSIPReturns;
    
    setResults({
      totalInvestment: Math.round(totalInvestment),
      futureValue: Math.round(futureValue),
      totalReturns: Math.round(totalReturns),
      regularSIPFutureValue: Math.round(regularSIPFutureValue),
      regularSIPInvestment: Math.round(regularSIPInvestment),
      regularSIPReturns: Math.round(regularSIPReturns),
      additionalReturns: Math.round(additionalReturns),
      finalSIPAmount: Math.round(currentSIPAmount),
      yearlyBreakdown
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
          <h1 className="text-3xl font-bold text-gray-800">Step-Up SIP Calculator</h1>
        </div>

        {/* Description */}
        <div className="card mb-8 bg-blue-50">
          <h2 className="text-xl font-semibold mb-4 text-blue-800">What is Step-Up SIP?</h2>
          <p className="text-blue-700">
            Step-Up SIP allows you to increase your investment amount periodically (yearly or half-yearly) 
            to combat inflation and boost your wealth creation. This helps you invest more as your income grows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <div className="card">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Calculate Your Step-Up SIP</h2>
            
            {/* Initial SIP Amount */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Initial Monthly SIP Amount (₹)</label>
              <input
                type="number"
                value={initialAmount}
                onChange={(e) => setInitialAmount(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                min="500"
                max="100000"
                step="500"
              />
              <input
                type="range"
                min="500"
                max="50000"
                value={initialAmount}
                onChange={(e) => setInitialAmount(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>

            {/* Step-Up Percentage */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Annual Step-Up Percentage (%)</label>
              <input
                type="number"
                value={stepUpPercentage}
                onChange={(e) => setStepUpPercentage(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                min="5"
                max="50"
                step="5"
              />
              <div className="text-sm text-gray-600 mt-1">
                Recommended: 10-15% (in line with salary increments)
              </div>
              <input
                type="range"
                min="5"
                max="30"
                value={stepUpPercentage}
                onChange={(e) => setStepUpPercentage(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>

            {/* Step-Up Frequency */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Step-Up Frequency</label>
              <select
                value={stepUpFrequency}
                onChange={(e) => setStepUpFrequency(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="yearly">Yearly</option>
                <option value="half-yearly">Half-Yearly</option>
              </select>
            </div>

            {/* Investment Period */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Investment Period (Years)</label>
              <input
                type="number"
                value={period}
                onChange={(e) => setPeriod(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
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
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Expected Annual Return (%)</label>
              <input
                type="number"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                min="5"
                max="30"
                step="0.5"
              />
              <div className="text-sm text-gray-600 mt-1">
                Historical equity returns: 12-15%
              </div>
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
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">Step-Up SIP Results</h2>
              
              {results && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg p-4 text-white text-center">
                    <div className="text-sm opacity-90">Total Investment</div>
                    <div className="text-3xl font-bold">₹{results.totalInvestment.toLocaleString()}</div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-lg p-4 text-white text-center">
                    <div className="text-sm opacity-90">Maturity Value</div>
                    <div className="text-3xl font-bold">₹{results.futureValue.toLocaleString()}</div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-yellow-500 to-red-500 rounded-lg p-4 text-white text-center">
                    <div className="text-sm opacity-90">Total Returns</div>
                    <div className="text-3xl font-bold">₹{results.totalReturns.toLocaleString()}</div>
                  </div>
                  
                  <div className="bg-gray-100 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-2">Final SIP Amount</div>
                    <div className="text-xl font-bold text-gray-800">₹{results.finalSIPAmount.toLocaleString()}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Comparison */}
            <div className="card bg-green-50">
              <h3 className="font-semibold mb-4 text-green-800">📈 Step-Up SIP vs Regular SIP</h3>
              
              {results && (
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Regular SIP Returns:</span>
                    <span className="font-semibold">₹{results.regularSIPReturns.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>Step-Up SIP Returns:</span>
                    <span className="font-semibold">₹{results.totalReturns.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm border-t pt-2">
                    <span className="font-semibold text-green-700">Additional Returns:</span>
                    <span className="font-bold text-green-700">₹{results.additionalReturns.toLocaleString()}</span>
                  </div>
                </div>
              )}
            </div>

            <button className="btn btn-primary w-full btn-lg">
              Start Step-Up SIP
            </button>
          </div>
        </div>

        {/* Year-wise Breakdown */}
        {results && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Year-wise Breakdown</h2>
            <div className="card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Year</th>
                      <th className="text-right py-2">SIP Amount</th>
                      <th className="text-right py-2">Annual Investment</th>
                      <th className="text-right py-2">Cumulative Investment</th>
                      <th className="text-right py-2">Maturity Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.yearlyBreakdown.map((year, index) => (
                      <tr key={index} className="border-b">
                        <td className="py-2 font-medium">{year.year}</td>
                        <td className="text-right py-2">₹{year.sipAmount.toLocaleString()}</td>
                        <td className="text-right py-2">₹{year.yearlyInvestment.toLocaleString()}</td>
                        <td className="text-right py-2">₹{year.cumulativeInvestment.toLocaleString()}</td>
                        <td className="text-right py-2 font-semibold text-green-600">₹{year.cumulativeFutureValue.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Benefits */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-3xl mb-4">📈</div>
            <h3 className="font-semibold mb-2">Beat Inflation</h3>
            <p className="text-gray-600 text-sm">Increase your investment amount to counter inflation and maintain purchasing power.</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-4">💰</div>
            <h3 className="font-semibold mb-2">Wealth Acceleration</h3>
            <p className="text-gray-600 text-sm">Gradually increase your SIP amount to accelerate your wealth creation journey.</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-4">🎯</div>
            <h3 className="font-semibold mb-2">Goal Achievement</h3>
            <p className="text-gray-600 text-sm">Reach your financial goals faster with systematic step-up in investments.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepUpSIPCalculator;