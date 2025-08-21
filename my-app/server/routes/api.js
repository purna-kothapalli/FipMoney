const express = require('express');
const router = express.Router();

// Middleware for request validation
const validateRequest = (requiredFields) => {
  return (req, res, next) => {
    const missingFields = requiredFields.filter(field => !req.body[field]);
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`,
        requiredFields,
        received: Object.keys(req.body)
      });
    }
    next();
  };
};

// Middleware for authentication simulation
const authenticateUser = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please provide a valid Bearer token.',
      example: 'Authorization: Bearer your-token-here'
    });
  }
  
  // Simulate user authentication (in real app, verify JWT token)
  req.user = {
    id: 'user123',
    email: 'user@example.com',
    name: 'Test User'
  };
  next();
};

// Test endpoint
router.get('/hello', (req, res) => {
  res.json({
    success: true,
    message: 'Hello from FipMoney API!',
    data: {
      platform: 'Digital Gold Investment Platform',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      features: [
        'Digital Gold Investment',
        'SIP Calculators',
        'Instant Loans',
        'Round-off Savings'
      ],
      status: 'Active'
    }
  });
});

// Authentication Routes
router.post('/auth/register', validateRequest(['email', 'password', 'name']), (req, res) => {
  const { email, password, name, phone } = req.body;
  
  // Simulate user registration
  const userId = `user_${Date.now()}`;
  const token = `token_${Math.random().toString(36).substr(2, 9)}`;
  
  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user: {
        id: userId,
        email,
        name,
        phone: phone || null,
        verified: false,
        createdAt: new Date().toISOString()
      },
      token,
      expiresIn: '24h'
    }
  });
});

router.post('/auth/login', validateRequest(['email', 'password']), (req, res) => {
  const { email, password } = req.body;
  
  // Simulate login verification
  if (email === 'demo@fipmoney.com' && password === 'demo123') {
    const token = `token_${Math.random().toString(36).substr(2, 9)}`;
    
    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: 'demo_user',
          email,
          name: 'Demo User',
          verified: true,
          portfolio: {
            totalValue: 125000,
            goldGrams: 15.5,
            silverGrams: 250
          }
        },
        token,
        expiresIn: '24h'
      }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials',
      hint: 'Use demo@fipmoney.com / demo123 for testing'
    });
  }
});

router.post('/auth/logout', authenticateUser, (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully',
    timestamp: new Date().toISOString()
  });
});

// Gold and Silver Rates
router.get('/gold-rates', (req, res) => {
  // Mock data with realistic fluctuations
  const baseGoldPrice = 6450;
  const baseSilverPrice = 78.45;
  const fluctuation = (Math.random() - 0.5) * 100; // ±50 price fluctuation
  
  const mockRates = {
    gold: {
      buy: Math.round((baseGoldPrice + fluctuation) * 100) / 100,
      sell: Math.round((baseGoldPrice + fluctuation - 25) * 100) / 100,
      change: Math.round(fluctuation * 100) / 100,
      changePercent: Math.round((fluctuation / baseGoldPrice) * 10000) / 100,
      lastUpdated: new Date().toISOString(),
      unit: 'per gram (24kt)',
      purity: '99.9%'
    },
    silver: {
      buy: Math.round((baseSilverPrice + (fluctuation * 0.1)) * 100) / 100,
      sell: Math.round((baseSilverPrice + (fluctuation * 0.1) - 0.65) * 100) / 100,
      change: Math.round((fluctuation * 0.1) * 100) / 100,
      changePercent: Math.round(((fluctuation * 0.1) / baseSilverPrice) * 10000) / 100,
      lastUpdated: new Date().toISOString(),
      unit: 'per gram (99.9%)',
      purity: '99.9%'
    },
    market: {
      status: 'OPEN',
      timezone: 'Asia/Kolkata',
      nextUpdate: new Date(Date.now() + 60000).toISOString() // Next minute
    }
  };

  res.json({
    success: true,
    message: 'Current precious metal rates',
    data: mockRates
  });
});

router.get('/gold-rates/history', (req, res) => {
  const { period = '1M', metal = 'gold' } = req.query;
  
  // Generate mock historical data
  const periods = {
    '1D': 24,   // 24 hours
    '1W': 7,    // 7 days
    '1M': 30,   // 30 days
    '3M': 90,   // 90 days
    '1Y': 365   // 365 days
  };
  
  const dataPoints = periods[period] || 30;
  const basePrice = metal === 'gold' ? 6450 : 78.45;
  const history = [];
  
  for (let i = dataPoints; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const variation = (Math.random() - 0.5) * (basePrice * 0.05); // ±5% variation
    const price = Math.round((basePrice + variation) * 100) / 100;
    
    history.push({
      date: date.toISOString().split('T')[0],
      timestamp: date.toISOString(),
      price,
      volume: Math.floor(Math.random() * 10000) + 1000
    });
  }
  
  res.json({
    success: true,
    message: `Historical ${metal} rates for ${period}`,
    data: {
      metal,
      period,
      dataPoints: history.length,
      history
    }
  });
});

// Investment Routes
router.post('/invest', authenticateUser, validateRequest(['amount', 'type', 'metal']), (req, res) => {
  const { amount, type, metal, sipFrequency } = req.body;
  
  if (amount < 1) {
    return res.status(400).json({
      success: false,
      message: 'Minimum investment amount is ₹1'
    });
  }
  
  const transactionId = `TXN${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
  const currentPrice = metal === 'gold' ? 6450 : 78.45;
  const quantity = Math.round((amount / currentPrice) * 1000) / 1000;
  
  res.json({
    success: true,
    message: 'Investment transaction initiated successfully',
    data: {
      transactionId,
      amount,
      type,
      metal,
      quantity: `${quantity} grams`,
      currentPrice: `₹${currentPrice}`,
      sipFrequency: sipFrequency || null,
      status: 'pending',
      expectedCompletion: new Date(Date.now() + 300000).toISOString(), // 5 minutes
      createdAt: new Date().toISOString(),
      fees: {
        transactionFee: 0,
        storageCharges: 0,
        total: amount
      }
    }
  });
});

router.post('/sell', authenticateUser, validateRequest(['quantity', 'metal']), (req, res) => {
  const { quantity, metal } = req.body;
  
  const transactionId = `SELL${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
  const currentPrice = metal === 'gold' ? 6425 : 77.80; // Slightly lower sell price
  const amount = Math.round(quantity * currentPrice * 100) / 100;
  
  res.json({
    success: true,
    message: 'Sell order initiated successfully',
    data: {
      transactionId,
      quantity: `${quantity} grams`,
      metal,
      sellPrice: `₹${currentPrice}`,
      totalAmount: `₹${amount}`,
      status: 'pending',
      expectedCompletion: new Date(Date.now() + 180000).toISOString(), // 3 minutes
      createdAt: new Date().toISOString(),
      fees: {
        sellingCharges: Math.round(amount * 0.005 * 100) / 100, // 0.5%
        netAmount: Math.round((amount * 0.995) * 100) / 100
      }
    }
  });
});

// Portfolio Management
router.get('/portfolio/:userId', authenticateUser, (req, res) => {
  const { userId } = req.params;
  
  // Mock portfolio data
  const mockPortfolio = {
    userId,
    summary: {
      totalValue: 125000,
      totalInvestment: 100000,
      totalReturns: 25000,
      returnPercentage: 25.0,
      lastUpdated: new Date().toISOString()
    },
    holdings: {
      gold: {
        quantity: 15.5,
        currentValue: 100000,
        averageBuyPrice: 6250,
        currentPrice: 6450,
        unrealizedGain: 3100,
        gainPercentage: 3.2
      },
      silver: {
        quantity: 250,
        currentValue: 25000,
        averageBuyPrice: 75,
        currentPrice: 78.45,
        unrealizedGain: 862.5,
        gainPercentage: 3.6
      }
    },
    recentTransactions: [
      {
        id: 'TXN1',
        date: '2024-01-15',
        type: 'buy',
        metal: 'gold',
        quantity: 5,
        price: 6200,
        amount: 31000,
        status: 'completed'
      },
      {
        id: 'TXN2',
        date: '2024-01-20',
        type: 'buy',
        metal: 'silver',
        quantity: 100,
        price: 74,
        amount: 7400,
        status: 'completed'
      }
    ],
    sipPlans: [
      {
        id: 'SIP1',
        metal: 'gold',
        monthlyAmount: 5000,
        frequency: 'monthly',
        status: 'active',
        nextInvestment: '2024-02-01',
        totalInvested: 50000,
        unitsAccumulated: 8.2
      }
    ]
  };

  res.json({
    success: true,
    message: 'Portfolio data retrieved successfully',
    data: mockPortfolio
  });
});

// Calculator Routes
router.post('/calculate-sip', validateRequest(['monthlyAmount', 'period', 'expectedReturn']), (req, res) => {
  const { monthlyAmount, period, expectedReturn } = req.body;

  if (monthlyAmount < 500 || period < 1 || expectedReturn < 1) {
    return res.status(400).json({
      success: false,
      message: 'Invalid input values',
      constraints: {
        monthlyAmount: 'Minimum ₹500',
        period: 'Minimum 1 year',
        expectedReturn: 'Minimum 1%'
      }
    });
  }

  // SIP calculation formula
  const monthlyRate = expectedReturn / 100 / 12;
  const totalMonths = period * 12;
  const futureValue = monthlyAmount * (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate));
  const totalInvestment = monthlyAmount * totalMonths;
  const totalReturns = futureValue - totalInvestment;

  res.json({
    success: true,
    message: 'SIP calculation completed successfully',
    data: {
      input: {
        monthlyAmount,
        period,
        expectedReturn
      },
      results: {
        totalInvestment: Math.round(totalInvestment),
        futureValue: Math.round(futureValue),
        totalReturns: Math.round(totalReturns),
        returnPercentage: Math.round((totalReturns / totalInvestment) * 10000) / 100,
        calculatedAt: new Date().toISOString()
      },
      breakdown: {
        yearlyBreakdown: Array.from({ length: period }, (_, year) => {
          const yearlyMonths = (year + 1) * 12;
          const yearlyFV = monthlyAmount * (((Math.pow(1 + monthlyRate, yearlyMonths) - 1) / monthlyRate) * (1 + monthlyRate));
          return {
            year: year + 1,
            totalInvestment: monthlyAmount * yearlyMonths,
            futureValue: Math.round(yearlyFV),
            returns: Math.round(yearlyFV - (monthlyAmount * yearlyMonths))
          };
        })
      }
    }
  });
});

router.post('/calculate-gold-sip', validateRequest(['monthlyAmount', 'period', 'expectedGrowth']), (req, res) => {
  const { monthlyAmount, period, expectedGrowth } = req.body;
  const currentGoldPrice = 6450;

  const totalMonths = period * 12;
  const totalInvestment = monthlyAmount * totalMonths;
  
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

  res.json({
    success: true,
    message: 'Gold SIP calculation completed successfully',
    data: {
      input: {
        monthlyAmount,
        period,
        expectedGrowth,
        currentGoldPrice
      },
      results: {
        totalInvestment: Math.round(totalInvestment),
        totalGoldGrams: Math.round(totalGold * 1000) / 1000,
        futureGoldPrice: Math.round(futureGoldPrice),
        futureValue: Math.round(futureValue),
        totalReturns: Math.round(totalReturns),
        returnPercentage: Math.round((totalReturns / totalInvestment) * 10000) / 100,
        calculatedAt: new Date().toISOString()
      }
    }
  });
});

router.post('/calculate-loan', authenticateUser, validateRequest(['goldQuantity', 'loanType']), (req, res) => {
  const { goldQuantity, loanType, tenure } = req.body;
  const currentGoldPrice = 6450;
  const goldValue = goldQuantity * currentGoldPrice;
  
  const loanTypes = {
    'super-loan': { ltv: 0.75, interestRate: 12, maxTenure: 36 },
    'instant-loan': { ltv: 0.70, interestRate: 15, maxTenure: 12 },
    'upi-loan': { ltv: 0.65, interestRate: 18, maxTenure: 6 }
  };
  
  const loanConfig = loanTypes[loanType];
  if (!loanConfig) {
    return res.status(400).json({
      success: false,
      message: 'Invalid loan type',
      availableTypes: Object.keys(loanTypes)
    });
  }
  
  const maxLoanAmount = Math.round(goldValue * loanConfig.ltv);
  const selectedTenure = tenure || loanConfig.maxTenure;
  const monthlyRate = loanConfig.interestRate / 100 / 12;
  const emi = Math.round((maxLoanAmount * monthlyRate * Math.pow(1 + monthlyRate, selectedTenure)) / (Math.pow(1 + monthlyRate, selectedTenure) - 1));
  
  res.json({
    success: true,
    message: 'Loan calculation completed successfully',
    data: {
      eligibility: {
        goldQuantity: `${goldQuantity} grams`,
        goldValue: `₹${goldValue.toLocaleString()}`,
        maxLoanAmount: `₹${maxLoanAmount.toLocaleString()}`,
        loanToValue: `${loanConfig.ltv * 100}%`
      },
      loanDetails: {
        type: loanType,
        interestRate: `${loanConfig.interestRate}% per annum`,
        tenure: `${selectedTenure} months`,
        emi: `₹${emi.toLocaleString()}`,
        totalPayable: `₹${(emi * selectedTenure).toLocaleString()}`,
        totalInterest: `₹${(emi * selectedTenure - maxLoanAmount).toLocaleString()}`
      },
      processingFee: Math.round(maxLoanAmount * 0.02), // 2% processing fee
      approvalTime: loanType === 'instant-loan' ? '15 minutes' : '24 hours'
    }
  });
});

// Support and Contact
router.post('/contact', validateRequest(['name', 'email', 'message']), (req, res) => {
  const { name, email, phone, subject, message, category } = req.body;

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email format'
    });
  }

  const ticketId = `FIP${Date.now()}`;
  
  // Mock contact form processing
  console.log('Contact Form Submission:', {
    ticketId,
    name,
    email,
    phone,
    subject,
    category,
    message,
    timestamp: new Date().toISOString()
  });

  res.json({
    success: true,
    message: 'Contact form submitted successfully',
    data: {
      ticketId,
      status: 'received',
      category: category || 'general',
      estimatedResponse: '24-48 hours',
      supportHours: 'Mon-Fri 9AM-6PM IST',
      submittedAt: new Date().toISOString()
    }
  });
});

router.post('/newsletter', validateRequest(['email']), (req, res) => {
  const { email } = req.body;

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email format'
    });
  }

  // Mock newsletter subscription
  console.log('Newsletter Subscription:', {
    email,
    timestamp: new Date().toISOString(),
    source: 'website'
  });

  res.json({
    success: true,
    message: 'Successfully subscribed to newsletter',
    data: {
      email,
      status: 'subscribed',
      subscribedAt: new Date().toISOString(),
      benefits: [
        'Daily gold price alerts',
        'Investment tips and insights',
        'Exclusive offers and updates',
        'Market analysis reports'
      ]
    }
  });
});

// FAQ Endpoint
router.get('/faqs', (req, res) => {
  const { category } = req.query;
  
  const faqCategories = {
    investment: [
      {
        question: 'What is digital gold?',
        answer: 'Digital gold allows you to buy, sell, and store gold electronically without physical possession. Each gram is backed by actual 24kt gold stored in secure vaults.'
      },
      {
        question: 'What is the minimum investment amount?',
        answer: 'You can start investing with as little as ₹1. There are no upper limits for investment.'
      }
    ],
    sip: [
      {
        question: 'How does Gold SIP work?',
        answer: 'Gold SIP allows you to invest a fixed amount regularly in digital gold. The amount is automatically deducted and converted to gold based on current market rates.'
      },
      {
        question: 'Can I modify or stop my SIP?',
        answer: 'Yes, you can modify the SIP amount, frequency, or stop it completely at any time without any penalties.'
      }
    ],
    security: [
      {
        question: 'Is my gold safe?',
        answer: 'Yes, your gold is stored in SEBI-regulated vaults with full insurance coverage. All transactions are backed by physical gold.'
      },
      {
        question: 'How is the purity verified?',
        answer: 'All gold is 24kt (99.9% pure) and comes with purity certificates from certified refineries.'
      }
    ]
  };
  
  const faqs = category ? faqCategories[category] || [] : Object.values(faqCategories).flat();
  
  res.json({
    success: true,
    message: 'FAQs retrieved successfully',
    data: {
      category: category || 'all',
      totalQuestions: faqs.length,
      faqs,
      categories: Object.keys(faqCategories)
    }
  });
});

// Market Status
router.get('/market-status', (req, res) => {
  const now = new Date();
  const hour = now.getHours();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  
  // Market is open Monday-Friday, 9 AM - 5 PM IST
  const isMarketOpen = day >= 1 && day <= 5 && hour >= 9 && hour < 17;
  
  res.json({
    success: true,
    data: {
      status: isMarketOpen ? 'OPEN' : 'CLOSED',
      currentTime: now.toISOString(),
      timezone: 'Asia/Kolkata',
      marketHours: {
        weekdays: '9:00 AM - 5:00 PM IST',
        weekends: 'Closed'
      },
      nextOpen: isMarketOpen ? null : 'Next business day at 9:00 AM IST',
      priceUpdates: isMarketOpen ? 'Real-time' : 'Last updated at market close'
    }
  });
});

// Error handling for this router
router.use((err, req, res, next) => {
  console.error('API Route Error:', err);
  res.status(500).json({
    success: false,
    message: 'API endpoint error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

module.exports = router;