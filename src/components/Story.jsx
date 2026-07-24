import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import fibreImg from '../assets/images/fibre.webp'

export default function Story() {
  const storyRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        storyRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: storyRef.current, start: 'top 82%' } }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" className="py-32 px-6 md:px-10">
      <div ref={storyRef} className="grid md:grid-cols-2 gap-20 items-center">
        <div
          className="aspect-[4/5] rounded-[20px] relative overflow-hidden"
          style={{ background: 'linear-gradient(155deg,#e9e9e6,#d8d9d5)' }}
        >
          <img
            className="absolute inset-0 w-full h-full object-cover"
              src={fibreImg} alt="Bike frame"
          />
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest mb-3.5" style={{ fontFamily: 'var(--font-mono)', color: 'var(--steel)' }}>
            04 — Craft
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold">Hand-laid carbon, checked twice.</h2>
          <p className="mt-5 max-w-[44ch] text-base" style={{ color: '#3a3a35' }}>
            Every frame is laid up in small batches and pressure-tested before it's cleared for paint.
            We build to order, not to shelf — so the frame under you was made after you configured it, not before.
          </p>
          <p className="mt-5 max-w-[44ch] text-base" style={{ color: '#3a3a35' }}>
            Finishes are cured, not printed: color goes into the layup itself, so it won't chip the way a decal does.
          </p>
        </div>
      </div>
    </section>
  );
}