// src/context/BikeConfigContext.jsx
import { createContext, useContext, useState, useMemo } from 'react';

const BikeConfigContext = createContext(null);

const DEFAULT_CONFIG = {
  selectedModel: null,
  frameColor: '#14140F',
  rimColor: '#8A8D91',
  frameTexture: 'metallic', // 'metallic' | 'carbon'
};

const STORAGE_KEY = 'bikeCheckout'; // saved order, NOT live config

export function BikeConfigProvider({ children }) {
  const [config, setConfig] = useState(DEFAULT_CONFIG);

  const setSelectedModel = (model) =>
    setConfig((c) => ({ ...c, selectedModel: model }));

  const setFrameColor = (hex) =>
    setConfig((c) => ({ ...c, frameColor: hex }));

  const setRimColor = (hex) =>
    setConfig((c) => ({ ...c, rimColor: hex }));

  const setFrameTexture = (texture) =>
    setConfig((c) => ({ ...c, frameTexture: texture }));

  // "Configure →" always calls this before setSelectedModel
  const resetConfig = () => setConfig(DEFAULT_CONFIG);

  // Saves the CURRENT config as a checkout order into localStorage.
  // selectedModel is a React element in MODELS (has a .model field that's JSX),
  // so we only persist the serializable bits — name/price/index — not the element itself.
  const saveOrderToStorage = () => {
    const order = {
      modelIndex: config.selectedModel?.index ?? null,
      modelName: config.selectedModel?.name ?? null,
      modelPrice: config.selectedModel?.price ?? null,
      frameColor: config.frameColor,
      rimColor: config.rimColor,
      frameTexture: config.frameTexture,
      savedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
      return order;
    } catch (err) {
      console.error('Failed to save order to localStorage', err);
      return null;
    }
  };

  const getSavedOrder = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      console.error('Failed to read saved order', err);
      return null;
    }
  };

  const clearSavedOrder = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.error('Failed to clear saved order', err);
    }
  };

  const value = useMemo(
    () => ({
      ...config,
      setSelectedModel,
      setFrameColor,
      setRimColor,
      setFrameTexture,
      resetConfig,
      saveOrderToStorage,
      getSavedOrder,
      clearSavedOrder,
    }),
    [config]
  );

  return (
    <BikeConfigContext.Provider value={value}>
      {children}
    </BikeConfigContext.Provider>
  );
}

export function useBikeConfig() {
  const ctx = useContext(BikeConfigContext);
  if (!ctx) {
    throw new Error('useBikeConfig must be used within a BikeConfigProvider');
  }
  return ctx;
}