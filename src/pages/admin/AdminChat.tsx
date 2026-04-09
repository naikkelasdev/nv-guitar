import { Link } from 'react-router-dom';

export default function AdminChat() {
  return (
    <div className="theme-admin bg-background text-on-background font-body min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#ffffff]/80 backdrop-blur-xl">
        <div className="flex justify-between items-center px-8 py-4 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[#735c00]">menu</span>
            <h1 className="text-xl font-bold text-[#191c1d] font-headline tracking-tight">NV Guitar Assistant</h1>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-8 items-center">
              <Link to="/" className="text-[#191c1d] opacity-60 hover:opacity-80 transition-opacity font-label font-semibold text-sm">Home</Link>
              <Link to="/admin" className="text-[#191c1d] opacity-60 hover:opacity-80 transition-opacity font-label font-semibold text-sm">Dashboard</Link>
              <Link to="/admin/inventory" className="text-[#191c1d] opacity-60 hover:opacity-80 transition-opacity font-label font-semibold text-sm">Product</Link>
              <Link to="/admin/chat" className="text-[#735c00] font-bold font-label text-sm">Chat</Link>
            </nav>
            <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/15">
              <img alt="Admin Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4qyYoTZj6O24n-M9_mbogVWQRl03Vg3hqLvw0RI31lhnjFTgjLcglxQzKIzvg3wEzq-xJo5rLcZpmtSzblW5IHVmeQzSZkMX9w6uQdZhiA27I-5wyV91loBiZb-pSPykUIY0SG1slSs4aesmaL2IE8gc2dvhBp6w30cbdSR2kBki61WPUnjuTg_clhegF_sj2kBTk3JDoObefls2HOHZjNu7TKzP4FlYbA4ORah8TzOrK0B2KBjq9Zkkb_FhEt5RHcvPmL7vsf5g"/>
            </div>
          </div>
        </div>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#d0c5af]/20 to-transparent"></div>
      </header>

      <main className="max-w-4xl mx-auto pt-32 px-6">
        {/* Main Chat Area */}
        <section className="flex flex-col items-center justify-center text-center mb-16">
          <div className="mb-8 p-4 bg-surface-container-lowest rounded-full shadow-sm">
            <span className="material-symbols-outlined text-primary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>piano</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight mb-12">How can I help you, Boss?</h2>
          
          {/* Chat Input Bar */}
          <div className="w-full max-w-3xl mx-auto">
            <div className="bg-surface-container-lowest rounded-2xl shadow-[0_8px_32px_rgba(25,28,29,0.08)] p-2 flex items-center gap-2 border border-outline-variant/10">
              <button className="p-3 text-on-surface-variant hover:text-primary transition-colors">
                <span className="material-symbols-outlined">attachment</span>
              </button>
              <input className="flex-grow bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/50 font-medium py-3 outline-none" placeholder="Type your request here..." type="text"/>
              <button className="bg-gradient-to-br from-[#735c00] to-[#d4af37] text-white p-3 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-transform duration-200">
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>send</span>
              </button>
            </div>
          </div>
        </section>

        {/* Recent Conversations Section */}
        <section className="mb-20 max-w-3xl mx-auto opacity-60">
          <h3 className="font-label text-[10px] text-on-surface-variant/40 uppercase tracking-widest mb-4 px-2">Recent activity</h3>
          <div className="flex flex-col">
            {/* Recent Chat 1 */}
            <div className="group px-2 py-2 border-b border-outline-variant/10 last:border-0 cursor-pointer hover:bg-surface-container-low/30 transition-colors rounded-lg">
              <div className="flex gap-1 flex-row justify-between items-center w-full">
                <p className="font-medium text-on-surface text-xs">1959 Gibson Les Paul Appraisal</p>
                <span className="text-on-surface-variant/60 font-body text-[10px]">2h ago</span>
              </div>
            </div>
            {/* Recent Chat 2 */}
            <div className="group px-2 py-2 border-b border-outline-variant/10 last:border-0 cursor-pointer hover:bg-surface-container-low/30 transition-colors rounded-lg">
              <div className="flex gap-1 flex-row justify-between items-center w-full">
                <p className="font-medium text-on-surface text-xs">Inventory Re-stocking</p>
                <span className="text-on-surface-variant/60 font-body text-[10px]">Yesterday</span>
              </div>
            </div>
            {/* Recent Chat 3 */}
            <div className="group px-2 py-2 border-b border-outline-variant/10 last:border-0 cursor-pointer hover:bg-surface-container-low/30 transition-colors rounded-lg">
              <div className="flex gap-1 flex-row justify-between items-center w-full">
                <p className="font-medium text-on-surface text-xs">Q4 Sales Projections</p>
                <span className="text-on-surface-variant/60 font-body text-[10px]">Oct 12</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* BottomNavBar (Mobile Only Logic) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl flex justify-around items-center px-6 pb-8 pt-4 z-50 rounded-t-3xl shadow-[0_-4px_40px_rgba(25,28,29,0.04)] border-t border-[#d0c5af]/15">
        <Link to="/" className="flex flex-col items-center justify-center text-[#191c1d] opacity-40 px-5 py-2 active:scale-90 transition-transform">
          <span className="material-symbols-outlined mb-1">home</span>
          <span className="font-label text-[10px] font-semibold tracking-wider uppercase">Home</span>
        </Link>
        <Link to="/admin" className="flex flex-col items-center justify-center text-[#191c1d] opacity-40 px-5 py-2 active:scale-90 transition-transform">
          <span className="material-symbols-outlined mb-1">dashboard</span>
          <span className="font-label text-[10px] font-semibold tracking-wider uppercase">Dashboard</span>
        </Link>
        <Link to="/admin/inventory" className="flex flex-col items-center justify-center text-[#191c1d] opacity-40 px-5 py-2 active:scale-90 transition-transform">
          <span className="material-symbols-outlined mb-1">piano</span>
          <span className="font-label text-[10px] font-semibold tracking-wider uppercase">Product</span>
        </Link>
        <Link to="/admin/chat" className="flex flex-col items-center justify-center bg-gradient-to-br from-[#735c00] to-[#d4af37] text-white rounded-xl px-5 py-2 active:scale-90 transition-transform">
          <span className="material-symbols-outlined mb-1" style={{fontVariationSettings: "'FILL' 1"}}>chat_bubble</span>
          <span className="font-label text-[10px] font-semibold tracking-wider uppercase">Chat</span>
        </Link>
      </nav>
    </div>
  );
}
