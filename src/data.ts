import { Track, Artist } from './types';

export const TRACKS: Track[] = [
  {
    id: 'tr-1',
    title: 'Ethereal Flow',
    artist: 'Aethelgard',
    duration: '6:12',
    artwork: 'release_artwork_1_1781079249983.png',
    description: 'A deep, evolving soundscape exploring minor pentatonics with warm, slow lowpass filter modulation sweep.',
    releaseDate: 'June 2026',
    synthParams: {
      baseFreq: 110, // Deep A2 notes
      oscType: 'triangle',
      filterCutoff: 650,
      filterQ: 5,
      lfoFreq: 1.2,
      lfoGain: 350,
      decay: 1.8,
      ambientPad: true,
    }
  },
  {
    id: 'tr-2',
    title: 'Analog Solitude',
    artist: 'Lyra Volt',
    duration: '5:45',
    artwork: 'release_artwork_2_1781079270772.png',
    description: 'Pulsing sawtooth wave with high resonant filter sweep and snappy organic decay envelopes.',
    releaseDate: 'May 2026',
    synthParams: {
      baseFreq: 220, // Higher key arpeggios
      oscType: 'sawtooth',
      filterCutoff: 1200,
      filterQ: 8,
      lfoFreq: 4.5,
      lfoGain: 400,
      decay: 0.6,
      ambientPad: false,
    }
  },
  {
    id: 'tr-3',
    title: 'Glass Reflection',
    artist: 'Solon',
    duration: '7:01',
    artwork: 'release_artwork_3_1781079284872.png',
    description: 'Pure sine waves modulating a crystalline carrier frequency to simulate physical materials hitting frosted glass.',
    releaseDate: 'April 2026',
    synthParams: {
      baseFreq: 330, // High-pitched chime feel
      oscType: 'sine',
      filterCutoff: 1800,
      filterQ: 2,
      lfoFreq: 0.4,
      lfoGain: 150,
      decay: 2.2,
      ambientPad: true,
    }
  },
  {
    id: 'tr-4',
    title: 'Kinetic Pulses',
    artist: 'Sora & Kael',
    duration: '4:52',
    artwork: 'artist_portrait_1781079303600.png',
    description: 'Rhythmic chiptunes using retro square wave synthesisers, pulsing at medium speeds.',
    releaseDate: 'March 2026',
    synthParams: {
      baseFreq: 130, // Medium range
      oscType: 'square',
      filterCutoff: 950,
      filterQ: 6,
      lfoFreq: 8.0,
      lfoGain: 300,
      decay: 0.4,
      ambientPad: false,
    }
  }
];

export const ARTISTS: Artist[] = [
  {
    id: 'art-1',
    name: 'Aethelgard',
    genre: 'Modular Ambient / Dub Techno',
    bio: 'Pioneering metallic soundscapes and organic tape-delayed loop recordings. Aethelgard designs sonic architectures constructed purely inside microclimatic modular vaults.',
    image: 'release_artwork_1_1781079249983.png',
    activeSince: '2020',
    topRelease: 'Ethereal Flow',
    socials: {
      spotify: 'https://spotify.com',
      soundcloud: 'https://soundcloud.com',
      instagram: 'https://instagram.com'
    }
  },
  {
    id: 'art-2',
    name: 'Lyra Volt',
    genre: 'Melodic Deep House / Techno',
    bio: 'Blending nostalgic warmth of analog synthesizers with clinical precision of high-frequency computer-generated glitch structures.',
    image: 'release_artwork_2_1781079270772.png',
    activeSince: '2022',
    topRelease: 'Analog Solitude',
    socials: {
      soundcloud: 'https://soundcloud.com',
      instagram: 'https://instagram.com'
    }
  },
  {
    id: 'art-3',
    name: 'Solon',
    genre: 'Neo-Classical / Glitch Ambient',
    bio: 'Merging acoustic grand pianos with micro-sound algorithms. Solon designs sound fields capturing natural reverberation of old cathedrals and abandoned siloes.',
    image: 'release_artwork_3_1781079284872.png',
    activeSince: '2019',
    topRelease: 'Glass Reflection',
    socials: {
      spotify: 'https://spotify.com',
      instagram: 'https://instagram.com'
    }
  },
  {
    id: 'art-4',
    name: 'Sora & Kael',
    genre: 'IDM / Micro-beat / Chiptune',
    bio: 'A collaborative duo focusing on rhythmic computer-sequenced events, polyphonic square-wave melodies, and fast micro-decay envelopes.',
    image: 'artist_portrait_1781079303600.png',
    activeSince: '2023',
    topRelease: 'Kinetic Pulses',
    socials: {
      spotify: 'https://spotify.com',
      soundcloud: 'https://soundcloud.com'
    }
  }
];
