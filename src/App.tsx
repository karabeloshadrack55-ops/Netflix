import React, { useState, useEffect, useRef } from 'react';
import { Globe, Tv, Download, Smartphone, Users, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'motion/react';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-4 py-2 shrink-0 mb-4">
      <svg width="120" height="32" viewBox="0 0 111 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M105.062 14.28L111 30H106.33L102.73 19.52L99.11 30H94.46L100.41 14.28L94.52 0H99.19L102.75 10.42L106.29 0H110.95L105.062 14.28ZM56.32 10.13V0H51.46V30H56.32V19.87H63.95V15.54H56.32V10.13ZM79.62 15.54H87.25V19.87H79.62V30H74.76V0H87.25V4.33H79.62V10.13H87.25V14.46H79.62V15.54ZM31.11 4.33V30H26.25V4.33H19.98V0H37.38V4.33H31.11ZM11.19 15L1.44 0H0V30H4.72V12.18L13.11 25.13L14.73 27.5V30H19.46V0H14.73V15.11L11.19 15ZM91.44 30H86.58V0H91.44V30Z" fill="#E50914"/>
      </svg>
      <div className="flex space-x-4 items-center">
        <select className="bg-black border border-neutral-700 text-xs px-3 py-1.5 rounded text-white outline-none">
          <option>English</option>
          <option>Español</option>
        </select>
        <button className="bg-[#E50914] text-white text-xs font-bold px-4 py-1.5 rounded hover:bg-[#F40612] transition-colors">Sign In</button>
      </div>
    </nav>
  );
};

const EmailCapture = ({ id }: { id: string }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setStatus('error');
      setErrorMsg('Email address is required.');
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
    } else {
      setStatus('success');
      setErrorMsg('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col w-full max-w-xl mx-auto lg:mx-0 relative mt-8">
      <div className="flex w-full bg-neutral-900/80 backdrop-blur-md border border-neutral-700 rounded-full overflow-hidden p-1 shadow-2xl relative">
        <input
          type="text"
          id={id}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus('idle');
          }}
          placeholder="Email address"
          className="bg-transparent px-6 py-3 flex-grow text-sm outline-none text-white placeholder-neutral-400"
        />
        <button type="submit" className="bg-[#E50914] hover:bg-[#F40612] px-6 lg:px-8 py-3 rounded-full text-sm font-bold flex items-center space-x-2 transition-all">
          <span className="hidden sm:inline">Get Started</span>
          <span className="sm:hidden">Start</span>
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>
      <AnimatePresence>
        {status === 'error' && (
          <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute -bottom-6 left-6 flex items-center text-[#E50914] text-xs font-semibold">
            <AlertCircle className="w-3 h-3 mr-1" /> {errorMsg}
          </motion.div>
        )}
        {status === 'success' && (
          <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute -bottom-6 left-6 flex items-center text-green-500 text-xs font-semibold">
            <CheckCircle2 className="w-3 h-3 mr-1" /> Check your inbox!
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
};

const Hero = () => {
  return (
    <div className="lg:col-span-8 lg:row-span-4 rounded-3xl relative overflow-hidden bg-neutral-900 border border-neutral-800 flex flex-col justify-end p-8 lg:p-10 min-h-[400px]">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60 z-0"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_#450a0a_0%,_transparent_60%)] z-0 opacity-40"></div>
      <div className="absolute inset-0 z-0 mix-blend-overlay opacity-10" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}></div>
      <div className="relative z-10 max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl lg:text-6xl font-black leading-[0.9] tracking-tighter mb-4 text-white uppercase"
        >
          Unlimited <br className="hidden lg:block"/>movies, TV shows, <br className="hidden lg:block"/>and more.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="text-lg lg:text-xl font-medium text-neutral-300 mb-6"
        >
          Watch anywhere. Cancel anytime.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}>
          <EmailCapture id="hero-email" />
        </motion.div>
      </div>
    </div>
  );
};

const FeatureCard = ({ title, subtitle, childMockup, className }: any) => {
  return (
    <div className={`rounded-3xl bg-neutral-900 border border-neutral-800 p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-xl ${className}`}>
      <div className="flex-1 flex items-center justify-center min-h-[120px] w-full relative">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#E50914]/10 to-transparent rounded-xl opacity-50 z-0"></div>
         {childMockup}
      </div>
      <div className="z-10">
        <h3 className="text-lg lg:text-xl font-bold text-white leading-tight">{title}</h3>
        <p className="text-xs lg:text-sm text-neutral-400 mt-2 max-w-[240px] mx-auto">{subtitle}</p>
      </div>
    </div>
  );
};

const FAQSummaryCard = () => {
  const saqs = [
    "What is Netflix?",
    "How much does it cost?",
    "Where can I watch?",
    "How do I cancel?",
  ];

  return (
    <div className="lg:col-span-3 lg:row-span-3 rounded-3xl bg-[#141414] border border-neutral-800 p-6 flex flex-col shadow-xl overflow-hidden">
       <h4 className="text-sm font-bold text-neutral-200 mb-4 tracking-wide uppercase">FAQ</h4>
       <div className="space-y-2 flex-grow overflow-y-auto pr-1 flex flex-col justify-center">
          {saqs.map((q, i) => (
            <div key={i} className="flex justify-between items-center p-3 bg-neutral-800/80 hover:bg-neutral-700/80 rounded-xl cursor-pointer transition-colors border border-black/20">
              <span className="text-xs font-semibold text-white">{q}</span>
              <svg className="w-3 h-3 text-neutral-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            </div>
          ))}
       </div>
    </div>
  );
};

const AnimatedCounter = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true });
  useEffect(() => {
    if (inView) {
      const duration = 2000;
      const startTime = performance.now();
      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.floor(easeProgress * value));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  }, [inView, value]);
  return <span ref={nodeRef}>{count}</span>;
}

const SocialProofCard = () => {
    return (
      <div className="lg:col-span-3 lg:row-span-2 rounded-3xl bg-[#141414] border border-neutral-800 p-6 flex flex-col justify-between shadow-xl">
        <div className="text-xs uppercase tracking-widest text-[#E50914] font-bold">Global Community</div>
        <div className="text-4xl md:text-5xl font-black mt-2 text-white"><AnimatedCounter value={260} />M+</div>
        <div className="text-xs text-neutral-400 mt-2 font-medium">Members enjoying premium content across 190 countries daily.</div>
        <div className="flex -space-x-2 mt-4 items-center">
          <div className="w-7 h-7 rounded-full bg-neutral-700 border-2 border-[#141414] shadow-sm flex items-center justify-center"><Users className="w-3 h-3 text-neutral-400" /></div>
          <div className="w-7 h-7 rounded-full bg-neutral-600 border-2 border-[#141414] shadow-sm"></div>
          <div className="w-7 h-7 rounded-full bg-neutral-500 border-2 border-[#141414] shadow-sm flex items-center justify-center overflow-hidden"><div className="w-full h-full bg-gradient-to-tr from-blue-500 to-purple-500"></div></div>
          <div className="text-[10px] text-neutral-500 pl-4 font-bold">+ 14M newly joined</div>
        </div>
      </div>
    )
}

const TrustBadgesCard = () => {
  const badges = [
    "CANCEL ANYTIME",
    "NO COMMITMENTS",
    "WORLDWIDE ACCESS"
  ];
  return (
    <div className="lg:col-span-2 lg:row-span-2 rounded-3xl bg-[#141414] border border-neutral-800 p-6 flex flex-col justify-center space-y-4 shadow-xl">
      {badges.map((b, i) => (
        <div key={i} className="flex items-center space-x-3">
          <div className="bg-[#E50914]/20 p-2 rounded-full shrink-0 shadow-inner">
            <svg className="w-3 h-3 text-[#E50914]" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
          </div>
          <span className="text-[10px] sm:text-xs font-bold text-white tracking-wider">{b}</span>
        </div>
      ))}
    </div>
  )
}

const Footer = () => {
  return (
    <footer className="flex flex-col md:flex-row justify-between items-center px-4 py-4 text-[10px] sm:text-xs text-neutral-500 shrink-0 mt-4 gap-4">
      <div className="flex flex-wrap justify-center md:justify-start gap-4 lg:space-x-6">
        <span className="hover:text-white cursor-pointer transition-colors">FAQ</span>
        <span className="hover:text-white cursor-pointer transition-colors">Help Center</span>
        <span className="hover:text-white cursor-pointer transition-colors">Terms of Use</span>
        <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
        <span className="hover:text-white cursor-pointer transition-colors">Cookie Preferences</span>
      </div>
      <div>© 2025 Netflix, Inc.</div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#E50914] selection:text-white p-4 sm:p-6 lg:p-8 flex flex-col overflow-x-hidden">
      <div className="max-w-[1200px] w-full mx-auto flex flex-col h-full flex-grow">
        <Navbar />
        
        {/* Bento Grid */}
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-6 gap-4 md:gap-6 flex-grow auto-rows-fr">
          
          <Hero />

          <FeatureCard 
            className="lg:col-span-4 lg:row-span-3"
            title="Enjoy on your TV" 
            subtitle="Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, and more." 
            childMockup={
              <div className="w-48 h-28 bg-black rounded-lg border-[3px] border-neutral-700 relative z-10 shadow-2xl">
                <div className="absolute inset-4 bg-gradient-to-br from-[#E50914]/80 to-black rounded opacity-30 animate-pulse"></div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-neutral-600 rounded"></div>
              </div>
            }
          />
          
          <FeatureCard 
            className="lg:col-span-4 lg:row-span-3 lg:col-start-9 lg:row-start-4"
            title="Create profiles for kids" 
            subtitle="Send kids on adventures with their favorite characters in a space made just for them." 
            childMockup={
              <div className="w-24 h-24 bg-[#E50914] rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(229,9,20,0.5)] z-10 transition-transform hover:scale-105 group relative overflow-hidden">
                <div className="absolute inset-0 bg-white/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-14 h-14 text-white opacity-90 group-hover:scale-110 transition-transform overflow-visible" fill="currentColor" viewBox="0 0 20 20"><path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/></svg>
              </div>
            }
          />

          <SocialProofCard />

          <TrustBadgesCard />

          <FAQSummaryCard />

          <FeatureCard 
            className="lg:col-span-4 lg:row-span-3 hidden lg:flex"
            title="Watch anywhere" 
            subtitle="Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV." 
            childMockup={
              <div className="relative w-full h-full flex items-center justify-center pt-8">
                <div className="absolute flex gap-4 items-end z-10">
                  <div className="w-16 h-24 border-4 border-neutral-700 rounded-lg bg-black opacity-80 backdrop-blur-sm -rotate-12 translate-y-2 shadow-lg"></div>
                  <div className="w-32 h-20 border-4 border-neutral-700 rounded-xl bg-black z-20 shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#E50914]/20 to-transparent"></div>
                  </div>
                  <div className="w-10 h-20 border-4 border-neutral-700 rounded-lg bg-black opacity-80 rotate-12 translate-y-2 shadow-lg"></div>
                </div>
              </div>
            }
          />

        </main>

        <Footer />
      </div>
    </div>
  );
}
