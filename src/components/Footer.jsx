export default function Footer() {
  return (
    <footer className="pt-20 pb-10 px-6 md:px-10 border-t flex justify-between items-end flex-wrap gap-10" style={{ borderColor: 'var(--chrome)' }}>
      <div className="text-xl font-extrabold" style={{ fontFamily: 'var(--font-display)' }}>
        FORME
      </div>
      <div className="flex gap-16 flex-wrap">
        <div>
          <h4 className="text-[11px] uppercase tracking-widest mb-3.5" style={{ fontFamily: 'var(--font-mono)', color: 'var(--steel)' }}>
            Shop
          </h4>
          <a href="#models" className="block text-sm mb-2.5">Models</a>
          <a href="#configure" className="block text-sm mb-2.5">Configure</a>
          <a href="#geometry" className="block text-sm mb-2.5">Sizing guide</a>
        </div>
        <div>
          <h4 className="text-[11px] uppercase tracking-widest mb-3.5" style={{ fontFamily: 'var(--font-mono)', color: 'var(--steel)' }}>
            Company
          </h4>
          <a href="#story" className="block text-sm mb-2.5">Craft</a>
          <a href="#" className="block text-sm mb-2.5">Stores</a>
          <a href="#" className="block text-sm mb-2.5">Contact</a>
        </div>
      </div>
      <div
        className="w-full flex justify-between text-[11px] mt-10 pt-6 border-t"
        style={{ fontFamily: 'var(--font-mono)', color: 'var(--steel)', borderColor: 'var(--chrome)' }}
      >
        <span>© 2026 FORME CYCLES</span>
        <span>MADE TO ORDER</span>
      </div>
    </footer>
  );
}