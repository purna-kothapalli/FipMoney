import React from 'react';

const AboutUs = ({ onBack }) => {
  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO & Founder',
      description: 'Former investment banker with 15+ years of experience in fintech and digital gold.',
      image: '👨‍💼'
    },
    {
      name: 'Priya Sharma',
      role: 'CTO',
      description: 'Technology expert with expertise in blockchain and secure financial systems.',
      image: '👩‍💻'
    },
    {
      name: 'Amit Patel',
      role: 'Head of Product',
      description: 'Product strategist focused on creating user-friendly investment solutions.',
      image: '👨‍💻'
    },
    {
      name: 'Sneha Reddy',
      role: 'Head of Marketing',
      description: 'Digital marketing specialist with experience in fintech customer acquisition.',
      image: '👩‍💼'
    }
  ];

  const milestones = [
    {
      year: '2020',
      title: 'Company Founded',
      description: 'FipMoney was founded with the vision to democratize gold investment in India'
    },
    {
      year: '2021',
      title: 'First 10K Users',
      description: 'Reached our first milestone of 10,000 users within 6 months of launch'
    },
    {
      year: '2022',
      title: 'SEBI Compliance',
      description: 'Achieved full SEBI compliance and regulatory approvals for digital gold trading'
    },
    {
      year: '2023',
      title: '₹100 Cr+ Invested',
      description: 'Crossed ₹100 crores in total gold investments from our users'
    },
    {
      year: '2024',
      title: '5L+ Users',
      description: 'Reached 5 lakh registered users and expanding to new cities across India'
    }
  ];

  const values = [
    {
      icon: '🔒',
      title: 'Security First',
      description: 'We prioritize the security of your investments with bank-level encryption and secure vaults.'
    },
    {
      icon: '💎',
      title: 'Transparency',
      description: 'Complete transparency in pricing, fees, and all transactions with real-time tracking.'
    },
    {
      icon: '🎯',
      title: 'Customer Success',
      description: 'Our success is measured by helping our customers achieve their financial goals.'
    },
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'Constantly innovating to make gold investment more accessible and user-friendly.'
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
            <h1 className="text-3xl font-bold text-gray-800">About Us</h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-gold text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">Empowering India's Digital Gold Journey</h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            FipMoney is India's fastest-growing digital gold investment platform, making gold investment 
            accessible, secure, and profitable for everyone.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="card">
              <h2 className="text-3xl font-bold mb-6 text-gold">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To democratize gold investment in India by providing a secure, transparent, and 
                user-friendly platform that allows anyone to start investing in digital gold with 
                just ₹1. We believe everyone should have access to gold as a wealth preservation tool.
              </p>
            </div>
            
            <div className="card">
              <h2 className="text-3xl font-bold mb-6 text-gold">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To become India's most trusted digital gold platform, helping millions of Indians 
                build long-term wealth through systematic gold investment. We envision a future where 
                gold investment is as easy as sending a message.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded in 2020 by a team of fintech experts and gold industry veterans, FipMoney was born 
              out of a simple idea: make gold investment accessible to every Indian. We noticed that 
              traditional gold investment was complicated, expensive, and often unsafe. Our founders 
              combined their expertise in technology and finance to create a platform that removes 
              these barriers and makes gold investment simple, secure, and affordable.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {milestone.year}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card text-center hover-lift">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <div className="text-gold font-medium mb-4">{member.role}</div>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card text-center hover-lift">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-gold text-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">5L+</div>
              <div className="text-lg opacity-90">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">₹500Cr+</div>
              <div className="text-lg opacity-90">Gold Invested</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-lg opacity-90">Cities Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-lg opacity-90">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Growing Community</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Become part of India's largest digital gold investment community and start your 
            wealth building journey today.
          </p>
          <button className="btn btn-primary btn-lg">
            Start Investing Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;