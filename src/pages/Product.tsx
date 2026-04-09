import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Product() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="theme-main font-body selection:bg-primary/30 min-h-screen bg-background text-on-surface">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#131313]/80 backdrop-blur-xl flex justify-between items-center px-8 h-20 bg-gradient-to-b from-[#0e0e0e] to-transparent shadow-none">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsMenuOpen(true)} className="active:scale-95 transition-transform text-[#e5e2e1] hover:text-[#f2ca50] transition-colors duration-300 bg-transparent border-none cursor-pointer">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
        <h1 className="font-headline font-bold tracking-[0.3em] text-[#D4AF37] uppercase text-sm">NV GUITAR</h1>
        <div className="flex items-center gap-4 w-6">
        </div>
      </header>

      {/* Drawer Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
          <div className="relative w-64 h-full bg-surface-container-lowest shadow-2xl flex flex-col py-8 px-6 animate-in slide-in-from-left duration-300">
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 text-on-surface-variant hover:text-primary transition-colors bg-transparent border-none cursor-pointer">
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="text-xl font-bold tracking-[0.2em] text-primary font-headline uppercase mb-12">NV GUITAR</div>
            <nav className="flex flex-col gap-6">
              <a href="/#" onClick={() => setIsMenuOpen(false)} className="font-label text-sm uppercase tracking-widest text-on-surface hover:text-primary transition-colors">Home</a>
              <Link to="/collection" onClick={() => setIsMenuOpen(false)} className="font-label text-sm uppercase tracking-widest text-on-surface hover:text-primary transition-colors">Collection</Link>
              <a href="/#location" onClick={() => setIsMenuOpen(false)} className="font-label text-sm uppercase tracking-widest text-on-surface hover:text-primary transition-colors">Location</a>
              <a href="/#about" onClick={() => setIsMenuOpen(false)} className="font-label text-sm uppercase tracking-widest text-on-surface hover:text-primary transition-colors">About</a>
            </nav>
          </div>
        </div>
      )}

      <main className="pt-20 pb-40">
        {/* 1. Product Photo (Hero) */}
        <section className="relative w-full h-[618px] overflow-hidden flex items-center justify-center bg-surface-container-lowest">
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent z-10"></div>
          <img alt="1959 Heritage Gold Guitar" className="w-full h-full object-cover object-center scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-psPmqChbINMXv8fLTDfg2HQqevhsn4dAbksQRfT7c51wGrUoTweaCgYoFIXIq7fNsTqrur_4yulpFgi_pGQTOW328nQ10AYrFWnM4-1WVl1AfDlxshep99q1GFO6PaQKzbwfjBF4uNN45iOkuCbYJJWephA2krOzsGEQkYcxhr2cC0yuYzd7IYrSWKeHOOJMrlhXTnQZwOpkEIG6jQe961TAr-HNKF0C3C9pgPHagrcWpYjWZ6SUtzrC0aRyTxotuNxol65H-Vw"/>
          <div className="absolute bottom-12 left-8 z-20">
            <span className="font-label text-[0.75rem] tracking-[0.2em] uppercase text-primary mb-2 block">Iconic Collection</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-on-surface leading-tight">1959 Heritage Gold</h2>
          </div>
        </section>

        {/* 2. Price Section (Large, prominent) */}
        <section className="px-8 py-12 bg-surface">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="text-6xl font-headline font-bold text-primary tracking-tight" style={{textShadow: '0 0 20px rgba(212, 175, 55, 0.3)'}}>$14,500</div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="font-label text-xs text-on-surface-variant tracking-[0.3em] uppercase">Mint Condition</span>
            </div>
          </div>
        </section>

        {/* 3. Technical Specifications List (Accordions) */}
        <section className="px-8 py-12 bg-surface-container-lowest">
          <h3 className="font-label text-[0.65rem] tracking-[0.25em] uppercase text-outline mb-8">Technical Specifications</h3>
          <div className="flex flex-col border-t border-outline/10">
            {/* Spec Item 1 */}
            <details className="group">
              <summary className="flex items-center justify-between py-6 cursor-pointer list-none border-b border-outline/10 [&::-webkit-details-marker]:hidden">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-xl">palette</span>
                  <span className="font-headline text-sm font-semibold text-on-surface uppercase tracking-wider">Color</span>
                </div>
                <span className="material-symbols-outlined text-outline group-open:rotate-180 transition-transform duration-300">expand_more</span>
              </summary>
              <div className="py-4 px-12 text-on-surface-variant font-body text-sm">
                Heritage Gold Finish. A deep, nitrocellulose lacquer aged to perfection over six decades.
              </div>
            </details>
            {/* Spec Item 2 */}
            <details className="group">
              <summary className="flex items-center justify-between py-6 cursor-pointer list-none border-b border-outline/10 [&::-webkit-details-marker]:hidden">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-xl">calendar_today</span>
                  <span className="font-headline text-sm font-semibold text-on-surface uppercase tracking-wider">Year</span>
                </div>
                <span className="material-symbols-outlined text-outline group-open:rotate-180 transition-transform duration-300">expand_more</span>
              </summary>
              <div className="py-4 px-12 text-on-surface-variant font-body text-sm">
                Manufactured in 1959. One of the most sought-after vintages in lutherie history.
              </div>
            </details>
            {/* Spec Item 3 */}
            <details className="group">
              <summary className="flex items-center justify-between py-6 cursor-pointer list-none border-b border-outline/10 [&::-webkit-details-marker]:hidden">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-xl">layers</span>
                  <span className="font-headline text-sm font-semibold text-on-surface uppercase tracking-wider">Body Construction</span>
                </div>
                <span className="material-symbols-outlined text-outline group-open:rotate-180 transition-transform duration-300">expand_more</span>
              </summary>
              <div className="py-4 px-12 text-on-surface-variant font-body text-sm">
                Solid Mahogany core with a hand-selected Grade-A Maple Top for superior resonance.
              </div>
            </details>
            {/* Spec Item 4 */}
            <details className="group">
              <summary className="flex items-center justify-between py-6 cursor-pointer list-none border-b border-outline/10 [&::-webkit-details-marker]:hidden">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-xl">verified</span>
                  <span className="font-headline text-sm font-semibold text-on-surface uppercase tracking-wider">Fretboard</span>
                </div>
                <span className="material-symbols-outlined text-outline group-open:rotate-180 transition-transform duration-300">expand_more</span>
              </summary>
              <div className="py-4 px-12 text-on-surface-variant font-body text-sm">
                Genuine Brazilian Rosewood. Certified and authenticated by our master luthier.
              </div>
            </details>
          </div>
        </section>

        {/* 4. Product Story */}
        <section className="px-8 py-16 bg-surface">
          <div className="max-w-xl mx-auto">
            <h3 className="font-label text-[0.65rem] tracking-[0.25em] uppercase text-outline mb-6">The Story</h3>
            <p className="font-body text-lg leading-relaxed text-on-surface/90 font-light mb-12">
              A masterwork of resonant maple and gold. This vintage era instrument captures the soul of the 1950s with unparalleled craftsmanship. Every curve and joint tells a story of an era when quality was the only metric that mattered.
            </p>
            <div className="flex flex-col items-center text-center pt-8 border-t border-outline/10">
              <span className="material-symbols-outlined text-primary/40 text-4xl mb-6">format_quote</span>
              <blockquote className="font-headline italic text-xl text-on-surface-variant leading-relaxed">
                "The resonance is unlike anything from the modern era. It feels alive in your hands."
              </blockquote>
              <cite className="font-label text-[0.7rem] tracking-widest uppercase text-outline mt-6 not-italic">— Master Curator</cite>
            </div>
          </div>
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex items-center px-6 py-6 bg-[#131313]/95 backdrop-blur-2xl rounded-t-xl border-t border-outline/5 gap-3">
        {/* Buy from Marketplace (Secondary) */}
        <button className="flex-[2] flex items-center justify-center gap-2 py-4 border border-outline/20 text-[#e5e2e1] rounded-md hover:bg-white/5 transition-all active:scale-[0.98] duration-200">
          <span className="material-symbols-outlined text-sm">payments</span>
          <span className="font-label font-bold text-[0.7rem] tracking-widest uppercase">Marketplace</span>
        </button>
        {/* Contact Seller (Primary - WhatsApp Green) */}
        <button className="flex-[3] flex items-center justify-center gap-3 py-4 bg-[#25D366] text-[#0e0e0e] rounded-md shadow-[0_0_20px_rgba(37,211,102,0.2)] hover:brightness-110 transition-all hover:scale-[1.02] active:scale-[0.98] duration-200">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.394 0 12.03a11.854 11.854 0 001.576 5.96L0 24l6.117-1.604a11.845 11.845 0 005.925 1.585h.005c6.637 0 12.032-5.391 12.036-12.027a11.83 11.83 0 00-3.483-8.504"></path></svg>
          <span className="font-label font-bold text-[0.8rem] tracking-widest uppercase">Contact Seller</span>
        </button>
      </nav>
    </div>
  );
}
