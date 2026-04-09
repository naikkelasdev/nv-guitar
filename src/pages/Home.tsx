import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="theme-main min-h-screen bg-background text-on-surface font-body selection:bg-primary selection:text-on-primary">
      {/* TopAppBar */}
      <nav className="fixed top-0 w-full z-50 bg-neutral-900/80 backdrop-blur-lg shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex justify-between items-center px-8 py-6">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsMenuOpen(true)} className="material-symbols-outlined text-[#f2ca50] scale-105 duration-300 ease-out cursor-pointer bg-transparent border-none">menu</button>
        </div>
        <div className="text-xl font-bold tracking-[0.3em] text-[#f2ca50] font-headline uppercase">NV GUITAR</div>
        <div className="flex items-center gap-4 w-6">
        </div>
      </nav>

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

      <main className="pt-20">
        {/* 1. Hero Section */}
        <section className="relative h-[795px] flex flex-col items-center justify-center overflow-hidden px-6" style={{ background: 'radial-gradient(circle at center, #2a2a2a 0%, #131313 100%)' }}>
          <div className="absolute inset-0 z-0 opacity-40">
            <img className="w-full h-full object-cover grayscale brightness-50" alt="dramatic wide shot of a rare vintage electric guitar floating in a dark studio with cinematic amber spotlight and deep shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA850lhqGwplGW-1h2lhnMuuZwNqky4QtOxYDBxcGPsOILfMS3hqJQ-XW9B3XVS0irxzxLGX-QSVCwLp2ZLxRtJ9awX7GHaYf93fnnZl6tICe7j612QHkm2XnbofKVbUmEcxzV_fZ8TVO4K0nXNH98CKjsLN0Xv5HLGIsJCBl7PJyIvzh7cnfAdylxXNcoTFWK6yebdu3Hg5UlVv6-LnRqSpQh-AawzoF8DF61lDfKOFyhzcOAGREirzQgAfyQrmvIGIwQxxkly-PU"/>
          </div>
          <div className="relative z-10 text-center">
            <p className="font-label text-primary tracking-[0.4em] uppercase text-xs mb-4">Establishing Excellence</p>
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter uppercase text-on-surface leading-none mb-6">
              NV <br/><span className="text-primary italic">GUITAR</span>
            </h1>
            <div className="h-px w-24 bg-primary/40 mx-auto mb-8"></div>
            <p className="max-w-xs mx-auto text-sm text-secondary leading-relaxed opacity-80 mb-12">
              A masterclass in curation. High-end instruments met with artisanal digital presentation.
            </p>
            <a href="#collection" className="inline-block bg-gradient-to-r from-primary to-primary-container text-on-primary font-label px-10 py-4 text-xs tracking-widest uppercase font-bold hover:scale-105 transition-transform duration-500 rounded-lg">
              Explore Collection
            </a>
          </div>
        </section>

        {/* 2. Product List (Horizontal Scrolling) */}
        <section id="collection" className="py-24 bg-surface-container-lowest">
          <div className="px-8 mb-12 flex items-end justify-between">
            <div>
              <span className="font-label text-[10px] tracking-[0.4em] text-primary uppercase block mb-2">The Archive</span>
              <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface uppercase">Current Curations</h2>
            </div>
            <div className="hidden md:flex gap-4">
              <button className="w-10 h-10 border border-outline-variant/30 flex items-center justify-center rounded-full text-on-surface hover:border-primary hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>
              <button className="w-10 h-10 border border-outline-variant/30 flex items-center justify-center rounded-full text-on-surface hover:border-primary hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          </div>
          <div className="flex gap-6 overflow-x-auto scrollbar-hide px-8 snap-x snap-mandatory">
            {/* Product Card 1 */}
            <Link to="/product/1" className="min-w-[300px] md:min-w-[400px] snap-start group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-6">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-110" alt="extreme close up of a vintage gold-top Les Paul guitar body" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkXa7tDcLXJjyaxaZDALLi3YY3Y3IBQEpuVAWlBCANfYZW5hS1vQ-3v9fJ2USn_nNEdSxCiM9uAd2okAk66CCvJg0h4RFrp605UfuZO-6NyGrB3tzhdyYXfEjKAMzd6-7MkOanjnau66tXTUSJw4ILO9Zl7XvxN3gdkir-g0sV9hZ2APhaiUjdk4QyRmoU9E_irF9JackyB3BjMIIj0yImVoOej-Rbii60N3Yj_N6BIDvjX4XS66UyfjpD027e3Exeyb2XCrHSJ08"/>
              </div>
              <div className="space-y-2 pl-4">
                <span className="font-label text-[10px] tracking-widest text-primary/60 uppercase">Archive No. 042</span>
                <h3 className="font-headline text-xl font-bold text-on-surface group-hover:text-primary transition-colors">1959 HERITAGE GOLD</h3>
                <p className="font-headline text-primary">$18,500</p>
              </div>
            </Link>
            {/* Product Card 2 */}
            <Link to="/product/2" className="min-w-[300px] md:min-w-[400px] snap-start group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-6">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-110" alt="stunning sunburst finish electric guitar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBz1yyQf9UTqdcL_QLSU7W3oJSi2QnLBH-OQRjSpqAJEntMoQrXd2hZpjfUiaCmEbqpkh2SqdrFFLmP217CcDyEeAX8ZGDRvKjLitezq-lCYvtqDqsSXIzQIgdkk5-vtB88IaLbg1na3Z9QKFz60uAr6Iee0Xuv7J_ed9nrCp-yVfeaRA2UkifBXwqJF1p_67uRzczfIND20MAczVfbCLknKWXjLOi6z9KdIvz6p7ZAPiS31jQtedsS4Gp6IDq3wJzIMtOwGNTI6Tw"/>
              </div>
              <div className="space-y-2 pl-4">
                <span className="font-label text-[10px] tracking-widest text-primary/60 uppercase">Archive No. 089</span>
                <h3 className="font-headline text-xl font-bold text-on-surface group-hover:text-primary transition-colors">OBSIDIAN STRAT</h3>
                <p className="font-headline text-primary">$12,400</p>
              </div>
            </Link>
            {/* Product Card 3 */}
            <Link to="/product/3" className="min-w-[300px] md:min-w-[400px] snap-start group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-6">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-110" alt="rare custom acoustic guitar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA850lhqGwplGW-1h2lhnMuuZwNqky4QtOxYDBxcGPsOILfMS3hqJQ-XW9B3XVS0irxzxLGX-QSVCwLp2ZLxRtJ9awX7GHaYf93fnnZl6tICe7j612QHkm2XnbofKVbUmEcxzV_fZ8TVO4K0nXNH98CKjsLN0Xv5HLGIsJCBl7PJyIvzh7cnfAdylxXNcoTFWK6yebdu3Hg5UlVv6-LnRqSpQh-AawzoF8DF61lDfKOFyhzcOAGREirzQgAfyQrmvIGIwQxxkly-PU"/>
              </div>
              <div className="space-y-2 pl-4">
                <span className="font-label text-[10px] tracking-widest text-primary/60 uppercase">Archive No. 104</span>
                <h3 className="font-headline text-xl font-bold text-on-surface group-hover:text-primary transition-colors">ZENITH ACOUSTIC</h3>
                <p className="font-headline text-primary">$21,000</p>
              </div>
            </Link>
          </div>
          <div className="mt-12 flex justify-center">
            <Link to="/collection" className="border border-outline-variant/30 text-on-surface font-label px-8 py-3 text-xs tracking-widest uppercase font-bold hover:border-primary hover:text-primary transition-colors duration-300 rounded-lg">
              Show more collection
            </Link>
          </div>
        </section>

        {/* 3. Social Media Section */}
        <section className="py-24 bg-surface text-center px-6">
          <h3 className="font-label text-[10px] tracking-[0.4em] text-on-surface opacity-40 uppercase mb-12">Connect with the Sound</h3>
          <div className="flex justify-center gap-16">
            <a className="group flex flex-col items-center gap-3" href="#">
              <div className="w-16 h-16 border border-outline-variant/30 flex items-center justify-center rounded-lg group-hover:border-primary transition-colors">
                <span className="material-symbols-outlined text-on-surface group-hover:text-primary">video_library</span>
              </div>
              <span className="font-label text-[10px] tracking-widest uppercase opacity-60 group-hover:opacity-100">YouTube</span>
            </a>
            <a className="group flex flex-col items-center gap-3" href="#">
              <div className="w-16 h-16 border border-outline-variant/30 flex items-center justify-center rounded-lg group-hover:border-primary transition-colors">
                <span className="material-symbols-outlined text-on-surface group-hover:text-primary">photo_camera</span>
              </div>
              <span className="font-label text-[10px] tracking-widest uppercase opacity-60 group-hover:opacity-100">Instagram</span>
            </a>
          </div>
        </section>

        {/* 4. Location Map Section */}
        <section id="location" className="bg-surface-container py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h2 className="font-headline text-4xl font-bold tracking-tight uppercase">THE SHOWROOM</h2>
                <div className="space-y-4">
                  <p className="font-label text-sm tracking-widest uppercase text-primary">Private Viewings Only</p>
                  <p className="text-secondary max-w-xs leading-relaxed">
                    422 Artisan Row<br/>
                    District of Craft, London<br/>
                    EC1A 4HQ
                  </p>
                </div>
                <button className="flex items-center gap-4 group font-label text-xs tracking-widest uppercase py-4 border-b border-primary/20 hover:border-primary transition-all">
                  Request Appointment 
                  <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">arrow_forward</span>
                </button>
              </div>
              <div className="h-[400px] bg-surface-container-highest rounded-lg overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-1000">
                <img className="w-full h-full object-cover opacity-60" alt="a minimalist luxury showroom interior with dark wood walls and glowing spotlights" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6tW2MjljbL_smCp-kjnRIImdeCT-Ms86oxtC8jCo9tZBFA2rDdkFmDDwxS2a4vTaCAQ0XarZjIUpC3H1uQHoYAmbkd222gYkQL9_h7mOWKTz5klfmNZ2poXVpmdMJ1Ph_qYHgTinFQVZZgEuewV6YKq2vh03oYDUIuGkPLvV_R4ktISlRrY0hOQxzqowB9c1RqucVSvI3LsrUW4HiAS09Ecvfm6S67S71rkHIOsmuPttOT6TogWyIHUX498rghzs88Y-heSPzXas"/>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-pulse">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Meet the Founder Section */}
        <section id="about" className="bg-surface py-24 px-6 border-t border-outline-variant/10">
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
            <div className="w-48 h-48 rounded-full overflow-hidden mb-12 grayscale hover:grayscale-0 transition-all duration-700 border-2 border-primary/20 p-2">
              <img className="w-full h-full object-cover rounded-full" alt="portrait of a sophisticated man with a beard wearing a dark linen shirt" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4AX4L4K2x2grXwdPLrpsRyWJ2j9QKC1hXPaYY8bX4HR0f2rvkBllvISKzX9pEfSXAzNmOMwO_u2KX5uv4zUPs8VunIeUMeF5qOp3xCobu6Rlapz5JyB4OjQMQYNSZDDD_03xpzn7IayBFO7Ed97kHDVLO1o70qCx9zaKVguxhACAlyKmELQFbIoCdzpEUNeQLl3yRis4i247h-MfyztkPUR8rAaFVc9FSDST178wmUdlmn3V-alw2YDaVhCPygzycJ3_v0DLCRRE"/>
            </div>
            <span className="font-label text-xs tracking-[0.5em] text-primary uppercase mb-6">Behind the Curation</span>
            <h2 className="font-headline text-3xl font-bold mb-8 uppercase tracking-tighter">ELIAS VANCE</h2>
            <p className="font-body text-secondary leading-[2] max-w-2xl text-lg italic mb-12 opacity-80">
              "A guitar is not merely an instrument of sound; it is a convergence of architecture, timber, and soul. Every piece in this gallery has been selected for its unique voice and the story etched into its grain."
            </p>
            <div className="font-headline text-2xl text-primary-container italic opacity-60">E. Vance</div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0e0e0e] w-full pt-24 pb-12">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-12 px-8">
          <div className="font-headline text-[#f2ca50] italic text-2xl tracking-widest uppercase">NV GUITAR</div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <Link to="/collection" className="font-label text-[10px] uppercase tracking-[0.2em] text-zinc-600 hover:text-zinc-200 transition-colors duration-700">Collection</Link>
            <a className="font-label text-[10px] uppercase tracking-[0.2em] text-zinc-600 hover:text-zinc-200 transition-colors duration-700" href="#">Founder</a>
            <a className="font-label text-[10px] uppercase tracking-[0.2em] text-zinc-600 hover:text-zinc-200 transition-colors duration-700" href="#">Location</a>
            <a className="font-label text-[10px] uppercase tracking-[0.2em] text-zinc-600 hover:text-zinc-200 transition-colors duration-700" href="#">Terms</a>
          </div>
          <div className="w-full h-px bg-white/5"></div>
          <div className="flex flex-col items-center gap-4">
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-zinc-600 opacity-80 hover:opacity-100 transition-all">
              © 2024 NV GUITAR. ALL RIGHTS RESERVED.
            </p>
            <div className="text-[#d4af37] flex gap-6">
              <span className="material-symbols-outlined text-lg cursor-pointer hover:scale-110 transition-transform">share</span>
              <span className="material-symbols-outlined text-lg cursor-pointer hover:scale-110 transition-transform">mail</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
