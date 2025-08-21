import React, { useState } from 'react';
import './styles/App.css';

// Import all components
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';
import FeaturesSection from './components/FeaturesSection';
import BenefitsSection from './components/BenefitsSection';
import TestimonialsSection from './components/TestimonialsSection';
import AppDownloadSection from './components/AppDownloadSection';
import Chatbot from './components/Chatbot';

// Page components
import DigitalGold from './components/DigitalGold';
import DigitalSilver from './components/DigitalSilver';
import Loans from './components/Loans';
import RoundOff from './components/RoundOff';
import ContactUs from './components/ContactUs';
import AboutUs from './components/AboutUs';
import HelpCenter from './components/HelpCenter';

// Calculator components
import SIPCalculator from './components/SIPCalculator';
import GoldSIPCalculator from './components/GoldSIPCalculator';
import GoldLoanCalculator from './components/GoldLoanCalculator';
import StepUpSIPCalculator from './components/StepUpSIPCalculator';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'digital-gold':
        return <DigitalGold onBack={() => handleNavigate('home')} />;
      case 'digital-silver':
        return <DigitalSilver onBack={() => handleNavigate('home')} />;
      case 'loans':
        return <Loans onBack={() => handleNavigate('home')} />;
      case 'round-off':
        return <RoundOff onBack={() => handleNavigate('home')} />;
      case 'sip-calculator':
        return <SIPCalculator onBack={() => handleNavigate('home')} />;
      case 'gold-sip-calculator':
        return <GoldSIPCalculator onBack={() => handleNavigate('home')} />;
      case 'gold-loan-calculator':
        return <GoldLoanCalculator onBack={() => handleNavigate('home')} />;
      case 'step-up-sip-calculator':
        return <StepUpSIPCalculator onBack={() => handleNavigate('home')} />;
      case 'contact-us':
        return <ContactUs onBack={() => handleNavigate('home')} />;
      case 'about-us':
        return <AboutUs onBack={() => handleNavigate('home')} />;
      case 'help-center':
        return <HelpCenter onBack={() => handleNavigate('home')} />;
      default:
        return (
          <>
            <HeroSection onNavigate={handleNavigate} />
            <HowItWorksSection />
            <FeaturesSection onNavigate={handleNavigate} />
            <BenefitsSection />
            <TestimonialsSection />
            <AppDownloadSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      
      <main>
        {renderPage()}
      </main>
      
      <Footer onNavigate={handleNavigate} />
      <Chatbot />
    </div>
  );
}

export default App;