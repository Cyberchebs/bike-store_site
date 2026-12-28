import { useEffect, useRef ,useCallback, useState} from 'react';
import { gsap } from 'gsap';
import { Canvas } from '@react-three/fiber';
import Herobike from '../3dcomponents/Bicycle';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Hero({ assetsReady }) {
  const bikeRef = useRef();
  const eyebrowRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const heroRef = useRef(null);
  const titleWords = useRef([]);
const [bikeReady, setBikeReady] = useState(false);

  // callback ref: fires the instant the imperative handle attaches
  const setBikeRef = useCallback((instance) => {
    bikeRef.current = instance;
    if (instance) setBikeReady(true);
  }, []);

  // Start the intro only after the initial 3D asset gate has completed.
  useEffect(() => {
    if (!assetsReady) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      tl.to(eyebrowRef.current, { opacity: 1, duration: 0.5 }, 0)
        .to(titleWords.current, { y: '0%', duration: 1, stagger: 0.12, ease: 'power4.out' }, 0.1)
        .to(subRef.current, { opacity: 1, duration: 0.6 }, 0.7)
        .to(ctaRef.current, { opacity: 1, duration: 0.6 }, 0.85);
    }, heroRef);
    return () => ctx.revert();
  }, [assetsReady]);

  // scatter/assemble timeline — only runs once the bike parts actually exist
  useEffect(() => {
    if (!bikeReady) return;

    const ctx = gsap.context(() => {
      const parts = bikeRef.current;
      if (!parts) return; // extra safety

      const scatterTl = gsap.timeline({ paused: true, defaults: { ease: 'none', duration: 1.2 } });
      scatterTl
        .to(parts.frontWheelRef.current.position, { x: 3, y: 2, z: 1.5 }, 0)
        .to(parts.frontWheelRef.current.rotation, { z: Math.PI * 2 }, 0)
        .to(parts.backWheelRef.current.position, { x: -3, y: -1.5, z: -2 }, 0)
        .to(parts.backWheelRef.current.rotation, { z: -Math.PI * 2 }, 0)
        .to(parts.barsRef.current.position, { y: 4, z: 3 }, 0)
        .to(parts.seatRef.current.position, { y: -3, z: -3 }, 0)
        .to(parts.pedalsRef.current.position, { x: 2, y: -2 }, 0);

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        animation: scatterTl,
      });
    }, heroRef);

    return () => ctx.revert();
  }, [bikeReady]);

  // const { scale, positionX, positionY, positionZ, rotationX, rotationY, rotationZ } = useControls('Herobike', {

  //   scale: { value: 2, min: 0.1, max: 10, step: 0.1 },
  //   positionX: { value: 0, min: -10, max: 10, step: 0.1 },
  //   positionY: { value: -6, min: -10, max: 10, step: 0.1 },
  //   positionZ: { value: 0, min: -10, max: 10, step: 0.1 },
  //   rotationX: { value: 0, min: -Math.PI, max: Math.PI, step: 0.01 },
  //   rotationY: { value: Math.PI / 2, min: -Math.PI, max: Math.PI, step: 0.01 },
  //   rotationZ: { value: 0, min: -Math.PI, max: Math.PI, step: 0.01 },

  // });

  return (
    <section ref={heroRef} className="relative h-screen min-h-[720px] flex flex-col justify-center px-6 md:px-10 overflow-hidden">
      <div
        ref={eyebrowRef}
        className="text-xs uppercase tracking-widest mb-5 opacity-0"
        style={{ fontFamily: 'var(--font-mono)', color: 'var(--steel)' }}
      >
        Custom-built · Delivered in 14 days
      </div>

      <h1 className="font-extrabold leading-[0.94] max-w-[16ch]" style={{ fontSize: 'clamp(48px, 9vw, 128px)' }}>
        <span className="block overflow-hidden">
          <em
            ref={(el) => (titleWords.current[0] = el)}
            className="block not-italic"
            style={{ transform: 'translateY(110%)' }}
          >
            BUILT TO
          </em>
        </span>
        <span className="block overflow-hidden">
          <em
            ref={(el) => (titleWords.current[1] = el)}
            className="block not-italic"
            style={{ transform: 'translateY(110%)' }}
          >
            YOUR <span style={{ color: 'var(--red)' }}>GEOMETRY</span>
          </em>
        </span>
      </h1>

      <p ref={subRef} className="mt-7 max-w-[420px] text-base opacity-0">
        Pick a frame. Tune every measurement, finish, and component to your ride.
        Watch it come together before you buy.
      </p>

      <a
        ref={ctaRef}
        href="#configure"
        className="mt-9 inline-flex items-center gap-2.5 w-fit text-xs uppercase tracking-wide px-7 py-4 rounded-full opacity-0 transition-colors duration-300 hover:bg-[var(--red)]"
        style={{ fontFamily: 'var(--font-mono)', background: 'var(--ink)', color: 'var(--paper)' }}
      >
        Start building →
      </a>
          
         <div className="absolute right-[-2%] top-1/2 -translate-y-[46%] w-[min(64vw,900px)] h-[min(64vw,900px)] pointer-events-none">
        <Canvas camera={{ position: [0, 1.2, 4.5], fov: 32 }} dpr={[1, 2]}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[3, 5, 2]} intensity={1.3} />
          <directionalLight position={[-3, 2, -2]} intensity={0.4} />
          <Herobike ref={setBikeRef} />
        </Canvas>
      </div>

      <div
        className="absolute bottom-9 left-6 md:left-10 flex items-center gap-2.5 text-[11px] uppercase tracking-widest"
        style={{ fontFamily: 'var(--font-mono)', color: 'var(--steel)' }}
      >
        <span className="scroll-cue-line relative overflow-hidden w-8 h-px" style={{ background: 'var(--steel)' }} />
        Scroll to explore
      </div>
    </section>
  );
}