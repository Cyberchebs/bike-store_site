// src/components/Models.js
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { MODELS } from '../constants/bikeData';
import { Canvas } from '@react-three/fiber';
import { useBikeConfig } from '../context/bikeConfigContext';

export default function Models() {
  const trackRef = useRef(null);
  const headRef = useRef(null);
  const navigate = useNavigate();
  const { setSelectedModel, resetConfig } = useBikeConfig();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: headRef.current, start: 'top 82%' } }
      );
      const cards = trackRef.current.querySelectorAll('.model-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: trackRef.current, start: 'top 80%' },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  const handleConfigure = (model) => {
    resetConfig();          // start each new bike with default colors
    setSelectedModel(model);
    navigate('/customize');
  };

  return (
    <section id="models" className="py-32 px-6 md:px-10">
      <div ref={headRef} className="flex justify-between items-end gap-6 flex-wrap mb-16">
        <div>
          <div className="text-xs uppercase tracking-widest mb-3.5" style={{ fontFamily: 'var(--font-mono)', color: 'var(--steel)' }}>
            01 — The range
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold max-w-[14ch]">Three frames. One shop floor.</h2>
        </div>
        <p className="text-sm max-w-[280px]" style={{ color: 'var(--steel)' }}>
          Each model ships as a blank canvas — geometry, groupset, and finish are yours to set on the next screen.
        </p>
      </div>

      <div ref={trackRef} className="flex gap-6 overflow-x-auto pb-2 [scrollbar-width:none]">
        {MODELS.map((m) => (
          <div
            key={m.index}
            onClick={() => handleConfigure(m)}
            className="model-card flex-none w-[340px] rounded-[20px] px-7 py-8 border transition-colors duration-300 hover:border-[var(--ink)] cursor-pointer"
            style={{ borderColor: 'var(--chrome)' }}
          >
            <div className="text-xs" style={{ fontFamily: 'var(--font-mono)', color: 'var(--red)' }}>
              {m.index}
            </div>
            <h3 className="text-2xl font-semibold my-4">{m.name}</h3>
            <p className="text-sm mb-7" style={{ color: 'var(--steel)' }}>
              {m.desc}
            </p>
            <div className="h-[120px] mb-6 flex items-end">
              <img className='h-[120px] object-cover w-[100%]' src={m.image} alt={m.name} />
            </div>
            <div
              className="flex justify-between items-center text-[13px] pt-4.5 border-t"
              style={{ fontFamily: 'var(--font-mono)', borderColor: 'var(--chrome)' }}
            >
              <span>{m.price}</span>
              <span style={{ color: 'var(--red)' }}>Configure →</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}