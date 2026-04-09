import { Link } from 'react-router-dom';

export default function AddProduct() {
  return (
    <div className="theme-admin font-body antialiased min-h-screen relative pb-32 bg-background text-on-surface">
      {/* Minimal Back Header for Focused View */}
      <div className="w-full px-6 py-6 flex items-center bg-background">
        <Link to="/admin/inventory" className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          <span className="font-label text-sm font-medium">Back to Inventory</span>
        </Link>
      </div>

      {/* Main Content Container with intentional asymmetrical wide layout */}
      <div className="w-full max-w-5xl mx-auto px-6">
        {/* Shared Component: TopAppBar (Integrated as the top form section) */}
        <div className="relative flex h-auto w-full flex-col bg-background group/design-root overflow-x-hidden">
          <div className="flex flex-col gap-2 bg-background py-4 pb-8">
            <h1 className="text-on-surface font-headline text-5xl font-semibold leading-tight tracking-tight">Add New Guitar</h1>
          </div>
          <div className="flex flex-col py-4">
            <div className="flex flex-col items-center gap-6 rounded-xl border border-dashed border-outline-variant/50 bg-surface-container-low px-6 py-16 transition-colors hover:bg-surface-container-highest/20 cursor-pointer">
              <div className="flex max-w-[480px] flex-col items-center gap-3">
                <span className="material-symbols-outlined text-4xl text-primary/70 mb-2">add_a_photo</span>
                <p className="text-on-surface text-xl font-headline font-semibold leading-tight tracking-[-0.015em] max-w-[480px] text-center">Upload Guitar Images</p>
                <p className="text-on-surface-variant text-sm font-body font-normal leading-relaxed max-w-[480px] text-center">Drag and drop high-res studio photos here. Minimum 1080x1080px. Clear lighting preferred.</p>
              </div>
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded h-12 px-6 bg-surface-container border border-outline-variant/30 text-on-surface text-sm font-label font-semibold leading-normal tracking-[0.015em] hover:bg-surface-container-high transition-colors" type="button">
                <span className="truncate">Browse Files</span>
              </button>
            </div>
          </div>

          {/* Form Fields Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 py-8 border-b border-outline-variant/15">
            <div className="flex flex-col gap-4 col-span-1 md:col-span-2">
              <label className="flex flex-col flex-1 group">
                <p className="text-on-surface font-label text-sm font-semibold leading-normal pb-2 tracking-wide uppercase opacity-70">Product Name</p>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-t-DEFAULT text-on-surface focus:outline-0 focus:ring-0 border-0 border-b border-outline-variant/30 bg-surface-container-low focus:border-primary focus:bg-surface-container-lowest h-14 placeholder:text-on-surface-variant/50 px-4 text-lg font-headline font-medium transition-all outline-none" placeholder="e.g. 1959 Gibson Les Paul Standard R9" defaultValue=""/>
              </label>
            </div>
            <div className="flex flex-col gap-4">
              <label className="flex flex-col flex-1 group">
                <p className="text-on-surface font-label text-sm font-semibold leading-normal pb-2 tracking-wide uppercase opacity-70">Retail Price</p>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-t-DEFAULT text-on-surface focus:outline-0 focus:ring-0 border-0 border-b border-outline-variant/30 bg-surface-container-low focus:border-primary focus:bg-surface-container-lowest h-14 placeholder:text-on-surface-variant/50 px-4 text-xl font-body font-medium transition-all outline-none" placeholder="$0.00" type="text" defaultValue=""/>
              </label>
            </div>
            <div className="flex flex-col gap-4">
              <label className="flex flex-col flex-1 group">
                <p className="text-on-surface font-label text-sm font-semibold leading-normal pb-2 tracking-wide uppercase opacity-70">Cost</p>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-t-DEFAULT text-on-surface focus:outline-0 focus:ring-0 border-0 border-b border-outline-variant/30 bg-surface-container-low focus:border-primary focus:bg-surface-container-lowest h-14 placeholder:text-on-surface-variant/50 px-4 text-xl font-body font-medium transition-all outline-none" placeholder="$0.00" type="text" defaultValue=""/>
              </label>
            </div>
          </div>

          {/* Technical Specifications Heading */}
          <div className="pt-12 pb-6">
            <h3 className="text-on-surface font-headline text-2xl font-semibold leading-tight tracking-[-0.015em]">Technical Specifications</h3>
          </div>

          {/* Continued Form Fields (New additions matching layout) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-8 pb-10">
            <label className="flex flex-col flex-1 group">
              <p className="text-on-surface font-label text-sm font-semibold leading-normal pb-2 tracking-wide uppercase opacity-70">Serial Number</p>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-t-DEFAULT text-on-surface focus:outline-0 focus:ring-0 border-0 border-b border-outline-variant/30 bg-surface-container-low focus:border-primary focus:bg-surface-container-lowest h-14 placeholder:text-on-surface-variant/50 px-4 text-base font-body transition-all outline-none" placeholder="e.g. 9 0627" defaultValue=""/>
            </label>
            <label className="flex flex-col flex-1 group">
              <p className="text-on-surface font-label text-sm font-semibold leading-normal pb-2 tracking-wide uppercase opacity-70">Year</p>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-t-DEFAULT text-on-surface focus:outline-0 focus:ring-0 border-0 border-b border-outline-variant/30 bg-surface-container-low focus:border-primary focus:bg-surface-container-lowest h-14 placeholder:text-on-surface-variant/50 px-4 text-base font-body transition-all outline-none" placeholder="YYYY" defaultValue=""/>
            </label>
            <label className="flex flex-col flex-1 group">
              <p className="text-on-surface font-label text-sm font-semibold leading-normal pb-2 tracking-wide uppercase opacity-70">Model Type</p>
              <div className="relative flex w-full flex-1">
                <select className="form-select flex w-full min-w-0 flex-1 overflow-hidden rounded-t-DEFAULT text-on-surface focus:outline-0 focus:ring-0 border-0 border-b border-outline-variant/30 bg-surface-container-low focus:border-primary focus:bg-surface-container-lowest h-14 pl-4 pr-10 text-base font-body transition-all appearance-none cursor-pointer outline-none" defaultValue="">
                  <option className="text-on-surface-variant/50" disabled value="">Select model...</option>
                  <option value="solid">Solid Body</option>
                  <option value="semi">Semi-Hollow</option>
                  <option value="hollow">Hollow Body</option>
                  <option value="acoustic">Acoustic</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[20px]">keyboard_arrow_down</span>
                </div>
              </div>
            </label>
          </div>

          {/* Description Area with AI Icon */}
          <div className="pb-16 pt-6">
            <label className="flex flex-col flex-1 group">
              <div className="flex items-center justify-between pb-2">
                <p className="text-on-surface font-label text-sm font-semibold leading-normal tracking-wide uppercase opacity-70">Curator's Notes</p>
              </div>
              <div className="relative w-full">
                <textarea className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-auto rounded-t-DEFAULT text-on-surface focus:outline-0 focus:ring-0 border-0 border-b border-outline-variant/30 bg-surface-container-low focus:border-primary focus:bg-surface-container-lowest min-h-[200px] placeholder:text-on-surface-variant/50 p-5 text-base font-body leading-relaxed transition-all outline-none" placeholder="Detail the provenance, condition, and tonal characteristics. Highlight any custom shop specs, authentic wear, or unique historical context..."></textarea>
                {/* AI Suggestion Indicator (Low Opacity inside textarea) */}
                <div className="absolute bottom-4 right-4 pointer-events-none flex items-center gap-2 text-on-surface-variant/30">
                  <span className="text-xs font-label font-semibold uppercase tracking-wider">AI Assist</span>
                  <span className="material-symbols-outlined text-[24px]">magic_button</span>
                </div>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Action Bar (Glass & Gold logic) */}
      <div className="fixed bottom-0 left-0 w-full z-50 bg-surface-container-lowest/80 backdrop-blur-[20px] border-t border-outline-variant/15 py-4 px-6 md:px-12 flex items-center justify-between">
        <div className="hidden md:flex flex-col">
          <p className="text-on-surface-variant font-label text-xs uppercase tracking-wider">Status</p>
          <p className="text-on-surface font-body text-sm font-medium">Draft - Unsaved Changes</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto justify-end">
          {/* Secondary Button (Ghost style fallback) */}
          <button className="flex items-center justify-center h-12 px-6 rounded border border-outline-variant/30 text-primary bg-transparent font-label font-bold text-sm hover:bg-primary/5 transition-colors" type="button">
            Link-to-Input
          </button>
          {/* Primary Button (Gold Gradient) */}
          <button className="flex items-center justify-center h-12 px-8 rounded bg-gradient-to-br from-[#735c00] to-[#d4af37] text-on-primary font-label font-bold text-sm tracking-[0.05rem] shadow-[0_4px_14px_rgba(115,92,0,0.15)] hover:shadow-[0_6px_20px_rgba(115,92,0,0.25)] transition-shadow" type="button">
            Save Product
          </button>
        </div>
      </div>
    </div>
  );
}
