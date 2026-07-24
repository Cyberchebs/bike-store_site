import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Nav() {
  const navRef = useRef(null);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: 'body',
      start: 'top -80',
      onUpdate: (self) => {
        if (navRef.current) {
          navRef.current.style.mixBlendMode =
            self.direction === 1 && window.scrollY > 80 ? 'normal' : 'difference';
        }
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 py-6 md:px-10"
      style={{ mixBlendMode: 'difference' }}
    >
      <div className="text-lg font-extrabold tracking-wide" style={{ fontFamily: 'var(--font-display)', color: 'var(--paper)' }}>
        FORME
      </div>
      <ul className="hidden md:flex gap-8 list-none">
        {['Models', 'Configure', 'Geometry', 'Craft'].map((label) => (
          <li key={label}>
            <a
              href={`#${label.toLowerCase()}`}
              className="text-xs uppercase tracking-widest font-medium relative group"
              style={{ color: 'var(--paper)' }}
            >
              {label}
              <span className="absolute left-0 -bottom-1 w-0 h-px bg-current transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
      </ul>
      <div className="text-xs tracking-wide" style={{ color: 'var(--paper)' }}>
        CART (0)
      </div>
    </nav>
  );
}