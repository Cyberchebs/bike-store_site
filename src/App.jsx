// src/App.jsx
import { useCallback, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { BikeConfigProvider } from './context/bikeConfigContext';

import AssetLoader from './components/AssetLoader';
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

function HomePage({ assetsReady }) {
  return (
    <>
      <Hero assetsReady={assetsReady} />
      <Models />
      <Configurator />
      <Geometry />
      <Story />
      <Footer />
    </>
  );
}

export default function App() {
  const [assetsReady, setAssetsReady] = useState(false);
  const handleAssetsReady = useCallback(() => setAssetsReady(true), []);

  return (
    <BikeConfigProvider>
      <BrowserRouter>
        <AssetLoader onReady={handleAssetsReady} />
        <Nav />
        <Routes>
          <Route path="/" element={<HomePage assetsReady={assetsReady} />} />
          <Route path="/customize" element={<CustomizePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </BrowserRouter>
    </BikeConfigProvider>
  );
}