// src/pages/CustomizePage.jsx
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { useBikeConfig } from '../context/bikeConfigContext';
import { SWATCHES } from '../constants/bikeData';
import { useNavigate } from 'react-router-dom';

const TEXTURES = [
  { id: 'metallic', label: 'Metallic' },
  { id: 'carbon', label: 'Carbon Fibre' },
];

export default function CustomizePage() {

    const navigate = useNavigate();
  const {
    selectedModel,
    frameColor,
    rimColor,
    frameTexture,
    setFrameColor,
    setRimColor,
    setFrameTexture,
    saveOrderToStorage,
  } = useBikeConfig();

  

  if (!selectedModel) {
    return (
      <div className="py-32 px-6 text-center">
        <p>No bike selected yet — head back and pick a model.</p>
      </div>
    );
  }

   

  const RIM_UNSUPPORTED_MODELS = ['GV-02']; // Mountain Bike index

   const handleCheckout = () => {
    saveOrderToStorage();
    navigate('/checkout');
  };

  return (
    <section className="py-24 px-6 md:px-10 grid md:grid-cols-2 gap-12">
      {/* 3D preview */}
      <div className="h-[70vh] rounded-[20px] overflow-hidden border" style={{ borderColor: 'var(--chrome)' }}>
        <Canvas className='h-full w-full' camera={{ position: [0, 1, 3], fov: 40 }} dpr={[1, 2]}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[3, 5, 2]} intensity={1.3} />
          <Environment preset="studio" />
          {selectedModel.model}
          <OrbitControls enablePan={false} />
        </Canvas>
      </div>

      {/* controls */}
      <div>
        <div className="text-xs" style={{ fontFamily: 'var(--font-mono)', color: 'var(--red)' }}>
          {selectedModel.index}
        </div>
        <h1 className="text-3xl font-semibold mb-8">{selectedModel.name}</h1>

        <ColorPicker label="Frame color" value={frameColor} onChange={setFrameColor} />
        {RIM_UNSUPPORTED_MODELS.includes(selectedModel.index)? <span>rim customization not available for this bike</span> : (
  <ColorPicker label="Rim color" value={rimColor} onChange={setRimColor} />

           
          )}

        <div className="mb-8">
          <div className="text-sm mb-3" style={{ color: 'var(--steel)' }}>Frame texture</div>
          <div className="flex gap-3">
            {TEXTURES.map((t) => (
              <button
                key={t.id}
                onClick={() => setFrameTexture(t.id)}
                className="px-4 py-2 rounded-full text-sm border transition-colors"
                style={{
                  borderColor: frameTexture === t.id ? 'var(--ink)' : 'var(--chrome)',
                  background: frameTexture === t.id ? 'var(--ink)' : 'transparent',
                  color: frameTexture === t.id ? '#fff' : 'inherit',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t" style={{ borderColor: 'var(--chrome)' }}>
          <div className="flex justify-between text-sm mb-6">
        <span>Base price</span>
        <span>{selectedModel.price}</span>
      </div>
      <button
        onClick={handleCheckout}
        className="w-full py-3.5 rounded-full text-sm font-medium"
        style={{ background: 'var(--ink)', color: '#fff' }}
      >
        Proceed to checkout
      </button>
        </div>
      </div>
    </section>
  );
}

function ColorPicker({ label, value, onChange }) {
  return (
    <div className="mb-8">
      <div className="text-sm mb-3" style={{ color: 'var(--steel)' }}>{label}</div>
      <div className="flex gap-3 items-center flex-wrap">
        {SWATCHES.map((s) => (
          <button
            key={s.hex}
            onClick={() => onChange(s.hex)}
            title={s.name}
            className="w-9 h-9 rounded-full border-2 transition-transform hover:scale-110"
            style={{
              background: s.hex,
              borderColor: value === s.hex ? 'var(--ink)' : 'transparent',
            }}
          />
        ))}
        {/* free-form picker for anything outside the preset swatches */}
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-9 h-9 rounded-full border-0 cursor-pointer bg-transparent"
        />
      </div>
    </div>
  );
}