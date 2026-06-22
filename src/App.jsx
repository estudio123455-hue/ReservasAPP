import React from 'react';
import Header from './components/Header';
import Hero from './components/ServiceSelection';
import TrustBar from './components/DateSelection';
import Services from './components/TimeSelection';
import WhyChooseUs from './components/CustomerNameInput';
import Testimonials from './components/Summary';
import ServiceArea from './components/WhatsAppButton';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustBar />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <ServiceArea />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
