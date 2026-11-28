import React from 'react';
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Advantages from './sections/Advantages';
import HowItWorks from './sections/HowItWorks';
import Marketplaces from './sections/Marketplaces';
import Tariffs from './sections/Tariffs';
import MobileApp from './sections/MobileApp';
import Branches from './sections/Branches';
import Contacts from './sections/Contacts';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Advantages />
        <HowItWorks />
        <Marketplaces />
        <Tariffs />
        <MobileApp />
        <Branches />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
