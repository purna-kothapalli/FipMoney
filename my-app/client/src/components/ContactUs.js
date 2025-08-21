import React, { useState } from 'react';

const ContactUs = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Thank you for your message! We will get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        category: 'general',
        message: ''
      });
    } catch (error) {
      alert('Error sending message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: '📞',
      title: 'Phone Support',
      description: 'Call us for immediate assistance',
      contact: '1800-123-4567',
      availability: 'Mon-Fri 9AM-6PM IST'
    },
    {
      icon: '✉️',
      title: 'Email Support',
      description: 'Send us an email for detailed queries',
      contact: 'support@fipmoney.com',
      availability: 'Response within 24 hours'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      description: 'Chat with our support team',
      contact: 'Available on website',
      availability: '24/7 Available'
    },
    {
      icon: '📍',
      title: 'Office Address',
      description: 'Visit our office',
      contact: 'Mumbai, Maharashtra, India',
      availability: 'Mon-Fri 9AM-6PM IST'
    }
  ];

  const categories = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'investment', label: 'Investment Related' },
    { value: 'technical', label: 'Technical Support' },
    { value: 'billing', label: 'Billing & Payments' },
    { value: 'account', label: 'Account Issues' },
    { value: 'feedback', label: 'Feedback & Suggestions' }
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
            <h1 className="text-3xl font-bold text-gray-800">Contact Us</h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-gold text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">Get in Touch with Us</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Have questions about digital gold investment? Need help with your account? 
            Our customer support team is here to help you 24/7.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">How to Reach Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <div key={index} className="card text-center hover-lift">
                <div className="text-4xl mb-4">{method.icon}</div>
                <h3 className="text-xl font-semibold mb-4">{method.title}</h3>
                <p className="text-gray-600 mb-4">{method.description}</p>
                <div className="font-semibold text-gold mb-2">{method.contact}</div>
                <div className="text-sm text-gray-500">{method.availability}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and we'll get back to you as soon as possible. 
                  Please provide as much detail as possible so we can assist you better.
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Customer Support Hours</h3>
                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM IST</p>
                    <p className="text-gray-600">Saturday: 9:00 AM - 2:00 PM IST</p>
                    <p className="text-gray-600">Sunday: Closed</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Emergency Support</h3>
                    <p className="text-gray-600">For urgent account issues, call our 24/7 helpline</p>
                    <p className="font-semibold text-gold">1800-123-4567</p>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Category *</label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold"
                      >
                        {categories.map((category) => (
                          <option key={category.value} value={category.value}>
                            {category.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold"
                      placeholder="Enter the subject"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold"
                      placeholder="Describe your query or issue in detail"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn btn-primary btn-lg"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="card">
                <h3 className="font-semibold mb-2">How do I start investing in digital gold?</h3>
                <p className="text-gray-600">You can start investing with just ₹1. Simply create an account, complete KYC verification, and begin your investment journey.</p>
              </div>
              
              <div className="card">
                <h3 className="font-semibold mb-2">Is my gold safe and secure?</h3>
                <p className="text-gray-600">Yes, your gold is stored in SEBI-regulated vaults with complete insurance coverage. We use bank-level security for all transactions.</p>
              </div>
              
              <div className="card">
                <h3 className="font-semibold mb-2">How can I sell my gold?</h3>
                <p className="text-gray-600">You can sell your gold anytime through our app or website. The money will be transferred to your bank account within 24 hours.</p>
              </div>
              
              <div className="card">
                <h3 className="font-semibold mb-2">What are the charges for gold investment?</h3>
                <p className="text-gray-600">There are no storage charges or hidden fees. We charge a minimal spread on buy/sell transactions, which is clearly mentioned upfront.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;