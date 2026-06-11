import { Track } from '../types';

// Web Audio API Ambient Synthesizer Engine for Norex Records
export class AudioSynthEngine {
  private ctx: AudioContext | null = null;
  private primaryOsc: OscillatorNode | null = null;
  private subOsc: OscillatorNode | null = null;
  private noiseNode: AudioWorkletNode | ScriptProcessorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGainNode: GainNode | null = null;
  private mainGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  
  // Sequencer properties
  private sequencerTimer: number | null = null;
  private step = 0;
  private isPlaying = false;
  private tempo = 90; // BPM
  private scaleSteps = [60, 62, 64, 67, 69, 72, 74, 76]; // Pentatonic major
  
  // Current values
  private currentCutoff = 800;
  private currentLfoSpeed = 3;
  private currentLfoDepth = 250;
  private isPadActive = true;
  private oscTypeSelect: 'sine' | 'square' | 'sawtooth' | 'triangle' = 'triangle';

  constructor() {
    // Initialized lazily upon user interaction to satisfy browser policies
  }

  public init() {
    if (this.ctx) return;
    
    // @ts-ignore
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      console.warn("Web Audio API not supported in this browser.");
      return;
    }
    
    this.ctx = new AudioContextClass();
    
    // Create Nodes
    this.mainGain = this.ctx.createGain();
    this.mainGain.gain.setValueAtTime(0, this.ctx.currentTime); // start silent
    
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(this.currentCutoff, this.ctx.currentTime);
    this.filter.Q.setValueAtTime(4, this.ctx.currentTime);
    
    this.lfo = this.ctx.createOscillator();
    this.lfo.type = 'sine';
    this.lfo.frequency.setValueAtTime(this.currentLfoSpeed, this.ctx.currentTime);
    
    this.lfoGainNode = this.ctx.createGain();
    this.lfoGainNode.gain.setValueAtTime(this.currentLfoDepth, this.ctx.currentTime);
    
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 512;
    
    // Connection Matrix
    // LFO -> LFO Gain -> Filter Cutoff Modulation
    this.lfo.connect(this.lfoGainNode);
    if (this.filter) {
      this.lfoGainNode.connect(this.filter.frequency);
    }
    
    // Audio path: Sources -> Filter -> Analyser -> Main Gain -> Dest
    this.filter.connect(this.analyser);
    this.analyser.connect(this.mainGain);
    this.mainGain.connect(this.ctx.destination);
    
    // Start LFO
    this.lfo.start();
    
    // Create continuous light background drone
    this.startDrone();
  }

  private startDrone() {
    if (!this.ctx || !this.filter) return;
    
    try {
      // Sub oscillator for bass warming
      this.subOsc = this.ctx.createOscillator();
      this.subOsc.type = 'sine';
      this.subOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note
      
      const subGain = this.ctx.createGain();
      subGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      
      this.subOsc.connect(subGain);
      subGain.connect(this.filter);
      this.subOsc.start();
    } catch (e) {
      console.error("Drone initialization failed", e);
    }
  }

  // Play a beautiful generative synthesizer sequence note
  private triggerSynthNote(midiNote: number, duration: number, accent: boolean = false) {
    if (!this.ctx || !this.filter || !this.isPlaying) return;
    
    const freq = Math.pow(2, (midiNote - 69) / 12) * 440;
    
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    
    osc.type = this.oscTypeSelect;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    
    // Slight stereo detuning simulation via dual oscillators
    const detuneOsc = this.ctx.createOscillator();
    const detuneGain = this.ctx.createGain();
    detuneOsc.type = this.oscTypeSelect;
    detuneOsc.frequency.setValueAtTime(freq * 1.006, this.ctx.currentTime);
    
    // Envelope setting
    const now = this.ctx.currentTime;
    const gainVal = accent ? 0.15 : 0.08;
    
    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.exponentialRampToValueAtTime(gainVal, now + 0.05);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    
    detuneGain.gain.setValueAtTime(0.001, now);
    detuneGain.gain.exponentialRampToValueAtTime(gainVal * 0.7, now + 0.05);
    detuneGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    
    osc.connect(oscGain);
    detuneOsc.connect(detuneGain);
    
    oscGain.connect(this.filter);
    detuneGain.connect(this.filter);
    
    osc.start(now);
    detuneOsc.start(now);
    
    osc.stop(now + duration + 0.1);
    detuneOsc.stop(now + duration + 0.1);
  }

  // Starts the step sequencer looping
  private runSequencer = () => {
    if (!this.ctx || !this.isPlaying) return;
    
    const secondsPerBeat = 60.0 / this.tempo;
    const eighthNoteTime = secondsPerBeat / 2;
    
    // Simple generative decision tree for ambient melodic progression
    const noteIndex = Math.floor(Math.random() * this.scaleSteps.length);
    let note = this.scaleSteps[noteIndex];
    if (this.step % 8 === 0) {
      note -= 12; // lower root note on downbeat
    } else if (this.step % 4 === 2) {
      note += 5; // offset arpeggio
    }
    
    // Create rhythmic variance (some steps rest)
    const shouldPlay = (this.step % 8 === 0) || (this.step % 3 === 0) || (Math.random() > 0.4);
    
    if (shouldPlay) {
      const isAccent = this.step % 4 === 0;
      const stepDuration = eighthNoteTime * (Math.random() > 0.5 ? 2 : 1.2);
      this.triggerSynthNote(note, stepDuration, isAccent);
    }
    
    this.step = (this.step + 1) % 16;
    
    this.sequencerTimer = window.setTimeout(this.runSequencer, eighthNoteTime * 1000);
  };

  public play() {
    this.init();
    
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    
    this.isPlaying = true;
    
    if (this.mainGain && this.ctx) {
      this.mainGain.gain.linearRampToValueAtTime(0.7, this.ctx.currentTime + 0.3);
    }
    
    this.step = 0;
    this.runSequencer();
  }

  public pause() {
    this.isPlaying = false;
    
    if (this.sequencerTimer) {
      clearTimeout(this.sequencerTimer);
      this.sequencerTimer = null;
    }
    
    if (this.mainGain && this.ctx) {
      this.mainGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.2);
    }
  }

  public setFilterCutoff(hz: number) {
    this.currentCutoff = Math.max(80, Math.min(6000, hz));
    if (this.filter && this.ctx) {
      this.filter.frequency.setValueAtTime(this.currentCutoff, this.ctx.currentTime);
    }
  }

  public setLfoSpeed(speedHz: number) {
    this.currentLfoSpeed = Math.max(0.1, Math.min(20, speedHz));
    if (this.lfo && this.ctx) {
      this.lfo.frequency.setValueAtTime(this.currentLfoSpeed, this.ctx.currentTime);
    }
  }

  public setLfoDepth(depthHz: number) {
    this.currentLfoDepth = Math.max(0, Math.min(1000, depthHz));
    if (this.lfoGainNode && this.ctx) {
      this.lfoGainNode.gain.setValueAtTime(this.currentLfoDepth, this.ctx.currentTime);
    }
  }

  public setTempo(bpm: number) {
    this.tempo = Math.max(50, Math.min(180, bpm));
  }

  public setOscillatorType(type: 'sine' | 'square' | 'sawtooth' | 'triangle') {
    this.oscTypeSelect = type;
  }

  public loadTrackParameters(params: Track['synthParams']) {
    this.setFilterCutoff(params.filterCutoff);
    this.setLfoSpeed(params.lfoFreq);
    this.setLfoDepth(params.lfoGain);
    this.setOscillatorType(params.oscType);
    this.isPadActive = params.ambientPad;
    
    // adjust scales according to note flavor
    if (params.baseFreq > 150) { // Ambient/Chiptune profile
      this.scaleSteps = [62, 66, 69, 71, 74, 78, 81]; // Major sounding pentatonic higher pitch
    } else {
      this.scaleSteps = [48, 51, 55, 58, 60, 63, 67]; // Ambient Dub / Techno minor/deep scale
    }
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public getCurrentCutoff() { return this.currentCutoff; }
  public getCurrentLfoSpeed() { return this.currentLfoSpeed; }
  public getTempo() { return this.tempo; }
  public getOscType() { return this.oscTypeSelect; }
  public isPlayingState() { return this.isPlaying; }
}

export const globalAudioSynth = new AudioSynthEngine();
