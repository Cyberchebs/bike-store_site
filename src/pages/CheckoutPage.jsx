// src/pages/CheckoutPage.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { MODELS, SWATCHES } from '../constants/bikeData';
import { useBikeConfig } from '../context/bikeConfigContext';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { getSavedOrder, clearSavedOrder } = useBikeConfig();
  const [order, setOrder] = useState(null);
  const [placed, setPlaced] = useState(false);

  // Load whatever was saved on mount — this is what makes it survive a refresh
  useEffect(() => {
    const saved = getSavedOrder();
    setOrder(saved);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!order) {
    return (
      <div className="py-32 px-6 text-center">
        <p className="mb-4">No saved order found.</p>
        <button onClick={() => navigate('/')} className="text-sm underline">
          Back to models
        </button>
      </div>
    );
  }

  // Re-hydrate the live 3D model element from MODELS using the stored index —
  // this is why we didn't try to persist the JSX element directly.
  const modelDef = MODELS.find((m) => m.index === order.modelIndex);

  const frameSwatch = SWATCHES.find((s) => s.hex === order.frameColor);
  const rimSwatch = SWATCHES.find((s) => s.hex === order.rimColor);

  const handlePlaceOrder = () => {
    // In a real app: send `order` to your backend / payment provider here.
    setPlaced(true);
    clearSavedOrder();
  };

  if (placed) {
    return (
      <div className="py-32 px-6 text-center max-w-md mx-auto">
        <h1 className="text-2xl font-semibold mb-3">Order placed 🎉</h1>
        <p className="text-sm mb-8" style={{ color: 'var(--steel)' }}>
          Your {order.modelName} is queued for build. We'll email you a confirmation.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-full text-sm"
          style={{ background: 'var(--ink)', color: '#fff' }}
        >
          Back to home
        </button>
      </div>
    );
  }

  return (
    <section className="py-24 px-6 md:px-10 grid md:grid-cols-2 gap-12">
      <div className="h-[60vh] rounded-[20px] overflow-hidden border" style={{ borderColor: 'var(--chrome)' }}>
        {modelDef ? (
          <Canvas camera={{ position: [0, 1, 3], fov: 40 }} dpr={[1, 2]}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[3, 5, 2]} intensity={1.3} />
            <Environment preset="studio" />
            {modelDef.model}
            <OrbitControls enablePan={false} />
          </Canvas>
        ) : (
          <div className="h-full flex items-center justify-center text-sm" style={{ color: 'var(--steel)' }}>
            Preview unavailable
          </div>
        )}
      </div>

      <div>
        <h1 className="text-3xl font-semibold mb-8">Checkout</h1>

        <div className="space-y-4 mb-10 text-sm">
          <Row label="Model" value={order.modelName} />
          <Row label="Frame color" value={frameSwatch?.name ?? order.frameColor} swatch={order.frameColor} />
          <Row label="Rim color" value={rimSwatch?.name ?? order.rimColor} swatch={order.rimColor} />
          <Row label="Frame finish" value={order.frameTexture === 'carbon' ? 'Carbon Fibre' : 'Metallic'} />
          <Row label="Price" value={order.modelPrice} />
        </div>

        <button
          onClick={handlePlaceOrder}
          className="w-full py-3.5 rounded-full text-sm font-medium"
          style={{ background: 'var(--red)', color: '#fff' }}
        >
          Place order
        </button>
      </div>
    </section>
  );
}

function Row({ label, value, swatch }) {
  return (
    <div className="flex justify-between items-center pb-3 border-b" style={{ borderColor: 'var(--chrome)' }}>
      <span style={{ color: 'var(--steel)' }}>{label}</span>
      <span className="flex items-center gap-2 font-medium">
        {swatch && (
          <span
            className="w-4 h-4 rounded-full border"
            style={{ background: swatch, borderColor: 'var(--chrome)' }}
          />
        )}
        {value}
      </span>
    </div>
  );
}