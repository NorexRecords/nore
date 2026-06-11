export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  artwork: string;
  description: string;
  releaseDate: string;
  // Synthesizer parameters for unique Web Audio generative synthesis
  synthParams: {
    baseFreq: number;
    oscType: 'sine' | 'square' | 'sawtooth' | 'triangle';
    filterCutoff: number;
    filterQ: number;
    lfoFreq: number;
    lfoGain: number;
    decay: number;
    ambientPad: boolean;
  };
}

export interface Artist {
  id: string;
  name: string;
  genre: string;
  bio: string;
  image: string;
  activeSince: string;
  topRelease: string;
  socials: {
    spotify?: string;
    soundcloud?: string;
    instagram?: string;
  };
}

export interface DemoSubmission {
  id: string;
  artistName: string;
  trackTitle: string;
  genre: string;
  demoUrl: string;
  message: string;
  status: 'pending' | 'reviewing' | 'accepted' | 'declined';
  submittedAt: string;
  notes?: string;
}
