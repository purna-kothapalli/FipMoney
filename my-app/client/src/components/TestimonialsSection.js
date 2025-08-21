import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      comment: 'FipMoney made gold investment so simple! I started with just ₹500 and now have a solid portfolio. The app is user-friendly and transparent.',
      investment: '₹25,000',
      returns: '+18%'
    },
    {
      name: 'Rajesh Kumar',
      location: 'Delhi',
      rating: 5,
      comment: 'Best platform for digital gold investment. The SIP feature helps me invest regularly without thinking. Great returns so far!',
      investment: '₹50,000',
      returns: '+22%'
    },
    {
      name: 'Anita Patel',
      location: 'Bangalore',
      rating: 5,
      comment: 'I love the round-off feature! My spare change is automatically invested in gold. It\'s like saving without even realizing it.',
      investment: '₹15,000',
      returns: '+15%'
    }
  ];

  return (
    <section className="section bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in">
            What Our <span className="text-gold">Investors</span> Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in">
            Join thousands of satisfied investors who have built wealth with FipMoney's 
            digital gold investment platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-gray-50 rounded-2xl p-6 hover-lift animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-gold text-lg">⭐</span>
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-700 mb-6 italic">
                "{testimonial.comment}"
              </p>

              {/* User Info */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-gray-800">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.location}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Invested</div>
                  <div className="font-semibold text-gray-800">{testimonial.investment}</div>
                </div>
              </div>

              {/* Returns */}
              <div className="mt-4 bg-green-100 rounded-lg p-3 text-center">
                <div className="text-sm text-gray-600 mb-1">Returns</div>
                <div className="text-lg font-bold text-green-600">{testimonial.returns}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-gold rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-8">Trusted by Millions</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold mb-2">5L+</div>
              <div className="text-sm opacity-90">Happy Investors</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">₹500Cr+</div>
              <div className="text-sm opacity-90">Gold Invested</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">4.9/5</div>
              <div className="text-sm opacity-90">App Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">99.9%</div>
              <div className="text-sm opacity-90">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;