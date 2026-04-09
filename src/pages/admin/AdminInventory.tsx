import { Link } from 'react-router-dom';

export default function AdminInventory() {
  return (
    <div className="theme-admin bg-background text-on-surface min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl flex items-center justify-between px-6 h-16 shadow-sm shadow-zinc-200/50">
        <div className="flex items-center gap-4">
          <button className="text-yellow-700 active:scale-95 duration-200">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="font-headline tracking-tight text-xl font-bold text-zinc-900">Product Inventory</h1>
        </div>
        <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary-container">
          <img className="h-full w-full object-cover" alt="professional headshot of a curator in a well-lit studio setting with neutral background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZndpW6k_OhtW7DICyjd4rZOwHe7zDQ0CLJOS4Me49QrVxapSIFJXhlu_SyUXcg8p7smHbtuCEJP_nioBGR4h9XrOdUthgBGuI8UfLCMiq2l3-m0wo2DDvkDDHSBP55_g6lcO0eKfpV7EvRIkyuPi0UcapSH8Oxy2ReQyfRFc4J9ybOC7s_fjEYWBR88Qg7LltBqiW5_qKSXivOp9RuJLPkN0IuJyskN373CCHMHkOGUuDX8RsqDKkDFnuyDFHVqrv-Ot-AowhC9c"/>
        </div>
      </header>

      <main className="pt-24 px-6 max-w-5xl mx-auto">
        {/* Editorial Header & Filters */}
        <section className="mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-8">
            <div>
              <span className="font-label text-primary font-bold tracking-widest uppercase text-[10px] mb-2 block">Curated Collection</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface leading-tight font-headline">Master Stock <br/>Inventory</h2>
            </div>
            <div className="flex items-center gap-3">
              <button className="h-12 px-6 rounded-xl bg-surface-container-low text-on-surface-variant font-semibold flex items-center gap-2 hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-sm">filter_list</span>
                Filter
              </button>
              <button className="h-12 px-6 rounded-xl bg-surface-container-low text-on-surface-variant font-semibold flex items-center gap-2 hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-sm">sort</span>
                Sort
              </button>
            </div>
          </div>

          {/* Filter Pills - Horizontal Scroll */}
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            <button className="whitespace-nowrap px-5 py-2 rounded-full bg-gradient-to-br from-[#735c00] to-[#d4af37] text-white text-sm font-bold tracking-wide">All Instruments</button>
            <button className="whitespace-nowrap px-5 py-2 rounded-full bg-surface-container-lowest border border-outline-variant/15 text-on-surface-variant text-sm font-medium">Electric Guitars</button>
            <button className="whitespace-nowrap px-5 py-2 rounded-full bg-surface-container-lowest border border-outline-variant/15 text-on-surface-variant text-sm font-medium">Acoustic Guitars</button>
            <button className="whitespace-nowrap px-5 py-2 rounded-full bg-surface-container-lowest border border-outline-variant/15 text-on-surface-variant text-sm font-medium">Basses</button>
            <button className="whitespace-nowrap px-5 py-2 rounded-full bg-surface-container-lowest border border-outline-variant/15 text-on-surface-variant text-sm font-medium">Amplifiers</button>
          </div>
        </section>

        {/* Product List */}
        <div className="flex flex-col gap-3">
          {/* Product Item 1 */}
          <div className="bg-surface-container-lowest rounded-xl p-3 flex gap-4 hover:shadow-lg transition-all duration-300 group border border-outline-variant/5">
            <div className="w-24 h-24 rounded-lg bg-surface-container overflow-hidden shrink-0">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="close-up of a vintage sunburst electric guitar body" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGPnFWX-3Xkt1KA5Sr87n051owVOybearDLsr5w9254oxPr79yH37dzcsaSsZQT1-YHgzOjbl4wCOAH3IzNUtFH8T_NDhk1FxOMeGOy267aeiRBDP5ZII7UQqFNlYNgmCzKgzBr7dplTkv5klJHGiGqf5Wn1lPaAgBVMJ0WrKGJRXVbaN2yoOJB6Ea83bV-M4LfTSY_TF_SJu0CM8U4o58ToXMg-lrsB8xDaD_ADnC7IMVwCMPX0oHgLs8ka3dGLzaPGBmK3GtC-Q"/>
            </div>
            <div className="flex-grow flex flex-col justify-center min-w-0">
              <div className="flex justify-between items-start gap-2">
                <h3 className="text-base font-bold text-on-surface leading-tight truncate font-headline">1959 Gibson Les Paul</h3>
                <p className="text-base font-bold text-on-surface tracking-tight whitespace-nowrap font-headline">$345k</p>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold tracking-tighter bg-primary-container/10 text-primary uppercase">#marketplace</span>
                <p className="text-[10px] text-secondary/60 font-medium">Cost: $290,000</p>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-outline-variant/5 pt-2">
                <span className="text-[9px] uppercase tracking-widest text-secondary/50 font-bold">Profit Potential</span>
                <span className="text-sm font-bold text-emerald-600">+$55,000.00</span>
              </div>
            </div>
          </div>

          {/* Product Item 2 */}
          <div className="bg-surface-container-lowest rounded-xl p-3 flex gap-4 hover:shadow-lg transition-all duration-300 group border border-outline-variant/5">
            <div className="w-24 h-24 rounded-lg bg-surface-container overflow-hidden shrink-0">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="white electric guitar with maple neck" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKVdkU4hVwUkKaCt7mY4Aopt1MsTt7b8PxjsQr_yifuZoSV1wbsSn-oGYwB7wYD2dTLkd6t6NOcueryWmlDw8Q8-8w9dXOOVbbxMF7NwxKvOjNLZxkg6oXSR09SGwWD8Wrwk9CFmf0okgnKCowOTafAH6dE0O7yVyUSgEIQo0T3ujRQIFv8NSbOh033JZ0idGqxztyCY5nkkhaVGP5NAaMxabsZSLyJ33hiW3wfhAlhmr7Gl083F6EK0j6_ZYvdEHu9Dk1MtqNx2k"/>
            </div>
            <div className="flex-grow flex flex-col justify-center min-w-0">
              <div className="flex justify-between items-start gap-2">
                <h3 className="text-base font-bold text-on-surface leading-tight truncate font-headline">Fender Strat Custom</h3>
                <p className="text-base font-bold text-on-surface tracking-tight whitespace-nowrap font-headline">$8,250</p>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold tracking-tighter bg-primary-container/10 text-primary uppercase">#marketplace</span>
                <p className="text-[10px] text-secondary/60 font-medium">Cost: $5,100</p>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-outline-variant/5 pt-2">
                <span className="text-[9px] uppercase tracking-widest text-secondary/50 font-bold">Profit Potential</span>
                <span className="text-sm font-bold text-emerald-600">+$3,150.00</span>
              </div>
            </div>
          </div>

          {/* Product Item 3 */}
          <div className="bg-surface-container-lowest rounded-xl p-3 flex gap-4 hover:shadow-lg transition-all duration-300 group border border-outline-variant/5">
            <div className="w-24 h-24 rounded-lg bg-surface-container overflow-hidden shrink-0">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="high-end acoustic guitar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrNQQC8RMlfpdulykezyrQZJDAYIITZFbZZMFhA3xJD4iAl2W4AMOCvptCf3wUx5rK9xbLEQl8LltA3DM5tfTbaKrOOHL6zzbVDHkk-OdCPlhV06KyJVGgROQlV0wiDk-uEhuxAQ1zLN9Alx9nmeick8fenj6dTsIPqA1d4O5yfFxLLOGjRZiXSu7xk1s6r9GL6B3I3K0CfpV01V1clWGkntkSbdHUFywDGyks-uMldNCWFlV-N2R1JS2eHC6oklV2BYMs2hkEc-M"/>
            </div>
            <div className="flex-grow flex flex-col justify-center min-w-0">
              <div className="flex justify-between items-start gap-2">
                <h3 className="text-base font-bold text-on-surface leading-tight truncate font-headline">1962 Martin D-28</h3>
                <p className="text-base font-bold text-on-surface tracking-tight whitespace-nowrap font-headline">$18,500</p>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold tracking-tighter bg-primary-container/10 text-primary uppercase">#marketplace</span>
                <p className="text-[10px] text-secondary/60 font-medium">Cost: $14,000</p>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-outline-variant/5 pt-2">
                <span className="text-[9px] uppercase tracking-widest text-secondary/50 font-bold">Profit Potential</span>
                <span className="text-sm font-bold text-emerald-600">+$4,500.00</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <Link to="/admin/add-product" className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#735c00] to-[#d4af37] shadow-lg shadow-primary/40 flex items-center justify-center text-white active:scale-90 duration-200 z-[60]">
        <span className="material-symbols-outlined text-3xl">add</span>
      </Link>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-4 bg-white/80 backdrop-blur-xl z-50 h-20 rounded-t-xl border-t border-zinc-100/10">
        <Link to="/" className="flex flex-col items-center justify-center text-zinc-400 p-2 hover:text-yellow-600 transition-colors active:scale-90 duration-200">
          <span className="material-symbols-outlined">home</span>
          <span className="font-label text-[10px] font-bold uppercase tracking-widest mt-1">Home</span>
        </Link>
        <Link to="/admin" className="flex flex-col items-center justify-center text-zinc-400 p-2 hover:text-yellow-600 transition-colors active:scale-90 duration-200">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label text-[10px] font-bold uppercase tracking-widest mt-1">Dashboard</span>
        </Link>
        <Link to="/admin/inventory" className="flex flex-col items-center justify-center bg-gradient-to-tr from-yellow-700 to-yellow-500 text-white rounded-xl px-4 py-1.5 active:scale-90 duration-200">
          <span className="material-symbols-outlined">piano</span>
          <span className="font-label text-[10px] font-bold uppercase tracking-widest mt-1">Product</span>
        </Link>
        <Link to="/admin/chat" className="flex flex-col items-center justify-center text-zinc-400 p-2 hover:text-yellow-600 transition-colors active:scale-90 duration-200">
          <span className="material-symbols-outlined">chat</span>
          <span className="font-label text-[10px] font-bold uppercase tracking-widest mt-1">Chat</span>
        </Link>
      </nav>
    </div>
  );
}
