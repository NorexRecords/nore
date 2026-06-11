import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Activity, Sliders, Music, Radio } from 'lucide-react';
import { globalAudioSynth } from '../utils/audioEngine';
import { Track } from '../types';

interface SynthControlPanelProps {
  currentTrack: Track | null;
  onTrackPlayPause: (playing: boolean) => void;
  isPlaying: boolean;
}

export const SynthControlPanel: React.FC<SynthControlPanelProps> = ({
  currentTrack,
  onTrackPlayPause,
  isPlaying,
}) => {
  const [cutoff, setCutoff] = useState(800);
  const [lfoSpeed, setLfoSpeed] = useState(3);
  const [tempo, setTempo] = useState(90);
  const [oscType, setOscType] = useState<'sine' | 'square' | 'sawtooth' | 'triangle'>('triangle');

  // Synchronize with selected track parameters when they load
  useEffect(() => {
    if (currentTrack) {
      const p = currentTrack.synthParams;
      setCutoff(p.filterCutoff);
      setLfoSpeed(p.lfoFreq);
      setOscType(p.oscType);
      
      globalAudioSynth.loadTrackParameters(p);
    }
  }, [currentTrack]);

  // Handle active playback adjustments
  const handleCutoffChange = (val: number) => {
    setCutoff(val);
    globalAudioSynth.setFilterCutoff(val);
  };

  const handleLfoChange = (val: number) => {
    setLfoSpeed(val);
    globalAudioSynth.setLfoSpeed(val);
  };

  const handleTempoChange = (val: number) => {
    setTempo(val);
    globalAudioSynth.setTempo(val);
  };

  const handleOscChange = (type: 'sine' | 'square' | 'sawtooth' | 'triangle') => {
    setOscType(type);
    globalAudioSynth.setOscillatorType(type);
  };

  const resetParams = () => {
    if (currentTrack) {
      const p = currentTrack.synthParams;
      handleCutoffChange(p.filterCutoff);
      handleLfoChange(p.lfoFreq);
      handleTempoChange(90);
      handleOscChange(p.oscType);
    } else {
      handleCutoffChange(800);
      handleLfoChange(3);
      handleTempoChange(90);
      handleOscChange('triangle');
    }
  };

  return (
    <div id="synth-panel" className="bg-white/75 backdrop-blur-xl border border-slate-200 rounded-3xl p-6 shadow-sm shadow-slate-100/50 relative overflow-hidden animate-fade-in">
      {/* Decorative glass glow backdrops */}
      <div className="absolute -right-12 -top-12 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-5">
        <div className="flex items-center space-x-3">
          <div className="bg-sky-500 text-slate-950 p-2 rounded-xl shadow-sm">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-sans font-bold text-slate-900 tracking-wide text-sm uppercase">Interactive Wave-synth</h3>
            <p className="text-[10px] font-mono text-sky-600 uppercase tracking-widest font-bold">Acoustic Signal Modulator</p>
          </div>
        </div>
        
        {/* Toggle Controls */}
        <div className="flex items-center space-x-2">
          <button
            id="btn-play-pause-synth"
            onClick={() => onTrackPlayPause(!isPlaying)}
            className={`flex items-center space-x-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-widest font-bold shadow-sm transition-all duration-300 transform active:scale-95 cursor-pointer ${
              isPlaying 
                ? 'bg-slate-900 text-white hover:bg-slate-950' 
                : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current translate-x-0.5" />
                <span>Stream</span>
              </>
            )}
          </button>

          <button
            id="btn-reset-synth"
            onClick={resetParams}
            title="Reset Settings"
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-650 hover:text-slate-950 rounded-full border border-slate-200 shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid Layout of Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        
        {/* Signal Settings (Left Column) */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Music className="w-3 h-3 text-sky-500" />
                Carrier Waveform
              </span>
              <span className="text-[10px] font-mono text-sky-600 font-bold uppercase">{oscType}</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-100/80 rounded-xl border border-slate-200">
              {(['sine', 'triangle', 'sawtooth', 'square'] as const).map((type) => (
                <button
                  key={type}
                  id={`btn-osc-${type}`}
                  onClick={() => handleOscChange(type)}
                  className={`py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    oscType === type
                      ? 'bg-white text-slate-900 border border-slate-200 shadow-sm font-black'
                      : 'text-slate-500 hover:text-sky-500 hover:bg-white/40'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono font-bold text-slate-700 uppercase tracking-wider mb-1">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-sky-500" />
                Filter Cutoff
              </span>
              <span className="text-slate-900 font-bold">{cutoff} Hz</span>
            </div>
            <input
              id="slider-synth-cutoff"
              type="range"
              min="100"
              max="3500"
              step="10"
              value={cutoff}
              onChange={(e) => handleCutoffChange(Number(e.target.value))}
              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500 text-sky-500"
            />
            <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-1 uppercase leading-none">
              <span>Deep Sub</span>
              <span>Crystalline High</span>
            </div>
          </div>
        </div>

        {/* LFO & Timing (Right Column) */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-mono font-bold text-slate-700 uppercase tracking-wider mb-1">
              <span className="flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-sky-500" />
                LFO Sweep Rate
              </span>
              <span className="text-slate-900 font-bold">{lfoSpeed.toFixed(1)} Hz</span>
            </div>
            <input
              id="slider-synth-lfo"
              type="range"
              min="0.1"
              max="15.0"
              step="0.1"
              value={lfoSpeed}
              onChange={(e) => handleLfoChange(Number(e.target.value))}
              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
            />
            <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-1 uppercase leading-none">
              <span>Very Slow</span>
              <span>Rapid Tremolo</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono font-bold text-slate-700 uppercase tracking-wider mb-1">
              <span>Sequence Tempo</span>
              <span className="text-slate-900 font-bold">{tempo} BPM</span>
            </div>
            <input
              id="slider-synth-tempo"
              type="range"
              min="60"
              max="160"
              step="2"
              value={tempo}
              onChange={(e) => handleTempoChange(Number(e.target.value))}
              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
            />
            <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-1 uppercase leading-none">
              <span>Slow Ambient</span>
              <span>Rapid Pulse</span>
            </div>
          </div>
        </div>

      </div>

      {/* Playing Track Status Footer */}
      {currentTrack && (
        <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center text-slate-600 font-mono text-xs gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-ping" />
            <span>Currently Modulating: <strong className="text-slate-900 font-sans font-black">{currentTrack.title}</strong> by <span className="font-sans font-extrabold text-sky-600">{currentTrack.artist}</span></span>
          </div>
          <p className="text-[10px] text-slate-500 text-right italic font-sans max-w-sm">
            {currentTrack.description}
          </p>
        </div>
      )}
    </div>
  );
};
