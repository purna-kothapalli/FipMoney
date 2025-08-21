# FipMoney - Digital Gold Investment Platform

A full-stack application for digital gold and silver investment with SIP capabilities, built with React.js frontend and Node.js backend.

## 🌟 Features

### Investment Features
- **Digital Gold Investment** - Buy, sell, and store 24kt pure gold digitally
- **Digital Silver Investment** - Invest in 99.9% pure silver
- **SIP (Systematic Investment Plan)** - Automated regular investments
- **Instant Loans** - Get loans against your gold holdings
- **Round-off Savings** - Automatic spare change investment

### Calculators
- **SIP Calculator** - Calculate systematic investment returns
- **Gold SIP Calculator** - Plan your gold investment journey
- **Gold Loan Calculator** - Check loan eligibility against gold
- **Step-up SIP Calculator** - Progressive investment planning

### Platform Features
- **Real-time Gold/Silver Rates** - Live market prices
- **Secure Vault Storage** - SEBI-regulated storage facilities
- **Portfolio Management** - Track and manage investments
- **Mobile Responsive** - Optimized for all devices
- **24/7 Customer Support** - AI-powered chatbot assistance

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18.0.0 or higher)
- **npm** (v8.0.0 or higher)
- **Git** (for cloning the repository)

### Installation & Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd my-app
```

2. **Quick Start with Script**
```bash
# Make the start script executable
chmod +x start.sh

# Run the application
./start.sh
```

3. **Manual Setup (Alternative)**

**Start the backend server:**
```bash
cd server
npm install
npm start
```

**Start the frontend (in a new terminal):**
```bash
cd client
npm install
npm start
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health
- **API Documentation**: http://localhost:5000/api-docs

## 📁 Project Structure

```
my-app/
├── client/                 # React.js Frontend
│   ├── public/            # Static assets
│   ├── src/              # Source code
│   │   ├── components/   # React components
│   │   ├── styles/       # CSS stylesheets
│   │   ├── App.js        # Main App component
│   │   └── index.js      # Entry point
│   └── package.json      # Client dependencies
├── server/                # Node.js Backend
│   ├── routes/           # API routes
│   │   └── api.js        # API endpoints
│   ├── server.js         # Express server
│   ├── .env.example      # Environment variables template
│   └── package.json      # Server dependencies
├── logs/                  # Application logs
├── start.sh              # Quick start script
└── README.md             # Documentation
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **Plain CSS** - Custom styling without external frameworks
- **Responsive Design** - Mobile-first approach
- **Progressive Web App** - PWA capabilities

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger
- **Body Parser** - Request body parsing

### Development Tools
- **npm** - Package management
- **nodemon** - Development server auto-restart
- **ESLint** - Code linting (optional)
- **Prettier** - Code formatting (optional)

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` in the server directory and configure:

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# Client Configuration  
CLIENT_URL=http://localhost:3000

# Feature Flags
ENABLE_RATE_LIMITING=true
ENABLE_REQUEST_LOGGING=true
ENABLE_CORS=true
```

### Port Configuration

- **Frontend**: Port 3000 (configurable in client/package.json)
- **Backend**: Port 5000 (configurable via PORT environment variable)

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Gold Rates Endpoints
- `GET /api/gold-rates` - Current gold and silver rates
- `GET /api/gold-rates/history` - Historical price data

### Investment Endpoints
- `POST /api/invest` - Create investment order
- `POST /api/sell` - Sell gold/silver
- `GET /api/portfolio/:userId` - User portfolio

### Calculator Endpoints
- `POST /api/calculate-sip` - SIP return calculations
- `POST /api/calculate-gold-sip` - Gold SIP calculations
- `POST /api/calculate-loan` - Loan eligibility

### Support Endpoints
- `POST /api/contact` - Contact form submission
- `POST /api/newsletter` - Newsletter subscription
- `GET /api/faqs` - Frequently asked questions

### System Endpoints
- `GET /health` - Server health check
- `GET /api-docs` - API documentation
- `GET /api/market-status` - Market status

## 🔐 Security Features

- **Helmet.js** - Security headers
- **CORS** - Cross-origin request handling
- **Rate Limiting** - Request throttling
- **Input Validation** - Request data validation
- **Error Handling** - Secure error responses

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop** - Full-featured experience
- **Tablet** - Touch-optimized interface
- **Mobile** - Mobile-first design
- **PWA** - Progressive Web App capabilities

## 🎨 UI/UX Features

- **Golden Theme** - Premium gold-inspired design
- **Smooth Animations** - CSS-based animations
- **Interactive Elements** - Hover effects and transitions
- **Loading States** - User-friendly loading indicators
- **Error Handling** - Graceful error messages

## 🚧 Development

### Adding New Features

1. **Frontend Components** - Add to `client/src/components/`
2. **API Endpoints** - Add to `server/routes/api.js`
3. **Styles** - Add to `client/src/styles/App.css`

### Code Style

- Use functional React components with hooks
- Follow REST API conventions for endpoints
- Implement proper error handling
- Add input validation for all forms
- Use semantic HTML elements

### Testing

Run the health check endpoint to verify the server:
```bash
curl http://localhost:5000/health
```

Test API endpoints:
```bash
# Get gold rates
curl http://localhost:5000/api/gold-rates

# Calculate SIP
curl -X POST http://localhost:5000/api/calculate-sip \
  -H "Content-Type: application/json" \
  -d '{"monthlyAmount": 5000, "period": 5, "expectedReturn": 12}'
```

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Kill processes on ports 3000/5000: `lsof -ti:3000 | xargs kill -9`
   - Use different ports in configuration

2. **Dependencies Issues**
   - Delete `node_modules` and run `npm install` again
   - Clear npm cache: `npm cache clean --force`

3. **Server Not Starting**
   - Check if Node.js version is 18+
   - Verify all environment variables are set
   - Check server logs for error details

4. **Frontend Not Loading**
   - Ensure backend is running first
   - Check browser console for errors
   - Verify proxy configuration in package.json

### Logs

- **Server Logs** - Check terminal output or `logs/` directory
- **Client Logs** - Check browser developer console
- **Network Logs** - Monitor network tab in browser dev tools

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

- **Email**: support@fipmoney.com
- **Phone**: 1800-123-4567
- **Hours**: Mon-Fri 9AM-6PM IST
- **Chat**: Available on the platform

## 🔄 Version History

- **v1.0.0** - Initial release with core features
  - Digital gold/silver investment
  - SIP calculators
  - Basic portfolio management
  - Mobile responsive design

## 🎯 Roadmap

- [ ] Real-time notifications
- [ ] Advanced portfolio analytics
- [ ] Mobile app (React Native)
- [ ] Cryptocurrency integration
- [ ] Social investment features
- [ ] Advanced security features

---

**Built with ❤️ by the FipMoney Team**

*Empowering Indians to invest in digital gold and build long-term wealth through systematic investment plans.*