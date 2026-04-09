import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Collection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="theme-main min-h-screen bg-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
      {/* TopAppBar */}
      <header className="bg-[#131313]/80 backdrop-blur-md fixed top-0 w-full z-50 bg-gradient-to-b from-[#0e0e0e] to-transparent">
        <div className="flex justify-between items-center px-4 md:px-8 py-4 md:py-6 w-full max-w-[1920px] mx-auto">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMenuOpen(true)} className="text-[#e5e2e1] hover:text-[#f2ca50] transition-colors duration-300 hover:scale-105 active:scale-95 transition-transform bg-transparent border-none cursor-pointer">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
          <div className="font-headline tracking-tighter uppercase text-sm md:text-xl font-bold tracking-[0.2em] text-[#e5e2e1]">
            NV GUITAR
          </div>
          <div className="flex items-center gap-4 w-6">
          </div>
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

      <main className="pt-20 md:pt-24 pb-20">
        {/* Filter & Sort Control Bar */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 mb-8 md:mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-outline-variant/10 pb-6 md:pb-8 gap-6 md:gap-8">
            <div className="flex flex-wrap items-center gap-6 md:gap-8">
              <div className="relative group">
                <label className="font-label text-[0.6rem] md:text-[0.65rem] tracking-[0.2em] uppercase text-on-surface/40 mb-2 block">Filter by Type</label>
                <div className="flex gap-4 md:gap-6">
                  <button className="font-label text-[0.65rem] md:text-[0.75rem] tracking-[0.15em] uppercase text-primary relative pb-2">
                    All
                    <span className="absolute bottom-0 left-0 w-full h-px bg-primary shadow-[0_0_8px_#f2ca50]"></span>
                  </button>
                  <button className="font-label text-[0.65rem] md:text-[0.75rem] tracking-[0.15em] uppercase text-on-surface/40 hover:text-on-surface transition-colors pb-2">Archtop</button>
                  <button className="font-label text-[0.65rem] md:text-[0.75rem] tracking-[0.15em] uppercase text-on-surface/40 hover:text-on-surface transition-colors pb-2">Electric</button>
                  <button className="font-label text-[0.65rem] md:text-[0.75rem] tracking-[0.15em] uppercase text-on-surface/40 hover:text-on-surface transition-colors pb-2">Acoustic</button>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 border-l-0 md:border-l border-outline-variant/20 pl-0 md:pl-8">
              <div className="flex flex-col">
                <label className="font-label text-[0.6rem] md:text-[0.65rem] tracking-[0.2em] uppercase text-on-surface/40 mb-1 block">Sort by Price</label>
                <select className="bg-transparent border-none p-0 font-label text-[0.65rem] md:text-[0.75rem] tracking-[0.15em] uppercase text-on-surface focus:ring-0 cursor-pointer appearance-none">
                  <option className="bg-surface-container-high">High to Low</option>
                  <option className="bg-surface-container-high">Low to High</option>
                  <option className="bg-surface-container-high">Newly Added</option>
                </select>
              </div>
              <span className="material-symbols-outlined text-on-surface/40 text-sm">keyboard_arrow_down</span>
            </div>
          </div>
        </section>

        {/* Catalog Grid - Strict 2-column layout */}
        <section className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 gap-x-4 md:gap-x-12 gap-y-12 md:gap-y-20">
            {/* Product Card 1 */}
            <article className="group relative">
              <Link to="/product/1" className="block">
                <div className="relative aspect-[3/4] md:aspect-[4/5] mb-4 md:mb-8 overflow-hidden bg-surface-container-low rounded-sm">
                  <img alt="Close-up of a vintage 1959 Heritage Gold guitar body" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDi4yzmjmIa5dLPxx_HtuEqIEKzGmQVle7WygtvrQtMHJUgN8Qv1EqeCWMU_MkB20FEtNohG2CoEYBOhiRWMOfhlYWqHJrY9Cza8f1JbqCZg22UV4s0gbhdfHE8PlMNm2x02zhL4mOa8K919dfajINcze2y1rl0KAcraXIbVA4doRJvyh715oZt4K5hYQfB6e1xlko0EwA29bmQf9En4WSIeGNFQBMYV_Gz9t-gC72jk_yM9l_GAf5IdtZ-0edcT53POqAcRc9sXI"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 to-transparent"></div>
                </div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-2">
                  <div>
                    <p className="font-label text-[0.6rem] tracking-[0.2em] text-primary mb-1 uppercase">Vintage Era</p>
                    <h2 className="font-headline text-sm md:text-xl font-bold tracking-tight text-on-surface leading-tight">1959 HERITAGE GOLD</h2>
                    <p className="hidden md:block font-body text-xs text-on-surface-variant italic mt-1">A masterwork of resonant maple and gold.</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="font-headline text-sm md:text-lg text-on-surface mb-2 tracking-tighter">$14,500</p>
                    <button className="w-full md:w-auto px-4 py-1.5 md:px-6 md:py-2 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-[0.55rem] md:text-[0.7rem] font-bold tracking-widest uppercase rounded-sm hover:scale-105 transition-transform">
                      INQUIRE
                    </button>
                  </div>
                </div>
              </Link>
            </article>

            {/* Product Card 2 */}
            <article className="group relative">
              <Link to="/product/2" className="block">
                <div className="relative aspect-[3/4] md:aspect-[4/5] mb-4 md:mb-8 overflow-hidden bg-surface-container-low rounded-sm">
                  <img alt="Sleek black obsidian electric guitar" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXFPT3zP0Y5gnGFsWYni9XSTqP_dX2brBiA4fDq6151ZEX9QPBZzmjYBSdwobHBZ9dbMhbtDtjzc6SfgbZhqQpoWN7bT0gvH_zgUIYBQJAyhU9zRemI85fy6Ib0n55PiN0ROYCzQ5IEWKaFRWkO7p_2lrpDzfLvh5XkPffMaHUd1kylA8t6sneb4cJzOoVTgKshZM4Dpi1Ny0PjqxXv9cG8JSiyhnqJ_fqjNOPDM7yRDtUn1e8Y4uAhyf8rkRnVMvWp1Gc1ZMoRUc"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 to-transparent"></div>
                </div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-2">
                  <div>
                    <p className="font-label text-[0.6rem] tracking-[0.2em] text-primary mb-1 uppercase">Limited Edition</p>
                    <h2 className="font-headline text-sm md:text-xl font-bold tracking-tight text-on-surface leading-tight">OBSIDIAN STRAT</h2>
                    <p className="hidden md:block font-body text-xs text-on-surface-variant italic mt-1">The essence of midnight in a solid body.</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="font-headline text-sm md:text-lg text-on-surface mb-2 tracking-tighter">$8,200</p>
                    <button className="w-full md:w-auto px-4 py-1.5 md:px-6 md:py-2 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-[0.55rem] md:text-[0.7rem] font-bold tracking-widest uppercase rounded-sm hover:scale-105 transition-transform">
                      INQUIRE
                    </button>
                  </div>
                </div>
              </Link>
            </article>

            {/* Product Card 3 */}
            <article className="group relative">
              <Link to="/product/3" className="block">
                <div className="relative aspect-[3/4] md:aspect-[4/5] mb-4 md:mb-8 overflow-hidden bg-surface-container-low rounded-sm">
                  <img alt="Classic telecaster style guitar in midnight blue" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjZFAm5szYDqq9VwIfF_cn821rDr1O7K1dXrPpDGxmdJbx5IxFl2nysxGRgSSE1uJ17g5P1NIzAA7FopjWQW4s24pzPpOFrqBAo15NIUSPErYmqCUAVOc24HF7I-b8YFgjpa1aCyWg1g34suKt-6XRryLC_S2a_PDy-UxuL5_RcBERC8IWTiP8oPMcuqGV-rWfZ5dYCEC_hQZB9h9DpJYExVLRjIvRaPD2pTybQWGSelF2Ov4WSd-RJHkjiguidqZbVxP34-DjseA"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 to-transparent"></div>
                </div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-2">
                  <div>
                    <p className="font-label text-[0.6rem] tracking-[0.2em] text-primary mb-1 uppercase">Custom Shop</p>
                    <h2 className="font-headline text-sm md:text-xl font-bold tracking-tight text-on-surface leading-tight">MIDNIGHT TELE</h2>
                    <p className="hidden md:block font-body text-xs text-on-surface-variant italic mt-1">Electric precision meets depth.</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="font-headline text-sm md:text-lg text-on-surface mb-2 tracking-tighter">$6,900</p>
                    <button className="w-full md:w-auto px-4 py-1.5 md:px-6 md:py-2 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-[0.55rem] md:text-[0.7rem] font-bold tracking-widest uppercase rounded-sm hover:scale-105 transition-transform">
                      INQUIRE
                    </button>
                  </div>
                </div>
              </Link>
            </article>

            {/* Product Card 4 */}
            <article className="group relative">
              <Link to="/product/4" className="block">
                <div className="relative aspect-[3/4] md:aspect-[4/5] mb-4 md:mb-8 overflow-hidden bg-surface-container-low rounded-sm">
                  <img alt="Exotic wood grain of a boutique acoustic guitar" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQzf_oF5lBENyes2ryPhjG7ZVpKNBhTf6Vo_HxxQhxtU-4KUyl0nUn3-WzRKam4K2oI8gkLKrmoYgMtnB6LJDUfLZjO1In2iR37R1XtvkPt5nENGRvQYCTb1OIX3jWfRYueOeXTkDkLtrdr2ER6QIWbleCQX1qV4B4B23Ji7sv9Q2n_VzLe4uof3FwxfivNZ0KMgR3DIPN6bSWGoJIRXAwDo_gBwe-BfZqIAeR91nx9l69W8DiCAAfVh_gGoKuirwghNguKd6Bjjs"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 to-transparent"></div>
                </div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-2">
                  <div>
                    <p className="font-label text-[0.6rem] tracking-[0.2em] text-primary mb-1 uppercase">Artisan Series</p>
                    <h2 className="font-headline text-sm md:text-xl font-bold tracking-tight text-on-surface leading-tight">EBONY RESERVE</h2>
                    <p className="hidden md:block font-body text-xs text-on-surface-variant italic mt-1">Unmatched resonance from old spruce.</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="font-headline text-sm md:text-lg text-on-surface mb-2 tracking-tighter">$12,000</p>
                    <button className="w-full md:w-auto px-4 py-1.5 md:px-6 md:py-2 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-[0.55rem] md:text-[0.7rem] font-bold tracking-widest uppercase rounded-sm hover:scale-105 transition-transform">
                      INQUIRE
                    </button>
                  </div>
                </div>
              </Link>
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0e0e0e] w-full pt-16 md:pt-20 pb-10 bg-gradient-to-b from-surface to-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-8 md:px-12 flex flex-col items-center gap-8">
          <div className="text-sm md:text-lg font-bold text-[#e5e2e1] tracking-[0.2em] font-headline">NV GUITAR</div>
          <nav className="flex flex-wrap justify-center gap-6 md:gap-10">
            <Link to="/collection" className="font-body text-[0.65rem] md:text-[0.75rem] tracking-[0.1em] uppercase text-[#e5e2e1]/60 hover:text-primary transition-all duration-500 opacity-80 hover:opacity-100">Collections</Link>
            <a className="font-body text-[0.65rem] md:text-[0.75rem] tracking-[0.1em] uppercase text-[#e5e2e1]/60 hover:text-primary transition-all duration-500 opacity-80 hover:opacity-100" href="#">Craftsmanship</a>
            <a className="font-body text-[0.65rem] md:text-[0.75rem] tracking-[0.1em] uppercase text-[#e5e2e1]/60 hover:text-primary transition-all duration-500 opacity-80 hover:opacity-100" href="#">Provenance</a>
            <a className="font-body text-[0.65rem] md:text-[0.75rem] tracking-[0.1em] uppercase text-[#e5e2e1]/60 hover:text-primary transition-all duration-500 opacity-80 hover:opacity-100" href="#">Contact</a>
          </nav>
          <div className="w-16 md:w-24 h-px bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent my-4"></div>
          <p className="font-body text-[0.6rem] md:text-[0.75rem] tracking-[0.1em] uppercase text-[#e5e2e1]/60 text-center">
            © 2024 NV GUITAR. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}
