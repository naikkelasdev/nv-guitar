import { Link } from 'react-router-dom';

export default function RecordTransaction() {
  return (
    <div className="theme-admin bg-background text-on-surface font-body selection:bg-primary-container/30 min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-[20px] shadow-[0px_40px_40px_rgba(25,28,29,0.04)]">
        <div className="flex items-center px-6 h-16 w-full max-w-7xl mx-auto justify-between">
          <div className="flex items-center gap-4">
            <Link to="/admin" className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-neutral-100/50 transition-colors active:scale-95 duration-200">
              <span className="material-symbols-outlined text-neutral-500">arrow_back</span>
            </Link>
            <h1 className="font-headline text-lg font-semibold tracking-tight text-neutral-900">Transaction Ledger</h1>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <span className="font-headline text-xl font-bold text-neutral-900">NV Guitar</span>
          </div>
          <div className="w-10"></div> {/* Spacer for symmetry */}
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto">
        {/* Hero Section Asymmetry */}
        <div className="mb-12">
          <span className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Curation Ledger</span>
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface mb-4 leading-tight">
            Record a New <span className="text-primary italic">Acquisition.</span>
          </h2>
          <p className="text-neutral-500 max-w-xl font-body text-lg">Document the hand-off of a masterpiece. Ensure every detail of the exchange is preserved in the ledger.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Column: Primary Form */}
          <div className="md:col-span-8 space-y-12">
            {/* Step 1: Instrument Selection */}
            <section>
              <label className="font-label text-sm font-semibold text-neutral-400 uppercase tracking-widest mb-6 block">01. Select Instrument</label>
              <div className="group relative bg-surface-container-lowest rounded-xl p-1 transition-all duration-300 hover:shadow-lg">
                <div className="bg-surface-container-low rounded-lg p-4 flex items-center gap-4 border-b-2 border-transparent group-focus-within:border-primary transition-all">
                  <span className="material-symbols-outlined text-outline">search</span>
                  <input className="bg-transparent border-none focus:ring-0 w-full font-body text-lg placeholder:text-neutral-400 outline-none" placeholder="Search inventory by serial or model..." type="text" defaultValue="1959 Gibson Les Paul Standard 'Burst'"/>
                </div>
                {/* Dropdown Suggestion / Preview Card */}
                <div className="mt-4 p-4 flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-surface-container-high flex-shrink-0">
                    <img className="w-full h-full object-cover" alt="Close-up of a vintage sunburst electric guitar body showing wood grain and hardware detail" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfrfX06esKiGYnnPNDdDcioDVT6jlbQYByhNZGAO828YvH2vACQZBjRFvngWHwxAMHG4WCbEnUMc0a5V_gowa8CdE2Fg_Y-UbAOcAgw3MgdiEm84pHGSIqUzo0V13wIhA-Wp66STWi7CQnutPkSXGiUl-HbwfGCcnpMUF0ciIBmS6MU0tUDGVgq991qHDKrI5ls_GjmRFBVTaBpllAfqG70887Awb_1Z3HkRGmr99oVsNIjAtoLowracaQU_2XshxOeiHwCdCD30U"/>
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-neutral-900">1959 Gibson Les Paul Standard</h3>
                    <p className="text-sm text-neutral-500 font-label tracking-tight">SN: 9 0663 • Sunburst Finish</p>
                    <div className="mt-2 flex gap-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-neutral-400">Retail Value</span>
                        <span className="text-sm font-bold text-neutral-600 font-body">$450,000.00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Step 2: Financials */}
            <section>
              <label className="font-label text-sm font-semibold text-neutral-400 uppercase tracking-widest mb-6 block">02. Financial Details</label>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="relative">
                    <label className="absolute -top-2.5 left-4 bg-background px-2 text-[10px] font-bold text-primary uppercase tracking-tighter">Final Sold Price</label>
                    <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border-b border-outline-variant/15 group focus-within:ring-1 ring-primary transition-all">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-body font-bold text-primary">$</span>
                        <input className="w-full border-none focus:ring-0 p-0 text-4xl font-headline font-bold tracking-tight text-neutral-900 bg-transparent outline-none" type="text" defaultValue="442,500"/>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/3 p-6 bg-surface-container-low rounded-xl flex flex-col justify-center border-l-4 border-primary/20">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Adjustment</span>
                  <span className="text-xl font-headline font-bold text-error">- $7,500.00</span>
                  <span className="text-[11px] text-neutral-500 mt-1 italic">1.6% below retail</span>
                </div>
              </div>
            </section>

            {/* Step 3: Distribution Channel */}
            <section>
              <label className="font-label text-sm font-semibold text-neutral-400 uppercase tracking-widest mb-6 block">03. Sold Channel</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <button className="flex flex-col items-start p-5 rounded-xl bg-primary-container text-on-primary-container shadow-md border border-primary/20 transition-all active:scale-95">
                  <span className="material-symbols-outlined mb-3" style={{fontVariationSettings: "'FILL' 1"}}>storefront</span>
                  <span className="font-label font-bold text-sm uppercase">Showroom</span>
                </button>
                <button className="flex flex-col items-start p-5 rounded-xl bg-surface-container-lowest text-neutral-400 border border-outline-variant/15 hover:border-primary/50 transition-all active:scale-95">
                  <span className="material-symbols-outlined mb-3">language</span>
                  <span className="font-label font-bold text-sm uppercase">Marketplace</span>
                </button>
                <button className="flex flex-col items-start p-5 rounded-xl bg-surface-container-lowest text-neutral-400 border border-outline-variant/15 hover:border-primary/50 transition-all active:scale-95">
                  <span className="material-symbols-outlined mb-3">handshake</span>
                  <span className="font-label font-bold text-sm uppercase">Private Sale</span>
                </button>
              </div>
            </section>
          </div>

          {/* Right Column: Contextual Sidebar */}
          <aside className="md:col-span-4 space-y-6 sticky top-24">
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0px_40px_40px_rgba(25,28,29,0.04)] border border-outline-variant/10">
              <h4 className="font-headline font-bold text-lg mb-6">Transaction Summary</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-outline-variant/10">
                  <span className="text-neutral-500 font-label text-sm uppercase tracking-wider">Reference</span>
                  <span className="font-body font-bold text-sm">TXN-4902-L</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-outline-variant/10">
                  <span className="text-neutral-500 font-label text-sm uppercase tracking-wider">Authentication</span>
                  <span className="flex items-center gap-1 text-primary text-[10px] font-bold uppercase">
                    <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>verified</span>
                    Verified
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-outline-variant/10">
                  <span className="text-neutral-500 font-label text-sm uppercase tracking-wider">Commission</span>
                  <span className="font-body font-bold text-sm">$13,275.00</span>
                </div>
              </div>
              <div className="mt-8 p-4 bg-primary/5 rounded-lg border border-primary/10">
                <p className="text-[11px] leading-relaxed text-secondary italic">
                  "By confirming, the instrument will be automatically moved to 'Historical Archives' and ownership certificates will be generated."
                </p>
              </div>
            </div>
            <div className="bg-tertiary-fixed-dim/20 p-6 rounded-xl border border-tertiary/10">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-tertiary">info</span>
                <span className="font-headline font-bold text-sm text-tertiary">Market Intelligence</span>
              </div>
              <p className="text-xs text-on-tertiary-container/70 leading-normal">This model has increased in value by 12% in the last quarter. Consider reviewing final sale with the appraisal team.</p>
            </div>
          </aside>
        </div>
      </main>

      {/* Fixed Bottom Action Bar */}
      <footer className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-[20px] py-4 px-6 shadow-[0px_-10px_40px_rgba(25,28,29,0.04)] z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-6">
          <Link to="/admin" className="hidden md:flex items-center gap-2 text-neutral-400 font-label text-sm font-bold uppercase tracking-widest hover:text-neutral-600 transition-colors">
            <span className="material-symbols-outlined">close</span>
            Discard
          </Link>
          <button className="bg-gradient-to-br from-[#735c00] to-[#d4af37] text-on-primary font-headline font-bold py-4 px-12 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all active:scale-95 flex-1 md:flex-none flex items-center justify-center gap-3">
            Confirm Sale &amp; Record Transaction
            <span className="material-symbols-outlined">priority_high</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
