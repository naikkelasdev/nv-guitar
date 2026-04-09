import { Link } from 'react-router-dom';

export default function DetailedReport() {
  return (
    <div className="theme-admin bg-background min-h-screen pb-24 font-body text-on-background">
      {/* TopAppBar */}
      <header className="bg-white/80 backdrop-blur-md fixed top-0 w-full z-50">
        <div className="flex justify-between items-center px-6 h-16 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link to="/admin" className="material-symbols-outlined text-[#735c00] cursor-pointer hover:bg-zinc-100/50 p-2 rounded-full transition-colors">arrow_back</Link>
            <h1 className="text-xl font-bold text-[#191c1d] font-headline tracking-tight">Detailed Report</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/15">
              <img className="w-full h-full object-cover" alt="Professional portrait of a master luthier in a sunlit workshop, looking at the camera with a warm expression" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVOfbMsCiTsiggD8ef3mI-3tpkNXK6diN2eu4gKj6p97JlRjFJl1NaCX7wQXpJioeUWrUQ4DuBf8u3asv8dI0mCbdP3mlP-VwfgGXF7rKbpvkfhlcvXCE1JpAjDJNLd49-225Mnpa8nt6KE3C2MLpWbH9H_R5HUmN-_ckTLTz8IJ8pPNaZ4HCqNHhkco0Dm8Q2tgtYSiI_3dYc1wF13xPl5QqTAIiJDVyKQU5SxiqzZn431H4v8tO6EnM_78F_C1frBmIdhTx0rcQ"/>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 px-6 max-w-7xl mx-auto space-y-12">
        {/* Query Interface Section */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between gap-6 md:items-center">
            <div className="space-y-2">
              <span className="font-label text-[10px] uppercase tracking-widest text-primary font-bold">NV Guitar</span>
              <h2 className="font-headline text-4xl font-extrabold tracking-tighter text-on-background">Financial Oversight</h2>
            </div>
            {/* Filters Grid */}
            <div className="flex flex-wrap md:flex-nowrap items-center bg-surface-container-low border border-outline-variant/20 rounded-lg p-1 w-full md:w-auto">
              {/* Date Range */}
              <div className="flex-1 md:flex-none flex items-center gap-2 px-3 py-1.5">
                <span className="material-symbols-outlined text-[18px] text-primary">calendar_today</span>
                <div className="flex flex-col">
                  <span className="text-[8px] font-bold uppercase tracking-tighter text-on-surface-variant leading-none">Date</span>
                  <select className="bg-transparent border-none p-0 focus:ring-0 text-xs font-bold w-full appearance-none cursor-pointer outline-none">
                    <option>Last 30 Days</option>
                    <option>Last quarter</option>
                    <option>Fiscal Year 2023</option>
                    <option>Custom Range</option>
                  </select>
                </div>
              </div>
              <div className="hidden md:block w-px h-6 bg-outline-variant/30"></div>
              {/* Channel */}
              <div className="flex-1 md:flex-none flex items-center gap-2 px-3 py-1.5">
                <span className="material-symbols-outlined text-[18px] text-primary">hub</span>
                <div className="flex flex-col">
                  <span className="text-[8px] font-bold uppercase tracking-tighter text-on-surface-variant leading-none">Channel</span>
                  <select className="bg-transparent border-none p-0 focus:ring-0 text-xs font-bold w-full appearance-none cursor-pointer outline-none">
                    <option>All Channels</option>
                    <option>Marketplace</option>
                    <option>Offline Sales</option>
                  </select>
                </div>
              </div>
              <div className="hidden md:block w-px h-6 bg-outline-variant/30"></div>
              {/* Metric */}
              <div className="flex-1 md:flex-none flex items-center gap-2 px-3 py-1.5">
                <span className="material-symbols-outlined text-[18px] text-primary">equalizer</span>
                <div className="flex flex-col">
                  <span className="text-[8px] font-bold uppercase tracking-tighter text-on-surface-variant leading-none">Metric</span>
                  <select className="bg-transparent border-none p-0 focus:ring-0 text-xs font-bold w-full appearance-none cursor-pointer outline-none">
                    <option>Profit</option>
                    <option>Revenue</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Metrics: Bento Style */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large Metric */}
            <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
              <div className="relative z-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-1">Total Profit</p>
                <h3 className="font-headline text-6xl font-extrabold text-on-background tracking-tighter">
                  $142,850<span className="text-2xl text-primary font-normal">.00</span>
                </h3>
              </div>
              <div className="mt-8 flex items-center gap-4 relative z-10">
                <div className="flex items-center gap-1 text-tertiary font-bold text-sm">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  <span>+12.4% vs last period</span>
                </div>
              </div>
              {/* Aesthetic Detail */}
              <div className="absolute -right-12 -bottom-12 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className="material-symbols-outlined text-[240px]" style={{fontVariationSettings: "'FILL' 1"}}>payments</span>
              </div>
            </div>

            {/* Channel Revenue */}
            <div className="bg-surface-container-low rounded-xl p-8 space-y-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">Revenue by Channel</p>
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-xs text-primary">storefront</span>
                      <span className="text-xs font-bold uppercase tracking-tight text-on-surface-variant">Marketplace</span>
                    </div>
                    <p className="font-headline text-2xl font-bold">$98,400</p>
                  </div>
                  <div className="h-12 w-1.5 bg-primary-container/20 rounded-full overflow-hidden">
                    <div className="h-4/5 w-full bg-gradient-to-br from-[#735c00] to-[#d4af37] rounded-full"></div>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-xs text-secondary">handshake</span>
                      <span className="text-xs font-bold uppercase tracking-tight text-on-surface-variant">Offline</span>
                    </div>
                    <p className="font-headline text-2xl font-bold">$44,450</p>
                  </div>
                  <div className="h-12 w-1.5 bg-primary-container/20 rounded-full overflow-hidden">
                    <div className="h-2/5 w-full bg-secondary rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Transactions Section */}
        <section className="space-y-8">
          <div className="flex justify-between items-center">
            <h3 className="font-headline text-2xl font-bold tracking-tight">Recent Transactions</h3>
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">5 Latest Entries</span>
          </div>
          <div className="space-y-4">
            {/* Transaction Item 1 */}
            <div className="bg-surface-container-lowest rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:shadow-xl hover:shadow-black/[0.02] transition-all duration-300">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container flex-shrink-0">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Close up detail of a vintage hollow body electric guitar with polished mahogany finish and gold hardware" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVZKQTIl5DqKbFFzYHxouFB4Q1erKZ7kj8T_XnFs7ygRKFPMSjiefexC8EuGUY96hZ-adJreccmI1w8aLL6f22JSGZB0DPGQzfxbhpXNX8a3ObPG8QpUdJIWoPofb02DpPEQJdF9ZdUbjhyjn_Xkh18DwOocUoMM8KfB13CXu8c0Gx0kS1fZlOYXisIxojRE34JxjHFLAgWYtIaAlai68meV9IQ8XJT03ZAX1mcB9kx7W-VLG2lMpPvSuF52-s5-DsbTS537VVq58"/>
                </div>
                <div>
                  <h4 className="font-headline text-lg font-bold">1959 Gibson Les Paul Custom</h4>
                  <p className="text-xs text-on-surface-variant">Serial: #LP-59-0042</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-8 md:gap-16 w-full md:w-auto">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Date</p>
                  <p className="text-sm font-semibold">Oct 24, 2023</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Channel</p>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">storefront</span>
                    <span className="text-sm font-semibold">Marketplace</span>
                  </div>
                </div>
                <div className="space-y-1 md:text-right flex-grow md:flex-grow-0">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Amount</p>
                  <p className="text-lg font-bold text-primary tracking-tight">$42,500.00</p>
                </div>
              </div>
            </div>

            {/* Transaction Item 2 */}
            <div className="bg-surface-container-lowest rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:shadow-xl hover:shadow-black/[0.02] transition-all duration-300">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container flex-shrink-0">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Modern acoustic guitar body with complex wood grain and high-gloss finish sitting on a minimalist stand" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPZ3vB8lyNmpx3eQxokipl20kCnOaGQdAVb3UzlFxoqezU6mffMVhYS7IrE6h2GIqbjOpzRRNJYYtaZhu4o99fb_jbLP16hykNnG42qhVDGG1rrMcro-sOFdMoxK_AOphko1LxfXoRj4aKi_gw3GPndjZ-olb9G2vsvxsp885vuwOcErWP3_AufrhGC6qYR-wtt6-fOXzANdgpQkLVnvbfeVOE8Izgr5FJQslkXigtMi1Km0cJGUWT_VyQY0Roowr_y1QWSpzdXNI"/>
                </div>
                <div>
                  <h4 className="font-headline text-lg font-bold">D'Angelico Excel EXL-1</h4>
                  <p className="text-xs text-on-surface-variant">Serial: #DA-EX-991</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-8 md:gap-16 w-full md:w-auto">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Date</p>
                  <p className="text-sm font-semibold">Oct 22, 2023</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Channel</p>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-sm">handshake</span>
                    <span className="text-sm font-semibold">Offline</span>
                  </div>
                </div>
                <div className="space-y-1 md:text-right flex-grow md:flex-grow-0">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Amount</p>
                  <p className="text-lg font-bold text-primary tracking-tight">$18,200.00</p>
                </div>
              </div>
            </div>

            {/* Transaction Item 3 */}
            <div className="bg-surface-container-lowest rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:shadow-xl hover:shadow-black/[0.02] transition-all duration-300">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container flex-shrink-0">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Detail of high-end acoustic guitar bridge and strings, artisanal craftmanship visible in the wood textures" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0bofMeNyDaAwgazBq4qiP-dAVZDZh4fILZwhSkI09NovcZTPKmrrewZUz0XtCpnDwXN9dl6IffZNHhHUAqcDtSN0Yn1BPV-4XrNr08lOHyHRgRZaS1_4zznm7p3gbOTZcKScRq0BFHPaAG5qHm49YZnneiup2KNSYmXLVkohJccQLfjatv3ANS5i3PhYpuQ0lt1RXOlFtlBVFrLXGT_xWMI78XqHOrZJbMnzZj6h-PYiZ4mAqHO3knefCYB4vcCTGWFZdk5dUJcg"/>
                </div>
                <div>
                  <h4 className="font-headline text-lg font-bold">Martin D-28 Authentic 1937</h4>
                  <p className="text-xs text-on-surface-variant">Serial: #M-D28-774</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-8 md:gap-16 w-full md:w-auto">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Date</p>
                  <p className="text-sm font-semibold">Oct 20, 2023</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Channel</p>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">storefront</span>
                    <span className="text-sm font-semibold">Marketplace</span>
                  </div>
                </div>
                <div className="space-y-1 md:text-right flex-grow md:flex-grow-0">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Amount</p>
                  <p className="text-lg font-bold text-primary tracking-tight">$9,500.00</p>
                </div>
              </div>
            </div>

            {/* Transaction Item 4 */}
            <div className="bg-surface-container-lowest rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:shadow-xl hover:shadow-black/[0.02] transition-all duration-300">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container flex-shrink-0">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Headstock of an electric guitar with brass tuning pegs against a dark velvet background, luxury feel" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrzSnUNB8-VI5vAFloVsE_4ZDq0o0fV0xy1XaoMCaaoa-mVtTgPL9RQMjFHzQp46jnX-613KHamQPnU4f9J-LDLGgGZOIZvRpgSSNBCLjMgxOardiGx6mB9Q6VXdRfaZFLS3SeSGSJ6qJKLLCJJJMPtvBvlXCL6O36r0PwfZDSidPctuEXypEpKmae1UpSJ-IyP33K4t1nJ5ITnsBzKKJUIIrfGcgF2Ofo9gAaYbsrh7PvRJplNpH_tr8RsqvhC8QO8bs4U6PK1xU"/>
                </div>
                <div>
                  <h4 className="font-headline text-lg font-bold">PRS Private Stock Custom 24</h4>
                  <p className="text-xs text-on-surface-variant">Serial: #PRS-PS-102</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-8 md:gap-16 w-full md:w-auto">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Date</p>
                  <p className="text-sm font-semibold">Oct 18, 2023</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Channel</p>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">storefront</span>
                    <span className="text-sm font-semibold">Marketplace</span>
                  </div>
                </div>
                <div className="space-y-1 md:text-right flex-grow md:flex-grow-0">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Amount</p>
                  <p className="text-lg font-bold text-primary tracking-tight">$12,750.00</p>
                </div>
              </div>
            </div>

            {/* Transaction Item 5 */}
            <div className="bg-surface-container-lowest rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:shadow-xl hover:shadow-black/[0.02] transition-all duration-300">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container flex-shrink-0">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Back of a guitar showing high quality sunburst finish and clean wood joinery" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdLwCe_92yrgJwesszIPE6mPmL72Z9iSuivxDtgJxdg28JZJa-dl4o9N9VTh7rucYYRTbzQXObOG_9ayrWlYPROQ9w8eVYOSk90xM7t5y34qaCNpVo-5uy-ASPY-pxE3Xq060wA4Eyh7m2_gIk_d4wkw1lMea1C2rH_RuX20vQZ-up8hzlER67yTMpp1ZWcmuWrrp7Q_ZwC5U9z7kUEHoyinr2BSY_MaYIRi0vF23Gt1H4Pca_trDTF_EOTMpf2YAWL-gKwj0pCek"/>
                </div>
                <div>
                  <h4 className="font-headline text-lg font-bold">Gretsch White Falcon G6136</h4>
                  <p className="text-xs text-on-surface-variant">Serial: #GR-WF-552</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-8 md:gap-16 w-full md:w-auto">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Date</p>
                  <p className="text-sm font-semibold">Oct 15, 2023</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Channel</p>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-sm">handshake</span>
                    <span className="text-sm font-semibold">Offline</span>
                  </div>
                </div>
                <div className="space-y-1 md:text-right flex-grow md:flex-grow-0">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Amount</p>
                  <p className="text-lg font-bold text-primary tracking-tight">$6,200.00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Button */}
          <div className="flex justify-center pt-8">
            <button className="flex items-center gap-3 px-8 py-4 border border-outline-variant/15 text-primary font-bold tracking-[0.05rem] text-sm hover:bg-surface-container-low transition-colors rounded-lg group">
              See Full History
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
