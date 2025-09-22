
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Section from './components/Section';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import StructuredData from './components/StructuredData';
import { SECTIONS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 overflow-x-hidden">
      <StructuredData />
      <Header />
      <main>
        <Hero />
        {SECTIONS.map((section) => (
          <Section key={section.id} {...section} />
        ))}
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;
