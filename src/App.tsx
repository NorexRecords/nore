import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Headphones, 
  Disc, 
  Radio, 
  ExternalLink, 
  ChevronRight, 
  Info, 
  Volume2, 
  Sparkles,
  Menu,
  X,
  Plus
} from 'lucide-react';
import { TRACKS, ARTISTS } from './data';
import { Track, Artist } from './types';
import { globalAudioSynth } from './utils/audioEngine';
import { DemoPortal } from './components/DemoPortal';
import { Newsletter } from './components/Newsletter';
import { ArtistsPage } from './components/ArtistsPage';

// Import local high-key generated artwork assets via Vite URL syntax to satisfy TypeScript compilation
const artwork1 = new URL('./assets/images/release_artwork_1_1781079249983.png', import.meta.url).href;
const artwork2 = new URL('./assets/images/release_artwork_2_1781079270772.png', import.meta.url).href;
const artwork3 = new URL('./assets/images/release_artwork_3_1781079284872.png', import.meta.url).href;
const artist4 = new URL('./assets/images/artist_portrait_1781079303600.png', import.meta.url).href;
const norexBackground = new URL('./assets/images/norex_background_1781080541167.png', import.meta.url).href;
const norexTexturedBg = new URL('./assets/images/norex_textured_bg_1781081045470.png', import.meta.url).href;

// Safe asset-mapping matching data declarations
const ART_MAPPING: { [key: string]: string } = {
  'release_artwork_1_1781079249983.png': artwork1,
  'release_artwork_2_1781079270772.png': artwork2,
  'release_artwork_3_1781079284872.png': artwork3,
  'artist_portrait_1781079303600.png': artist4,
};

export default function App() {
  const [currentTrack, setCurrentTrack] = useState<Track>(TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'artists'>('home');
  
  // Navigation shortcuts
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auto initialize synthesizer context on click
  const handleTrackSelect = (track: Track) => {
    const isNewTrack = track.id !== currentTrack.id;
    setCurrentTrack(track);

    if (isNewTrack) {
      globalAudioSynth.loadTrackParameters(track.synthParams);
      // If already playing, continue; if not, you can let search start
      if (!isPlaying) {
        globalAudioSynth.play();
        setIsPlaying(true);
      }
    } else {
      // Toggle play/pause on same track
      handlePlayPause(!isPlaying);
    }
  };

  const handlePlayPause = (play: boolean) => {
    setIsPlaying(play);
    if (play) {
      globalAudioSynth.loadTrackParameters(currentTrack.synthParams);
      globalAudioSynth.play();
    } else {
      globalAudioSynth.pause();
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 relative font-sans overflow-x-hidden pt-20 selection:bg-sky-200">
      
      {/* High-Concept Premium Textured Background Backdrop */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.82] pointer-events-none bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${norexTexturedBg})` }}
      />

      {/* Immersive Graceful Ambient Gradient Blurs */}
      <div className="absolute top-[-100px] left-[-100px] w-[600px] h-[600px] bg-gradient-to-br from-sky-400/20 via-sky-300/10 to-transparent rounded-full blur-[140px] opacity-60 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-50px] w-[700px] h-[700px] bg-gradient-to-tr from-cyan-300/15 via-sky-450/10 to-transparent rounded-full blur-[160px] opacity-50 pointer-events-none" />
      <div className="absolute top-[35%] left-[5%] w-[45vw] h-[45vw] bg-gradient-to-r from-sky-200/15 via-slate-200/20 to-slate-100/10 rounded-full blur-[150px] opacity-40 pointer-events-none" />

      {/* Floating Glass Navigation Header (Premium Light White Glass) - FIXED to top */}
      <header className="fixed top-0 left-0 right-0 z-40 h-20 flex items-center backdrop-blur-xl bg-white/20 border-b border-white/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex items-center justify-between relative">
          
          {/* Logo Name - Clean minimalist tracking */}
          <div className="h-full flex items-center justify-start cursor-pointer select-none" onClick={() => { setCurrentView('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }}>
            <span className="font-sans font-black text-slate-900 tracking-[0.3em] text-xs sm:text-sm uppercase hover:text-sky-500 transition leading-none">Norex Records</span>
          </div>

          {/* Desktop Nav - Elegant white tracker styles, centered absolute */}
          <nav className="hidden md:flex h-full items-center justify-center space-x-10 absolute left-1/2 -translate-x-1/2">
            <button 
              id="nav-home" 
              onClick={() => { setCurrentView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
              className={`leading-none text-[10px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer ${currentView === 'home' ? 'text-sky-500 font-extrabold' : 'text-slate-655 hover:text-sky-505'}`}
            >
              Home
            </button>
            <button 
              id="nav-artists-tab" 
              onClick={() => { setCurrentView('artists'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
              className={`leading-none text-[10px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer ${currentView === 'artists' ? 'text-sky-500 font-extrabold' : 'text-slate-655 hover:text-sky-505'}`}
            >
              Artists
            </button>
            <button 
              id="nav-about" 
              onClick={() => scrollToSection('about')} 
              className="leading-none text-[10px] font-bold uppercase tracking-[0.2em] text-slate-650 hover:text-sky-500 transition-colors cursor-pointer"
            >
              About
            </button>
          </nav>

          {/* Mobile menu trigger / Right spacer */}
          <div className="h-full flex items-center justify-end">
            <button 
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="md:hidden p-2 text-slate-650 hover:text-slate-900 focus:outline-none transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div id="mobile-nav-panel" className="absolute top-20 left-0 right-0 md:hidden bg-white/80 backdrop-blur-2xl px-4 pt-2 pb-6 border-b border-white/20 shadow-xl">
            <div className="flex flex-col space-y-4">
              <button 
                id="mob-nav-home"
                onClick={() => { setCurrentView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} 
                className={`text-left py-2 font-mono text-xs uppercase tracking-widest font-bold ${currentView === 'home' ? 'text-sky-500' : 'text-slate-600 hover:text-sky-500'}`}
              >
                Home
              </button>
              <button 
                id="mob-nav-roster"
                onClick={() => { setCurrentView('artists'); window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} 
                className={`text-left py-2 font-mono text-xs uppercase tracking-widest font-bold ${currentView === 'artists' ? 'text-sky-500' : 'text-slate-600 hover:text-sky-500'}`}
              >
                Artists
              </button>
              <button 
                id="mob-nav-about"
                onClick={() => { scrollToSection('about'); setMobileMenuOpen(false); }} 
                className="text-left py-2 font-mono text-xs uppercase tracking-widest text-slate-600 hover:text-sky-500 font-bold"
              >
                About
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
        <AnimatePresence mode="wait">
          {currentView === 'home' ? (
            <motion.div
              key="home-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="space-y-24"
            >
              {/* Hero Section (One continuous background, cinematic wide layout, visually centered exactly) */}
              <section id="hero-section" className="min-h-[calc(100vh-140px)] py-8 relative overflow-hidden flex flex-col items-center justify-center text-center">
                
                {/* Spinning clean White-Obsidian core record graphic for high-concept aesthetic sitting directly on canvas */}
                <div className="flex justify-center mb-8">
                  <div className="relative group">
                    {/* Outer faint neon glow ring */}
                    <div className="absolute inset-[-12px] bg-gradient-to-tr from-sky-400/20 via-cyan-300/10 to-sky-300/20 rounded-full blur-xl group-hover:opacity-100 opacity-60 transition duration-700 pointer-events-none" />
                    
                    <div className={`w-32 h-32 rounded-full border border-slate-200/80 bg-white/40 backdrop-blur-md flex items-center justify-center shadow-[0_12px_40px_rgba(15,23,42,0.08)] relative ${isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''}`}>
                      {/* Concentric vinyl lines */}
                      <div className="absolute inset-2 rounded-full border border-slate-300/10" />
                      <div className="absolute inset-4 rounded-full border border-slate-300/15" />
                      <div className="absolute inset-8 rounded-full border border-slate-300/10" />
                      <Disc className="w-9 h-9 text-sky-500" />
                    </div>
                    {/* Tone arm visualization */}
                    <div className="absolute top-0 -right-5 w-14 h-20 border-t-2 border-r-2 border-slate-300/60 rounded-tr-xl transform origin-top-left group-hover:-rotate-3 transition-all duration-500 pointer-events-none" style={{ transform: isPlaying ? 'rotate(4deg)' : 'rotate(-12deg)' }} />
                  </div>
                </div>

                {/* Stylized centered headline matching original branding with luxurious modern tracking */}
                <span className="text-[10px] font-sans font-bold tracking-[0.45em] uppercase text-sky-500 mb-4 block">Independent sound collective</span>
                
                <h1 id="hero-title" className="text-5xl sm:text-7xl md:text-8xl font-thin tracking-tighter text-slate-950 leading-none select-none">
                  NOREX <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-slate-900 via-sky-400 to-sky-500">RECORDS</span>
                </h1>

                <p id="hero-tagline" className="mt-6 text-slate-600 max-w-xl leading-relaxed font-normal text-xs md:text-sm px-4">
                  A global boutique imprint working at the boundary-lines of electronic audio, rich modular atmospheres, and modern physical design.
                </p>

                {/* Minimal chic pill-styled CTA buttons directly on background */}
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-4">
                  <button 
                    id="btn-hero-play"
                    onClick={() => handlePlayPause(!isPlaying)}
                    className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-sky-400 to-cyan-500 hover:from-sky-350 hover:to-cyan-455 text-slate-950 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-[0_4px_25px_rgba(56,189,248,0.3)] flex items-center justify-center space-x-2.5 active:scale-95 cursor-pointer hover:scale-[1.03]"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                    <span>{isPlaying ? 'Pause Showcase' : 'Play Showcase'}</span>
                  </button>

                  <button 
                    id="btn-hero-explore"
                    onClick={() => scrollToSection('releases')}
                    className="w-full sm:w-auto px-8 py-3.5 bg-slate-100/80 text-slate-800 hover:bg-slate-200 rounded-full font-bold text-xs uppercase tracking-widest border border-slate-200 transition-all flex items-center justify-center active:scale-95 cursor-pointer hover:scale-[1.03]"
                  >
                    <span>Browse Catalog</span>
                  </button>
                </div>
              </section>

            {/* Catalog Releases Grid */}
            <section id="releases" className="scroll-mt-20">
              <div className="border-b border-slate-200 pb-3 mb-8 flex flex-col sm:flex-row justify-between sm:items-end gap-3">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-sky-500 font-bold">Current Showcase</h3>
                  <h2 className="text-2xl font-sans font-bold text-slate-900 mt-0.5">Physical Catalog</h2>
                </div>
                
                <p className="text-xs font-mono text-slate-500">
                  [ Click artwork to load synthesizer profile ]
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {TRACKS.map((t) => {
                  const isActive = currentTrack.id === t.id;
                  return (
                    <div
                      key={t.id}
                      id={`track-card-${t.id}`}
                      onClick={() => handleTrackSelect(t)}
                      className={`group cursor-pointer bg-white/75 backdrop-blur-md rounded-2xl p-4 border transition-all duration-300 relative select-none flex flex-col justify-between ${
                        isActive 
                          ? 'border-sky-400/50 shadow-lg shadow-sky-400/10 translate-y-[-2px] bg-white' 
                          : 'border-slate-200 hover:border-sky-300 hover:shadow-md'
                      }`}
                    >
                      <div>
                        {/* Cover Art Wrapper */}
                        <div className="aspect-square w-full rounded-xl overflow-hidden bg-slate-100 relative shadow-inner mb-4">
                          <img
                            src={ART_MAPPING[t.artwork]}
                            alt={t.title}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                              isActive && isPlaying ? 'animate-[spin_20s_linear_infinite]' : ''
                            }`}
                          />
                          
                          {/* Interactive overlay indicators */}
                          <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center transform scale-90 group-hover:scale-100 transition-all">
                              {isActive && isPlaying ? (
                                <Pause className="w-4.5 h-4.5 text-slate-900 fill-current" />
                              ) : (
                                <Play className="w-4.5 h-4.5 text-slate-900 fill-current translate-x-0.5" />
                              )}
                            </div>
                          </div>
                          
                          {/* Playing overlay bar */}
                          {isActive && (
                            <div className="absolute top-2.5 left-2.5 bg-sky-500 text-white font-mono text-[9px] px-2 py-0.5 rounded-md uppercase tracking-wider font-extrabold shadow-sm">
                              {isPlaying ? 'Modulating' : 'Loaded'}
                            </div>
                          )}
                        </div>

                        {/* Metadata */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-sans font-bold text-slate-900 text-sm group-hover:text-sky-500 transition truncate">
                              {t.title}
                            </h4>
                            <span className="text-[10px] font-mono text-slate-500 flex-shrink-0 mt-0.5">{t.duration}</span>
                          </div>
                          <p className="text-slate-600 font-sans text-xs">{t.artist}</p>
                        </div>
                      </div>

                      <div className="pt-4 mt-3 border-t border-slate-200 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-500 capitalize">{t.releaseDate}</span>
                        <span className="text-[9px] font-mono font-bold text-sky-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition">
                          Tweak Live
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Artists Roster Grid */}
            <section id="artists" className="scroll-mt-20">
              <div className="border-b border-slate-200 pb-3 mb-8">
                <h3 className="text-xs font-mono uppercase tracking-widest text-sky-500 font-bold">Collaborator Network</h3>
                <h2 className="text-2xl font-sans font-bold text-slate-900 mt-0.5">Artists Roster</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {ARTISTS.map((art) => (
                  <div 
                    key={art.id}
                    id={`artist-row-${art.id}`}
                    className="bg-white/70 backdrop-blur-md rounded-3xl p-5 border border-slate-200 hover:border-sky-350 transition duration-300 flex flex-col sm:flex-row items-center gap-5 group shadow-sm shadow-slate-100/40"
                  >
                    <div className="w-28 h-28 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200/60 shadow-inner">
                      <img
                        src={ART_MAPPING[art.image]}
                        alt={art.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="flex-1 space-y-2 text-center sm:text-left">
                      <div>
                        <span className="text-[10px] font-mono text-sky-500 uppercase tracking-widest font-bold">{art.genre}</span>
                        <h4 className="font-sans font-bold text-slate-900 text-base">{art.name}</h4>
                      </div>

                      <p className="text-slate-600 font-sans text-xs leading-relaxed line-clamp-3">
                        {art.bio}
                      </p>

                      <div className="pt-2 flex items-center justify-center sm:justify-start space-x-3.5">
                        <button
                          id={`btn-artist-inspect-${art.id}`}
                          onClick={() => setSelectedArtist(art)}
                          className="text-xs text-slate-800 hover:text-sky-500 font-semibold font-sans flex items-center group/btn"
                        >
                          <span>Explore Biography</span>
                          <ChevronRight className="w-3.5 h-3.5 ml-0.5 group-hover/btn:translate-x-0.5 transition" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* About Section */}
            <section id="about" className="scroll-mt-24">
              <div className="border-b border-slate-200 pb-3 mb-8">
                <h3 className="text-xs font-mono uppercase tracking-widest text-sky-500 font-bold">Our Philosophy</h3>
                <h2 className="text-2xl font-sans font-bold text-slate-900 mt-0.5">About the Imprint</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                {/* Philosophy text */}
                <div className="space-y-6">
                  <h3 className="text-lg font-sans font-extrabold text-slate-900 leading-snug">
                    Where hardware texture and digital precision meet.
                  </h3>
                  <p className="text-xs text-slate-650 leading-relaxed font-sans">
                    Norex Records is a boutique audio collective and imprint, established to curate forward-thinking acoustic signals. We sit at the intersection of deep analog modular circuitry, custom physical artwork curation, and tactile interactive audio experiences.
                  </p>
                  <p className="text-xs text-slate-650 leading-relaxed font-sans">
                    Every release on our roster is handcrafted, featuring limited vinyl presses and digital masters with extreme high-fidelity dynamic range. Rather than standard digital delivery, we encourage playful, immersive interactions to connect creators and listeners.
                  </p>
                </div>

                {/* Structured Facts Card */}
                <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Imprint Born</span>
                    <span className="text-xs font-sans font-bold text-slate-900">2024 &bull; Tokyo / London</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Acoustic Mediums</span>
                    <span className="text-xs font-sans font-bold text-slate-900">Custom 180g Vinyl & Ultra Lossless WAV</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Curator Direction</span>
                    <span className="text-xs font-sans font-bold text-slate-900">Modular Techno, High-Fidelity Deep Ambient</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-105">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Core Standard</span>
                    <span className="text-xs font-sans font-bold text-slate-900">Uncompromised Dynamic Range</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Demo submissions terminal section */}
            <section id="submissions" className="scroll-mt-20">
              <DemoPortal />
            </section>

            {/* Subscription block */}
            <section id="subscription">
              <Newsletter />
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="artists-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <ArtistsPage artMapping={ART_MAPPING} />
          </motion.div>
        )}
        </AnimatePresence>
      </main>

      {/* Artist Profile Full Bio Inspect Modal */}
      {selectedArtist && (
        <div id="artist-modal" className="fixed inset-0 z-50 bg-[#0f172a]/40 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-3xl p-6 max-w-md w-full relative shadow-[0_20px_50px_rgba(15,23,42,0.15)] animate-scale-up">
            
            <button
               id="btn-close-artist-modal"
               onClick={() => setSelectedArtist(null)}
               className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-4">
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-inner">
                <img
                  src={ART_MAPPING[selectedArtist.image]}
                  alt={selectedArtist.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <span className="text-[10px] font-mono text-sky-500 uppercase tracking-widest font-bold">{selectedArtist.genre}</span>
                <h4 className="font-sans font-black text-slate-900 text-2xl tracking-wide">{selectedArtist.name}</h4>
                <p className="text-[10px] font-mono text-slate-500 mt-1 uppercase">Active collaborator since: {selectedArtist.activeSince}</p>
              </div>

              <p className="text-xs text-slate-600 font-sans leading-relaxed">
                {selectedArtist.bio}
              </p>

              <div className="pt-3 border-t border-slate-200 flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">Featured Release:</span>
                <span className="text-slate-900 font-sans font-bold">{selectedArtist.topRelease}</span>
              </div>

              {selectedArtist.socials && (
                <div className="pt-2 flex gap-2">
                  {selectedArtist.socials.spotify && (
                    <a
                      href={selectedArtist.socials.spotify}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[10px] font-mono uppercase tracking-wider flex items-center space-x-1"
                    >
                      <Sparkles className="w-3 h-3 text-emerald-500" />
                      <span>Spotify</span>
                    </a>
                  )}
                  {selectedArtist.socials.soundcloud && (
                    <a
                      href={selectedArtist.socials.soundcloud}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[10px] font-mono uppercase tracking-wider flex items-center space-x-1"
                    >
                      <Radio className="w-3 h-3 text-sky-500" />
                      <span>SoundCloud</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Humble Elegant Footer page design */}
      <footer className="bg-slate-100/60 border-t border-slate-200 py-12 text-center text-slate-500 text-xs font-mono">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <p className="uppercase tracking-[0.15em] text-[10px] text-slate-700 font-bold">NOREX RECORDS [SYSTEM-CORE-2026]</p>
          <p className="max-w-xs mx-auto text-[10px] leading-relaxed text-slate-500 font-sans">
            Fine analog-to-digital musical transfers. Hand-made in modular circles.
          </p>
          <div className="pt-4 border-t border-slate-200/50 text-[9px] text-slate-400 flex justify-center space-x-6 uppercase">
            <span>All rights reserved</span>
            <span>&bull;</span>
            <span>Transmission Port 3000</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
