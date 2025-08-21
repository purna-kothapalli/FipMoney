import React from 'react';

const AppDownloadSection = () => {
  return (
    <section className="section bg-gray-50">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slide-in-left">
            <h2 className="text-4xl font-bold mb-6">
              Download the <span className="text-gold">FipMoney</span> App
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Take your gold investment journey mobile. Track prices, manage your portfolio, 
              and invest on-the-go with our award-winning mobile app.
            </p>

            {/* Features List */}
            <ul className="space-y-4 mb-8">
              <li className="flex items-center">
                <div className="w-6 h-6 bg-gradient-gold rounded-full flex items-center justify-center mr-4">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Real-time gold price tracking</span>
              </li>
              <li className="flex items-center">
                <div className="w-6 h-6 bg-gradient-gold rounded-full flex items-center justify-center mr-4">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Instant buy and sell orders</span>
              </li>
              <li className="flex items-center">
                <div className="w-6 h-6 bg-gradient-gold rounded-full flex items-center justify-center mr-4">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Portfolio management tools</span>
              </li>
              <li className="flex items-center">
                <div className="w-6 h-6 bg-gradient-gold rounded-full flex items-center justify-center mr-4">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">SIP automation and alerts</span>
              </li>
            </ul>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#" 
                className="btn btn-primary btn-lg hover-lift flex items-center justify-center"
              >
                <span className="mr-3">📱</span>
                Download for iOS
              </a>
              <a 
                href="#" 
                className="btn btn-secondary btn-lg hover-lift flex items-center justify-center"
              >
                <span className="mr-3">🤖</span>
                Download for Android
              </a>
            </div>

            {/* QR Code */}
            <div className="mt-8 flex items-center">
              <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center mr-4">
                <div className="text-xs text-center">
                  <div>📱</div>
                  <div className="text-xs">QR Code</div>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Scan to download</p>
                <p className="text-xs text-gray-500">Available on iOS & Android</p>
              </div>
            </div>
          </div>

          {/* Right Content - App Preview */}
          <div className="animate-slide-in-right">
            <div className="relative max-w-md mx-auto">
              {/* Phone Mockup */}
              <div className="bg-black rounded-3xl p-4 shadow-2xl">
                <div className="bg-white rounded-2xl overflow-hidden">
                  {/* App Header */}
                  <div className="bg-gradient-gold p-4">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-2">
                          <span className="text-gold text-sm">₹</span>
                        </div>
                        <span className="font-semibold">FipMoney</span>
                      </div>
                      <div className="text-sm">📱</div>
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="p-4">
                    {/* Gold Price Widget */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Gold Price (24kt)</span>
                        <span className="text-green-600 text-sm">↗ +2.5%</span>
                      </div>
                      <div className="text-2xl font-bold text-gray-800">₹6,450</div>
                      <div className="text-xs text-gray-500">per gram</div>
                    </div>

                    {/* Portfolio Section */}
                    <div className="mb-4">
                      <h4 className="font-semibold mb-2 text-gray-800">Your Portfolio</h4>
                      <div className="bg-gradient-gold rounded-lg p-3 text-white text-center">
                        <div className="text-lg font-bold">₹25,650</div>
                        <div className="text-sm opacity-90">Total Value</div>
                        <div className="text-xs opacity-75">+18% returns</div>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-3">
                      <button className="bg-green-100 text-green-700 p-3 rounded-lg text-sm font-medium">
                        Buy Gold
                      </button>
                      <button className="bg-red-100 text-red-700 p-3 rounded-lg text-sm font-medium">
                        Sell Gold
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg animate-float">
                <span className="text-2xl">💰</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-full p-3 shadow-lg animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-2xl">📊</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;