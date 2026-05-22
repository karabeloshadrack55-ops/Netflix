import React, { useState, useEffect, useRef } from 'react';
import { 
  Tv, Download, Users, CheckCircle2, AlertCircle, Menu, X, 
  Gamepad2, Calendar, Trophy, Zap, ArrowRight, ChevronDown, 
  Sparkles, Mail, Check, Play, Share2, Flame, Heart, 
  ChevronRight, Info, Award, Cpu, Shield, HelpCircle, Globe,
  Pause, Volume2, VolumeX, Maximize2, RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'motion/react';

// Static Data for EA Sports Games
interface Game {
  id: string;
  title: string;
  shortTitle: string;
  genre: string;
  sport: 'football' | 'racing' | 'fighting' | 'golf' | 'hockey';
  bgGradient: string;
  accentColor: string;
  platforms: string[];
  features: string[];
  releaseYear: string;
  coverImageTheme: string;
  tagline: string;
  description: string;
  rating: string;
  size: string;
}

const GAMES_DATA: Game[] = [
  {
    id: 'fc25',
    title: 'EA SPORTS FC 25',
    shortTitle: 'FC 25',
    genre: 'Sports Simulation',
    sport: 'football',
    bgGradient: 'from-blue-600 via-indigo-900 to-black',
    accentColor: '#c8ff00',
    platforms: ['PS5', 'XSX', 'PC', 'SWITCH'],
    features: ['Rush 5v5 Mode', 'FC IQ Tactical Engine', 'Ultimate Team', 'Clubs & Career'],
    releaseYear: '2024',
    coverImageTheme: 'stadium-lights-green',
    tagline: 'For the club. Experience the world\'s game.',
    description: 'EA SPORTS FC 25 gives you more ways to win for the club. Team up in 5v5 Rush, a new way to play with friends in Football Ultimate Team, Clubs, and Kick-Off. Make your team play like the world’s best with FC IQ, delivering more tactical control and realistic movement across the pitch.',
    rating: 'E for Everyone',
    size: '52 GB'
  },
  {
    id: 'madden25',
    title: 'Madden NFL 25',
    shortTitle: 'Madden 25',
    genre: 'Sports Strategy',
    sport: 'football',
    bgGradient: 'from-emerald-700 via-teal-900 to-black',
    accentColor: '#00aaff',
    platforms: ['PS5', 'XSX', 'PC'],
    features: ['BOOM Tech physics', 'Updated Franchise', 'Ultimate Team', 'FieldSENSE 2.0'],
    releaseYear: '2024',
    coverImageTheme: 'gridiron-blue-glow',
    tagline: 'Hit harder. Dominate the field with BOOM Tech.',
    description: 'Experience real-time physics-informed tackling and playbooks like never before. NFL players move and react with elite precision. Experience state-of-the-art physics simulating body status on hits, truck animations, and defensive counters.',
    rating: 'E for Everyone',
    size: '45 GB'
  },
  {
    id: 'ufc5',
    title: 'EA SPORTS UFC 5',
    shortTitle: 'UFC 5',
    genre: 'Fighting / MMA',
    sport: 'fighting',
    bgGradient: 'from-amber-600 via-red-950 to-black',
    accentColor: '#ff2a5f',
    platforms: ['PS5', 'XSX'],
    features: ['Real Impact System', 'Cinematic KO Replay', 'Doctor Stoppages', 'Seamless Submissions'],
    releaseYear: '2023',
    coverImageTheme: 'octagon-fire-glow',
    tagline: 'As real as it gets. Powered by Frostbite.',
    description: 'UFC 5 is as real as it gets. Powered by the advanced Frostbite Engine, your favorite fighters now have absolute anatomical accuracy to complement next-level environment fidelity. The Real Impact System makes cuts and bruising affect speed, defense, and stamina.',
    rating: 'M for Mature',
    size: '38 GB'
  },
  {
    id: 'f124',
    title: 'EA SPORTS F1 24',
    shortTitle: 'F1 24',
    genre: 'Racing Simulation',
    sport: 'racing',
    bgGradient: 'from-red-650 via-neutral-900 to-black',
    accentColor: '#00ffaa',
    platforms: ['PS5', 'XSX', 'PC'],
    features: ['EA SPORTS Dynamic Handling', 'New Career Mode', 'F1 Sim racing integration', 'Championship Season'],
    releaseYear: '2024',
    coverImageTheme: 'asphalt-speed-blur',
    tagline: 'Be one of the 20. Drive like the greatest.',
    description: 'Ignite your passion for racing with F1 24. Drive updated 2024 cars with the official F1 lineup of your favorite 20 drivers. Unleash your champion in the all-new Driver Career mode or build your dream team in My Team custom mode.',
    rating: 'E for Everyone',
    size: '60 GB'
  },
  {
    id: 'nhl25',
    title: 'EA SPORTS NHL 25',
    shortTitle: 'NHL 25',
    genre: 'Sports Simulation',
    sport: 'hockey',
    bgGradient: 'from-cyan-600 via-blue-950 to-black',
    accentColor: '#00ffd5',
    platforms: ['PS5', 'XSX'],
    features: ['ICE-Q System', 'Reactive Actions v2', 'Skill Based One-Timers', 'Franchise Overhaul'],
    releaseYear: '2024',
    coverImageTheme: 'ice-blue-cold-glow',
    tagline: 'Built Different. Experience ICE-Q Intelligence.',
    description: 'NHL 25 is powered by ICE-Q, a new gameplay intelligence system that lets you create space in every inch of the rink. Skaters glide with authentic skating path controls while players react instantly with smarter offense and defense physics.',
    rating: 'E10+ for Everyone 10+',
    size: '41 GB'
  },
  {
    id: 'pgatour',
    title: 'EA SPORTS PGA TOUR',
    shortTitle: 'PGA Tour',
    genre: 'Sports simulation',
    sport: 'golf',
    bgGradient: 'from-green-700 via-emerald-950 to-black',
    accentColor: '#ffe600',
    platforms: ['PS5', 'XSX', 'PC'],
    features: ['Pure Strike gameplay', 'All 4 Major Championships', 'ShotLink shot data tracking', 'Course Creator specs'],
    releaseYear: '2023',
    coverImageTheme: 'lush-golf-sunset',
    tagline: 'Home of the Majors. Master your golf swing.',
    description: 'The exclusive home of the Majors, EA SPORTS PGA TOUR features Pure Strike powered by ShotLink for superior golf gameplay, and unmatched access to the world\'s most breathtaking golf courses like Augusta National Golf Club.',
    rating: 'E for Everyone',
    size: '56 GB'
  }
];

// NEWS DATA
interface NewsArticle {
  id: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
}

const NEWS_DATA: NewsArticle[] = [
  {
    id: 'n1',
    category: 'EA SPORTS FC',
    title: 'Team of the Season (TOTS) Kickoff: Elite Player Items Revealed & Live Challenges',
    date: 'May 18, 2026',
    readTime: '4 min read',
    summary: 'Discover the premier footballers dominating leagues worldwide. Jump into live SBCs, player upgrades, and immediate objectives available now in Ultimate Team.'
  },
  {
    id: 'n2',
    category: 'MADDEN NFL',
    title: 'BOOM Tech Deep Dive: How Physics-Based Tackling Is Changing competitive play',
    date: 'May 10, 2026',
    readTime: '6 min read',
    summary: 'Our gameplay engineers walk through the collision science, mechanical balancing, and custom player skeletons that enable chaotic, clean, bone-crunching hits.'
  },
  {
    id: 'n3',
    category: 'EA PLAY',
    title: 'Ultimate Member Rewards: May Drop Details, Exclusive Kits & XP Boosts',
    date: 'May 01, 2026',
    readTime: '3 min read',
    summary: 'Unlock your member perks this month including EA FC 25 vanity items, Madden 25 season XP boosts, and pre-release access trials for upcoming summer sports releases.'
  }
];

// Animated Counter Component using Intersection Observer and requestAnimationFrame
const StatCounter = ({ label, targetValue, suffix = "" }: { label: string, targetValue: number, suffix?: string }) => {
  const [currentValue, setCurrentValue] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.3 });

  useEffect(() => {
    if (inView) {
      const duration = 1800; // ms
      const startTime = performance.now();
      
      const animate = (time: number) => {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Quad ease out
        const ease = progress * (2 - progress);
        
        setCurrentValue(Math.floor(ease * targetValue));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [inView, targetValue]);

  return (
    <div ref={containerRef} className="flex flex-col items-center justify-center py-6 px-4 border border-white/5 bg-black/40 rounded-2xl relative overflow-hidden group hover:border-[#c8ff00]/30 transition-all duration-350">
      <div className="absolute top-0 left-0 w-2 h-2 bg-[#c8ff00] opacity-0 group-hover:opacity-100 transition-opacity duration-305"></div>
      <span className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl lg:text-6xl text-white tracking-widest drop-shadow-[0_2px_10px_rgba(200,255,0,0.25)] flex items-center">
        {currentValue}{suffix}
      </span>
      <span className="text-xs sm:text-sm tracking-wide text-neutral-400 font-bold uppercase mt-2 group-hover:text-white transition-colors">
        {label}
      </span>
    </div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedSport, setSelectedSport] = useState<string>('all');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [emailInput, setEmailInput] = useState('');
  
  // Custom video playback simulator states
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);
  const [isPlayingTrailerMuted, setIsPlayingTrailerMuted] = useState(false);
  const [trailerPlaybackProgress, setTrailerPlaybackProgress] = useState(0);

  // Clear trailer state when active game selection changes
  useEffect(() => {
    setIsPlayingTrailer(false);
    setTrailerPlaybackProgress(0);
  }, [selectedGame]);

  const [shareSuccess, setShareSuccess] = useState(false);

  // Deep-link initial loader on mount to automatically open the selected game modal
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const gameId = params.get('game');
    if (gameId) {
      const matchedGame = GAMES_DATA.find(g => g.id === gameId);
      if (matchedGame) {
        setSelectedGame(matchedGame);
      }
    }
  }, []);

  // Sync window.location with selected game state to enable rich url-sharing
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (selectedGame) {
      if (params.get('game') !== selectedGame.id) {
        params.set('game', selectedGame.id);
        window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
      }
    } else {
      if (params.has('game')) {
        params.delete('game');
        const searchStr = params.toString();
        window.history.replaceState({}, '', `${window.location.pathname}${searchStr ? '?' + searchStr : ''}`);
      }
    }
  }, [selectedGame]);

  // Handle cinematic video playback timeline progression
  useEffect(() => {
    let interval: any = null;
    if (isPlayingTrailer) {
      interval = setInterval(() => {
        setTrailerPlaybackProgress((prev) => {
          if (prev >= 100) {
            return 0; // loop playback
          }
          return prev + 0.4; // slow elegant increment
        });
      }, 40);
    } else {
      setTrailerPlaybackProgress(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlayingTrailer]);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [emailMsg, setEmailMsg] = useState('');

  const featuredSectionRef = useRef<HTMLDivElement>(null);
  const eaPlaySectionRef = useRef<HTMLDivElement>(null);
  const newsSectionRef = useRef<HTMLDivElement>(null);

  // Scroll handler for Transparent -> Solid sticky navigation
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      setMobileMenuOpen(false);
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering details modal
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) {
      setEmailStatus('error');
      setEmailMsg('Please enter a valid email address.');
    } else if (!/^\S+@\S+\.\S+$/.test(emailInput)) {
      setEmailStatus('error');
      setEmailMsg('Invalid email format. Try again!');
    } else {
      setEmailStatus('success');
      setEmailMsg('Awesome! Welcome to the squad.');
      setEmailInput('');
      setTimeout(() => {
        setEmailStatus('idle');
        setEmailMsg('');
      }, 5000);
    }
  };

  const handleShare = async (game: Game) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?game=${game.id}`;
    
    // Attempt native browser share if available
    let sharedNatively = false;
    try {
      if (navigator.share) {
        await navigator.share({
          title: game.title,
          text: `Check out ${game.title} on EA SPORTS HUB: "${game.tagline}"`,
          url: shareUrl,
        });
        sharedNatively = true;
      }
    } catch (err) {
      console.warn('Native sharing skipped or failed:', err);
    }

    // Always perform clipboard copy as a fallback/guarantee
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 2500);
    } catch (err) {
      console.error('Clipboard copy failed:', err);
    }
  };

  const filteredGames = selectedSport === 'all' 
    ? GAMES_DATA 
    : GAMES_DATA.filter(g => g.sport === selectedSport);

  return (
    <div className="bg-[#0a0a0f] text-neutral-100 min-h-screen font-sans selection:bg-[#c8ff00] selection:text-black relative overflow-x-hidden">
      
      {/* Dynamic Ambient Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Neon green flare */}
        <div className="absolute top-[-10%] right-[5%] w-[45vw] h-[45vw] bg-[#c8ff00] rounded-full filter blur-[180px] opacity-10 animate-pulse duration-[8s]" />
        {/* Electric blue flare */}
        <div className="absolute bottom-[20%] left-[-10%] w-[50vw] h-[50vw] bg-[#00aaff] rounded-full filter blur-[200px] opacity-[0.08]" />
        {/* Delicate stadium glow beam effect */}
        <div className="absolute top-[25%] left-[30%] w-[350px] h-[700px] bg-indigo-505 rounded-full filter blur-[150px] opacity-[0.06] transform rotate-45" />
        {/* Particle Overlay (simulate digital stadium noise) */}
        <div className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 150 150%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')" }}></div>
      </div>

      {/* STICKY NAVBAR */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${isScrolled ? 'bg-[#0a0a0f]/95 border-b border-white/10 backdrop-blur-md py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]' : 'bg-transparent py-5'}`}>
        <div id="navbar-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer select-none" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="flex items-center font-[family-name:var(--font-bebas)] text-xl sm:text-2xl md:text-3xl tracking-wide">
              <span className="text-white font-extrabold pr-1">EA</span>
              <span className="text-[#c8ff00] font-black italic">SPORTS</span>
            </div>
            <div className="h-4 w-[1px] bg-white/20 hidden md:block"></div>
            <span className="text-[10px] tracking-[4px] text-neutral-400 font-bold uppercase hidden md:inline pt-0.5">IT'S IN THE GAME</span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {['GAMES', 'EA FC', 'MADDEN', 'UFC', 'NEWS', 'EA PLAY'].map((link, idx) => {
              // Map links to section scroll actions or filters
              let action = () => {};
              if (link === 'GAMES') action = () => scrollTo(featuredSectionRef);
              if (link === 'EA FC') action = () => { setSelectedSport('football'); scrollTo(featuredSectionRef); };
              if (link === 'MADDEN') action = () => { setSelectedSport('football'); scrollTo(featuredSectionRef); };
              if (link === 'UFC') action = () => { setSelectedSport('fighting'); scrollTo(featuredSectionRef); };
              if (link === 'NEWS') action = () => scrollTo(newsSectionRef);
              if (link === 'EA PLAY') action = () => scrollTo(eaPlaySectionRef);

              return (
                <button 
                  key={idx}
                  onClick={action}
                  className="px-4 py-2 text-sm text-neutral-300 font-bold uppercase tracking-wider hover:text-[#c8ff00] relative group transition-colors duration-200"
                >
                  {link}
                  <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-[#c8ff00] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                </button>
              );
            })}
          </nav>

          {/* Glowing CTA Selector & Button */}
          <div className="hidden sm:flex items-center space-x-4">
            <div className="relative">
              <select className="bg-black/60 border border-neutral-700 hover:border-neutral-500 text-xs px-3 py-1.5 rounded-md text-white outline-none cursor-pointer font-bold tracking-wider transition-colors">
                <option value="EN">EN</option>
                <option value="ES">ES</option>
                <option value="FR">FR</option>
              </select>
            </div>
            <button 
              onClick={() => scrollTo(eaPlaySectionRef)} 
              className="bg-[#c8ff00] text-black hover:bg-white text-xs font-extrabold uppercase px-5 py-2 rounded-sm tracking-wider shadow-[0_0_15px_rgba(200,255,0,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] transition-all duration-300 transform hover:-translate-y-[1px]"
            >
              Join EA Play
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden flex items-center space-x-2">
            <button 
              onClick={() => scrollTo(eaPlaySectionRef)} 
              className="bg-[#c8ff00] text-black hover:bg-white text-[11px] font-extrabold uppercase px-3 py-1.5 rounded-sm tracking-tight transition-all duration-200"
            >
              EA PLAY
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="p-2 text-white hover:text-[#c8ff00] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE NAV DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[60px] left-0 right-0 z-40 bg-[#0e0e15] border-b border-white/10 shadow-2xl lg:hidden max-h-[calc(100vh-60px)] overflow-y-auto"
          >
            <div className="px-6 py-8 space-y-4 flex flex-col">
              {['GAMES', 'EA FC', 'MADDEN', 'UFC', 'NEWS', 'EA PLAY'].map((link, idx) => {
                let action = () => {};
                if (link === 'GAMES') action = () => scrollTo(featuredSectionRef);
                if (link === 'EA FC') action = () => { setSelectedSport('football'); scrollTo(featuredSectionRef); };
                if (link === 'MADDEN') action = () => { setSelectedSport('football'); scrollTo(featuredSectionRef); };
                if (link === 'UFC') action = () => { setSelectedSport('fighting'); scrollTo(featuredSectionRef); };
                if (link === 'NEWS') action = () => scrollTo(newsSectionRef);
                if (link === 'EA PLAY') action = () => scrollTo(eaPlaySectionRef);

                return (
                  <button 
                    key={idx}
                    onClick={action}
                    className="text-left text-xl text-white hover:text-[#c8ff00] font-black tracking-widest py-2 border-b border-white/5 uppercase"
                  >
                    {link}
                  </button>
                );
              })}
              
              <div className="pt-4 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400 text-xs uppercase font-extrabold">Select Language</span>
                  <select className="bg-black border border-neutral-700 text-xs px-3 py-1 rounded text-white outline-none">
                    <option>English</option>
                    <option>Español</option>
                    <option>Français</option>
                  </select>
                </div>
                <button 
                  onClick={() => scrollTo(eaPlaySectionRef)} 
                  className="w-full bg-[#c8ff00] text-black font-black text-center py-3 rounded-lg tracking-wider"
                >
                  JOIN EA PLAY NOW
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 z-10 px-4 md:px-8">
        
        {/* Dynamic Stadium light diagonal design & geometric shapes */}
        <div className="absolute inset-0 z-0">
          {/* Animated diagonal striped canvas background (CSS gradient mesh style) */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0a0f] via-[#101018] to-indigo-900/50" />
          <div className="absolute inset-0 bg-[linear-gradient(55deg,rgba(10,10,15,1)_0%,rgba(10,10,15,0.75)_50%,rgba(200,255,0,0.06)_100%)]" />
          
          {/* Diagonal Laser Lights (CSS only) */}
          <div className="absolute top-[-100%] left-[20%] w-[1px] h-[300%] bg-gradient-to-b from-transparent via-[#c8ff00]/25 to-transparent transform rotate-[45deg] animate-pulse duration-[4s]" />
          <div className="absolute top-[-100%] left-[60%] w-[2px] h-[300%] bg-gradient-to-b from-transparent via-[#00aaff]/15 to-transparent transform rotate-[45deg] animate-pulse duration-[6s] delay-[2s]" />

          {/* Floating Neon Diamonds (Interactive broadcast physics feel) */}
          <motion.div 
            animate={{ y: [0, -25, 0], rotate: [45, 90, 45] }}
            transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
            className="absolute top-[25%] left-[8%] w-12 h-12 border border-[#c8ff00]/30 rounded-lg transform rotate-45 backdrop-blur-xs opacity-50 hidden md:block"
          />
          <motion.div 
            animate={{ y: [0, 30, 0], rotate: [120, 180, 120] }}
            transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-[30%] right-[10%] w-16 h-16 border border-[#00aaff]/40 rounded-xl transform rotate-12 backdrop-blur-xs opacity-45 hidden md:block"
          />
          <div className="absolute top-[15%] right-[25%] w-3 h-3 bg-[#c8ff00] rounded-full blur-xs opacity-50 hidden lg:block" />
          <div className="absolute bottom-[20%] left-[25%] w-4 h-4 bg-[#00aaff] rounded-full blur-md opacity-40 hidden lg:block" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col items-center justify-center text-center mt-8">
          
          {/* Live Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-black/70 border border-white/10 px-4 py-1.5 rounded-full mb-8 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#c8ff00] animate-ping" />
            <span className="w-2 h-2 rounded-full bg-[#c8ff00] absolute" />
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[3px] text-[#c8ff00] pl-2 font-mono">SEASON OVERDRIVE ACTIVE</span>
          </motion.div>

          {/* Headline "IT'S IN THE GAME" Stagger and cinematic bounce */}
          <div className="w-full max-w-5xl mb-6">
            <h1 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10.5rem] tracking-tighter leading-[0.85] text-white select-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.95)]">
              {/* Separate rendering to achieve spectacular load stagger */}
              <motion.span 
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut', delay: 0.15 }}
                className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-400"
              >
                IT'S IN
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut', delay: 0.3 }}
                className="block text-[#c8ff00] italic font-black text-shadow-neon"
              >
                THE GAME
              </motion.span>
            </h1>
          </div>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-neutral-300 max-w-2xl px-4 mb-10 tracking-wide leading-relaxed"
          >
            Deliver the ultimate stadium experience, asphalt speed, and high-energy physics directly to your machine. Experience sport simulation crafted without boundaries.
          </motion.p>

          {/* Hero CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 w-full justify-center px-4"
          >
            <button 
              onClick={() => scrollTo(featuredSectionRef)}
              className="px-8 py-4 bg-[#c8ff00] text-black font-extrabold uppercase rounded-sm hover:bg-white tracking-widest text-sm flex items-center justify-center space-x-3 shadow-[0_4px_30px_rgba(200,255,0,0.25)] hover:shadow-[0_4px_40px_rgba(255,255,255,0.4)] transition-all duration-300 transform hover:-translate-y-1"
            >
              <span>Explore Games</span>
              <Gamepad2 className="w-4 h-4 ml-1" />
            </button>
            <button 
              onClick={() => scrollTo(eaPlaySectionRef)}
              className="px-8 py-4 border-2 border-[#00aaff] text-[#00aaff] hover:text-black hover:bg-[#00aaff] font-extrabold uppercase rounded-sm tracking-widest text-sm flex items-center justify-center space-x-3 hover:shadow-[0_4px_30px_rgba(0,170,255,0.3)] transition-all duration-300 transform hover:-translate-y-1"
            >
              <span>Join EA Play</span>
              <Zap className="w-4 h-4 ml-1" />
            </button>
          </motion.div>

        </div>

        {/* Scroll down indicator animation */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="text-[10px] uppercase text-neutral-500 font-bold tracking-[4px] mb-2 font-mono">SCROLL DOWN</span>
          <motion.button 
            onClick={() => scrollTo(featuredSectionRef)}
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="p-2 border border-white/10 hover:border-[#c8ff00] rounded-full text-neutral-400 hover:text-[#c8ff00] bg-black/40 backdrop-blur-xs transition-colors"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.button>
        </div>

      </section>

      {/* STATS & SOCIAL PROOF STRIPE */}
      <section className="bg-[#12121e] border-y border-white/5 py-12 relative z-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCounter label="Global Sports Fans" targetValue={500} suffix="M+" />
          <StatCounter label="Active Sports Franchises" targetValue={30} suffix="+" />
          <StatCounter label="Legacy of Gaming Excellence" targetValue={25} suffix=" YRS" />
          <StatCounter label="Connected Countries" targetValue={150} suffix="+" />
        </div>
      </section>

      {/* FEATURED TITLES GRID SECTION */}
      <section ref={featuredSectionRef} className="py-24 relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-14">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 text-[#00aaff] text-sm font-extrabold uppercase tracking-widest pl-1 mb-2">
              <span className="h-[2px] w-8 bg-[#00aaff]" />
              <span>THE CURRENT SEASON</span>
            </div>
            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl md:text-7xl tracking-wide leading-none text-white font-black uppercase">
              FEATURED <span className="text-[#c8ff00] italic">TITLES</span>
            </h2>
          </div>

          {/* Action Sports Category Filters */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-black/40 border border-white/5 p-1 rounded-lg backdrop-blur-md">
            {[
              { id: 'all', label: 'ALL GAMES' },
              { id: 'football', label: 'FOOTBALL' },
              { id: 'fighting', label: 'FIGHTING' },
              { id: 'racing', label: 'RACING' },
              { id: 'hockey', label: 'HOCKEY' },
              { id: 'golf', label: 'GOLF' }
            ].map((sport) => (
              <button
                key={sport.id}
                onClick={() => setSelectedSport(sport.id)}
                className={`px-4 py-2 text-xs font-bold tracking-widest rounded transition-all duration-200 capitalize ${
                  selectedSport === sport.id 
                    ? 'bg-[#c8ff00] text-black shadow-md' 
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {sport.label}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredGames.map((game, idx) => {
              const isFavorited = favorites.includes(game.id);
              return (
                <motion.div
                  key={game.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  onClick={() => setSelectedGame(game)}
                  className="rounded-xl bg-[#12121a] border border-neutral-800 hover:border-neutral-700 p-4 cursor-pointer flex flex-col justify-between shadow-2xl relative select-none group focus-within:ring-2 focus-within:ring-[#c8ff00]"
                >
                  
                  {/* Neon Glow Hover Effect */}
                  <div className="absolute inset-x-0 -bottom-1 h-1 bg-gradient-to-r from-transparent via-[#c8ff00] to-transparent scale-x-0 group-hover:scale-x-100 transition-all duration-350" />
                  
                  {/* Top Image CSS Gradient Cover (no broken links!) */}
                  <div className={`relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-gradient-to-br ${game.bgGradient} mb-4 flex flex-col justify-between p-4 border border-white/5`}>
                    
                    {/* Corner broadcast lighting lines effect */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_rgba(255,255,255,0.15)_0%,_transparent_60%)] pointer-events-none" />
                    
                    {/* Cover overlay glow line inside */}
                    <div className="absolute top-0 right-0 w-[50%] h-[150%] bg-white/[0.03] transform -skew-x-12" />

                    {/* Badge and Favorite Heart */}
                    <div className="flex justify-between items-center z-10">
                      <span className="bg-black/80 backdrop-blur-md text-[#c8ff00] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-sm tracking-widest border border-[#c8ff00]/10">
                        {game.genre}
                      </span>
                      <button 
                        onClick={(e) => toggleFavorite(game.id, e)}
                        className="p-2 rounded-full bg-black/60 hover:bg-black text-neutral-400 hover:text-red-500 transition-all relative z-20 group/heart"
                        aria-label="Toggle favorite"
                      >
                        <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
                      </button>
                    </div>

                    {/* Decorative Stadium Sport Graphic representation */}
                    <div className="flex-1 flex items-center justify-center relative my-2">
                      <div className="absolute w-28 h-28 bg-white/5 rounded-full filter blur-xl animate-pulse" />
                      {game.sport === 'football' && <Tv className="w-16 h-16 text-white/20 select-none" strokeWidth={1} />}
                      {game.sport === 'racing' && <Award className="w-16 h-16 text-white/20 select-none" strokeWidth={1} />}
                      {game.sport === 'fighting' && <Trophy className="w-16 h-16 text-white/20 select-none" strokeWidth={1} />}
                      {game.sport === 'hockey' && <Cpu className="w-16 h-16 text-white/20 select-none" strokeWidth={1} />}
                      {game.sport === 'golf' && <Sparkles className="w-16 h-16 text-white/20 select-none" strokeWidth={1} />}
                    </div>

                    {/* Cover game text banner */}
                    <div className="z-10 bg-black/75 backdrop-blur-md rounded-md p-2.5 border border-white/5 flex items-center justify-between">
                      <span className="font-[family-name:var(--font-bebas)] text-xl text-white tracking-widest">
                        {game.shortTitle}
                      </span>
                      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider font-mono">
                        {game.releaseYear} Edition
                      </span>
                    </div>

                  </div>

                  {/* Body Info */}
                  <div className="px-1 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-[family-name:var(--font-bebas)] text-2xl tracking-wide text-white group-hover:text-[#c8ff00] transition-colors mb-1.5 uppercase">
                        {game.title}
                      </h3>
                      <p className="text-xs text-neutral-450 line-clamp-2 h-8 leading-relaxed">
                        {game.tagline}
                      </p>
                    </div>

                    {/* Features Badges list */}
                    <div className="mt-4 space-y-1">
                      {game.features.slice(0, 2).map((feat, fidx) => (
                        <div key={fidx} className="flex items-center text-[11px] text-neutral-400 font-bold uppercase">
                          <Check className="w-3.5 h-3.5 text-[#00aaff] mr-1.5 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Card Actions & Hover Slide Up Button */}
                    <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between">
                      
                      {/* Platform badging icons */}
                      <div className="flex gap-1">
                        {game.platforms.map((plat) => (
                          <span key={plat} className="text-[9px] font-extrabold text-[#00aaff] bg-[#00aaff]/10 border border-[#00aaff]/10 rounded px-1.5 py-0.5 tracking-tight uppercase">
                            {plat}
                          </span>
                        ))}
                      </div>

                      {/* Sliding Action Button trigger */}
                      <div className="relative overflow-hidden h-7 min-w-[76px] flex items-center">
                        <span className="text-xs font-extrabold text-[#c8ff00] flex items-center group-hover:-translate-y-8 transition-transform duration-300">
                          View details <Info className="w-3.5 h-3.5 ml-1" />
                        </span>
                        <div className="absolute inset-0 bg-[#c8ff00] hover:bg-white text-black font-extrabold text-[11px] uppercase tracking-wider px-2 py-1 rounded-sm flex items-center justify-center translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                          Play Now
                        </div>
                      </div>

                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </section>

      {/* DETAILED INTERACTIVE DRAWER / GAME HUB MODAL */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.93, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.93, y: 30 }}
              className="bg-[#0e0e16] border border-neutral-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-[0_0_50px_rgba(0,0,0,0.9)]"
            >
              
              {/* Close button */}
              <button 
                onClick={() => setSelectedGame(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-neutral-800 text-white hover:text-[#c8ff00] transition-colors border border-white/5"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Widescreen Cinematic Video Trailer Simulator / Header Banner */}
              <div 
                id="modal-cinematic-trailer-header"
                className="relative w-full aspect-[21/9] min-h-[320px] sm:min-h-[380px] md:min-h-[440px] bg-neutral-950 border-b border-neutral-800 overflow-hidden group/player select-none"
              >
                <AnimatePresence mode="wait">
                  {!isPlayingTrailer ? (
                    /* STATE A: PREMIUM VIDEO PLACEHOLDER */
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={`absolute inset-0 bg-gradient-to-br ${selectedGame.bgGradient} p-6 md:p-8 flex flex-col justify-between`}
                    >
                      {/* Deep backdrop ambient stadium lights & grid mesh representation */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.08)_0%,transparent_65%)] pointer-events-none" />
                      <div className="absolute top-0 right-0 w-[40%] h-[150%] bg-white/[0.015] transform -skew-x-12 pointer-events-none" />
                      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0e0e16] to-transparent pointer-events-none" />

                      {/* Header indicators */}
                      <div className="flex justify-between items-start z-10">
                        <div className="flex items-center space-x-2">
                          <span className="bg-[#c8ff00] text-black text-[10px] font-black uppercase px-2.5 py-1 rounded tracking-widest font-mono">
                            {selectedGame.genre}
                          </span>
                          <span className="bg-black/60 border border-white/10 text-white text-[10px] font-bold px-2 py-1 rounded tracking-wider font-mono uppercase">
                            4K UHD
                          </span>
                        </div>
                        <div className="flex items-center space-x-1.5 text-xs text-neutral-400 font-bold bg-black/40 backdrop-blur-md px-3 py-1 rounded-sm border border-white/5">
                          <span className="h-2 w-2 rounded-full bg-yellow-505 animate-pulse" />
                          <span className="font-mono tracking-wider">STBY (01:45)</span>
                        </div>
                      </div>

                      {/* Outer cinematic camera framing bracket overlays */}
                      <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-white/15 pointer-events-none" />
                      <div className="absolute top-6 right-16 w-8 h-8 border-t border-r border-white/15 pointer-events-none" />
                      <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-white/15 pointer-events-none" />
                      <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-white/15 pointer-events-none" />

                      {/* Center Animated "Watch Trailer" Play Trigger */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                        <motion.button
                          onClick={() => setIsPlayingTrailer(true)}
                          className="relative flex items-center justify-center group/btn focus:outline-none"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {/* Radial Ripple Waves */}
                          <div className={`absolute -inset-8 bg-${selectedGame.accentColor || '#c8ff00'}/10 rounded-full blur-md animate-ping duration-1000 opacity-60`} />
                          <div className="absolute -inset-5 border border-white/5 rounded-full scale-100 group-hover/btn:scale-115 transition-transform duration-500" />
                          
                          {/* Spinning neon outer ring */}
                          <motion.div 
                            className="absolute -inset-1.5 border-t border-b border-r border-transparent rounded-full"
                            style={{ borderColor: selectedGame.accentColor || '#c8ff00' }}
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                          />

                          {/* Outer solid container */}
                          <div className="h-16 w-16 md:h-20 md:w-20 rounded-full bg-black/85 border-2 border-white/20 group-hover/btn:border-[#c8ff00] flex items-center justify-center shadow-2xl relative transition-all duration-300">
                            
                            {/* Inner ambient glow */}
                            <div className="absolute inset-1 rounded-full bg-gradient-to-tr from-neutral-900 to-black group-hover/btn:from-[#c8ff00]/10 group-hover/btn:to-transparent transition-colors duration-300" />
                            
                            <Play className="w-6 md:w-8 h-6 md:h-8 text-white fill-white translate-x-0.5 group-hover/btn:text-[#c8ff00] group-hover/btn:fill-[#c8ff00] transition-colors relative z-10" />
                          </div>
                        </motion.button>

                        {/* Interactive trigger label */}
                        <motion.div 
                          initial={{ opacity: 0.85 }}
                          whileHover={{ opacity: 1 }}
                          className="mt-4 flex flex-col items-center space-y-1.5 cursor-pointer"
                          onClick={() => setIsPlayingTrailer(true)}
                        >
                          <span className="text-white text-xs sm:text-sm font-black uppercase tracking-[3px] font-[family-name:var(--font-sans)] group-hover/player:text-[#c8ff00] transition-colors">
                            WATCH TRAILER
                          </span>
                          <span className="text-neutral-400 text-[10px] sm:text-xs font-bold tracking-widest font-mono flex items-center space-x-1.5">
                            <span>CINEMATIC PREVIEW Experience</span>
                            <span>•</span>
                            <span className="flex items-center space-x-0.5">
                              {[1, 2, 3].map((i) => (
                                <span key={i} className="w-0.5 h-1.5 bg-[#c8ff00] rounded-sm inline-block animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
                              ))}
                            </span>
                          </span>
                        </motion.div>
                      </div>

                      {/* Bottom branding overlay text (Static banner details) */}
                      <div className="relative z-10 pl-2">
                        <div className="text-[11px] font-mono tracking-[4.5px] text-neutral-400 font-extrabold uppercase mb-1 flex items-center space-x-2">
                          <span className="h-1.5 w-1.5 bg-[#00aaff] rounded-full inline-block" />
                          <span>EA SPORTS HUB COMPLIANT</span>
                        </div>
                        <h1 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl md:text-6.5xl text-white tracking-widest leading-none uppercase">
                          {selectedGame.title}
                        </h1>
                        <p className="text-[#00aaff] text-xs sm:text-sm font-black italic mt-1 sm:mt-1.5 tracking-wider">
                          "{selectedGame.tagline}"
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    /* STATE B: ACTIVE CINEMATIC VIDEO SIMULATOR EXPERIENCE */
                    <motion.div
                      key="active-cinema"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-neutral-950 flex flex-col justify-between overflow-hidden"
                    >
                      {/* Cinema Background Stadium lighting and flares sweeps */}
                      <div className={`absolute inset-0 bg-gradient-to-tr ${selectedGame.bgGradient} opacity-20 pointer-events-none`} />
                      
                      {/* Sweeping Spotlight / Laser Light overlay */}
                      <motion.div 
                        className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-[#c8ff00]/5 to-transparent skew-x-12 opacity-80 pointer-events-none"
                        animate={{ x: ['-100%', '350%'] }}
                        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                      />

                      {/* Rapid camera stadium flash bulb simulator elements */}
                      <div className="absolute inset-0 pointer-events-none z-10">
                        <motion.div
                          animate={{ opacity: [0, 0, 0.4, 0, 0, 0, 0.7, 0, 0] }}
                          transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                          className="absolute top-1/4 left-1/3 h-1.5 w-1.5 bg-white rounded-full filter blur-xs"
                        />
                        <motion.div
                          animate={{ opacity: [0, 0.9, 0, 0, 0, 0.5, 0, 0] }}
                          transition={{ repeat: Infinity, duration: 4.2, ease: 'linear', delay: 1 }}
                          className="absolute top-1/3 right-1/4 h-2 w-2 bg-white rounded-full filter blur-[1px]"
                        />
                        <motion.div
                          animate={{ opacity: [0, 0, 0, 0, 0.8, 0, 0, 0] }}
                          transition={{ repeat: Infinity, duration: 2.7, ease: 'linear', delay: 0.5 }}
                          className="absolute top-1/2 left-1/2 h-1 w-1 bg-white rounded-full filter blur-xs"
                        />
                      </div>

                      {/* WIDESCREEN CINEMATIC TOP LETTERBOX BAR */}
                      <div className="h-8 md:h-10 bg-black/90 w-full border-b border-white/[0.03] flex items-center justify-between px-6 z-20 relative">
                        <div className="flex items-center space-x-2">
                          <span className="h-2 w-2 rounded-full bg-red-650 animate-ping inline-block" />
                          <span className="h-2 w-2 rounded-full bg-red-650 absolute inline-block" />
                          <span className="text-[10px] font-mono tracking-widest text-red-500 font-extrabold uppercase mt-0.5">
                            LIVE REC ENGINE
                          </span>
                        </div>
                        <div className="text-[9px] sm:text-[10px] font-mono text-neutral-450 flex items-center space-x-4">
                          <span className="hidden sm:inline">HUD ACTIVE v4.2</span>
                          <span>CHANNEL: EA-COMM-{(selectedGame.shortTitle || "G01").toUpperCase()}</span>
                          <span className="text-[#c8ff00] font-black">24 FPS SIM</span>
                        </div>
                      </div>

                      {/* CENTRAL HIGH-FIDELITY SPORT VISUAL OVERLAYS */}
                      <div className="flex-1 w-full relative flex items-center justify-center p-4">
                        
                        {/* Dynamic Floating Cinematic Hype Callout Text */}
                        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                          <AnimatePresence mode="wait">
                            {trailerPlaybackProgress >= 5 && trailerPlaybackProgress < 25 && (
                              <motion.h2 
                                key="hype1"
                                initial={{ opacity: 0, scale: 0.82 }}
                                animate={{ opacity: 0.85, scale: 1 }}
                                exit={{ opacity: 0, y: -25 }}
                                className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl md:text-7xl text-white tracking-widest leading-none uppercase select-none text-shadow-neon drop-shadow-[0_0_20px_rgba(200,255,0,0.3)]"
                              >
                                {selectedGame.sport === 'football' && 'UNREAL TEAMPLAY'}
                                {selectedGame.sport === 'racing' && 'UNMATCHED AGILITY'}
                                {selectedGame.sport === 'fighting' && 'MAXIMUM IMPACT'}
                                {selectedGame.sport === 'hockey' && 'GLACIAL SPEED'}
                                {selectedGame.sport === 'golf' && 'PURE PRECISION'}
                              </motion.h2>
                            )}

                            {trailerPlaybackProgress >= 30 && trailerPlaybackProgress < 50 && (
                              <motion.h2 
                                key="hype2"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 0.85, y: 0 }}
                                exit={{ opacity: 0, scale: 1.15 }}
                                className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl md:text-7xl text-[#00aaff] tracking-widest leading-none uppercase select-none drop-shadow-[0_0_20px_rgba(0,170,255,0.3)]"
                              >
                                {selectedGame.sport === 'football' && 'FC IQ TACTICAL RUNS'}
                                {selectedGame.sport === 'racing' && 'BOOM HANDLING ENGINE'}
                                {selectedGame.sport === 'fighting' && 'DOCTOR IMPACT PHYSICS'}
                                {selectedGame.sport === 'hockey' && 'ICE-Q INTELLIGENCE'}
                                {selectedGame.sport === 'golf' && 'CHAMPIONSHIP MAJORS'}
                              </motion.h2>
                            )}

                            {trailerPlaybackProgress >= 55 && trailerPlaybackProgress < 75 && (
                              <motion.h2 
                                key="hype3"
                                initial={{ opacity: 0, rotate: -2 }}
                                animate={{ opacity: 0.9, rotate: 0 }}
                                exit={{ opacity: 0 }}
                                className="font-[family-name:var(--font-bebas)] text-4.5xl sm:text-5.5.5xl md:text-7.5xl text-[#c8ff00] italic tracking-wider leading-none uppercase select-none text-shadow-neon"
                              >
                                BE THE ULTIMATE CHAMPION
                              </motion.h2>
                            )}

                            {trailerPlaybackProgress >= 80 && trailerPlaybackProgress < 98 && (
                              <motion.h2 
                                key="hype4"
                                initial={{ opacity: 0, scale: 1.15 }}
                                animate={{ opacity: 0.85, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl md:text-7xl text-white tracking-widest leading-none uppercase select-none drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                              >
                                OUT FALL {selectedGame.releaseYear}
                              </motion.h2>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* SPORT CATEGORY TELEMETRY HUD OVERLAYS */}
                        <div className="absolute inset-0 p-4 sm:p-6 z-0 flex flex-col justify-between pointer-events-none">
                          
                          {/* Top row of internal active graphic telemetry metrics */}
                          <div className="flex justify-between w-full opacity-60">
                            <div>
                              <span className="text-[9px] font-mono block text-neutral-500 font-bold">REPLAY DECODING SECTOR</span>
                              <span className="text-[10px] font-mono text-white tracking-wider uppercase">SEC-{(Math.floor(100 + (trailerPlaybackProgress * 3.4)))}-SYS</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[9px] font-mono block text-neutral-500 font-bold">ATMOSPHERIC PRESSURE</span>
                              <span className="text-[10px] font-mono text-white tracking-wider">101.4 KPA • TEMP: 68°F</span>
                            </div>
                          </div>

                          {/* Dynamic visual representation based on game category */}
                          <div className="flex-1 w-full flex items-center justify-center relative my-2 overflow-hidden">
                            {selectedGame.sport === 'racing' && (
                              /* RACING SPEEDS TELEMETRY OVERLAY */
                              <div className="w-full h-full flex flex-col justify-center items-center">
                                {/* Speed circle gauge representation */}
                                <div className="relative h-28 w-28 flex items-center justify-center">
                                  <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 100 100">
                                    <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                                    <motion.circle 
                                      cx="50" cy="50" r="40" 
                                      stroke="#00ffaa" strokeWidth="6" fill="transparent"
                                      strokeDasharray="251.2"
                                      strokeDashoffset={251.2 - (251.2 * (0.45 + Math.sin(trailerPlaybackProgress / 6) * 0.35))} 
                                    />
                                  </svg>
                                  <div className="text-center z-10">
                                    <span className="text-[9px] font-mono block text-emerald-450 font-bold">TELEMETRY</span>
                                    <span className="text-xl font-bold font-mono text-white">
                                      {Math.floor(182 + Math.sin(trailerPlaybackProgress / 4) * 114)}
                                    </span>
                                    <span className="text-[8px] font-mono block text-neutral-450">KM/H</span>
                                  </div>
                                </div>
                                <div className="mt-2 flex space-x-4 text-[9px] font-mono text-neutral-400 bg-black/50 px-3 py-1 rounded border border-white/5">
                                  <span>GEAR: <strong className="text-[#00ffaa]">{Math.max(1, Math.min(8, Math.floor(4 + trailerPlaybackProgress / 12)))}</strong></span>
                                  <span>RPM: <strong className="text-[#00ffaa]">{Math.floor(8400 + Math.sin(trailerPlaybackProgress / 3) * 1280)}</strong></span>
                                  <span>DRS: <strong className="text-white">{trailerPlaybackProgress % 26 > 13 ? "ACTIVE" : "ARMED"}</strong></span>
                                </div>
                              </div>
                            )}

                            {selectedGame.sport === 'football' && (
                              /* FOOTBALL TACTICAL FIELD GRID OVERLAY */
                              <div className="w-full max-w-sm h-32 border border-white/5 rounded-lg bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] relative overflow-hidden">
                                <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/10" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-14 w-14 rounded-full border border-white/10" strokeWidth={1} />
                                
                                {/* Dynamic moving player node nodes */}
                                <motion.div 
                                  className="absolute h-2 w-2 rounded-full bg-[#c8ff00] z-20 shadow-[0_0_8px_#c8ff00]"
                                  animate={{
                                    x: ['20%', '80%', '60%', '20%'],
                                    y: ['30%', '50%', '70%', '30%']
                                  }}
                                  transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
                                />
                                <motion.div 
                                  className="absolute h-2 w-2 rounded-full bg-blue-500 z-10 opacity-70"
                                  animate={{
                                    x: ['25%', '65%', '70%', '25%'],
                                    y: ['35%', '45%', '80%', '35%']
                                  }}
                                  transition={{ repeat: Infinity, duration: 10, ease: 'linear', delay: 1 }}
                                />
                                <motion.div 
                                  className="absolute h-1.5 w-1.5 rounded-full bg-white z-30 shadow-[0_0_6px_#fff]"
                                  animate={{
                                    x: ['21%', '79%', '61%', '21%'],
                                    y: ['31%', '49%', '69%', '21%']
                                  }}
                                  transition={{ repeat: Infinity, duration: 10, ease: 'linear', delay: 0.1 }}
                                />
                                
                                <div className="absolute bottom-2 left-2 text-[8px] font-mono text-neutral-450 bg-black/60 px-2 py-0.5 rounded border border-white/5 uppercase">
                                  TACTICAL MAP ENGINE: ACTIVE
                                </div>
                              </div>
                            )}

                            {selectedGame.sport === 'fighting' && (
                              /* UFC Octagon HP Metrics */
                              <div className="w-full max-w-md h-full flex flex-col justify-center items-center space-y-4">
                                <div className="flex justify-between items-center w-full px-6 text-[10px] font-mono">
                                  <div className="flex flex-col">
                                    <span className="text-white font-black tracking-wide font-mono">CHAMPION [RED]</span>
                                    <div className="w-28 h-2 bg-neutral-800 border border-white/5 rounded-xs overflow-hidden mt-1">
                                      <motion.div 
                                        className="h-full bg-red-650"
                                        animate={{ width: isPlayingTrailer ? ['100%', '88%', '74%', '91%', '100%'] : '100%' }}
                                        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
                                      />
                                    </div>
                                  </div>
                                  <div className="bg-red-650/15 border border-red-650/30 text-red-550 text-[9px] font-bold px-2 py-0.5 rounded animate-pulse">
                                    MATCH LIVE
                                  </div>
                                  <div className="flex flex-col items-end">
                                    <span className="text-white font-black tracking-wide font-mono">CHALLENGER [BLUE]</span>
                                    <div className="w-28 h-2 bg-neutral-800 border border-white/5 rounded-xs overflow-hidden mt-1">
                                      <motion.div 
                                        className="h-full bg-blue-500"
                                        animate={{ width: isPlayingTrailer ? ['100%', '92%', '83%', '64%', '100%'] : '100%' }}
                                        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 1 }}
                                      />
                                    </div>
                                  </div>
                                </div>
                                <div className="text-stone-450 font-mono text-[9px] hover:text-[#c8ff00] transition-colors border border-white/5 bg-black/40 px-3 py-1 rounded">
                                  Anatomical Strike Impact Sensors: <strong className="text-white">ONLINE</strong>
                                </div>
                              </div>
                            )}

                            {selectedGame.sport === 'hockey' && (
                              /* NHL HOCKEY ARENA GRID TRAJECTORY */
                              <div className="w-full max-w-sm h-28 border border-white/5 rounded-lg bg-black/50 relative overflow-hidden flex flex-col items-center justify-center">
                                <span className="absolute top-2 left-2 text-[8px] font-mono text-[#00ffd5] tracking-wider font-bold">ICE ZONE RADAR</span>
                                <div className="h-20 w-36 border border-dashed border-white/10 rounded-full flex items-center justify-center">
                                  <div className="h-8 w-8 rounded-full border border-white/10 bg-white/5 anim-pulse" />
                                </div>
                                {/* Bullet puck shot trajectory simulation */}
                                <motion.div 
                                  className="absolute h-2 w-2 rounded-full bg-[#00ffd5] shadow-[0_0_8px_#00ffd5]"
                                  animate={{
                                    x: ['-140px', '140px', '-10px', '120px', '-140px'],
                                    y: ['-20px', '30px', '40px', '-30px', '-20px']
                                  }}
                                  transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                                />
                                <div className="absolute bottom-2 text-[8px] font-mono text-neutral-400 bg-neutral-900 border border-white/10 px-2 py-0.5 rounded text-center">
                                  PUCK VELOCITY: <strong className="text-[#00ffd5]">{Math.floor(92 + (trailerPlaybackProgress % 23) * 1.5)} MPH</strong>
                                </div>
                              </div>
                            )}

                            {selectedGame.sport === 'golf' && (
                              /* PGA GOLF PARABOLIC SHOT FLIGHT TRAJECTORY */
                              <div className="w-full max-w-sm h-28 border border-white/5 rounded-lg bg-neutral-900/60 p-3 relative overflow-hidden flex flex-col justify-between">
                                <span className="text-[8px] font-mono text-[#ffe600] uppercase tracking-wider block">PURE STRIKE TRAJECTORY GRAPHIC</span>
                                
                                {/* Parabolic Curve Shot Path */}
                                <div className="flex-1 w-full relative">
                                  <svg className="w-full h-full" viewBox="0 0 200 60">
                                    <path d="M 10,50 Q 100,-10 190,50" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
                                    <motion.path 
                                      d="M 10,50 Q 100,-10 190,50" 
                                      fill="transparent" 
                                      stroke="#ffe600" 
                                      strokeWidth="2.5" 
                                      strokeDasharray="210"
                                      strokeDashoffset={210 - (210 * (trailerPlaybackProgress / 100))}
                                    />
                                  </svg>
                                </div>

                                <div className="flex justify-between items-center text-[8px] font-mono text-neutral-450 z-10 pt-1">
                                  <span>CARRY: <strong className="text-white">311.5 YDS</strong></span>
                                  <span>LAUNCH: <strong className="text-white">12.8°</strong></span>
                                  <span>SPIN: <strong className="text-[#ffe600]">2650 RPM</strong></span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Sound wave/frequency meter indicators at bottom columns */}
                          <div className="flex justify-between items-end w-full px-2">
                            {/* Left soundwave bar indicators */}
                            <div className="flex items-end gap-0.5 h-6 opacity-60">
                              {[1, 2, 3, 4, 5].map((idx) => (
                                <motion.div 
                                  key={idx}
                                  animate={{ height: [6, 20, 10, 24, 6] }}
                                  transition={{ repeat: Infinity, duration: 0.5 + idx * 0.12, ease: 'easeInOut' }}
                                  className="w-1 bg-[#00aaff] rounded-t-sm"
                                />
                              ))}
                            </div>
                            <div className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest hidden md:inline">
                              STEREO AUDIOSCAPE TRACKED
                            </div>
                            {/* Right soundwave bar indicators */}
                            <div className="flex items-end gap-0.5 h-6 opacity-60">
                              {[1, 2, 3, 4, 5].map((idx) => (
                                <motion.div 
                                  key={idx}
                                  animate={{ height: [6, 22, 8, 18, 6] }}
                                  transition={{ repeat: Infinity, duration: 0.4 + idx * 0.15, ease: 'easeInOut' }}
                                  className="w-1 bg-[#c8ff00] rounded-t-sm"
                                />
                              ))}
                            </div>
                          </div>

                        </div>
                      </div>

                      {/* TRANSCRIPTED CLOSED CAPTIONS / SUBTITLES OVERLAY */}
                      <div className="w-full flex items-center justify-center relative pointer-events-none z-15 min-h-[44px] px-12 pb-2">
                        <div className="bg-black/85 backdrop-blur-md text-stone-200 border border-white/5 py-1.5 px-5 rounded text-xs text-center max-w-xl font-medium shadow-2xl">
                          {/* Live Dynamic Football / Sport subtitles switching based on current state */}
                          {(() => {
                            if (selectedGame.sport === 'football') {
                              if (trailerPlaybackProgress < 25) return "[Commentator]: Welcome to the next generation of football, live from a sold-out Wembley stadium!";
                              if (trailerPlaybackProgress < 50) return "[Commentator]: Amazing intelligence by FC IQ! Look at the defensive back-line shifting lanes!";
                              if (trailerPlaybackProgress < 75) return "[Atmospheric Stadium Hype]: Absurd strike! Direct into the top-drawer corner! The crowd goes ballistic!";
                              return "[Narrator]: Build your dream team, join clubs Rush 5v5, and leave your footprint in history starting today.";
                            } else if (selectedGame.sport === 'racing') {
                              if (trailerPlaybackProgress < 25) return "[Radio Spotter]: Green green green! Drive deep down into turn one, watch the inside wing!";
                              if (trailerPlaybackProgress < 50) return "[Sensory Engine]: Tires screeching! Reaching 340 KM/H with DRS active on the main straightaway!";
                              if (trailerPlaybackProgress < 75) return "[Co-Driver]: Keep it tight on the apex... Beautiful sweep! You are leading the Grand Prix!";
                              return "[Narrator]: Ignite your racing rivalry in F1 24. Be one of the legendary twenty.";
                            } else if (selectedGame.sport === 'fighting') {
                              if (trailerPlaybackProgress < 25) return "[Announcer]: Ladies and gentlemen, live from the Arena Octagon, the main event is underway!";
                              if (trailerPlaybackProgress < 50) return "[Joe Rogan]: Heavy hook landed! He is wobbling! Full anatomically accurate impact physics in action!";
                              if (trailerPlaybackProgress < 75) return "[Audience]: The choke is locked in! Tap out or sleep! Exceptional visual impact system!";
                              return "[Narrator]: Powered by the Frostbite engine. UFC 5 is as real as it gets.";
                            } else if (selectedGame.sport === 'hockey') {
                              if (trailerPlaybackProgress < 25) return "[Presenter]: Groundbreaking hockey speed, powered by ICE-Q. The rink is a warzone!";
                              if (trailerPlaybackProgress < 50) return "[Spectators]: Slapshot from outer ring... HE SCORES! Instant reactive ice physics!";
                              if (trailerPlaybackProgress < 75) return "[Coach]: Tight pressure on the blue lines, maintain puck dominance in the circle!";
                              return "[Narrator]: Built different. Jump into the intensive rink of NHL 25.";
                            } else if (selectedGame.sport === 'golf') {
                              if (trailerPlaybackProgress < 25) return "[Whispering Presenter]: A magnificent afternoon here at Augusta National. Par 4, 340 yards out.";
                              if (trailerPlaybackProgress < 50) return "[Tracking Sensor]: Launch angle at 12.8 degrees, 311.5-yard flight trajectory with Pure Strike!";
                              if (trailerPlaybackProgress < 75) return "[Crowd Whispers]: Right on the edge of the lip... and it breaks beautifully for a birdie!";
                              return "[Narrator]: Master the major championships. Experience PGA TOUR today.";
                            }
                            return "[Instrumental Hype Track playing]";
                          })()}
                        </div>
                      </div>

                      {/* FILMIC LOWER LETTERBOX BAR WITH PLAYER CONTROLS HUB */}
                      <div className="bg-black/95 border-t border-white/[0.04] w-full px-6 py-2.5 flex flex-col space-y-2 z-20 select-none">
                        
                        {/* Dynamic timeline slider bar */}
                        <div className="flex items-center space-x-3 w-full">
                          <span className="text-[10px] font-mono text-neutral-400">
                            {(() => {
                              const totalSecs = 105;
                              const currentSecs = Math.floor((trailerPlaybackProgress / 100) * totalSecs);
                              const minutes = Math.floor(currentSecs / 60);
                              const seconds = currentSecs % 60;
                              return `${minutes}:${seconds.toString().padStart(2, '0')}`;
                            })()}
                          </span>
                          
                          {/* Live interactive timeline track */}
                          <div 
                            className="flex-1 h-1.5 bg-neutral-800 rounded-full relative cursor-pointer group"
                            onClick={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              const clickPos = (e.clientX - rect.left) / rect.width;
                              setTrailerPlaybackProgress(Math.floor(clickPos * 100));
                            }}
                          >
                            {/* Buffered bar */}
                            <div className="absolute top-0 left-0 h-full bg-neutral-700/60 rounded-full" style={{ width: `${Math.min(100, trailerPlaybackProgress + 18)}%` }} />
                            {/* Played segment bar */}
                            <div 
                              className="absolute top-0 left-0 h-full rounded-full transition-all duration-75" 
                              style={{ width: `${trailerPlaybackProgress}%`, backgroundColor: selectedGame.accentColor || '#c8ff00' }} 
                            />
                            {/* Floating scrubber head indicator */}
                            <div 
                              className="absolute top-1/2 -translate-y-1/2 h-3 w-3 bg-white border border-[#c8ff00] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" 
                              style={{ left: `${trailerPlaybackProgress}%` }} 
                            />
                          </div>

                          <span className="text-[10px] font-mono text-[#00aaff] font-bold">01:45</span>
                        </div>

                        {/* Interactive Play Controls buttons row */}
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center space-x-4">
                            {/* Replay/Reset button */}
                            <button 
                              onClick={() => setTrailerPlaybackProgress(0)}
                              className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                              title="Reset Clip"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                            
                            {/* Play Pause trigger */}
                            <button 
                              onClick={() => setIsPlayingTrailer(prev => !prev)}
                              className="p-2 rounded-full bg-white/15 text-white hover:bg-white hover:text-black transition-all transform hover:scale-105"
                              title={isPlayingTrailer ? "Pause Trailer" : "Resume Trailer"}
                            >
                              {isPlayingTrailer ? <Pause className="w-4 h-4 fill-white hover:fill-black" /> : <Play className="w-4 h-4 fill-white hover:fill-black translate-x-0.5" />}
                            </button>

                            {/* Sound Simulation toggle */}
                            <button 
                              onClick={() => setIsPlayingTrailerMuted(prev => !prev)}
                              className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors flex items-center space-x-1"
                              title={isPlayingTrailerMuted ? "Unmute simulated stream" : "Mute simulated stream"}
                            >
                              {isPlayingTrailerMuted ? (
                                <>
                                  <VolumeX className="w-4 h-4 text-red-500" />
                                  <span className="text-[9px] font-mono text-red-400 hidden sm:inline">MUTED SIM</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-4 h-4 text-emerald-400" />
                                  <span className="text-[9px] font-mono text-emerald-400 hidden sm:inline">AUDIO ON</span>
                                </>
                              )}
                            </button>
                          </div>

                          {/* Extra video diagnostic info */}
                          <div className="hidden md:flex space-x-4 text-[10px] font-mono text-neutral-400 border-l border-white/10 pl-4">
                            <span>Codec: <strong className="text-white">AV01.HDR</strong></span>
                            <span>Stream: <strong className="text-white">12.5 Mbps</strong></span>
                            <span>Aesthetic: <strong className="text-white font-mono">STADIUM FLUX</strong></span>
                          </div>

                          {/* Full Screen / Exit Cinema actions */}
                          <div className="flex items-center space-x-3">
                            <button 
                              onClick={() => {
                                alert(`Simulated Wide Cinema Fullscreen for ${selectedGame.title}! Press Escape to minimize.`);
                              }}
                              className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                              title="Toggle Cinematic Fullscreen"
                            >
                              <Maximize2 className="w-4 h-4" />
                            </button>

                            <button 
                              onClick={() => setIsPlayingTrailer(false)}
                              className="px-3 py-1 text-[10px] uppercase font-mono font-extrabold text-black bg-[#c8ff00] hover:bg-white rounded transition-colors"
                              title="Return to Hub Details"
                            >
                              Exit Cinema
                            </button>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Grid content inside modal */}
              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Details list */}
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 mb-2 font-mono">GAMEPLAY OVERVIEW</h3>
                    <p className="text-neutral-300 leading-relaxed text-sm">
                      {selectedGame.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 mb-3 font-mono">NEXT-GEN EXCLUSIVE FEATURES</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedGame.features.map((feature, fidx) => (
                        <div key={fidx} className="flex items-center space-x-2.5 p-3 rounded-lg bg-black/40 border border-white/5 hover:border-[#c8ff00]/10 transition-colors">
                          <CheckCircle2 className="w-4 h-4 text-[#c8ff00] shrink-0" />
                          <span className="text-xs font-extrabold uppercase text-white tracking-tight">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between text-xs text-neutral-400">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-[#00aaff]" />
                      <span>Rating: <strong className="text-white font-mono">{selectedGame.rating}</strong></span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Download className="w-4 h-4 text-[#00aaff]" />
                      <span>Approx. Space: <strong className="text-white font-mono">{selectedGame.size}</strong></span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-[#00aaff]" />
                      <span>Release: <strong className="text-white font-mono">Fall {selectedGame.releaseYear}</strong></span>
                    </div>
                  </div>

                </div>

                {/* Platform buy drawer box */}
                <div className="space-y-6 p-5 rounded-2xl bg-black/50 border border-white/5 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#c8ff05] tracking-widest mb-4 font-mono">READY TO PLAY?</h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-neutral-900 border border-white/5 rounded-lg flex items-center justify-between">
                        <span className="font-bold text-xs text-neutral-300">Standard Edition</span>
                        <span className="font-mono text-xs font-black text-white">$69.99</span>
                      </div>
                      <div className="p-3 bg-gradient-to-r from-amber-600/10 to-transparent border border-amber-500/20 rounded-lg flex items-center justify-between">
                        <span className="font-bold text-xs text-amber-400">Ultimate Edition</span>
                        <span className="font-mono text-xs font-black text-amber-400">$99.99</span>
                      </div>
                      <div className="p-3 bg-gradient-to-r from-[#c8ff00]/10 to-transparent border border-[#c8ff00]/20 rounded-lg flex items-center justify-between">
                        <span className="font-bold text-xs text-[#c8ff00]">Play with EA Play Pro</span>
                        <span className="font-mono text-xs font-black text-[#c8ff00]">INCLUDED</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mt-6">
                    <span className="text-[10px] uppercase text-neutral-400 font-extrabold tracking-wider block">SUPPORTED SYSTEM CONSOLES</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedGame.platforms.map(plat => (
                        <span key={plat} className="bg-neutral-800 text-white text-[10px] font-black px-2.5 py-1 rounded border border-white/5">
                          {plat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-6">
                    <button 
                      onClick={() => alert(`Redirecting to download EA SPORTS ${selectedGame.shortTitle}!`)}
                      className="w-full py-3 bg-[#c8ff00] hover:bg-white text-black font-extrabold uppercase rounded-sm text-xs tracking-wider transition-colors duration-200"
                    >
                      Instant Purchase
                    </button>
                    <button 
                      onClick={() => { setSelectedGame(null); scrollTo(eaPlaySectionRef); }}
                      className="w-full py-2.5 border border-white/20 hover:border-[#00aaff] text-white text-xs font-extrabold uppercase rounded-sm transition-colors"
                    >
                      Play via EA Play
                    </button>

                    {/* Share Game deep link trigger */}
                    <div className="pt-2">
                      <motion.button 
                        onClick={() => handleShare(selectedGame)}
                        className={`w-full py-2.5 rounded-sm text-xs font-extrabold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all border ${
                          shareSuccess 
                            ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                            : 'bg-black/40 border-white/10 hover:border-[#c8ff00] text-neutral-300 hover:text-[#c8ff00]'
                        }`}
                        whileTap={{ scale: 0.98 }}
                      >
                        <AnimatePresence mode="wait">
                          {shareSuccess ? (
                            <motion.span 
                              key="copied"
                              className="flex items-center space-x-1.5"
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                            >
                              <Check className="w-4 h-4 text-emerald-400 font-black" />
                              <span>DEEP LINK COPIED!</span>
                            </motion.span>
                          ) : (
                            <motion.span 
                              key="share-btn"
                              className="flex items-center space-x-1.5"
                              initial={{ opacity: 0, y: -5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 5 }}
                            >
                              <Share2 className="w-4 h-4" />
                              <span>SHARE DEEP LINK</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                      
                      <span className="text-[9px] block text-center text-neutral-500 font-mono mt-1.5 uppercase tracking-wider">
                        {shareSuccess ? "Copied! Ready to share!" : "Supports Native Share & Clipboard"}
                      </span>
                    </div>
                  </div>

                </div>

              </div>
              
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EA PLAY MEMBERSHIP BANNER (Diagonal Clip-Path Design) */}
      <section ref={eaPlaySectionRef} className="py-24 relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-14">
        
        {/* Border / Accent mesh envelope container */}
        <div className="relative rounded-3xl bg-gradient-to-tr from-[#12121e] to-black border border-[#00aaff]/20 overflow-hidden shadow-[0_0_40px_rgba(0,170,255,0.08)]">
          
          {/* Internal diagonal glowing graphics (stadium backdrop flow) */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_rgba(0,170,255,0.12)_0%,_transparent_60%)]" />
            <div className="absolute bottom-[-50%] right-[-10%] w-96 h-96 bg-[#c8ff00]/5 rounded-full filter blur-[100px]" />
            <div className="absolute top-0 left-0 w-full h-[500%] bg-[linear-gradient(rgba(0,0,0,0)_0%,rgba(0,170,255,0.03)_50%,rgba(0,0,0,0)_100%)] pointer-events-none transform -skew-y-12" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-12 md:p-16">
            
            {/* Promo text */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center space-x-2 bg-blue-600/10 border border-[#00aaff]/30 px-3 py-1 rounded-sm">
                <Zap className="w-3.5 h-3.5 text-[#00aaff]" />
                <span className="text-[11px] font-extrabold text-[#00aaff] tracking-widest uppercase font-mono">EA SPONSORSHIP ACCESS</span>
              </div>

              <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl md:text-7xl leading-[0.85] text-white font-black tracking-wide uppercase">
                UNLEASH THE <span className="text-[#00aaff] italic">EA PLAY</span> ADVANTAGE
              </h2>

              <p className="text-neutral-300 text-base md:text-lg max-w-xl leading-relaxed">
                Unlock instant access to a massive list of top games, live multiplayer rewards, custom avatar vanity collectibles, and play trials for up to 10 full hours hours before retail release.
              </p>

              {/* Benefits with checkmarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  '10-Hour Pre-Release Game Trials',
                  '10% Discount on Digital Purchases',
                  'Unlimited Access to The Vault Collection',
                  'Weekly Elite Sports Reward Packs'
                ].map((perk, pidx) => (
                  <div key={pidx} className="flex items-start">
                    <div className="p-1 rounded-full bg-[#00aaff]/10 border border-[#00aaff]/20 mr-3 shrink-0">
                      <Check className="w-4 h-4 text-[#00aaff]" />
                    </div>
                    <span className="text-sm font-semibold text-neutral-200">{perk}</span>
                  </div>
                ))}
              </div>

              {/* Console badging */}
              <div className="pt-6 border-t border-white/5">
                <span className="text-xs uppercase font-extrabold text-neutral-400 tracking-widest block mb-3 font-mono">AVAILABLE FOR MAJOR PLATFORMS</span>
                <div className="flex flex-wrap gap-2">
                  {['PLAYSTATION 5', 'XBOX SERIES X|S', 'EA APP FOR PC', 'STEAM', 'NINTENDO SWITCH'].map((system) => (
                    <span key={system} className="text-[10px] font-bold text-neutral-300 bg-black/60 border border-neutral-800 px-3 py-1.5 rounded uppercase">
                      {system}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Action Box Panel */}
            <div className="lg:col-span-5 bg-black/80 border border-neutral-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between text-center relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-2 h-full bg-[#00aaff]" />
              
              <div>
                <span className="text-xs font-bold text-[#00aaff] uppercase tracking-[3px] block mb-2 font-mono">MEMBERSHIP PLAN</span>
                <h3 className="text-2xl font-extrabold uppercase text-white tracking-tight">EA PLAY BASE</h3>
                
                {/* Price Display */}
                <div className="my-6">
                  <div className="text-[11px] text-neutral-400 font-extrabold tracking-widest uppercase font-mono">STARTING FROM</div>
                  <div className="text-5xl font-black text-white hover:text-[#00aaff] transition-colors mt-1 font-mono">
                    $4.99<span className="text-lg font-bold text-neutral-500">/mo</span>
                  </div>
                  <p className="text-xs text-neutral-450 mt-1 font-mono">Or join for just $29.99/year. Cancel easily anytime.</p>
                </div>

                <div className="h-[1px] w-full bg-white/5 my-6" />

                <ul className="space-y-2.5 text-xs text-neutral-450 text-left">
                  <li className="flex justify-between">
                    <span>Library Catalog Access</span>
                    <span className="text-neutral-200">100+ Top Titles</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Retail Game Discount</span>
                    <span className="text-neutral-200">10% Off Digital Purchases</span>
                  </li>
                  <li className="flex justify-between">
                    <span>New Game Access</span>
                    <span className="text-neutral-200">Early 10h Trials</span>
                  </li>
                </ul>

              </div>

              <div className="mt-8 space-y-3">
                <button 
                  onClick={() => alert('Launching Secure Payment Gateway for EA PLAY!')} 
                  className="w-full py-4 bg-[#00aaff] hover:bg-white text-black font-extrabold uppercase rounded-sm text-xs tracking-widest shadow-[0_0_20px_rgba(0,170,255,0.25)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300"
                >
                  JOIN EA PLAY NOW
                </button>
                <button 
                  onClick={() => alert('EA Play Pro has unrestricted access! Redirecting...')}
                  className="w-full py-2.5 border border-white/5 hover:border-white text-neutral-400 hover:text-white rounded-sm text-xs font-extrabold uppercase tracking-wider transition-colors duration-200"
                >
                  Upgrade to Pro ($14.99/mo)
                </button>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* LATEST NEWS / BLOG STRIP */}
      <section ref={newsSectionRef} className="py-24 bg-[#08080c] relative z-10 px-4 sm:px-6 lg:px-8 border-t border-white/5 scroll-mt-14">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
            <div>
              <div className="flex items-center space-x-2 text-[#c8ff00] text-sm font-extrabold uppercase tracking-widest pl-1 mb-2">
                <span className="h-[2px] w-8 bg-[#c8ff00]" />
                <span>OFFICIAL FIELD ADVISORY</span>
              </div>
              <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl md:text-7xl tracking-wide leading-none text-white font-black uppercase">
                LATEST <span className="text-[#00aaff] italic">NEWS</span>
              </h2>
            </div>
            
            <button 
              onClick={() => alert('Loading full EA Sports Press Release database!')}
              className="text-neutral-400 hover:text-[#c8ff00] text-sm font-bold uppercase tracking-wider flex items-center space-x-2 mt-4 sm:mt-0 transition-colors"
            >
              <span>View All Releases</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Cards Strip (Horizontal list on mobile, grid on desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEWS_DATA.map((article) => (
              <div 
                key={article.id}
                className="bg-[#12121a]/60 hover:bg-[#12121e] border-l-3 border-[#c8ff00] hover:border-[#00aaff] rounded-r-xl border-y border-r border-[#1a1a26] p-6 flex flex-col justify-between shadow-xl transition-all duration-300 relative group"
              >
                <div>
                  {/* Category and date tag */}
                  <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-[#00aaff] mb-3 font-mono">
                    <span>{article.category}</span>
                    <span className="text-neutral-500">{article.date}</span>
                  </div>

                  {/* Headline */}
                  <h3 className="text-lg font-bold text-white group-hover:text-[#c8ff00] transition-colors mb-4 uppercase line-clamp-2 leading-snug">
                    {article.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed mb-6">
                    {article.summary}
                  </p>
                </div>

                {/* Read more and stats */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-[10px] text-neutral-500 font-extrabold uppercase tracking-wider font-mono">
                    {article.readTime}
                  </span>
                  
                  <button 
                    onClick={() => alert(`Loading article: "${article.title}"`)}
                    className="text-xs font-black text-white hover:text-[#c8ff00] uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
                  >
                    <span>Read Release</span>
                    <ChevronRight className="w-3.5 h-3.5 mt-0.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Subscription capture form */}
          <div className="mt-16 bg-black/40 border border-white/5 rounded-2xl p-8 max-w-3xl mx-auto flex flex-col items-center justify-center text-center relative overflow-hidden backdrop-blur-md">
            <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-2">NEVER MISS A NEWS UPDATE</h3>
            <p className="text-xs md:text-sm text-neutral-450 max-w-lg mb-6">
              Subscribe to the official EA SPORTS mailing list to receive insider athlete news, early gameplay reveals, and exclusive membership drops.
            </p>
            
            <form onSubmit={handleEmailSubmit} className="w-full max-w-md relative flex flex-col sm:flex-row gap-2">
              <input 
                type="text"
                placeholder="Enter email address"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="bg-black/60 border border-neutral-700 focus:border-[#c8ff00] px-5 py-3 rounded-md text-sm outline-none text-white placeholder-neutral-500 flex-grow"
              />
              <button 
                type="submit" 
                className="bg-[#c8ff00] hover:bg-white text-black font-extrabold uppercase px-6 py-3 rounded-md text-xs tracking-wider transition-colors"
              >
                SUBSCRIBE
              </button>
            </form>

            <AnimatePresence>
              {emailStatus === 'error' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-500 text-xs font-bold mt-3 flex items-center">
                  <AlertCircle className="w-3.5 h-3.5 mr-1" /> {emailMsg}
                </motion.div>
              )}
              {emailStatus === 'success' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[#c8ff00] text-xs font-bold mt-3 flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> {emailMsg}
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t-3 border-[#c8ff00] pt-20 pb-8 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 font-[family-name:var(--font-bebas)] text-3xl tracking-wide select-none">
              <span className="text-white font-extrabold pr-1">EA</span>
              <span className="text-[#c8ff00] font-black italic">SPORTS</span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed max-w-[240px]">
              Leveraging state-of-the-art sports graphics, stadium mechanics, and competitive physical gaming engines designed for the next generation.
            </p>
          </div>

          {/* Column 2: Games Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-white mb-4 font-mono">SUPPORTED FRANCHISES</h4>
            <ul className="space-y-2 text-xs text-neutral-450">
              <li><button onClick={() => { setSelectedSport('football'); scrollTo(featuredSectionRef); }} className="hover:text-[#c8ff00] transition-colors">EA SPORTS FC™ 25</button></li>
              <li><button onClick={() => { setSelectedSport('football'); scrollTo(featuredSectionRef); }} className="hover:text-[#c8ff00] transition-colors">Madden NFL 25</button></li>
              <li><button onClick={() => { setSelectedSport('fighting'); scrollTo(featuredSectionRef); }} className="hover:text-[#c8ff00] transition-colors">EA SPORTS UFC® 5</button></li>
              <li><button onClick={() => { setSelectedSport('racing'); scrollTo(featuredSectionRef); }} className="hover:text-[#c8ff00] transition-colors">EA SPORTS™ F1® 24</button></li>
              <li><button onClick={() => { setSelectedSport('hockey'); scrollTo(featuredSectionRef); }} className="hover:text-[#c8ff00] transition-colors">NHL® 25 Hockey</button></li>
            </ul>
          </div>

          {/* Column 3: Corporate Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-white mb-4 font-mono font-bold">RESOURCES & HELP</h4>
            <ul className="space-y-2 text-xs text-neutral-450">
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Opening Careers options!'); }} className="hover:text-[#c8ff00] transition-colors">Global Careers</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Contacting Media Center!'); }} className="hover:text-[#c8ff00] transition-colors">EA Media Inquiries</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Terms of Service information!'); }} className="hover:text-[#c8ff00] transition-colors">Terms of Service</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Privacy policy statement!'); }} className="hover:text-[#c8ff00] transition-colors">Privacy & Cookie Policy</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Open Help Center ticket!'); }} className="hover:text-[#c8ff00] transition-colors">EA Help Portal</a></li>
            </ul>
          </div>

          {/* Column 4: Console Platforms status */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-white mb-4 font-mono">SERVICE INTEGRITY</h4>
            <div className="p-3.5 bg-neutral-900 border border-white/5 rounded-lg flex flex-col justify-between">
              <div className="flex items-center space-x-2 text-[10px] text-neutral-400 font-extrabold uppercase font-mono mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c8ff00] shrink-0" />
                <span>SERVER STATUS: NORMAL</span>
              </div>
              <p className="text-[10px] text-neutral-500 leading-normal mb-0">
                All worldwide online multiplayer nodes, PC lobbies, and Ultimate Team matchmakers are fully active.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] sm:text-xs text-neutral-500 gap-4">
          <div className="flex flex-wrap gap-4 text-center md:text-left justify-center">
            <span>© 2026 Electronic Arts Inc.</span>
            <span className="hidden md:inline">|</span>
            <span>All trademarks, sports licenses, and brand assets are property of their respective owners.</span>
          </div>
          <div className="flex items-center space-x-1">
            <Globe className="w-3.5 h-3.5" />
            <span className="font-bold">United States / Global Service</span>
          </div>
        </div>

      </footer>

    </div>
  );
}
