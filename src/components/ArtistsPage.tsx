import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Mail, ShoppingCart, Info, Radio, Disc, X } from 'lucide-react';
import { ARTISTS } from '../data';
import { Artist } from '../types';

interface ArtistsPageProps {
  artMapping: { [key: string]: string };
}

interface Product {
  id: string;
  artistId: string;
  artistName: string;
  title: string;
  category: string;
  price: string;
  description: string;
  image: string;
  imagePosition?: string;
  status: string;
  glowColor: string;
  accentClass: string;
  specs: string[];
}

export function ArtistsPage({ artMapping }: ArtistsPageProps) {
  // Elite boutique collectible profiles for each artist on Norex Roster
  const PRODUCTS: Product[] = [
    {
      id: 'prod-1',
      artistId: 'art-1',
      artistName: 'KNOOR',
      title: 'KNOOR',
      category: 'Resident Artist / Modular Techno',
      price: '',
      description: 'KNOOR is an electronic music visionary known for high-octane hardware workouts and driving analog modular grooves.',
      image: 'https://lh3.googleusercontent.com/d/1pyaRNwr1Pchs8zvTMf1hsNwmxBqWkR1l',
      imagePosition: '41% 50%',
      status: 'STUDIO RESIDENT',
      glowColor: 'rgba(56, 189, 248, 0.45)', // sky-400
      accentClass: 'border-sky-400 hover:shadow-sky-450/40 text-sky-500 bg-sky-500/10',
      specs: ['Hardware Modular Core', 'Immersive Quadraphonic Audio', 'Tokyo / London Resident']
    },
    {
      id: 'prod-2',
      artistId: 'art-2',
      artistName: 'Junior',
      title: 'Junior',
      category: 'Acoustic Curator / Deep Ambient',
      price: '',
      description: 'Junior produces transcendent ambient drones and spatial sound textures through custom voltage-controlled amplification.',
      image: 'https://lh3.googleusercontent.com/d/17fTKG5odkMuyOxlyM_sAhalSYUGO1m9z',
      imagePosition: '50% 0%',
      status: 'TOKYO / BERLIN BASED',
      glowColor: 'rgba(168, 85, 247, 0.45)', // purple-500
      accentClass: 'border-purple-400 hover:shadow-purple-450/40 text-purple-500 bg-purple-500/10',
      specs: ['Voltage Feedback Control', 'High-Res Master Tape Dubs', 'Bespoke Analog Signal Paths']
    },
    {
      id: 'prod-3',
      artistId: 'art-3',
      artistName: 'Solon',
      title: 'Solon',
      category: 'Micro-Sound / Algorithmic Ambient',
      price: '',
      description: 'Solon explores space, silence, and acoustic echo by building custom algorithms that interact inside decommissioned industrial silos.',
      image: 'release_artwork_3_1781079284872.png',
      imagePosition: 'center',
      status: 'EXPERIMENTAL ROSTER',
      glowColor: 'rgba(16, 185, 129, 0.45)', // emerald-500
      accentClass: 'border-emerald-400 hover:shadow-emerald-450/40 text-emerald-500 bg-emerald-500/10',
      specs: ['Decommissioned Silo Echoes', 'Custom Generative Codes', 'Signed Imprint Release']
    },
    {
      id: 'prod-4',
      artistId: 'art-4',
      artistName: 'Sora & Kael',
      title: 'Sora & Kael',
      category: 'Hardware Design / Poly-Clock Systems',
      price: '',
      description: 'Sora & Kael construct bespoke physical sound machines and poly-clock algorithmic sequencers as tactile bridges for composition.',
      image: 'artist_portrait_1781079303600.png',
      imagePosition: 'center',
      status: 'DESIGN LAB CHIEFS',
      glowColor: 'rgba(244, 63, 94, 0.45)', // rose-500
      accentClass: 'border-rose-400 hover:shadow-rose-450/40 text-rose-500 bg-rose-500/10',
      specs: ['Custom CV-Gate Converters', 'Tactile Anodized Chassis', 'Eurorack Control Standards']
    }
  ];

  return (
    <div className="space-y-16 py-6 animate-fade-in">
      
      {/* Page Header Header */}
      <div id="artists-header" className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[10px] font-sans font-bold tracking-[0.45em] uppercase text-sky-500 block">
          Norex Imprint Roster
        </span>
        <h1 className="text-4xl sm:text-6xl font-thin tracking-tighter text-slate-950">
          Our <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-sky-500 to-cyan-500">Artists</span>
        </h1>
        <p className="text-slate-650 text-xs sm:text-sm font-sans leading-relaxed max-w-lg mx-auto">
          Explore the curated studio projects, sonic philosophies, and signature electronic atmospheres representing the global Norex Sound Network.
        </p>
      </div>

      {/* Interactive Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
        {PRODUCTS.map((product) => {
          const imageUrl = product.image.startsWith('http') ? product.image : (artMapping[product.image] || product.image);
          return (
            <div
              key={product.id}
              id={`product-${product.id}`}
              style={{ '--glow-color': product.glowColor } as React.CSSProperties}
              className="group relative bg-white/70 backdrop-blur-xl rounded-3xl p-5 border border-slate-200 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_50px_var(--glow-color)] flex flex-col shadow-sm hover:border-slate-300"
            >
              {/* Glowing Accent Ring on Hover */}
              <div className="absolute inset-[-1px] rounded-3xl bg-gradient-to-b from-white/0 to-white/0 group-hover:from-sky-400/10 group-hover:to-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* Product Artwork Showcase Frame */}
                <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200/50 relative shadow-inner mb-5 group-hover:shadow-[0_12px_24px_rgba(15,23,42,0.15)] transition duration-500">
                  <img
                    src={imageUrl}
                    alt={product.title}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: product.imagePosition || 'center' }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/45 hover:bg-slate-950/55 transition-colors duration-500 flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-[10px] font-mono text-cyan-300 font-bold uppercase tracking-[0.25em] mb-1">Artist</span>
                    <h3 className="text-white font-sans font-black text-lg uppercase tracking-wider leading-tight">{product.title}</h3>
                  </div>
                </div>

                {/* Product details */}
                <p className="text-slate-650 font-sans text-[11px] leading-relaxed mb-1">
                  {product.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
