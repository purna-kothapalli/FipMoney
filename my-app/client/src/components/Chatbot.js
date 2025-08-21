import React, { useState } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hi! I\'m your FipMoney assistant. How can I help you with your gold investment today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const quickActions = [
    'Gold prices today',
    'Start SIP investment',
    'Calculate returns',
    'How to buy gold?',
    'Account help'
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      type: 'user',
      text: inputMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage);
      setMessages(prev => [...prev, {
        type: 'bot',
        text: botResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  };

  const getBotResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('price') || lowerMessage.includes('rate')) {
      return 'Current gold price is ₹6,450 per gram (24kt). It\'s up by 2.5% today! Would you like to start investing?';
    } else if (lowerMessage.includes('sip') || lowerMessage.includes('investment')) {
      return 'You can start a Gold SIP with as little as ₹10 per day! Our SIP plans are flexible and help you build wealth systematically. Would you like me to help you calculate potential returns?';
    } else if (lowerMessage.includes('buy') || lowerMessage.includes('purchase')) {
      return 'Buying gold on FipMoney is super easy! You can purchase digital gold instantly through our app. The minimum purchase amount is just ₹1. Would you like to know about our current offers?';
    } else if (lowerMessage.includes('loan')) {
      return 'You can get instant loans against your gold holdings! We offer competitive interest rates starting from 12% per annum. The loan amount can be up to 75% of your gold value.';
    } else {
      return 'I\'d be happy to help you with that! For detailed assistance, you can also reach our customer support at 1800-123-4567 or email us at support@fipmoney.com. Is there anything specific about gold investment I can help you with?';
    }
  };

  const handleQuickAction = (action) => {
    setInputMessage(action);
    handleSendMessage();
  };

  return (
    <>
      {/* Chat Button */}
      <div 
        className="fixed bottom-6 right-6 z-50"
        style={{ zIndex: 1000 }}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-gradient-gold rounded-full shadow-lg flex items-center justify-center text-white text-xl hover-scale"
        >
          {isOpen ? '✕' : '💬'}
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-white rounded-2xl shadow-2xl border z-50 animate-fade-in">
          {/* Chat Header */}
          <div className="bg-gradient-gold text-white p-4 rounded-t-2xl">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                <span className="text-gold text-sm">🤖</span>
              </div>
              <div>
                <h3 className="font-semibold">FipMoney Assistant</h3>
                <p className="text-xs opacity-75">Online now</p>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs rounded-lg p-3 ${
                  message.type === 'user' 
                    ? 'bg-gold text-white' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${
                    message.type === 'user' ? 'text-yellow-100' : 'text-gray-500'
                  }`}>
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-t border-gray-200">
            <p className="text-xs text-gray-600 mb-2">Quick actions:</p>
            <div className="flex flex-wrap gap-1">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action)}
                  className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-full transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gold"
              />
              <button
                onClick={handleSendMessage}
                className="bg-gold text-white p-2 rounded-lg hover:bg-dark-gold transition-colors"
              >
                <span className="text-sm">→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;