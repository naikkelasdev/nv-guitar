import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <div className="theme-admin bg-background font-body text-on-background min-h-screen pb-24">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl">
        <div className="flex justify-between items-center px-6 h-16 w-full">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-amber-700 cursor-pointer">menu</span>
            <h1 className="text-xl font-bold text-stone-900 font-headline tracking-tight">NV Guitar Admin</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/15">
              <img alt="Luthier Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCC_8ZTRNSwvsLB6R6PG_LvGf-Fp9DOgY8BaIX5s-4MTzmc4gOVI5wgXehlOvYw175yMppyCCAyGkGQdMe9HP4uU80tKsDmSQKtEI22h18uRZV9WoYFAwoUBRPuGpU2u5x5I6OzFO-dbPmtpchNLh1LbOXyRdTtL2QJFnzqOH_C0ah8wFfqG9FGw49YguT1B-TIMSyNJfs4rSq5zLF_C2KhAMhGf8Zs6FVOdHBi7658ecVEbtbHzugo-I5EmriZ5CQua2WDGtz2GOM"/>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 px-6 max-w-lg mx-auto">
        {/* Simplified Sales Section */}
        <section className="mb-8">
          <h2 className="font-headline text-lg font-bold text-on-surface-variant uppercase tracking-widest mb-1">Sold this month</h2>
          <div className="flex flex-col gap-1">
            <span className="text-5xl font-headline font-extrabold tracking-tight">$84,250</span>
            <span className="text-green-600 font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              +$12,400 net profit
            </span>
          </div>
        </section>

        {/* Pie Chart Visualization */}
        <section className="mb-8 bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10">
          <div className="flex flex-col items-center">
            <div className="relative w-48 h-48">
              {/* Representative Pie Chart using SVG */}
              <svg className="w-full h-full -rotate-90" viewBox="0 0 32 32">
                <circle className="stroke-primary-container" cx="16" cy="16" fill="transparent" r="12" strokeWidth="8"></circle>
                <circle className="stroke-primary" cx="16" cy="16" fill="transparent" r="12" strokeDasharray="11 100" strokeWidth="8"></circle>
              </svg>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 w-full">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary-container"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-on-surface-variant opacity-60">Revenue</span>
                  <span className="text-sm font-bold">$84.2k</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-on-surface-variant opacity-60">Net Profit</span>
                  <span className="text-sm font-bold">$12.4k</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Report Button */}
        <section className="mb-8">
          <Link to="/admin/report" className="w-full py-4 bg-surface-container-highest text-on-surface font-bold rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
            Detailed Report
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </Link>
        </section>

        {/* New Line Chart Section */}
        <section className="mb-12">
          <h2 className="font-headline text-lg font-bold text-on-surface-variant uppercase tracking-widest mb-4">Performance Trends</h2>
          <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10">
            <div className="h-40 w-full relative">
              {/* Representative Line Chart using SVG */}
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                {/* Grid Lines */}
                <line className="stroke-outline-variant/20" strokeWidth="0.5" x1="0" x2="100" y1="20" y2="20"></line>
                <line className="stroke-outline-variant/20" strokeWidth="0.5" x1="0" x2="100" y1="50" y2="50"></line>
                <line className="stroke-outline-variant/20" strokeWidth="0.5" x1="0" x2="100" y1="80" y2="80"></line>
                {/* Revenue Line (Gold) - Smooth Spline */}
                <path d="M0,80 C10,75 15,62 20,60 C25,58 35,66 40,65 C45,64 55,35 60,30 C65,25 75,48 80,45 C85,42 90,15 100,10" fill="none" stroke="#d4af37" strokeLinecap="round" strokeWidth="3"></path>
                {/* Profit Line (Brownish) - Smooth Spline */}
                <path d="M0,90 C10,88 15,86 20,85 C25,84 35,89 40,88 C45,87 55,78 60,75 C65,72 75,84 80,82 C85,80 90,70 100,65" fill="none" stroke="#735c00" strokeLinecap="round" strokeWidth="3"></path>
              </svg>
            </div>
            <div className="flex justify-between mt-4 text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter opacity-50">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>
            <div className="mt-4 flex gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-0.5 bg-[#d4af37]"></div>
                <span className="text-[10px] font-bold opacity-60">Revenue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-0.5 bg-[#735c00]"></div>
                <span className="text-[10px] font-bold opacity-60">Profit</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Button (FAB) */}
      <Link to="/admin/record-transaction" className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-[#735c00] to-[#d4af37] text-on-primary rounded-full shadow-xl flex items-center justify-center active:scale-90 transition-transform z-50">
        <span className="material-symbols-outlined text-3xl">add</span>
      </Link>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2 bg-white/80 backdrop-blur-xl rounded-t-3xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)] z-50">
        <Link to="/" className="flex flex-col items-center justify-center text-stone-400 px-4 py-1.5 hover:text-amber-600 active:scale-90 transition-transform duration-150">
          <span className="material-symbols-outlined">home</span>
          <span className="font-label text-[10px] uppercase tracking-widest font-semibold mt-1">Home</span>
        </Link>
        <Link to="/admin" className="flex flex-col items-center justify-center bg-amber-50 text-amber-700 rounded-xl px-4 py-1.5 active:scale-90 transition-transform duration-150">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label text-[10px] uppercase tracking-widest font-semibold mt-1">Dashboard</span>
        </Link>
        <Link to="/admin/inventory" className="flex flex-col items-center justify-center text-stone-400 px-4 py-1.5 hover:text-amber-600 active:scale-90 transition-transform duration-150">
          <span className="material-symbols-outlined">piano</span>
          <span className="font-label text-[10px] uppercase tracking-widest font-semibold mt-1">Product</span>
        </Link>
        <Link to="/admin/chat" className="flex flex-col items-center justify-center text-stone-400 px-4 py-1.5 hover:text-amber-600 active:scale-90 transition-transform duration-150">
          <span className="material-symbols-outlined">chat_bubble</span>
          <span className="font-label text-[10px] uppercase tracking-widest font-semibold mt-1">Chat</span>
        </Link>
      </nav>
    </div>
  );
}
