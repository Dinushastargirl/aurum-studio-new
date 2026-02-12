
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import AboutPreview from './components/AboutPreview';
import TeamPreview from './components/TeamPreview';
import ServicesPreview from './components/ServicesPreview';
import CTASection from './components/CTASection';
import ContactPreview from './components/ContactPreview';
import CursorEffect from './components/CursorEffect';

// Internal Page Components
import AboutPage from './components/AboutPage';
import TeamPage from './components/TeamPage';
import ServicesPage from './components/ServicesPage';
import GalleryPage from './components/GalleryPage';
import BookingPage from './components/BookingPage';

const HomePage = () => (
  <>
    <Hero />
    <AboutPreview />
    <ServicesPreview />
    <TeamPreview />
    <CTASection />
    <ContactPreview />
  </>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans bg-brand-dark selection:bg-brand-gold selection:text-brand-black">
        {/* Global Interactions */}
        <CursorEffect />
        
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/book" element={<BookingPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
