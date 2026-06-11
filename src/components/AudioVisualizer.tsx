import React, { useEffect, useRef } from 'react';
import { globalAudioSynth } from '../utils/audioEngine';

interface AudioVisualizerProps {
  isPlaying: boolean;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isPlaying }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const rotationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high-DPI scaling
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      // Clear with elegant translucent background for trail effect (soft fading light trail)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(0, 0, width, height);

      // Get analyser data
      const analyser = globalAudioSynth.getAnalyser();
      let bufferLength = 128;
      const dataArray = new Uint8Array(bufferLength);

      if (analyser && isPlaying) {
        analyser.getByteFrequencyData(dataArray);
      } else {
        // Fallback natural wave when paused
        for (let i = 0; i < bufferLength; i++) {
          dataArray[i] = 12 + Math.sin(Date.now() * 0.003 + i * 0.08) * 18;
        }
      }

      // Rotate speed depending on energy
      let totalEnergy = 0;
      for (let i = 0; i < bufferLength; i++) {
        totalEnergy += dataArray[i];
      }
      const avgEnergy = totalEnergy / bufferLength;
      rotationRef.current += isPlaying ? 0.004 + (avgEnergy * 0.0002) : 0.0015;

      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadius = Math.min(centerX, centerY) * 0.52;

      // Draw stylized vinyl grooved disc holding ambient backing glow
      ctx.beginPath();
      ctx.arc(centerX, centerY, baseRadius + 22, 0, Math.PI * 2);
      ctx.fillStyle = isPlaying ? 'rgba(56, 189, 248, 0.06)' : 'rgba(15, 23, 42, 0.01)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Additional concentric grooved circles of a vinyl
      for (let r = baseRadius - 10; r > 15; r -= 15) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.03)';
        ctx.stroke();
      }

      // Draw sound waves as elegant radiating rays (Baby blue arepeggiation wave)
      const numRays = 72;
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(rotationRef.current);

      for (let i = 0; i < numRays; i++) {
        const angle = (i / numRays) * Math.PI * 2;
        // Map data index
        const dataIndex = Math.floor((i / numRays) * bufferLength);
        const rawValue = dataArray[dataIndex];
        
        // Boost magnitude based on playing state
        const amplitude = isPlaying 
          ? (rawValue / 255.0) * 50 + 2
          : rawValue * 0.8; // fallback sine
        
        const rStart = baseRadius;
        const rEnd = baseRadius + amplitude;

        const xStart = Math.cos(angle) * rStart;
        const yStart = Math.sin(angle) * rStart;
        const xEnd = Math.cos(angle) * rEnd;
        const yEnd = Math.sin(angle) * rEnd;

        // Draw radial track waveform
        ctx.beginPath();
        ctx.moveTo(xStart, yStart);
        ctx.lineTo(xEnd, yEnd);
        
        // Styling: Translucent Electric Shimmering rays
        const alpha = isPlaying ? 0.45 + (rawValue / 255) * 0.55 : 0.3;
        // Shift from Baby Blue to Bright Cyan on intense peaks
        const color = isPlaying && rawValue > 150 
          ? `rgba(6, 182, 212, ${alpha})` // Cyan-500
          : `rgba(14, 165, 233, ${alpha})`; // Sky-500
        
        ctx.strokeStyle = color;
        ctx.lineWidth = isPlaying ? 2 + (rawValue / 255) * 2.5 : 1.2;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.restore();

      // Inner disc label center (light core paper acoustic)
      ctx.beginPath();
      ctx.arc(centerX, centerY, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = 'rgba(14, 165, 233, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Center hole
      ctx.beginPath();
      ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a'; // Slate center pin hole
      ctx.fill();
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <div id="visualizer-container" className="w-full h-48 flex items-center justify-center bg-white/70 backdrop-blur-xl rounded-2xl border border-slate-200 overflow-hidden shadow-inner relative">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-3 left-4 flex items-center space-x-2 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200 shadow-sm animate-fade-in">
        <span className={`w-2 h-2 rounded-full relative flex`}>
          <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${isPlaying ? 'bg-sky-400 animate-ping' : 'bg-slate-400'}`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${isPlaying ? 'bg-sky-500' : 'bg-slate-450'}`} />
        </span>
        <span className="text-[10px] font-mono font-bold text-sky-600 uppercase tracking-widest leading-none">
          {isPlaying ? 'Live Synth Output' : 'Synth Suspended'}
        </span>
      </div>
    </div>
  );
};
