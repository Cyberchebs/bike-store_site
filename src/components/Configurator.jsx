import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { SWATCHES } from '../constants/bikeData';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import BmxWireframe from '../3dcomponents/WiredBmx';



export default function Configurator() {
  const [active, setActive] = useState(0);
  const configFrameRef = useRef(null);
  const sectionRef = useRef(null);
 

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } }
      );
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!configFrameRef.current) return;
    const color = SWATCHES[active].hex;
    gsap.to(configFrameRef.current.querySelectorAll('path'), {
      stroke: color === '#F7F7F5' ? '#e9eaec' : color,
      duration: 0.4,
    });
  }, [active]);

  


  return (
    <section id="configure" className="px-6 md:px-10">
      <div
        ref={sectionRef}
        className="rounded-[28px] px-7 py-16 md:px-14 md:py-24"
        style={{ background: 'var(--graphite)', color: 'var(--paper)' }}
      >
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <div>
            <div className="text-xs uppercase tracking-widest mb-3.5" style={{ fontFamily: 'var(--font-mono)', color: '#8f9297' }}>
              02 — Configure
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold">Every finish, tuned live.</h2>
            <p className="text-sm max-w-[280px] mt-3.5" style={{ color: '#8f9297' }}>
              Choose a frame color, and every panel below updates in real time — no page reloads, no guessing what it'll look like.
            </p>

            {/* <div className="flex gap-3.5 mt-9">
              {SWATCHES.map((sw, i) => (
                <button
                  key={sw.name}
                  onClick={() => setActive(i)}
                  aria-label={sw.name}
                  className="w-10 h-10 rounded-full border-2 transition-transform duration-200"
                  style={{
                    background: sw.hex,
                    borderColor: active === i ? 'var(--paper)' : 'rgba(255,255,255,0.15)',
                    transform: active === i ? 'scale(1.15)' : 'scale(1)',
                  }}
                />
              ))}
            </div> */}

            <div className="text-[13px] mt-10" style={{ fontFamily: 'var(--font-mono)', color: '#c9cbce' }}>
              {[
                ['Frame', 'Roadster RD-01'],
                ['Size', '56cm'],
                ['Groupset', 'Shimano 105'],
                ['Finish', SWATCHES[active].name],
                ['Weight', '8.9 kg'],
                ['Est. total', '$2,640'],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between border-b py-1.5" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                  <span>{label}</span>
                  <span style={{ color: 'var(--paper)' }}>{value}</span>
                </div>
              ))}
            </div>

          
          </div>

          <div className="aspect-square rounded-[20px] flex items-center justify-center overflow-hidden" style={{ background: '#101112' }}>
             <Canvas camera={{ position: [0, 1, 3], fov: 40 }} dpr={[1, 2]}>
              <ambientLight intensity={0.6} />
              <directionalLight position={[3, 5, 2]} intensity={1.4} />
              <Environment preset="city" />
              <BmxWireframe />
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  );
}