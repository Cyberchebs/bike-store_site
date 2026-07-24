// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { BikeConfigProvider } from './context/bikeConfigContext';

import Nav from './components/Nav';
import Hero from './components/Hero';
import Models from './components/Models';
import Configurator from './components/Configurator';
import Geometry from './components/Geometry';
import Story from './components/Story';
import Footer from './components/Footer';
import CustomizePage from './pages/CustomizePage';
import CheckoutPage from './pages/CheckoutPage';

gsap.registerPlugin(ScrollTrigger);

function HomePage() {
  return (
    <>
      <Hero />
      <Models />
      <Configurator />
      <Geometry />
      <Story />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BikeConfigProvider>
      <BrowserRouter>
        <Nav />
       <Routes>
  <Route path="/" element={<HomePage />} />
    <Route path="/customize" element={<CustomizePage />} />
    <Route path="/checkout" element={<CheckoutPage />} />
  </Routes>
      </BrowserRouter>
    </BikeConfigProvider>
  );
}