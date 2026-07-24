import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { GEOMETRY_ROWS } from '../constants/bikeData';

export default function Geometry() {
  const headRef = useRef(null);
  const tableRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: headRef.current, start: 'top 82%' } }
      );
      const rows = tableRef.current.querySelectorAll('.geo-row');
      rows.forEach((row, i) => {
        gsap.fromTo(
          row,
          { opacity: 0, x: -16 },
          { opacity: 1, x: 0, duration: 0.5, delay: i * 0.06, scrollTrigger: { trigger: row, start: 'top 90%' } }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="geometry" className="py-32 px-6 md:px-10">
      <div ref={headRef} className="flex justify-between items-end gap-6 flex-wrap mb-16">
        <div>
          <div className="text-xs uppercase tracking-widest mb-3.5" style={{ fontFamily: 'var(--font-mono)', color: 'var(--steel)' }}>
            03 — Geometry
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold max-w-[14ch]">The numbers behind the fit.</h2>
        </div>
        <p className="text-sm max-w-[280px]" style={{ color: 'var(--steel)' }}>
          Every frame size is measured to the millimeter — this is what actually changes how a bike rides.
        </p>
      </div>

      <div ref={tableRef} className="border-t" style={{ borderColor: 'var(--chrome)' }}>
        <div
          className="geo-row grid grid-cols-4 py-5 border-b text-xs uppercase tracking-wide"
          style={{ fontFamily: 'var(--font-mono)', borderColor: 'var(--chrome)', color: 'var(--steel)' }}
        >
          <span>Size</span>
          <span>Reach</span>
          <span>Stack</span>
          <span>Seat angle</span>
        </div>
        {GEOMETRY_ROWS.map((row) => (
          <div
            key={row.size}
            className="geo-row grid grid-cols-4 py-5 border-b text-sm items-center"
            style={{ fontFamily: 'var(--font-mono)', borderColor: 'var(--chrome)' }}
          >
            <span className="font-medium text-[15px]" style={{ fontFamily: 'var(--font-body)' }}>
              {row.size}
            </span>
            <span>{row.reach}</span>
            <span>{row.stack}</span>
            <span>{row.angle}</span>
          </div>
        ))}
      </div>
    </section>
  );
}